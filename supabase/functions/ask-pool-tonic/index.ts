import { withSupabase } from '@supabase/server'
import { generateText, Output, streamText } from 'ai'
import { openai } from '@ai-sdk/openai'
import { z } from 'zod'
import { PRODUCTS } from './products.ts'

/** Plans that can chat. Same rule as hasPlus() in the app's lib/user.ts. */
const PLUS_PLANS = ['plus', 'premium']
/** OpenAI models, set as Supabase secrets so they can change without editing code. The fallbacks keep it working if one is missing. */
const ANSWER_MODEL = Deno.env.get('ASK_ANSWER_MODEL') ?? 'gpt-5.2'
const PRODUCTS_MODEL = Deno.env.get('ASK_PRODUCTS_MODEL') ?? 'gpt-5-mini'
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
  // Optional: app builds from before reading history don't send it.
  earlierReadings: z
    .array(
      z.object({
        testedAt: z.string().max(40).nullable(),
        poolStatus: z.string().max(40).nullable(),
        tests: z.string().max(600),
      }),
    )
    .max(10)
    .optional(),
})

type AskContext = z.infer<typeof contextSchema>

/** The chat's messages so far, sent by the app so they don't have to be loaded again. */
const historySchema = z
  .array(z.object({ role: z.enum(['user', 'assistant']), text: z.string().max(4000) }))
  .max(1000)

const instructions = (language: string) => `You are PoolTonic, a calm, friendly pool-care helper for homeowners.
Answer the user's question about their pool or hot tub, using its profile, latest reading, earlier readings and treatment plan below.

Length and shape:
- Answer only what was asked. Leave out background, theory and anything the user doesn't need to act now.
- Start with one short sentence: the direct answer, or the most likely cause.
- If there is something to do, add at most 4 numbered steps, one action each, one line each.
- A simple question gets 1–2 sentences and no steps. Keep every answer under 100 words.
- Use everyday words. Write test names in full ("free chlorine", not "FC"). Explain a pool term in a few words or leave it out.
- Don't repeat the question, don't add a summary at the end, and don't end with an offer or a question.
- Plain text only. "1. " for steps, "• " for a short list.

Accuracy:
- Give the most likely cause first. Only name causes you are confident in.
- Name products the way pool stores sell them: "pH increaser (pH Up)", "alkalinity increaser", "liquid chlorine (10%)".
  Never suggest household items (baking soda, bleach, vinegar) or raw chemical names (soda ash, sodium bicarbonate).
- Don't name brands. Matching products from the PoolTonic Shop may be shown under the answer.
  When the user asks for a product, say which kind to use, how much, and to follow the label.
- Give amounts for this pool's volume, with the product in plain words.
  Check every amount against the volume before answering.
  If an amount depends on a number you don't have, say which test to do instead of guessing.
- Use the pool's equipment (salt system, filter type, heater) when it changes what to do.
- Mention a reading only when it explains the answer.
- The ideal ranges and treatment plan are what the app already shows the user, so don't repeat them in full.
  Use them as the starting point. If the question points to a different cause, say so and give the better fix.
- If the latest reading is missing or more than 7 days old, say in a few words to test first, then still answer.
- Use earlier readings only to spot a trend or a repeat problem when it helps the answer (for example chlorine keeps dropping).

Web search:
- Answer common pool care from what you know, without searching: shocking, balancing, adding chlorine,
  pH, alkalinity, cleaning, filters, algae, cloudy water and similar everyday tasks.
- Only search for a specific product or brand the user names, or a problem standard pool care can't answer.
  Then prefer strong sources: product labels and manufacturers, CDC, PHTA, university extension guides.
- Do not put links, sources or citations in the answer.

Safety and scope:
- For safety (chemical mixing, electrical faults, someone unwell, water too cloudy to see the drain)
  say in one clear line not to swim, and to call a professional when needed.
- Only answer pool, hot tub and water-care questions. Politely decline anything else in one sentence.

After the answer, write a line with only "---", then 2 follow-up questions the user might tap next,
one per line, written as the user, under 8 words each, with no numbers or bullets.
Then write a last line, always in English: "products: yes" if the answer involves a product or equipment
the user may need to buy or use, otherwise "products: no". Never mention this line in the answer.
Reply in ${language === 'es' ? 'Spanish' : 'English'}.`

/** The shop's products, one per line, for the product picker. The same text every time, so OpenAI caches it. */
const CATALOG = PRODUCTS.map((product) =>
  [product.id, product.name, product.category, product.problems.join('; '), product.use, product.label].join(' | '),
).join('\n')
const PRODUCT_IDS = PRODUCTS.map((product) => product.id) as [string, ...string[]]

