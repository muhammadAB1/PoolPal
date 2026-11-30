import { chapters, lessons, type LearnChapter, type LearnLesson, type LearnLocale } from '@/data/learnCurriculum';

/** Every lesson has exactly 4 cards. */
export const LESSON_CARD_COUNT = 4;

/** Find a chapter by its code, e.g. chapterById.get('C03'). */
export const chapterById = new Map<string, LearnChapter>(
  chapters.map((chapter) => [chapter.id, chapter]),
);

/** Find a lesson by its code, e.g. lessonById.get('L10'). */
export const lessonById = new Map<string, LearnLesson>(
  lessons.map((lesson) => [lesson.id, lesson]),
);

/** A chapter's number in the course (1–12), e.g. chapterNumberById.get('C03') → 3. */
export const chapterNumberById = new Map<string, number>(
  chapters.map((chapter, index) => [chapter.id, index + 1]),
);

/**
 * The Learn tab groups the 12 chapters into 4 stages, from the basics to confidence.
 * `id` matches the translation keys under learn.stages.*
 */
export type LearnStage = {
  id: 'start' | 'fix' | 'equipment' | 'seasons';
  icon: 'flag-outline' | 'search-outline' | 'settings-outline' | 'sunny-outline';
  chapterIds: string[];
};

export const LEARN_STAGES: LearnStage[] = [
  { id: 'start', icon: 'flag-outline', chapterIds: ['C01', 'C02', 'C03', 'C04'] },
  { id: 'fix', icon: 'search-outline', chapterIds: ['C05', 'C06', 'C07'] },
  { id: 'equipment', icon: 'settings-outline', chapterIds: ['C08', 'C09'] },
  { id: 'seasons', icon: 'sunny-outline', chapterIds: ['C10', 'C11', 'C12'] },
];

/**
 * Turns the app language ('en' or 'es' from i18n) into the language key
 * used inside the lesson content ('en' or 'es-ES').
 *
 * Usage: lesson.title[contentLocale(i18n.language)]
 */
export function contentLocale(language: string): LearnLocale {
  return language.startsWith('es') ? 'es-ES' : 'en';
}

// ─── Progress ────────────────────────────────────────────────────────────────
// These helpers only work out the new progress. They never save anything;
// saving to the phone happens in the progress hook.

/** Where the user is in one lesson. `index` counts from 0, so 1 means card 2. */
export type LessonProgress = {
  index: number;
  complete: boolean;
  /** When the lesson was last opened on this phone (Date.now()). */
  openedAt?: number;
};

/** Everything we remember about the user's learning. */
export type LearnProgress = {
  /** Keyed by lesson code, e.g. lessons.L02 */
  lessons: Record<string, LessonProgress>;
  /** Bookmarked lesson codes, newest first. */
  saved: string[];
};

/** A brand-new user: nothing done, nothing saved. */
export const emptyProgress: LearnProgress = { lessons: {}, saved: [] };

function isLessonId(value: unknown): value is string {
  return typeof value === 'string' && lessonById.has(value);
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Keeps a card index between 0 and 3. */
function clampCard(index: number) {
  return Math.max(0, Math.min(LESSON_CARD_COUNT - 1, index));
}

/**
 * Reads saved progress text back from the phone.
 * Anything broken or unknown (bad text, old lesson codes, card 9) is thrown away,
 * so the app never crashes on bad saved data.
 */
export function parseProgress(raw: string | null): LearnProgress {
  if (!raw) return emptyProgress;

  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return emptyProgress;
  }
  if (!isObject(value)) return emptyProgress;

  const lessons: LearnProgress['lessons'] = {};
  if (isObject(value.lessons)) {
    for (const [lessonId, lesson] of Object.entries(value.lessons)) {
      if (!isLessonId(lessonId) || !isObject(lesson)) continue;
      const index = typeof lesson.index === 'number' && Number.isInteger(lesson.index) ? clampCard(lesson.index) : 0;
      const openedAt = typeof lesson.openedAt === 'number' ? lesson.openedAt : undefined;
      lessons[lessonId] = { index, complete: lesson.complete === true, openedAt };
    }
  }

  const saved = Array.isArray(value.saved) ? [...new Set(value.saved.filter(isLessonId))] : [];

  return { lessons, saved };
}

/**
 * Puts the database's progress together with the progress saved on this phone.
 * - Finished: finished in either place (a finished lesson never becomes unfinished).
 * - Bookmarks: the database decides, so a bookmark removed on another phone stays removed.
 * - Card position: only the phone knows it.
 */
export function mergeProgress(local: LearnProgress, fromDb: { completed: string[]; saved: string[] }): LearnProgress {
  const lessons: LearnProgress['lessons'] = { ...local.lessons };
  for (const lessonId of fromDb.completed.filter(isLessonId)) {
    lessons[lessonId] = { index: lessons[lessonId]?.index ?? 0, complete: true };
  }

  return { ...local, lessons, saved: fromDb.saved.filter(isLessonId) };
}

/**
 * "The user is now on this card of this lesson."
 * Pass finish = true after the last card to mark the lesson complete.
 * A lesson that was already complete stays complete.
 */
