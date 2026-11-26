import BookmarkButton from '@/components/learn/BookmarkButton';
import { LESSON_CARD_COUNT, type LessonProgress } from '@/data/learn';
import type { LearnLesson, LearnLocale } from '@/data/learnCurriculum';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

type LessonRowProps = {
  lesson: LearnLesson;
  locale: LearnLocale;
  /** The user's progress in this lesson, if they have opened it. */
  lessonProgress?: LessonProgress;
  /** Thin line above the row (every row except the first). */
  showDivider: boolean;
  /** True when the lesson is bookmarked. */
  saved: boolean;
  onPress: () => void;
  onToggleSaved: () => void;
};

/**
 * One lesson in a list: title, description, "4 cards · In progress", a chevron
 * and a bookmark button on the right.
 * Used on the chapter screen and, later, in the library's Saved / Completed / search lists.
 */
export default function LessonRow({
  lesson,
  locale,
  lessonProgress,
  showDivider,
  saved,
  onPress,
  onToggleSaved,
}: LessonRowProps) {
  const { t } = useTranslation();

  const cards = t('learn.cardCount', { count: LESSON_CARD_COUNT });
  const status = lessonProgress ? t(lessonProgress.complete ? 'learn.complete' : 'learn.inProgress') : '';

  return (
    <View className={`flex-row items-center gap-[5px] ${showDivider ? 'border-t border-[#D9E7EB]' : ''}`}>
      <TouchableOpacity
        className="min-h-[52px] flex-1 flex-row items-center gap-[7px] py-[11px]"
        activeOpacity={0.78}
        onPress={onPress}
        accessibilityRole="button"
      >
        <View className="flex-1 gap-1">
          <Text className="text-[16px] font-bold text-[#19323E]">{lesson.title[locale]}</Text>
          <Text className="text-[14px] leading-[21px] text-[#48636E]">{lesson.description[locale]}</Text>
          <Text className="text-[13px] leading-[19px] text-[#48636E]">{status ? `${cards} · ${status}` : cards}</Text>
        </View>
        <Text accessible={false} className="px-[3px] text-[21px] text-[#285C66]">
          ›
        </Text>
      </TouchableOpacity>
      <BookmarkButton saved={saved} label={t(saved ? 'learn.unsave' : 'learn.save')} onPress={onToggleSaved} />
    </View>
  );
}