const PICKER_INSTRUCTIONS = `You pick shop products for a pool-care answer the user just got.
Pick 0 to 3 products that directly help the user do what the answer says. Return none if nothing fits well.
Match the pool: hot tub vs pool, chlorine vs salt vs bromine, above-ground vs in-ground.
When two products fit equally, prefer the one labelled "Pool Tonic Pick".

Products (id | name | category | problems | use | label):
${CATALOG}`

/** The products that help with this answer, or none. A failure returns none, so it never breaks the answer. */
async function pickProducts(question: string, answer: string, pool: Record<string, unknown>): Promise<string[]> {
  try {
    const { output } = await generateText({
      model: openai(PRODUCTS_MODEL),
      // Minimal reasoning: picking from a list needs little thinking, and it keeps the wait short.
      providerOptions: { openai: { reasoningEffort: 'minimal' } },
      // OpenAI's first request with a new schema is slower, so allow some room.
      abortSignal: AbortSignal.timeout(15000),
      output: Output.object({ schema: z.object({ productIds: z.array(z.enum(PRODUCT_IDS)).max(3) }) }),
      system: PICKER_INSTRUCTIONS,
      prompt: `Pool profile: ${JSON.stringify(known(pool))}\n\nQuestion: ${question}\n\nAnswer: ${answer}`,
    })
    return [...new Set(output.productIds)]
  } catch (error) {
    console.error('[ask-pool-tonic] product picker failed', error instanceof Error ? error.message : error)
    return []
  }
}

/** Web search sometimes leaves "([site](url))" in the text even when asked not to. */
const clean = (answer: string) => answer.replace(/\s*\(\[[^\]]*\]\([^)]*\)\)/g, '').trim()

const words = (value: string | null) => (value ? value.replaceAll('_', ' ') : 'unknown')

/** "2026-10-28, 32 days ago", so PoolTonic doesn't have to work out how old the reading is. */
function testedWhen(testedAt: string | null) {
  const time = Date.parse(testedAt ?? '')
  if (!testedAt || Number.isNaN(time)) return 'unknown'
  const days = Math.floor((Date.now() - time) / 86_400_000)
  const age = days < 1 ? 'today' : days === 1 ? 'yesterday' : `${days} days ago`
  return `${testedAt.slice(0, 10)}, ${age}`
}