export function recordCard(current: LearnProgress, lessonId: string, index: number, finish = false): LearnProgress {
  if (!lessonById.has(lessonId)) return current;
  const wasComplete = current.lessons[lessonId]?.complete ?? false;

  return {
    ...current,
    lessons: {
      ...current.lessons,
      [lessonId]: { index: clampCard(index), complete: finish || wasComplete, openedAt: Date.now() },
    },
  };
}

/** The lesson opened most recently on this phone (newest openedAt). */
function lastOpened(current: LearnProgress): LearnLesson | undefined {
  const openedAt = (lessonId: string) => current.lessons[lessonId].openedAt ?? 0;
  const lastId = Object.keys(current.lessons).sort((a, b) => openedAt(b) - openedAt(a))[0];
  return lastId && openedAt(lastId) ? lessonById.get(lastId) : undefined;
}

/** Bookmarks a lesson, or removes the bookmark if it is already saved. */
export function toggleSaved(current: LearnProgress, lessonId: string): LearnProgress {
  const isSaved = current.saved.includes(lessonId);

  return {
    ...current,
    saved: isSaved ? current.saved.filter((id) => id !== lessonId) : [lessonId, ...current.saved],
  };
}

/**
 * Picks the lesson for the "Up next" panel:
 * 1. the last lesson, if it is not finished
 * 2. otherwise the next unfinished lesson in the same chapter
 * 3. otherwise the first unfinished lesson in the whole course
 * Returns undefined when every lesson is finished.
 */
export function recommendedLesson(current: LearnProgress): LearnLesson | undefined {
  const isDone = (lessonId: string) => current.lessons[lessonId]?.complete === true;
  const last = lastOpened(current);

  if (last && !isDone(last.id)) return last;

  if (last) {
    const chapterLessons = chapterById.get(last.chapterId)?.lessons ?? [];
    const laterInChapter = chapterLessons.slice(chapterLessons.indexOf(last.id) + 1);
    const nextId = laterInChapter.find((lessonId) => !isDone(lessonId));
    if (nextId) return lessonById.get(nextId);
  }

  return lessons.find((lesson) => !isDone(lesson.id));
}

/**
 * The lesson the chapter screen's main button opens:
 * the last lesson you opened, if it is in this chapter and unfinished,
 * otherwise the chapter's first unfinished lesson.
 * Returns undefined when every lesson in the chapter is finished.
 */
export function chapterNextLesson(current: LearnProgress, chapter: LearnChapter): LearnLesson | undefined {
  const isDone = (lessonId: string) => current.lessons[lessonId]?.complete === true;
  const last = lastOpened(current);

  if (last && last.chapterId === chapter.id && !isDone(last.id)) return last;

  const nextId = chapter.lessons.find((lessonId) => !isDone(lessonId));
  return nextId ? lessonById.get(nextId) : undefined;
}

// ─── Search ──────────────────────────────────────────────────────────────────

/**
 * Lowercases text and removes accents so words compare easily.
 * Example: normalizeText('Análisis') → 'analisis'
 */
export function normalizeText(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/**
 * True when every typed word appears somewhere in the lesson: its title,
 * description, chapter title, or the text of its cards. Word order does not matter.
 * Example: matchesLesson(lesson, 'en', 'green water')
 */
export function matchesLesson(lesson: LearnLesson, locale: LearnLocale, query: string): boolean {
  const words = normalizeText(query).trim().split(/\s+/).filter(Boolean);
  const chapterTitle = chapterById.get(lesson.chapterId)?.title[locale] ?? '';
  const cardText = lesson.cards[locale].map((card) => card.title + ' ' + card.body);

  const lessonText = normalizeText(
    [lesson.title[locale], lesson.description[locale], chapterTitle, ...cardText].join(' '),
  );

  return words.every((word) => lessonText.includes(word));
}

// ─── Quiz ────────────────────────────────────────────────────────────────────

export type LessonQuiz = {
  /** 3 card titles to choose from. */
  options: string[];
  /** Position of the right option, counting from 0. */
  answer: number;
  /** Shown when the user picks the right option. */
  explanation: string;
};

/**
 * Builds the optional one-question quiz shown after a lesson:
 * "Which idea was covered in this lesson?"
 *
 * - Right answer: the title of one of this lesson's cards.
 * - 2 wrong answers: first-card titles from lessons in other chapters.
 * - The lesson number decides which card, which wrong answers and where the
 *   right answer sits, so the same lesson always gets the same quiz.
 */
export function makeQuiz(lesson: LearnLesson, locale: LearnLocale): LessonQuiz {
  const lessonNumber = Number(lesson.id.slice(1)); // 'L10' → 10
  const cards = lesson.cards[locale];
  const answerCard = cards[lessonNumber % LESSON_CARD_COUNT];

  // Wrong answers: one title per lesson from other chapters, no duplicates,
  // and never a title that also appears in this lesson.
  const ownTitles = new Set(cards.map((card) => normalizeText(card.title)));
  const wrongTitles = new Map<string, string>();
  for (const other of lessons) {
    if (other.chapterId === lesson.chapterId) continue;
    const title = other.cards[locale][0].title;
    const key = normalizeText(title);
    if (!ownTitles.has(key) && !wrongTitles.has(key)) wrongTitles.set(key, title);
  }

  const start = lessonNumber % 25;
  const options = [...wrongTitles.values()].slice(start, start + 2);
  const answer = lessonNumber % 3;
  options.splice(answer, 0, answerCard.title);

  return { options, answer, explanation: answerCard.body };
}
