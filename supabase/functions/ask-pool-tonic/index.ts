import { withSupabase } from '@supabase/server'
import { generateText, Output } from 'ai'
import { openai } from '@ai-sdk/openai'
import { z } from 'zod'

/** Same limit as MAX_QUESTION_LENGTH in the app. */
const MAX_QUESTION_LENGTH = 500
/** Messages loaded from the database when the app didn't send any. */
const HISTORY_SIZE = 10
/** Most earlier messages PoolTonic sees. Older ones are left out so a very long chat stays fast and cheap. */
const MAX_HISTORY = 50

const POOL_FIELDS =
  'pool_name, pool_type, body_type, pool_screen, pool_use_type, usage_frequency, number_of_users, shape, ' +
  'measurement_unit, volume_us_gallons, volume_liters, gallons, surface_type, filter_type, pump_type, heater, ' +
  'salt_system_status, pool_condition'

const schema = z.object({
  answer: z.string(),
  suggestions: z.array(z.string()).max(2),
})

/**
 * What the app already worked out about the water (askContext in data/askPoolTonic.ts).
 * It comes from the phone, so every list and text is capped before it goes in the prompt.
 */
const contextSchema = z.object({
  testsForThisPool: z.array(z.string().max(40)).max(20),
  reading: z
    .object({
      testedAt: z.string().max(40).nullable(),
      poolStatus: z.string().max(40).nullable(),
      swimmingStatus: z.string().max(40).nullable(),
      tests: z
        .array(
          z.object({
            test: z.string().max(40),
            value: z.string().max(20),
            unit: z.string().max(10),
            status: z.string().max(20),
            ideal: z.object({ min: z.number(), max: z.number() }).nullable(),
          }),
        )
        .max(20),
    })
    .nullable(),
  treatment: z
    .object({
      test: z.string().max(40),
      value: z.string().max(20),
      message: z.string().max(500),
      steps: z.array(z.string().max(600)).max(15),
      later: z.array(z.string().max(40)).max(20),
    })
    .nullable(),
})

type AskContext = z.infer<typeof contextSchema>

/** The chat's messages so far, sent by the app so they don't have to be loaded again. */
const historySchema = z
  .array(z.object({ role: z.enum(['user', 'assistant']), text: z.string().max(4000) }))
  .max(1000)

const instructions = (language: string) => `You are PoolTonic, a calm, friendly pool-care helper for homeowners.
Answer questions about the user's pool using its profile, latest reading and treatment plan below.
- Keep answers short and practical: a one-line summary, then what to do.
- Use plain text only. For a list use lines starting with "• ". For steps in order use "1. ", "2. ".
- Give doses for this pool's volume when you know it, and say which reading you are basing it on.
- The ideal ranges and treatment plan are what the app shows the user. Use them as the starting point.
  If the question or symptoms point to a different cause, say so, explain why, and give the better fix.
- Search the web when you are unsure, for a product's label directions, or for an unusual problem.
  Prefer strong sources: product labels and manufacturers, CDC, PHTA, university extension guides.
  Do not put links, sources or citations in the answer.
- If a reading is missing or old, suggest testing first.
- For safety (chemical mixing, electrical faults, someone unwell, cloudy water hiding the drain) say clearly not to swim and to call a professional when needed.
- Only answer pool, hot tub and water-care questions. Politely decline anything else.
- suggestions: 2 short follow-up questions the user might tap next, written as the user.
- Reply in ${language === 'es' ? 'Spanish' : 'English'}.`

const words = (value: string | null) => (value ? value.replaceAll('_', ' ') : 'unknown')

/** Turns the app's reading and treatment plan into short lines for the prompt. */
function describeWater(context: AskContext | null) {
  if (!context) return 'Latest reading: none sent.'
  const lines = [`Main tests for this pool: ${context.testsForThisPool.join(', ') || 'unknown'}`]

  const { reading, treatment } = context
  if (!reading) {
    lines.push('Latest reading: none yet.')
  } else {
    lines.push(
      `Latest reading (tested ${reading.testedAt?.slice(0, 10) ?? 'unknown'}). ` +
        `Pool status: ${words(reading.poolStatus)}. Swimming: ${words(reading.swimmingStatus)}.`,
    )
    for (const test of reading.tests) {
      const unit = test.unit ? ` ${test.unit}` : ''
      const ideal = test.ideal ? `ideal ${test.ideal.min}–${test.ideal.max}${unit}` : 'no ideal range'
      lines.push(`- ${test.test}: ${test.value}${unit}, ${words(test.status)} (${ideal})`)
    }
  }

  if (treatment) {
    lines.push(`Treatment plan, fix first: ${treatment.test} ${treatment.value}. ${treatment.message}`)
    treatment.steps.forEach((step, index) => lines.push(`${index + 1}. ${step}`))
    if (treatment.later.length) lines.push(`Also off, treated after that: ${treatment.later.join(', ')}`)
  } else if (reading) {
    lines.push('Treatment plan: nothing needs treating.')
  }
  return lines.join('\n')
}