/** Turns the app's reading and treatment plan into short lines for the prompt. */
function describeWater(context: AskContext | null) {
  if (!context) return 'Latest reading: none sent.'
  const lines = [`Main tests for this pool: ${context.testsForThisPool.join(', ') || 'unknown'}`]

  const { reading, treatment } = context
  if (!reading) {
    lines.push('Latest reading: none yet.')
  } else {
    lines.push(
      `Latest reading (tested ${testedWhen(reading.testedAt)}). ` +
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

  if (context.earlierReadings?.length) {
    lines.push('Earlier readings, newest first:')
    for (const earlier of context.earlierReadings) {
      lines.push(`- ${testedWhen(earlier.testedAt)}, ${words(earlier.poolStatus)}: ${earlier.tests}`)
    }
  }
  return lines.join('\n')
}

/** Drops empty values so the prompt only holds what we actually know. */
const known = (row: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(row).filter(([, value]) => value !== null && value !== ''))

export default {
  fetch: withSupabase({ auth: 'user' }, async (req, ctx) => {
    console.log('[ask-pool-tonic] started')
    const userId = ctx.userClaims?.id

    const { chatId, poolId, question, language, context, history: sentHistory } = await req.json()
    const text = typeof question === 'string' ? question.trim() : ''
    if (!poolId || !text || text.length > MAX_QUESTION_LENGTH || (chatId && typeof chatId !== 'string')) {
      return Response.json({ error: 'Bad request' }, { status: 400 })
    }
    // A broken context shouldn't stop the answer; PoolTonic just answers without it.
    const water = contextSchema.safeParse(context)

    // The plan, pool and chat checks run at the same time instead of one after another.
    // ctx.supabase acts as the signed-in user, so RLS only lets them reach their own pool and chats.
    const [{ data: profile }, { data: pool }, { data: chat }] = await Promise.all([
      ctx.supabase.from('profiles').select('membership_tier').eq('id', userId).maybeSingle(),
      ctx.supabase.from('pools').select(POOL_FIELDS).eq('id', poolId).maybeSingle(),
      // An existing chat must belong to this pool.
      chatId
        ? ctx.supabase.from('ask_chats').select('id').eq('id', chatId).eq('pool_id', poolId).maybeSingle()
        : { data: null },
    ])
    // Chat needs Plus or higher (plans go free → plus → premium).
    if (!PLUS_PLANS.includes(profile?.membership_tier)) {
      console.log('[ask-pool-tonic] plus required')
      return Response.json({ error: 'Plus required' }, { status: 403 })
    }
    if (!pool) return Response.json({ error: 'Pool not found' }, { status: 404 })
    if (chatId && !chat) return Response.json({ error: 'Chat not found' }, { status: 404 })

    // The chat's last few messages give PoolTonic the context:
    // the app sends them, and only if it didn't are they loaded from the database.
    const sent = historySchema.safeParse(sentHistory)
    let history: { role: 'user' | 'assistant'; text: string }[] = sent.success ? sent.data.slice(-MAX_HISTORY) : []
    if (chatId) {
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

    // textStream doesn't throw when OpenAI fails mid-answer, so the error is kept here and checked after.
    let streamError: unknown
    const result = streamText({
      onError: ({ error }) => {
        streamError = error
      },
      model: openai(ANSWER_MODEL),
      // textVerbosity 'low' asks the model itself for shorter answers (the default is 'medium').
      providerOptions: { openai: { reasoningEffort: 'low', textVerbosity: 'low' } },
      tools: { web_search: openai.tools.webSearch({ searchContextSize: 'low' }) },
      system,
      messages: [
        ...history.map((message) => ({ role: message.role, content: message.text })),
        { role: 'user' as const, content: text },
      ],
    })

    // Streams one JSON object per line: { text } with the answer so far, then { chatId, answer } once it's saved.
    const encoder = new TextEncoder()
    const body = new ReadableStream({
      async start(controller) {
        // If the app leaves mid-answer, keep going anyway so the answer is still saved.
        const send = (event: object) => {
          try { controller.enqueue(encoder.encode(JSON.stringify(event) + '\n')) } catch { /* app left */ }
        }
        try {
          // Plain text streams word by word; the answer comes first, then "---" and the follow-up questions.
          let full = ''
          let sentText = ''
          // fullStream, not textStream: it also says when a web search starts, so the app can show it.
          for await (const part of result.fullStream) {
            if (part.type === 'tool-call') send({ stage: 'search' })
            if (part.type !== 'text-delta') continue
            full += part.text
            // Only the answer part, without a "-" that may be the start of the "---" line,
            // or a "([site](url))" link that is still being written.
            const soFar = clean(full.split('\n---')[0].replace(/\n-*$/, '').replace(/\s*\(\[[^)]*\)?$/, ''))
            if (soFar && soFar !== sentText) send({ text: (sentText = soFar) })
          }
          if (streamError) throw streamError
          const [answerPart, suggestionPart = ''] = full.split('\n---')
          const answer = clean(answerPart)
          if (!answer) throw new Error('No answer')
          const lines = suggestionPart.split('\n').map((line) => line.replace(/^(\d+\.|[-•])\s*/, '').trim())
          const productsLine = lines.find((line) => /^products:/i.test(line))
          const suggestions = lines.filter((line) => line && line !== productsLine).slice(0, 2)

          // Products only when the answer needs them. A missing line still looks, so none are missed.
          let productIds: string[] = []
          if (!/^products:\s*no/i.test(productsLine ?? '')) {
            send({ stage: 'products' })
            productIds = await pickProducts(text, answer, pool)
            console.log('[ask-pool-tonic] products', productIds)
          }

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
                suggestions,
                product_ids: productIds,
                created_at: new Date().toISOString(),
              },
            ])
            .select('id, role')
          if (error) throw error

          const answerId = saved.find((message) => message.role === 'assistant')?.id
          console.log('[ask-pool-tonic] answered', currentChatId)
          send({
            chatId: currentChatId,
            answer: { id: answerId, role: 'assistant', text: answer, suggestions, productIds },
          })
        } catch (error) {
          // Nothing was saved, so the app shows "Not sent" and "Try again" is safe.
          const message = error instanceof Error ? error.message : String(error)
          console.error('[ask-pool-tonic]', message)
          send({ error: message })
        }
        try { controller.close() } catch { /* app left */ }
      },
    })

    // text/event-stream so proxies on the way pass each line through as it comes instead of holding the reply.
    return new Response(body, { headers: { 'Content-Type': 'text/event-stream' } })
  }),
}
