import { withSupabase } from '@supabase/server'
import { generateText, Output } from 'ai'
import { openai } from '@ai-sdk/openai'
import { z } from 'zod'

/** Same limit as MAX_QUESTION_LENGTH in the app. */
const MAX_QUESTION_LENGTH = 500
/** How many earlier messages PoolTonic sees, so follow-up questions make sense. */
const HISTORY_SIZE = 10

const POOL_FIELDS =
  'pool_name, pool_type, body_type, pool_screen, pool_use_type, usage_frequency, number_of_users, shape, ' +
  'measurement_unit, volume_us_gallons, volume_liters, gallons, surface_type, filter_type, pump_type, heater, ' +
  'salt_system_status, pool_condition'

const READING_FIELDS =
  'created_at, free_chlorine, total_chlorine, combined_chlorine, bromine, ph, total_alkalinity, cyanuric_acid, ' +
  'calcium_hardness, total_hardness, salt, phosphate, copper, iron, pool_status, swimming_status'

const schema = z.object({
  answer: z.string(),
  suggestions: z.array(z.string()).max(2),
})

const instructions = (language: string) => `You are PoolTonic, a calm, friendly pool-care helper for homeowners.
Answer questions about the user's pool using its profile and latest reading below.
- Keep answers short and practical: a one-line summary, then what to do.
- Use plain text only. For a list use lines starting with "• ". For steps in order use "1. ", "2. ".
- Give doses for this pool's volume when you know it, and say which reading you are basing it on.
- If a reading is missing or old, suggest testing first.
- For safety (chemical mixing, electrical faults, someone unwell, cloudy water hiding the drain) say clearly not to swim and to call a professional when needed.
- Only answer pool, hot tub and water-care questions. Politely decline anything else.
- suggestions: 2 short follow-up questions the user might tap next, written as the user.
- Reply in ${language === 'es' ? 'Spanish' : 'English'}.`

/** Drops empty values so the prompt only holds what we actually know. */
const known = (row: Record<string, unknown> | null) =>
  row ? Object.fromEntries(Object.entries(row).filter(([, value]) => value !== null && value !== '')) : null

export default {
  fetch: withSupabase({ auth: 'user' }, async (req, ctx) => {
    console.log('[ask-pool-tonic] started')
    const { chatId, poolId, question, language } = await req.json()
    const text = typeof question === 'string' ? question.trim() : ''
    if (!poolId || !text || text.length > MAX_QUESTION_LENGTH || (chatId && typeof chatId !== 'string')) {
      return Response.json({ error: 'Bad request' }, { status: 400 })
    }

    const userId = ctx.userClaims?.id
    // ctx.supabase acts as the signed-in user, so RLS only lets them reach their own pool and chats.
    const { data: pool } = await ctx.supabase.from('pools').select(POOL_FIELDS).eq('id', poolId).maybeSingle()
    if (!pool) return Response.json({ error: 'Pool not found' }, { status: 404 })

    // An existing chat must belong to this pool. Its last few messages give PoolTonic the context.
    let history: { role: 'user' | 'assistant'; text: string }[] = []
    if (chatId) {
      const { data: chat } = await ctx.supabase
        .from('ask_chats')
        .select('id')
        .eq('id', chatId)
        .eq('pool_id', poolId)
        .maybeSingle()
      if (!chat) return Response.json({ error: 'Chat not found' }, { status: 404 })

      const { data: rows } = await ctx.supabase
        .from('ask_messages')
        .select('role, text')
        .eq('chat_id', chatId)
        .order('created_at', { ascending: false })
        .limit(HISTORY_SIZE)
      history = (rows ?? []).reverse()
    }

    const { data: reading } = await ctx.supabase
      .from('test_reading')
      .select(READING_FIELDS)
      .eq('pool_id', poolId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    const askedAt = new Date().toISOString()

    try {
      console.log('sending request to openai')
      const { output } = await generateText({
        model: openai('gpt-5.2'),
        providerOptions: { openai: { reasoningEffort: 'low' } },
        output: Output.object({ schema }),
        system: `${instructions(language)}

Pool profile: ${JSON.stringify(known(pool))}
Latest reading: ${reading ? JSON.stringify(known(reading)) : 'none yet'}
Today: ${askedAt.slice(0, 10)}`,
        messages: [
          ...history.map((message) => ({ role: message.role, content: message.text })),
          { role: 'user' as const, content: text },
        ],
      })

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
            text: output.answer,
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
        answer: { id: answerId, role: 'assistant', text: output.answer, suggestions: output.suggestions },
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      console.error('[ask-pool-tonic]', message)
      return Response.json({ error: message }, { status: 500 })
    }
  }),
}