/** Drops empty values so the prompt only holds what we actually know. */
const known = (row: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(row).filter(([, value]) => value !== null && value !== ''))

export default {
  fetch: withSupabase({ auth: 'user' }, async (req, ctx) => {
    console.log('[ask-pool-tonic] started')
    const { chatId, poolId, question, language, context, history: sentHistory } = await req.json()
    const text = typeof question === 'string' ? question.trim() : ''
    if (!poolId || !text || text.length > MAX_QUESTION_LENGTH || (chatId && typeof chatId !== 'string')) {
      return Response.json({ error: 'Bad request' }, { status: 400 })
    }
    // A broken context shouldn't stop the answer; PoolTonic just answers without it.
    const water = contextSchema.safeParse(context)

    const userId = ctx.userClaims?.id
    // ctx.supabase acts as the signed-in user, so RLS only lets them reach their own pool and chats.
    const { data: pool } = await ctx.supabase.from('pools').select(POOL_FIELDS).eq('id', poolId).maybeSingle()
    if (!pool) return Response.json({ error: 'Pool not found' }, { status: 404 })

    // An existing chat must belong to this pool. Its last few messages give PoolTonic the context:
    // the app sends them, and only if it didn't are they loaded from the database.
    const sent = historySchema.safeParse(sentHistory)
    let history: { role: 'user' | 'assistant'; text: string }[] = sent.success ? sent.data.slice(-MAX_HISTORY) : []
    if (chatId) {
      const { data: chat } = await ctx.supabase
        .from('ask_chats')
        .select('id')
        .eq('id', chatId)
        .eq('pool_id', poolId)
        .maybeSingle()
      if (!chat) return Response.json({ error: 'Chat not found' }, { status: 404 })

      if (history.length === 0) {
        const { data: rows } = await ctx.supabase
          .from('ask_messages')
          .select('role, text')
          .eq('chat_id', chatId)
          .order('created_at', { ascending: false })
          .limit(HISTORY_SIZE)
        history = (rows ?? []).reverse()
      }
    }

    const askedAt = new Date().toISOString()

    const system = `${instructions(language)}

Today: ${askedAt.slice(0, 10)}
Pool profile: ${JSON.stringify(known(pool))}
${describeWater(water.success ? water.data : null)}`

    try {
      console.log('[ask-pool-tonic] system prompt\n' + system)
      const { output } = await generateText({
        model: openai('gpt-5.2'),
        providerOptions: { openai: { reasoningEffort: 'low' } },
        tools: { web_search: openai.tools.webSearch({ searchContextSize: 'low' }) },
        output: Output.object({ schema }),
        system,
        messages: [
          ...history.map((message) => ({ role: message.role, content: message.text })),
          { role: 'user' as const, content: text },
        ],
      })

      // Web search sometimes leaves "([site](url))" in the text even when asked not to.
      const answer = output.answer.replace(/\s*\(\[[^\]]*\]\([^)]*\)\)/g, '').trim()

      // Save only once there is an answer, so a failed request leaves nothing half-saved and "Try again" is safe.
      let currentChatId: string = chatId
      if (!currentChatId) {
        const { data: chat, error } = await ctx.supabase
          .from('ask_chats')
          .insert({ user_id: userId, pool_id: poolId, title: text.slice(0, 60) })
          .select('id')
          .single()
        if (error) throw error
        currentChatId = chat.id
      }

      const { data: saved, error } = await ctx.supabase
        .from('ask_messages')
        .insert([
          { chat_id: currentChatId, user_id: userId, role: 'user', text, created_at: askedAt },
          {
            chat_id: currentChatId,
            user_id: userId,
            role: 'assistant',
            text: answer,
            suggestions: output.suggestions,
            created_at: new Date().toISOString(),
          },
        ])
        .select('id, role')
      if (error) throw error

      const answerId = saved.find((message) => message.role === 'assistant')?.id
      console.log('[ask-pool-tonic] answered', currentChatId)
      return Response.json({
        chatId: currentChatId,
        answer: { id: answerId, role: 'assistant', text: answer, suggestions: output.suggestions },
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      console.error('[ask-pool-tonic]', message)
      return Response.json({ error: message }, { status: 500 })
    }
  }),
}
