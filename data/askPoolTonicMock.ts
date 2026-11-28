import { newMessageId, type Chat, type ChatMessage, type ChatSummary } from '@/data/askPoolTonic';

/**
 * SAMPLE DATABASE for building the Ask PoolTonic screens before Supabase is connected.
 *
 * The functions at the bottom (fetchChats, fetchChat, askPoolTonic, deleteChat) work like the
 * real database calls will: they are async and take a moment. Screens only call these functions,
 * so connecting Supabase later means rewriting them, not the screens. Then delete this file.
 *
 * Chats are kept in memory, so they reset when the app reloads.
 */

/** Start with the 3 sample chats. Set to false to see what a brand-new user sees. */
export const SHOW_SAMPLE_CHATS: boolean = true;

/** Add 27 older chats (30 in total) to try the long list and search. */
export const SHOW_MANY_CHATS: boolean = true;

/** Set to true to see the "Not sent · Try again" state on every question. */
export const SAMPLE_REPLY_FAILS: boolean = false;

/** How long loading a list or a chat takes. */
const LOAD_DELAY_MS = 300;
/** How long PoolTonic "thinks" before answering. */
const REPLY_DELAY_MS = 1600;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const minutesAgo = (minutes: number) => Date.now() - minutes * 60_000;

// ─── The 3 sample chats (4 messages each) ────────────────────────────────────

const cloudyWater: ChatMessage[] = [
  {
    id: 'cloudy-1',
    role: 'user',
    text: 'My water looks cloudy and I lost a lot of chlorine overnight. What should I do?',
  },
  {
    id: 'cloudy-2',
    role: 'assistant',
    text: [
      'Cloudy water and a fast chlorine drop usually mean something is using up your chlorine. Let’s work through it:',
      '• Test FC, pH, TA and CYA first.',
      '• Check your filter pressure.',
      '• Run the pump for 24 hours.',
      '• Brush the walls and steps.',
      '• Test again tomorrow and save the reading.',
    ].join('\n'),
  },
  { id: 'cloudy-3', role: 'user', text: 'How long should I run the pump?' },
  {
    id: 'cloudy-4',
    role: 'assistant',
    text: 'Run it around the clock until the water is clear again, usually 1 to 3 days. After that, 8 to 12 hours a day is enough for most pools.',
    suggestions: ['How do I shock my pool?', 'Filter pressure too high?'],
  },
];

const greenPool: ChatMessage[] = [
  {
    id: 'green-1',
    role: 'user',
    text: 'We just got back from two weeks away and the pool is green. I can’t see the bottom of the deep end and the skimmer basket is full of leaves. Where do I even start?',
  },
  {
    id: 'green-2',
    role: 'assistant',
    text: [
      'A green pool after a trip is common, and it’s fixable in a few days. Work through these in order:',
      '1. Empty the skimmer and pump baskets, then net out the leaves.',
      '2. Test the water. pH needs to be between 7.2 and 7.6 before you shock, or the chlorine won’t work well.',
      '3. Shock the pool in the evening. A green pool usually needs a double or triple dose.',
      '4. Run the pump 24 hours a day and brush the walls, floor and steps twice a day.',
      '5. Clean or backwash the filter when the pressure rises 8 to 10 PSI above normal.',
      '6. Test again every morning, and shock again if chlorine drops to zero.',
      'Keep everyone out of the water until it’s clear and chlorine is back in range.',
    ].join('\n'),
  },
  { id: 'green-3', role: 'user', text: 'Is it safe to swim once it turns blue?' },
  {
    id: 'green-4',
    role: 'assistant',
    text: [
      'Not yet. Blue but hazy means the algae is dead but still in the water. Wait until:',
      '• You can clearly see the main drain.',
      '• Free chlorine is back in your normal range.',
      '• pH is between 7.2 and 7.8.',
    ].join('\n'),
    suggestions: ['How often should I backwash?', 'Why is my water cloudy?'],
  },
];

const quickPh: ChatMessage[] = [
  { id: 'ph-1', role: 'user', text: 'What’s a normal pH?' },
  { id: 'ph-2', role: 'assistant', text: 'Between 7.2 and 7.8. Aim for 7.4 to 7.6 for the most comfortable swims.' },
  { id: 'ph-3', role: 'user', text: 'Thanks!' },
  {
    id: 'ph-4',
    role: 'assistant',
    text: 'Anytime! Test it once or twice a week to keep it steady.',
    suggestions: ['How do I raise pH?', 'How do I lower pH?'],
  },
];

// ─── 27 older chats for SHOW_MANY_CHATS (one question and answer each) ────────

