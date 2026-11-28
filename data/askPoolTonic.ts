import { HAVE_RESULTS_FIELDS } from '@/data/chooseTestMethod';
import { getIdealStatusRange, getReadingStatus, type ReadingStatus } from '@/data/readingBands';
import type { Pool, PoolType } from '@/lib/types';
import type { LatestReading } from '@/providers/TestStripProvider';
import type { Ionicons } from '@expo/vector-icons';

/**
 * Ask PoolTonic: types and small helpers for the chat screen.
 * The sample chats used while the screen is being built live in askPoolTonicMock.ts.
 */

/** Longest question the user can type. */
export const MAX_QUESTION_LENGTH = 500;

/** One message in the chat. */
export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  /** Follow-up questions shown as chips under an answer. */
  suggestions?: string[];
  /** True when a question could not be sent. Shows "Not sent · Try again" under it. */
  failed?: boolean;
};

/** One conversation. The user can have several chats while the app is open. */
export type Chat = {
  id: string;
  /** The first question, used as the chat's name in "Your chats". */
  title: string;
  messages: ChatMessage[];
  /** When the last message was added (milliseconds). The newest chat is listed first. */
  updatedAt: number;
};

/** A unique enough id for a chat or a message in this session. */
export function newMessageId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

type IconName = keyof typeof Ionicons.glyphMap;

/** Starter questions on a new chat. Text lives in translations under ask.starters. */
export const STARTERS: { key: 'cloudy' | 'shock' | 'algae' | 'ph'; icon: IconName }[] = [
  { key: 'cloudy', icon: 'water-outline' },
  { key: 'shock', icon: 'flash-outline' },
  { key: 'algae', icon: 'leaf-outline' },
  { key: 'ph', icon: 'flask-outline' },
];

/**
 * An answer split into lines the screen can style:
 * "• text" or "- text" is a bullet, "1. text" is a numbered step, anything else is a paragraph.
 */
export type AnswerBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'bullet'; text: string }
  | { type: 'step'; number: string; text: string };

export function answerBlocks(text: string): AnswerBlock[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line): AnswerBlock => {
      const bullet = line.match(/^[•*-]\s+(.*)$/);
      if (bullet) return { type: 'bullet', text: bullet[1] };
      const step = line.match(/^(\d+)[.)]\s+(.*)$/);
      if (step) return { type: 'step', number: step[1], text: step[2] };
      return { type: 'paragraph', text: line };
    });
}

/** The pool's volume in the unit the user measured it in, or null if unknown. */
export function poolVolume(pool: Pool): { value: number; unit: 'gallons' | 'liters' } | null {
  const metric = pool.measurement_unit === 'metric';
  const raw = metric ? (pool.volume_liters ?? pool.gallons) : (pool.volume_us_gallons ?? pool.gallons);
  if (typeof raw !== 'number' || raw <= 0) return null;
  return { value: Math.round(raw), unit: metric ? 'liters' : 'gallons' };
}

/** Translation key for the pool's sanitizer. "Other" (the user wasn't sure) shows nothing. */
export const POOL_TYPE_LABEL: Record<PoolType, string | null> = {
  Chlorine: 'pool_basics_type_chlorine',
  Saltwater: 'pool_basics_type_saltwater',
  Bromine: 'pool_basics_type_bromine',
  Other: null,
};

/** One reading from the latest test, e.g. FC 3.2, with how it compares to the ideal range. */
export type ReadingChip = {
  testName: string;
  abbreviation: string;
  value: string;
  status: ReadingStatus;
};

/** Every reading in the latest test, in the same order as the Readings tab. */
export function readingChips(latestReading: LatestReading | null, pool: Pool | null): ReadingChip[] {
  if (!latestReading) return [];
  const ranges = getIdealStatusRange(latestReading.selections, pool);
  return HAVE_RESULTS_FIELDS.flatMap((field) => {
    const value = latestReading.selections[field.testName];
    if (value == null) return [];
    return [
      {
        testName: field.testName,
        abbreviation: field.abbreviation,
        value,
        status: getReadingStatus(field.testName, value, ranges[field.testName] ?? null),
      },
    ];
  });
}

/** Dot colour next to a reading: green when ideal, amber when off, red when far off. */
export const READING_DOT: Record<ReadingStatus, string> = {
  very_low: 'bg-error',
  low: 'bg-warning',
  ideal: 'bg-success',
  high: 'bg-warning',
  very_high: 'bg-error',
};
