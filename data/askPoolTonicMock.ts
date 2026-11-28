import { newMessageId, type Chat, type ChatMessage } from '@/data/askPoolTonic';

/**
 * SAMPLE DATA for building the Ask PoolTonic screens before the Supabase function exists.
 * Delete this file once real answers are connected.
 */

type SampleChatId = 'cloudyWater' | 'greenPool' | 'quickPh';

/** Start each session with the 3 sample chats in "Your chats". Set to false to see what a new user sees. */
export const SHOW_SAMPLE_CHATS: boolean = true;

/** Set to true to see the "Not sent · Try again" state on every question. */
export const SAMPLE_REPLY_FAILS: boolean = false;

/** How long the fake reply "thinks" before answering. */
const SAMPLE_REPLY_DELAY_MS = 1600;

/** Three sample chats with 4 messages each: one from a typical day, one long, one short. */
const SAMPLE_CHATS: Record<SampleChatId, ChatMessage[]> = {
  cloudyWater: [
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
    {
      id: 'cloudy-3',
      role: 'user',
      text: 'How long should I run the pump?',
    },
    {
      id: 'cloudy-4',
      role: 'assistant',
      text: 'Run it around the clock until the water is clear again, usually 1 to 3 days. After that, 8 to 12 hours a day is enough for most pools.',
      suggestions: ['How do I shock my pool?', 'Filter pressure too high?'],
    },
  ],

  greenPool: [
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
    {
      id: 'green-3',
      role: 'user',
      text: 'Is it safe to swim once it turns blue?',
    },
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
  ],

  quickPh: [
    { id: 'ph-1', role: 'user', text: 'What’s a normal pH?' },
    {
      id: 'ph-2',
      role: 'assistant',
      text: 'Between 7.2 and 7.8. Aim for 7.4 to 7.6 for the most comfortable swims.',
    },
    { id: 'ph-3', role: 'user', text: 'Thanks!' },
    {
      id: 'ph-4',
      role: 'assistant',
      text: 'Anytime! Test it once or twice a week to keep it steady.',
      suggestions: ['How do I raise pH?', 'How do I lower pH?'],
    },
  ],
};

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

/** Pretends to ask PoolTonic: waits a moment, then answers with a sample (or fails, if switched on). */
export function sampleReply(question: string): Promise<ChatMessage> {
  const lower = question.toLowerCase();
  const answer = SAMPLE_ANSWERS.find((sample) => sample.keywords.some((word) => lower.includes(word))) ?? SAMPLE_FALLBACK;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (SAMPLE_REPLY_FAILS) {
        reject(new Error('Sample reply failed'));
        return;
      }
      resolve({ id: newMessageId(), role: 'assistant', text: answer.text, suggestions: answer.suggestions });
    }, SAMPLE_REPLY_DELAY_MS);
  });
}

/** The chats a session starts with: the 3 samples, last active a few minutes to a few hours ago. */
export function sampleChats(): Chat[] {
  if (!SHOW_SAMPLE_CHATS) return [];

  const minutesAgo = (minutes: number) => Date.now() - minutes * 60_000;
  const chat = (id: SampleChatId, lastActiveMinutesAgo: number): Chat => ({
    id,
    title: SAMPLE_CHATS[id][0].text,
    messages: SAMPLE_CHATS[id],
    updatedAt: minutesAgo(lastActiveMinutesAgo),
  });

  return [chat('cloudyWater', 4), chat('greenPool', 52), chat('quickPh', 185),];
}