const OLDER_CHATS: [question: string, answer: string][] = [
  ['How often should I test my water?', 'Test chlorine and pH two or three times a week in summer, and once a week in cooler months.'],
  ['What does CYA do?', 'Cyanuric acid shields chlorine from the sun. Keep it around 30 to 50 ppm for most outdoor pools.'],
  ['Can I swim right after adding chlorine?', 'With liquid chlorine, wait about 30 minutes with the pump running. After shocking, wait until free chlorine is back in your normal range.'],
  ['My filter pressure is 25 PSI. Is that bad?', 'If your clean pressure is around 15 PSI, 25 means the filter needs cleaning or backwashing.'],
  ['How do I lower my pH?', 'Add pH decreaser (dry acid) or muriatic acid in small doses with the pump running, then test again after a few hours.'],
  ['How do I raise my alkalinity?', 'Add baking soda (sodium bicarbonate). About 1.5 lb raises 10,000 gallons by roughly 10 ppm.'],
  ['Why do my eyes sting after swimming?', 'Usually pH that’s too low or too high, or chloramines. Test pH and combined chlorine first.'],
  ['What’s the white crust on my tiles?', 'That’s calcium scale. It builds up when calcium, pH or alkalinity run high.'],
  ['Should I run the pump at night?', 'Running at night costs less in many areas, but run it in the daytime after shocking or adding chemicals.'],
  ['How much salt does my salt system need?', 'Most salt cells want 3,000 to 3,500 ppm. Check the label on your cell to be sure.'],
  ['The salt cell light is on. What does it mean?', 'It usually means low salt, a dirty cell or low flow. Test salt first, then inspect the cell for scale.'],
  ['Is it OK to mix pool chemicals?', 'No. Never mix chemicals together, and add each one to the pool separately.'],
  ['How do I vacuum the pool?', 'Prime the hose, connect it to the skimmer, and move slowly so you don’t stir up debris.'],
  ['What causes black spots on the plaster?', 'Often black algae. Brush hard with a steel brush and treat with chlorine.'],
  ['How do I close my pool for winter?', 'Balance the water, lower the level below the skimmer, blow out the lines and cover the pool.'],
  ['How do I open my pool in spring?', 'Remove the cover, refill, start the pump, then test and balance before shocking.'],
  ['My pool is losing water. Is it a leak?', 'Try the bucket test: if the pool drops faster than the water in a bucket on the step, it may be a leak.'],
  ['Why is my pool foamy?', 'Foam usually comes from lotions, soaps or algaecide. Shock the pool and run the filter.'],
  ['How often should I clean the cartridge filter?', 'Hose it off when pressure rises 8 to 10 PSI above clean, and deep clean it a few times a season.'],
  ['What’s combined chlorine?', 'Chlorine that has already reacted with contaminants. Above 0.5 ppm, shock to break it down.'],
  ['Do I need algaecide?', 'Not if chlorine stays steady. It can help as a backup during hot, busy weeks.'],
  ['Can rain change my water chemistry?', 'Yes. Heavy rain dilutes chlorine and can lower pH and alkalinity, so test after a storm.'],
  ['How warm should a pool heater be set?', 'Around 78 to 82 °F suits most swimmers.'],
  ['What’s the best time to add shock?', 'In the evening, so the sun doesn’t burn off the chlorine before it works.'],
  ['My water is brown after filling. Why?', 'Usually iron or other metals in the fill water. Use a metal sequestrant before shocking.'],
  ['How do I clean the waterline?', 'Use a soft brush and a tile cleaner made for pools.'],
  ['How long does a pool pump last?', 'Usually 8 to 12 years with regular care.'],
];

// ─── The "database" ──────────────────────────────────────────────────────────

function sampleChat(id: string, messages: ChatMessage[], lastActiveMinutesAgo: number): Chat {
  return { id, title: messages[0].text, messages, updatedAt: minutesAgo(lastActiveMinutesAgo) };
}

function startingChats(): Chat[] {
  if (!SHOW_SAMPLE_CHATS) return [];
  const chats = [
    sampleChat('cloudyWater', cloudyWater, 4),
    sampleChat('greenPool', greenPool, 52),
    sampleChat('quickPh', quickPh, 185),
  ];
  if (SHOW_MANY_CHATS) {
    OLDER_CHATS.forEach(([question, answer], index) => {
      const messages: ChatMessage[] = [
        { id: `older-${index}-q`, role: 'user', text: question },
        { id: `older-${index}-a`, role: 'assistant', text: answer },
      ];
      // One chat about every day, going back a month.
      chats.push(sampleChat(`older-${index}`, messages, (index + 1) * 25 * 60));
    });
  }
  return chats;
}

let chatsTable: Chat[] = startingChats();

function toSummary(chat: Chat): ChatSummary {
  const last = chat.messages[chat.messages.length - 1];
  return {
    id: chat.id,
    title: chat.title,
    lastMessage: last ? { role: last.role, text: last.text } : null,
    updatedAt: chat.updatedAt,
  };
}

