import { learnChapterImages } from '@/constants/images';
import { colors } from '@/constants/theme';
import type { LearnProgress } from '@/data/learn';
import type { LearnChapter, LearnLocale } from '@/data/learnCurriculum';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Image, Text, TouchableOpacity, View } from 'react-native';

type ChapterRowProps = {
  chapter: LearnChapter;
  /** The chapter's number in the course (1–12). */
  number: number;
  locale: LearnLocale;
  /** The user's saved progress per lesson, used to count finished lessons. */
  lessonProgress: LearnProgress['lessons'];
  /** Thin line above the row (every row except the first). */
  showDivider: boolean;
  onPress: () => void;
};

/**
 * One chapter in the Learn tab's list: illustration, title, "Chapter 3 · 2 of 5 lessons",
 * a progress bar while it is under way, and a green check once every lesson is done.
 */
export default function ChapterRow({ chapter, number, locale, lessonProgress, showDivider, onPress }: ChapterRowProps) {
  const { t } = useTranslation();
  const total = chapter.lessons.length;
  const done = chapter.lessons.filter((lessonId) => lessonProgress[lessonId]?.complete).length;
  const complete = done === total;
  const underWay = done > 0 && !complete;

  const meta = complete
    ? t('learn.chapterMetaComplete', { number })
    : underWay
      ? t('learn.chapterMetaProgress', { number, done, total })
      : t('learn.chapterMeta', { number, count: total });

  return (
    <TouchableOpacity
      className={`min-h-[76px] flex-row items-center gap-3.5 py-3 ${showDivider ? 'border-t border-border-default' : ''}`}
      activeOpacity={0.78}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${chapter.title[locale]}, ${meta}`}
    >
      <View className="h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-surface-soft-aqua">
        {/* Decoration only: the title next to it is what screen readers read. */}
        <Image
          source={learnChapterImages[chapter.id]}
          className="h-[44px] w-[44px]"
          resizeMode="contain"
          accessible={false}
        />
      </View>

      <View className="min-w-0 flex-1 gap-1">
        <Text className="text-body-lg font-jakarta-bold leading-[21px] text-brand-navy" numberOfLines={2}>
          {chapter.title[locale]}
        </Text>
        <Text className={`text-small font-jakarta-semibold ${complete ? 'text-success-text' : 'text-sub'}`}>
          {meta}
        </Text>
        {underWay ? (
          <View className="mt-1 h-1.5 overflow-hidden rounded-full bg-border-default">
            <View className="h-full rounded-full bg-brand-blue" style={{ width: `${(done / total) * 100}%` }} />
          </View>
        ) : null}
      </View>

      {complete ? (
        <View className="h-7 w-7 items-center justify-center rounded-full bg-success">
          <Ionicons name="checkmark" size={17} color={colors.surface.white} />
        </View>
      ) : (
        <Ionicons name="chevron-forward" size={20} color={colors.text.sub} />
      )}
    </TouchableOpacity>
  );
}
