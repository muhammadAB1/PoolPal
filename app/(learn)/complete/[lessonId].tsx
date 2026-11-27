import BookmarkButton from '@/components/learn/BookmarkButton';
import LearnPage from '@/components/learn/LearnPage';
import { graphics, icons, learnChapterImages } from '@/constants/images';
import { colors, shadow } from '@/constants/theme';
import {
  chapterById,
  chapterNumberById,
  contentLocale,
  LESSON_CARD_COUNT,
  lessonById,
  makeQuiz,
  recommendedLesson,
  toggleSaved,
} from '@/data/learn';
import { useLearn } from '@/providers/LearnProvider';
import { Ionicons } from '@expo/vector-icons';
import { Redirect, useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, Easing, Image, Text, TouchableOpacity, View } from 'react-native';

/**
 * Shown after "Finish lesson": a short "done" moment with the chapter's progress,
 * an optional one-question quiz (answers are not saved), and the lesson to read next.
 */
export default function LessonCompleteScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { progress, loadStatus, update } = useLearn();
  // `from=library` means the lesson was opened from the Learn tab: the back button returns there.
  const { lessonId, from } = useLocalSearchParams<{ lessonId: string; from?: string }>();
  const fromLibrary = from === 'library';
  const locale = contentLocale(i18n.language);

  // The quiz answer tapped last. Not saved: the quiz is only a quick check.
  const [choice, setChoice] = useState<number | null>(null);

  // The finished lesson's part of the chapter bar fills in once the screen is shown.
  const fill = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (loadStatus !== 'ready') return;
    Animated.timing(fill, {
      toValue: 1,
      duration: 700,
      delay: 250,
      easing: Easing.out(Easing.exp),
      useNativeDriver: false, // it animates a width, which the native driver can't do
    }).start();
  }, [loadStatus, fill]);

  const lesson = lessonById.get(lessonId);
  const chapter = lesson ? chapterById.get(lesson.chapterId) : undefined;

  // Unknown lesson code (e.g. a bad link): go back to the library.
  if (!lesson || !chapter) return <Redirect href={'/(tabs)/learn' as Href} />;

  const saved = progress.saved.includes(lesson.id);
  const quiz = makeQuiz(lesson, locale);
  const answeredRight = choice === quiz.answer;

  // Where the chapter stands: "Chapter 1 · 3 of 5 lessons", or "Chapter 1 · Complete".
  const chapterNumber = chapterNumberById.get(chapter.id) ?? 1;
  const chapterTotal = chapter.lessons.length;
  const chapterDone = chapter.lessons.filter((id) => progress.lessons[id]?.complete).length;
  const chapterComplete = chapterDone === chapterTotal;
  const chapterLabel = chapterComplete
    ? t('learn.chapterMetaComplete', { number: chapterNumber })
    : t('learn.chapterMetaProgress', { number: chapterNumber, done: chapterDone, total: chapterTotal });
  const fillWidth = fill.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  // Up next: the same lesson the Learn tab's Up next shows (the next unfinished one).
  const nextLesson = recommendedLesson(progress);
  const nextProgress = nextLesson ? progress.lessons[nextLesson.id] : undefined;
  const nextChapter = nextLesson ? chapterById.get(nextLesson.chapterId) : undefined;
  const nextChapterNumber = nextLesson ? (chapterNumberById.get(nextLesson.chapterId) ?? 1) : 1;
  const nextLessonNumber = nextLesson && nextChapter ? nextChapter.lessons.indexOf(nextLesson.id) + 1 : 1;
  const startLabel = t(nextProgress ? 'learn.resume' : 'learn.start');

  // dismissTo goes back to that screen if it is already open, otherwise opens it in place.
  const goBack = () => {
    router.dismissTo((fromLibrary ? '/(tabs)/learn' : `/(learn)/chapter/${chapter.id}`) as Href);
  };
  // The next lesson takes this screen's place (keeping the `from` tag for its back button).
  const openNextLesson = () => {
    if (nextLesson) router.replace(`/(learn)/lesson/${nextLesson.id}${fromLibrary ? '?from=library' : ''}` as Href);
  };

  return (
    <LearnPage>
      {/* One readable column, centred on tablets. */}
      <View className="w-full max-w-[680px] self-center">
        {/* Back, and the bookmark to keep this lesson */}
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            className="icon-btn"
            style={shadow.card}
            activeOpacity={0.7}
            onPress={goBack}
            accessibilityRole="button"
            accessibilityLabel={t('learn.back')}
          >
            <Image source={icons.backArrow} className="h-5 w-5" resizeMode="contain" />
          </TouchableOpacity>
          <View className="icon-btn" style={shadow.card}>
            <BookmarkButton
              saved={saved}
              label={t(saved ? 'learn.unsave' : 'learn.save')}
              onPress={() => update((current) => toggleSaved(current, lesson.id))}
            />
          </View>
        </View>

        {/* Done: the app's green tick, the lesson you finished, and where its chapter stands */}
        <View className="mt-2 items-center">
          <Image source={graphics.checklistSuccess} className="h-28 w-28" resizeMode="contain" accessible={false} />
          <Text accessibilityRole="header" className="mt-1 text-center text-h1 font-jakarta-extrabold text-brand-navy">
            {t('learn.lessonComplete')}
          </Text>
          <Text className="mt-1 text-center text-body-lg font-jakarta-semibold text-sub">{lesson.title[locale]}</Text>

          {/* One bar part per lesson in the chapter; this lesson's part fills in as the screen opens */}
          <View
            className="mt-5 w-full max-w-[320px] items-center"
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel={chapterLabel}
            accessibilityValue={{ min: 0, max: chapterTotal, now: chapterDone }}
          >
            <View className="w-full flex-row gap-1.5">
              {chapter.lessons.map((id) => (
                <View key={id} className="h-2 flex-1 overflow-hidden rounded-full bg-border-default">
                  {progress.lessons[id]?.complete ? (
                    id === lesson.id ? (
                      <Animated.View style={{ height: '100%', width: fillWidth, backgroundColor: colors.brand.blue }} />
                    ) : (
                      <View className="h-full w-full bg-brand-blue" />
                    )
                  ) : null}
                </View>
              ))}
            </View>
            <View className="mt-2.5 flex-row items-center gap-1.5">
              {chapterComplete ? <Ionicons name="checkmark-circle" size={16} color={colors.status.success} /> : null}
              <Text
                className={`text-small font-jakarta-semibold ${chapterComplete ? 'text-success-text' : 'text-sub'}`}
              >
                {chapterLabel}
              </Text>
            </View>
          </View>
        </View>

        {/* Quick quiz (optional): tap an answer; a wrong one can be changed */}
        <View className="card mt-7 p-4" style={shadow.card}>
          <View className="flex-row items-center justify-between gap-3">
            <Text accessibilityRole="header" className="section__title">
              {t('learn.quiz')}
            </Text>
            <Text className="text-small font-jakarta-semibold text-sub">{t('learn.optional')}</Text>
          </View>
          <Text className="mt-1.5 text-body-lg font-jakarta text-charcoal">{t('learn.quizQuestion')}</Text>

          <View className="mt-4 gap-2.5" accessibilityRole="radiogroup">
            {quiz.options.map((label, option) => {
              const picked = choice === option;
              const right = option === quiz.answer;
              return (
                <TouchableOpacity
                  key={label}
                  className={`min-h-[52px] flex-row items-center gap-3 rounded-2xl border px-4 py-3 ${
                    !picked
                      ? 'border-border-default bg-surface-white'
                      : right
                        ? 'border-success bg-surface-mint'
                        : 'border-error bg-[#FDECEC]'
                  }`}
                  activeOpacity={0.8}
                  disabled={answeredRight}
                  onPress={() => setChoice(option)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: picked, disabled: answeredRight }}
                >
                  {picked ? (
                    <View
                      className={`h-6 w-6 items-center justify-center rounded-full ${right ? 'bg-success' : 'bg-error'}`}
                    >
                      <Ionicons name={right ? 'checkmark' : 'close'} size={16} color={colors.surface.white} />
                    </View>
                  ) : (
                    <View className="h-6 w-6 rounded-full border-2 border-faint" />
                  )}
                  <Text className="min-w-0 flex-1 text-body font-jakarta-semibold text-brand-navy">{label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Feedback, read out by screen readers when it appears */}
          {choice !== null ? (
            <View accessibilityLiveRegion="polite" className="mt-4 flex-row items-start gap-2.5">
              <Ionicons
                name={answeredRight ? 'checkmark-circle' : 'close-circle'}
                size={20}
                color={answeredRight ? colors.status.success : colors.status.error}
              />
              <View className="min-w-0 flex-1">
                <Text className={`text-body font-jakarta-bold ${answeredRight ? 'text-success-text' : 'text-charcoal'}`}>
                  {t(answeredRight ? 'learn.correct' : 'learn.retry')}
                </Text>
                {answeredRight ? (
                  <Text className="mt-1 text-body font-jakarta text-charcoal">{quiz.explanation}</Text>
                ) : null}
              </View>
            </View>
          ) : null}
        </View>

        {/* Up next: the lesson to read now (as on the Learn tab), or a message once every lesson is done */}
        <View className="mt-8">
          <Text className="section__title">{t('learn.upNext')}</Text>
          {nextLesson ? (
            <View className="mt-3 rounded-[20px] border border-[#C9E8F7] bg-surface-soft-aqua p-4">
              {/* The chapter it belongs to: picture + "Chapter 1 · Get to Know Your Pool" */}
              <View className="flex-row items-center gap-3 border-b border-[#C9E8F7] pb-3">
                <View className="h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-white">
                  <Image
                    source={learnChapterImages[nextLesson.chapterId]}
                    className="h-8 w-8"
                    resizeMode="contain"
                    accessible={false}
                  />
                </View>
                <Text className="min-w-0 flex-1 text-small font-jakarta-semibold text-sub" numberOfLines={1}>
                  {t('learn.upNextChapter', { number: nextChapterNumber, title: nextChapter?.title[locale] ?? '' })}
                </Text>
              </View>

              {/* The lesson itself: title + "Lesson 3 · 4 cards" */}
              <Text className="mt-3 text-h3 font-jakarta-extrabold text-brand-navy" numberOfLines={2}>
                {nextLesson.title[locale]}
              </Text>
              <Text className="mt-1 text-small font-jakarta-semibold text-sub" numberOfLines={1}>
                {nextProgress
                  ? t('learn.upNextMeta', {
                      number: nextLessonNumber,
                      current: nextProgress.index + 1,
                      total: LESSON_CARD_COUNT,
                    })
                  : t('learn.upNextMetaNew', { number: nextLessonNumber })}
              </Text>

              {/* One short bar per card, filled up to the card you're on.
                  Drawing only: the "Card 2 of 4" text above says the same for screen readers. */}
              <View
                className="mt-4 flex-row gap-1.5"
                importantForAccessibility="no-hide-descendants"
                accessibilityElementsHidden
              >
                {Array.from({ length: LESSON_CARD_COUNT }, (_, index) => (
                  <View
                    key={index}
                    className={`h-1.5 flex-1 rounded-full ${
                      nextProgress && index <= nextProgress.index ? 'bg-brand-blue' : 'bg-[#C9E8F7]'
                    }`}
                  />
                ))}
              </View>

              <TouchableOpacity
                className="btn btn--primary mt-4 min-h-[50px] gap-2"
                activeOpacity={0.85}
                onPress={openNextLesson}
                accessibilityRole="button"
                accessibilityLabel={`${startLabel}: ${nextLesson.title[locale]}`}
              >
                <Text className="btn__label btn__label--primary">{startLabel}</Text>
                <Ionicons name="arrow-forward" size={18} color={colors.surface.white} />
              </TouchableOpacity>
            </View>
          ) : (
            <View className="card--success mt-3 flex-row items-center gap-3.5 p-4">
              <View className="h-11 w-11 items-center justify-center rounded-full bg-success">
                <Ionicons name="checkmark" size={24} color={colors.surface.white} />
              </View>
              <View className="min-w-0 flex-1">
                <Text className="text-h3 font-jakarta-extrabold text-brand-navy">{t('learn.courseComplete')}</Text>
                <Text className="mt-1 text-small font-jakarta text-success-text">{t('learn.courseCompleteHint')}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Once every lesson is done, the main button leads back to the Learn tab */}
        {nextLesson ? null : (
          <TouchableOpacity
            className="btn btn--primary mt-4 min-h-[50px]"
            activeOpacity={0.85}
            onPress={() => router.dismissTo('/(tabs)/learn' as Href)}
            accessibilityRole="button"
          >
            <Text className="btn__label btn__label--primary">{t('learn.backToLearn')}</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          className="btn btn--secondary mt-3 min-h-[50px]"
          activeOpacity={0.8}
          onPress={() => router.dismissTo(`/(learn)/chapter/${chapter.id}` as Href)}
          accessibilityRole="button"
        >
          <Text className="btn__label btn__label--secondary">{t('learn.backChapter')}</Text>
        </TouchableOpacity>
      </View>
    </LearnPage>
  );
}
