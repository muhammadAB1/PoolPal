import LearnPage from '@/components/learn/LearnPage';
import LessonRow from '@/components/learn/LessonRow';
import { icons, learnChapterImages } from '@/constants/images';
import { colors, shadow } from '@/constants/theme';
import {
  chapterById,
  chapterNextLesson,
  chapterNumberById,
  contentLocale,
  LESSON_CARD_COUNT,
  lessonById,
  toggleSaved,
} from '@/data/learn';
import { useLearn } from '@/providers/LearnProvider';
import { Ionicons } from '@expo/vector-icons';
import { Redirect, useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Image, Text, TouchableOpacity, View } from 'react-native';

/** One chapter: its card (progress and the button to the next lesson), then the list of its lessons. */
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
  const total = chapterLessons.length;
  const done = chapterLessons.filter((lesson) => progress.lessons[lesson.id]?.complete).length;
  const progressLabel = t('learn.chapterProgress', { done, total });

  // The main button opens the next unfinished lesson: "Resume lesson" if it was opened before, else "Start lesson".
  const nextLesson = chapterNextLesson(progress, chapter);
  const nextProgress = nextLesson ? progress.lessons[nextLesson.id] : undefined;
  const nextLessonNumber = nextLesson ? chapter.lessons.indexOf(nextLesson.id) + 1 : 1;

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/learn' as Href);
  };
  const openLesson = (lessonId: string) => router.push(`/(learn)/lesson/${lessonId}` as Href);

  return (
    <LearnPage>
      {/* One readable column, centred on tablets. */}
      <View className="w-full max-w-[680px] self-center">
        <TouchableOpacity
          className="icon-btn self-start"
          style={shadow.card}
          activeOpacity={0.7}
          onPress={goBack}
          accessibilityRole="button"
          accessibilityLabel={t('learn.back')}
        >
          <Image source={icons.backArrow} className="h-5 w-5" resizeMode="contain" />
        </TouchableOpacity>

        {/* Chapter card: title, what it covers, progress and the next step */}
        <View className="mt-4 rounded-[20px] border border-[#C9E8F7] bg-surface-soft-aqua p-4">
          <View className="flex-row items-start gap-3.5">
            <View className="min-w-0 flex-1">
              <Text accessibilityRole="header" className="text-h2 font-jakarta-extrabold text-brand-navy">
                {chapter.title[locale]}
              </Text>
              <Text className="mt-1 text-small font-jakarta-semibold text-sub">
                {t('learn.chapterMeta', { number: chapterNumberById.get(chapter.id) ?? 1, count: total })}
              </Text>
            </View>
            <View className="h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl bg-surface-white">
              {/* Decoration only: the title next to it is what screen readers read. */}
              <Image
                source={learnChapterImages[chapter.id]}
                className="h-16 w-16"
                resizeMode="contain"
                accessible={false}
              />
            </View>
          </View>

          <Text className="mt-3 text-body font-jakarta text-charcoal">{chapter.description[locale]}</Text>

          {/* One bar part per lesson, filled for each finished lesson (in list order) */}
          <View
            className="mt-4 flex-row items-center gap-3"
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel={progressLabel}
            accessibilityValue={{ min: 0, max: total, now: done }}
          >
            <View className="flex-1 flex-row gap-1">
              {chapterLessons.map((lesson) => (
                <View
                  key={lesson.id}
                  className={`h-1.5 flex-1 rounded-full ${
                    progress.lessons[lesson.id]?.complete ? 'bg-brand-blue' : 'bg-[#C9E8F7]'
                  }`}
                />
              ))}
            </View>
            <Text className="text-small font-jakarta-semibold text-sub">{progressLabel}</Text>
          </View>

          {nextLesson ? (
            /* The exact lesson the button opens: its title, "Lesson 2 · Card 2 of 4", then Start / Resume */
            <View className="mt-4 border-t border-[#C9E8F7] pt-3">
              <Text className="text-body-lg font-jakarta-extrabold leading-[22px] text-brand-navy" numberOfLines={2}>
                {nextLesson.title[locale]}
              </Text>
              <Text className="mt-1 text-small font-jakarta-semibold text-sub">
                {nextProgress
                  ? t('learn.upNextMeta', {
                      number: nextLessonNumber,
                      current: nextProgress.index + 1,
                      total: LESSON_CARD_COUNT,
                    })
                  : t('learn.upNextMetaNew', { number: nextLessonNumber })}
              </Text>
              <TouchableOpacity
                className="btn btn--primary mt-3 min-h-[50px] gap-2"
                activeOpacity={0.85}
                onPress={() => openLesson(nextLesson.id)}
                accessibilityRole="button"
                accessibilityLabel={`${t(nextProgress ? 'learn.resume' : 'learn.start')}: ${nextLesson.title[locale]}`}
              >
                <Text className="btn__label btn__label--primary">
                  {t(nextProgress ? 'learn.resume' : 'learn.start')}
                </Text>
                <Ionicons name="arrow-forward" size={18} color={colors.surface.white} />
              </TouchableOpacity>
            </View>
          ) : (
            <View className="mt-4 flex-row items-center gap-2 border-t border-[#C9E8F7] pt-3">
              <Ionicons name="checkmark-circle" size={18} color={colors.status.success} />
              <Text className="text-body font-jakarta-bold text-success-text">{t('learn.chapterComplete')}</Text>
            </View>
          )}
        </View>

        {/* Lessons in this chapter */}
        <Text className="section__title mt-8">{t('learn.lessonsTitle')}</Text>
        <View className="card mt-3 px-4">
          {chapterLessons.map((lesson, index) => (
            <LessonRow
              key={lesson.id}
              lesson={lesson}
              locale={locale}
              lessonProgress={progress.lessons[lesson.id]}
              showDivider={index > 0}
              saved={progress.saved.includes(lesson.id)}
              onPress={() => openLesson(lesson.id)}
              onToggleSaved={() => update((current) => toggleSaved(current, lesson.id))}
            />
          ))}
        </View>
      </View>
    </LearnPage>
  );
}
