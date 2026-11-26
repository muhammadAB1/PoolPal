import ChapterCard from '@/components/learn/ChapterCard';
import LearnPage from '@/components/learn/LearnPage';
import ScreenTitle from '@/components/learn/ScreenTitle';
import { contentLocale, LESSON_CARD_COUNT, recommendedLesson } from '@/data/learn';
import { chapters, lessons } from '@/data/learnCurriculum';
import { useLearn } from '@/providers/LearnProvider';
import { useRouter, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, useWindowDimensions, View } from 'react-native';

/**
 * Learn tab: the Learning library (main Learn screen).
 * Chapter, lesson and lesson-complete screens live in the (learn) route group.
 */
export default function LearnScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { progress } = useLearn();
  const locale = contentLocale(i18n.language);
  const nextLesson = recommendedLesson(progress);

  // 1 column on phones, 2 on small tablets, 3 on large screens.
  // Large text settings count as a narrower screen.
  const { width, fontScale } = useWindowDimensions();
  const usableWidth = width / Math.max(1, fontScale);
  const columns = usableWidth >= 940 ? 3 : usableWidth >= 560 ? 2 : 1;
  const rowCount = Math.ceil(chapters.length / columns);

  return (
    <LearnPage inTabs>
      <ScreenTitle title={t('learn.library')} description={t('learn.intro')} />
      <Text className="text-[13px] font-semibold text-[#48636E]">
        {t('learn.catalog', {
          chapters: chapters.length,
          lessons: lessons.length,
          cards: lessons.length * LESSON_CARD_COUNT,
        })}
      </Text>

      {/* Chapter grid */}
      {Array.from({ length: rowCount }, (_, row) => (
        <View key={row} className="flex-row items-stretch gap-[11px]">
          {chapters.slice(row * columns, (row + 1) * columns).map((chapter, index) => (
            <View key={chapter.id} className="min-w-0 flex-1">
              <ChapterCard
                chapter={chapter}
                number={row * columns + index + 1}
                locale={locale}
                lessonProgress={progress.lessons}
                isNext={nextLesson?.chapterId === chapter.id}
                onPress={() => router.push(`/(learn)/chapter/${chapter.id}` as Href)}
              />
            </View>
          ))}
        </View>
      ))}
    </LearnPage>
  );
}
