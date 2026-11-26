import ChapterArt from '@/components/learn/ChapterArt';
import type { LearnProgress } from '@/data/learn';
import type { LearnChapter, LearnLocale } from '@/data/learnCurriculum';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

type ChapterCardProps = {
  chapter: LearnChapter;
  /** Shown as "Chapter N" (1–12). */
  number: number;
  locale: LearnLocale;
  /** The user's saved progress per lesson, used to count finished lessons. */
  lessonProgress: LearnProgress['lessons'];
  /** True when the "Up next" lesson is in this chapter. */
  isNext: boolean;
  onPress: () => void;
};

/**
 * One chapter tile in the Learn library grid: icon, "Chapter N", title,
 * description, lesson count and an arrow (or ✓ when every lesson is done).
 */
export default function ChapterCard({ chapter, number, locale, lessonProgress, isNext, onPress }: ChapterCardProps) {
  const { t } = useTranslation();
  const total = chapter.lessons.length;
  const done = chapter.lessons.filter((lessonId) => lessonProgress[lessonId]?.complete).length;

  const accessibilityLabel = [
    chapter.title[locale],
    chapter.description[locale],
    isNext ? t('learn.upNext') : '',
    done ? t('learn.lessonsCompletedCount', { done, total }) : '',
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <TouchableOpacity
      className={`flex-1 gap-2 rounded-2xl border p-[14px] ${
        isNext ? 'border-[#B0CECC] bg-[#FAFDFC]' : 'border-[#D9E7EB] bg-white'
      }`}
      activeOpacity={0.78}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
    >
      <View className="flex-row items-start justify-between gap-[9px]">
        <ChapterArt chapterId={chapter.id} />
        <View className="shrink items-end gap-[2px]">
          <Text className="text-[13px] leading-[19px] text-[#48636E]">{t('learn.chapterNumber', { number })}</Text>
          {isNext ? (
            <Text className="self-end overflow-hidden rounded-xl bg-[#E7F2EE] px-2 py-1 text-right text-[12px] font-bold text-[#355D55]">
              {t('learn.upNext')}
            </Text>
          ) : null}
        </View>
      </View>

      <Text className="text-[18px] font-extrabold tracking-[-0.2px] text-[#19323E]">{chapter.title[locale]}</Text>
      <Text className="grow text-[14px] leading-[21px] text-[#48636E]">{chapter.description[locale]}</Text>

      <View className="flex-row items-center gap-2">
        <Text className="flex-1 text-[13px] leading-[19px] text-[#48636E]">
          {done ? t('learn.lessonCountDone', { done, total }) : t('learn.lessonCount', { count: total })}
        </Text>
        <Text
          accessible={false}
          className="h-[30px] w-[30px] overflow-hidden rounded-[15px] bg-[#EFF6F7] text-center text-[17px] font-bold leading-[30px] text-[#285C66]"
          // Android-only prop, so it is an inline style.
          style={{ textAlignVertical: 'center' }}
        >
          {done === total ? '✓' : '→'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
