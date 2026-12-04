import { getReadingsThatNeedTreatment, stepsForActiveCase } from '@/app/(treatment)/reading/_data';
import {
  HAVE_RESULTS_FIELDS,
  mainFieldsFor,
  poolTypeToResultSanitizer,
  readingUnit,
  testReadingRowToSelections,
} from '@/data/chooseTestMethod';
import {
  getIdealStatusRange,
  getReadingStatus,
  type IdealRange,
  type OverallStatus,
  type ReadingStatus,
  type SwimmingStatus,
} from '@/data/readingBands';
import { isHotTubPool } from '@/lib/pool';
import type { Pool, PoolType, TestReadingRow } from '@/lib/types';
import type { LatestReading } from '@/providers/TestStripProvider';
import type { Ionicons } from '@expo/vector-icons';

/**
 * Ask PoolTonic: types and small helpers for the chat screen.
 * Loading, saving and asking live in askPoolTonicChats.ts.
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
  /** Shop products (ids from data/shop.ts) that help with this answer. */
  productIds?: string[];
  /** True when a question could not be sent. Shows "Not sent · Try again" under it. */
  failed?: boolean;
};

/** One conversation with all its messages. */
export type Chat = {
  id: string;
  /** The first question, used as the chat's name in "Your chats". */
  title: string;
  messages: ChatMessage[];
  /** When the last message was added (milliseconds). The newest chat is listed first. */
  updatedAt: number;
};

/** What a chat list row needs: the chat's name, its latest message and when it changed. */
export type ChatSummary = {
  id: string;
  title: string;
  lastMessage: { role: ChatMessage['role']; text: string } | null;
  updatedAt: number;
};

/** The chat id in the link for a chat that doesn't exist yet: /chat/new?question=... */
export const NEW_CHAT_ID = 'new';

/** How many chats the Ask home screen lists before "See all". */
export const RECENT_CHATS_ON_HOME = 3;

/** Groups for the full chat list, newest first. Text lives in translations under ask.sections. */
export type ChatSectionKey = 'today' | 'yesterday' | 'thisWeek' | 'older';

const DAY_MS = 86_400_000;

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function sectionFor(updatedAt: number, now: Date): ChatSectionKey {
  const today = startOfDay(now);
  if (updatedAt >= today) return 'today';
  if (updatedAt >= today - DAY_MS) return 'yesterday';
  if (updatedAt >= today - 6 * DAY_MS) return 'thisWeek';
  return 'older';
}

/** Splits chats (already newest first) into Today, Yesterday, This week and Older. Empty groups are left out. */
export function chatSections(chats: ChatSummary[], now = new Date()) {
  const keys: ChatSectionKey[] = ['today', 'yesterday', 'thisWeek', 'older'];
  return keys
    .map((key) => ({ key, data: chats.filter((chat) => sectionFor(chat.updatedAt, now) === key) }))
    .filter((section) => section.data.length > 0);
}

/** "2:41 PM" for today, "Tue" for this week, "Nov 12" before that. */
export function chatTimeLabel(updatedAt: number, locale: string, now = new Date()) {
  const date = new Date(updatedAt);
  const section = sectionFor(updatedAt, now);
  if (section === 'today') return date.toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' });
  if (section === 'yesterday' || section === 'thisWeek') return date.toLocaleDateString(locale, { weekday: 'short' });
  return date.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
}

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

/**
 * What the app already worked out about the water, sent with each question so PoolTonic
 * sees the same ranges, statuses and treatment plan as the Readings tab.
 */
export type AskContext = {
  /** The main tests for this pool's sanitizer, e.g. no bromine for a chlorine pool. */
  testsForThisPool: string[];
  reading: {
    testedAt: string | null;
    poolStatus: OverallStatus | null;
    swimmingStatus: SwimmingStatus | null;
    tests: { test: string; value: string; unit: string; status: ReadingStatus; ideal: IdealRange | null }[];
  } | null;
  /** The reading the treatment plan fixes first, its steps, and what waits until after. */
  treatment: { test: string; value: string; message: string; steps: string[]; later: string[] } | null;
  /** Up to 10 readings before the latest, newest first, so PoolTonic can spot a trend. */
  earlierReadings: { testedAt: string | null; poolStatus: OverallStatus | null; tests: string }[];
};

/** How many earlier readings go with each question. Enough to see a trend, and keeps the prompt small. */
const EARLIER_READINGS = 10;

export function askContext(
  pool: Pool | null,
  latestReading: LatestReading | null,
  allReadings: TestReadingRow[],
): AskContext {
  const sanitizer = poolTypeToResultSanitizer(pool?.pool_type);
  const testsForThisPool = mainFieldsFor(sanitizer, isHotTubPool(pool) ? 'standalone_spa' : 'pool').map(
    (field) => field.testName,
  );

  // allReadings is newest first, and the first one is the latest reading.
  const earlierReadings = allReadings.slice(1, EARLIER_READINGS + 1).map((row) => {
    const selections = testReadingRowToSelections(row);
    const tests = HAVE_RESULTS_FIELDS.flatMap((field) => {
      const value = selections[field.testName];
      if (value == null) return [];
      const unit = readingUnit(field.unitKey);
      return [`${field.testName} ${value}${unit ? ` ${unit}` : ''}`];
    }).join(', ');
    return { testedAt: row.created_at ?? null, poolStatus: row.pool_status ?? null, tests };
  });

  if (!latestReading) return { testsForThisPool, reading: null, treatment: null, earlierReadings };

  // Same steps as the Readings tab and the treatment plan screen.
  const ranges = getIdealStatusRange(latestReading.selections, pool);
  const tests = HAVE_RESULTS_FIELDS.flatMap((field) => {
    const value = latestReading.selections[field.testName];
    if (value == null) return [];
    const ideal = ranges[field.testName] ?? null;
    return [
      {
        test: field.testName,
        value,
        unit: readingUnit(field.unitKey),
        status: getReadingStatus(field.testName, value, ideal),
        ideal,
      },
    ];
  });

  const statuses = Object.fromEntries(tests.map((test) => [test.test, test.status]));
  const alerts = getReadingsThatNeedTreatment(latestReading, statuses);
  const first = alerts.find((alert) => alert.actionable);

  return {
    testsForThisPool,
    reading: {
      testedAt: latestReading.createdAt,
      poolStatus: latestReading.poolStatus,
      swimmingStatus: latestReading.swimmingStatus,
      tests,
    },
    treatment: first
      ? {
          test: first.testName,
          value: first.value,
          message: first.message,
          steps: stepsForActiveCase(alerts).map((step) =>
            [step.title, step.body, ...(step.substeps ?? [])].filter(Boolean).join(' '),
          ),
          later: alerts.filter((alert) => alert !== first).map((alert) => alert.testName),
        }
      : null,
    earlierReadings,
  };
}

/** Dot colour next to a reading: green when ideal, amber when off, red when far off. */
export const READING_DOT: Record<ReadingStatus, string> = {
  very_low: 'bg-error',
  low: 'bg-warning',
  ideal: 'bg-success',
  high: 'bg-warning',
  very_high: 'bg-error',
};
