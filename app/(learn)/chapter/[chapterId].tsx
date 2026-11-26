import BackLink from '@/components/learn/BackLink';
import ChapterArt from '@/components/learn/ChapterArt';
import LearnPage from '@/components/learn/LearnPage';
import LessonRow from '@/components/learn/LessonRow';
import ProgressBar from '@/components/learn/ProgressBar';
import ScreenTitle from '@/components/learn/ScreenTitle';
import { chapterById, contentLocale, lessonById, toggleSaved } from '@/data/learn';
import { useLearn } from '@/providers/LearnProvider';
import { Redirect, useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

/** One chapter: its progress and the list of its lessons. */
export default function ChapterScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { progress, update } = useLearn();
  const { chapterId } = useLocalSearchParams<{ chapterId: string }>();
  const locale = contentLocale(i18n.language);

  const chapter = chapterById.get(chapterId);
  // Unknown chapter code (e.g. a bad link): go back to the library.
  if (!chapter) return <Redirect href={'/(tabs)/learn' as Href} />;

  const chapterLessons = chapter.lessons.flatMap((lessonId) => lessonById.get(lessonId) ?? []);
  const done = chapterLessons.filter((lesson) => progress.lessons[lesson.id]?.complete).length;

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/learn' as Href);
  };

  return (
    <LearnPage>
      <BackLink label={t('learn.backLibrary')} onPress={goBack} />

      <View className="flex-row items-start gap-3">
        <ChapterArt chapterId={chapter.id} />
        <ScreenTitle title={chapter.title[locale]} description={chapter.description[locale]} />
      </View>

      <View className="gap-[6px] rounded-2xl border border-[#D9E7EB] bg-white p-3">
        <Text className="text-[13px] leading-[19px] text-[#48636E]">
          {t('learn.lessonsCompletedCount', { done, total: chapterLessons.length })}
        </Text>
        <ProgressBar label={t('learn.progress')} value={done} total={chapterLessons.length} />
      </View>

      <View className="rounded-2xl border border-[#D9E7EB] bg-white px-[10px]">
        {chapterLessons.map((lesson, index) => (
          <LessonRow
            key={lesson.id}
            lesson={lesson}
            locale={locale}
            lessonProgress={progress.lessons[lesson.id]}
            showDivider={index > 0}
            saved={progress.saved.includes(lesson.id)}
            onPress={() => router.push(`/(learn)/lesson/${lesson.id}` as Href)}
            onToggleSaved={() => update((current) => toggleSaved(current, lesson.id))}
          />
        ))}
      </View>
    </LearnPage>
  );
}