/**
 * The user's chats, newest first. `query` matches the chat's name or any message in it.
 * `limit` returns only the newest few; `total` is how many matched before the limit.
 */
export async function fetchChats({ query = '', limit }: { query?: string; limit?: number } = {}) {
  await wait(LOAD_DELAY_MS);
  const words = query.trim().toLowerCase();
  const matches = [...chatsTable]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .filter(
      (chat) =>
        !words ||
        chat.title.toLowerCase().includes(words) ||
        chat.messages.some((message) => message.text.toLowerCase().includes(words)),
    );
  return {
    chats: (limit ? matches.slice(0, limit) : matches).map(toSummary),
    total: matches.length,
  };
}

/** One chat with all its messages, or null if it doesn't exist (for example, it was deleted). */
export async function fetchChat(chatId: string): Promise<Chat | null> {
  await wait(LOAD_DELAY_MS);
  return chatsTable.find((chat) => chat.id === chatId) ?? null;
}

/** Removes a chat for good. */
export async function deleteChat(chatId: string) {
  await wait(LOAD_DELAY_MS);
  chatsTable = chatsTable.filter((chat) => chat.id !== chatId);
}

// ─── Sample answers ──────────────────────────────────────────────────────────

/** Sample answers picked by a keyword in the question. */
const SAMPLE_ANSWERS: { keywords: string[]; text: string; suggestions: string[] }[] = [
  {
    keywords: ['shock', 'choque'],
    text: [
      'Shock in the evening so the sun doesn’t burn the chlorine off:',
      '1. Test and adjust pH to 7.2 to 7.6.',
      '2. Pre-dissolve the shock in a bucket of pool water, unless the label says not to.',
      '3. Pour it slowly around the edges with the pump running.',
      '4. Run the pump overnight and test again in the morning.',
      'Swim again once free chlorine is back in your normal range.',
    ].join('\n'),
    suggestions: ['How much shock do I need?', 'Why is my water cloudy?'],
  },
  {
    keywords: ['ph'],
    text: 'Keep pH between 7.2 and 7.8, ideally 7.4 to 7.6. Low pH stings eyes and wears equipment; high pH makes chlorine weaker and can cloud the water.',
    suggestions: ['How do I raise pH?', 'How do I lower pH?'],
  },
  {
    keywords: ['algae', 'green', 'alga'],
    text: [
      'Algae grows when chlorine runs low. To get rid of it:',
      '• Brush every surface so the chlorine can reach it.',
      '• Shock the pool and run the pump 24 hours a day.',
      '• Clean the filter once the water starts to clear.',
      'Keep chlorine steady afterwards so it doesn’t come back.',
    ].join('\n'),
    suggestions: ['How do I shock my pool?', 'How often should I test?'],
  },
  {
    keywords: ['cloudy', 'turbia'],
    text: [
      'Cloudy water usually comes from one of three things:',
      '• Low chlorine, so tiny particles and bacteria build up.',
      '• High pH or alkalinity.',
      '• A filter that isn’t running long enough or needs cleaning.',
      'Test first. Your numbers tell you which one it is.',
    ].join('\n'),
    suggestions: ['How long should I run the pump?', 'Filter pressure too high?'],
  },
];

const SAMPLE_FALLBACK = {
  text: 'This is a sample answer. Real answers for your pool will appear here once PoolTonic is connected.',
  suggestions: ['Why is my water cloudy?', 'How do I shock my pool?'],
};

/**
 * Asks PoolTonic a question and saves the question and answer.
 * With no chatId, a new chat is created and named after the question.
 * Later this becomes the call to the ask-pool-tonic Supabase function.
 */
export async function askPoolTonic({ chatId, question }: { chatId: string | null; question: string }) {
  await wait(REPLY_DELAY_MS);
  if (SAMPLE_REPLY_FAILS) throw new Error('Sample reply failed');

  const lower = question.toLowerCase();
  const sample = SAMPLE_ANSWERS.find((item) => item.keywords.some((word) => lower.includes(word))) ?? SAMPLE_FALLBACK;
  const asked: ChatMessage = { id: newMessageId(), role: 'user', text: question };
  const answer: ChatMessage = { id: newMessageId(), role: 'assistant', text: sample.text, suggestions: sample.suggestions };

  const existing = chatId ? chatsTable.find((chat) => chat.id === chatId) : undefined;
  if (existing) {
    existing.messages = [...existing.messages, asked, answer];
    existing.updatedAt = Date.now();
    return { chatId: existing.id, answer };
  }

  const chat: Chat = { id: newMessageId(), title: question, messages: [asked, answer], updatedAt: Date.now() };
  chatsTable = [chat, ...chatsTable];
  return { chatId: chat.id, answer };
}
