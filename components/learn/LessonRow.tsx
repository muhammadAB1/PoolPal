import BookmarkButton from '@/components/learn/BookmarkButton';
import { learnChapterImages } from '@/constants/images';
import { chapterById, chapterNumberById, LESSON_CARD_COUNT, type LessonProgress } from '@/data/learn';
import type { LearnLesson, LearnLocale } from '@/data/learnCurriculum';
import { useTranslation } from 'react-i18next';
import { Image, Text, TouchableOpacity, View } from 'react-native';

type LessonRowProps = {
  lesson: LearnLesson;
  locale: LearnLocale;
  /** The user's progress in this lesson, if they have opened it. */
  lessonProgress?: LessonProgress;
  /** Thin line above the row (every row except the first). */
  showDivider: boolean;
  /** True when the lesson is bookmarked. */
  saved: boolean;
  /**
   * Lists that mix chapters (Saved, search results) set this: the row starts with the chapter's
   * picture and says "Chapter 3 · …". Lists inside one chapter leave it off: the row starts with
   * the lesson's number, which turns into a green check once the lesson is done.
   */
  showChapter?: boolean;
  /** Saved tab only: the bookmark was just removed, so the row stays greyed out until the tab is left. */
  removed?: boolean;
  onPress: () => void;
  onToggleSaved: () => void;
};

/**
 * One lesson in a list: a picture or numbered circle, the title, where you are
 * ("Card 2 of 4", "4 short cards", "Complete") and a bookmark button.
 * Used by the Learn tab's Saved / Completed / search lists and the chapter screen.
 */
export default function LessonRow({
  lesson,
  locale,
  lessonProgress,
  showDivider,
  saved,
  showChapter = false,
  removed = false,
  onPress,
  onToggleSaved,
}: LessonRowProps) {
  const { t } = useTranslation();
  const complete = lessonProgress?.complete ?? false;
  // The lesson's number inside its chapter (1, 2, 3…), shown in the circle.
  const position = (chapterById.get(lesson.chapterId)?.lessons.indexOf(lesson.id) ?? 0) + 1;

  const status = complete
    ? t('learn.complete')
    : lessonProgress
      ? t('learn.lessonMetaCard', { current: lessonProgress.index + 1, total: LESSON_CARD_COUNT })
      : t('learn.lessonMetaNew');
  const meta = removed
    ? t('learn.removedFromSaved')
    : showChapter
      ? t('learn.withChapter', { number: chapterNumberById.get(lesson.chapterId) ?? 1, status })
      : status;

  return (
    <View className={`flex-row items-center gap-2 ${showDivider ? 'border-t border-border-default' : ''}`}>
      <TouchableOpacity
        className={`flex-1 flex-row items-center gap-3.5 py-3 ${showChapter ? 'min-h-[72px]' : 'min-h-[60px]'}`}
        activeOpacity={0.78}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${lesson.title[locale]}, ${meta}`}
      >
        {showChapter ? (
          <View
            className={`h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-surface-soft-aqua ${
              removed ? 'opacity-50' : ''
            }`}
          >
            {/* Decoration only: the title next to it is what screen readers read. */}
            <Image
              source={learnChapterImages[lesson.chapterId]}
              className="h-10 w-10"
              resizeMode="contain"
              accessible={false}
            />
          </View>
        ) : (
          // The lesson's number in its chapter. Same look for every lesson; progress is shown on the right.
          <View className="h-7 w-7 items-center justify-center rounded-full bg-surface-soft-aqua">
            <Text className="text-tiny font-jakarta-extrabold text-brand-navy">{position}</Text>
          </View>
        )}

        <View className="min-w-0 flex-1 gap-1">
          <Text
            className={`text-body-lg font-jakarta-bold leading-[21px] text-brand-navy ${removed ? 'opacity-50' : ''}`}
            numberOfLines={2}
          >
            {lesson.title[locale]}
          </Text>
          <Text className={`text-small font-jakarta-semibold ${complete && !removed ? 'text-success-text' : 'text-sub'}`}>
            {meta}
          </Text>
          {/* An unfinished lesson: one short bar per card, filled up to the card you're on
              (all empty before you start). Drawing only: the text above says the same for screen readers. */}
          {!complete && !removed ? (
            <View
              className="mt-1 flex-row gap-1"
              importantForAccessibility="no-hide-descendants"
              accessibilityElementsHidden
            >
              {Array.from({ length: LESSON_CARD_COUNT }, (_, index) => (
                <View
                  key={index}
                  className={`h-1.5 flex-1 rounded-full ${
                    lessonProgress && index <= lessonProgress.index ? 'bg-brand-blue' : 'bg-border-default'
                  }`}
                />
              ))}
            </View>
          ) : null}
        </View>
      </TouchableOpacity>

      <BookmarkButton saved={saved} label={t(saved ? 'learn.unsave' : 'learn.save')} onPress={onToggleSaved} />
    </View>
  );
}
