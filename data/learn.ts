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

/**
 * Turns the app language ('en' or 'es' from i18n) into the language key
 * used inside the lesson content ('en' or 'es-ES').
 *
 * Usage: lesson.title[contentLocale(i18n.language)]
 */
export function contentLocale(language: string): LearnLocale {
  return language.startsWith('es') ? 'es-ES' : 'en';
}
