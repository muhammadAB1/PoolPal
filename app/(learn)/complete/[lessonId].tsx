import LearnButton from '@/components/learn/LearnButton';
import LearnPage from '@/components/learn/LearnPage';
import LessonHeader from '@/components/learn/LessonHeader';
import { chapterById, contentLocale, lessonById, makeQuiz } from '@/data/learn';
import { lessons } from '@/data/learnCurriculum';
import { Redirect, useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BackHandler, Pressable, Text, View } from 'react-native';

/**
 * Shown after "Finish lesson": Back to chapter or go on to the next lesson.
 * The white panel can switch to an optional one-question quiz (answers are not saved).
 */
export default function LessonCompleteScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { lessonId, from } = useLocalSearchParams<{ lessonId: string; from?: string }>();
  const fromLibrary = from === 'library';
  const locale = contentLocale(i18n.language);

  const [quizOpen, setQuizOpen] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);

  const openQuiz = () => {
    setChoice(null);
    setQuizOpen(true);
  };
  const closeQuiz = () => {
    setChoice(null);
    setQuizOpen(false);
  };

  // While the quiz is open, the Android back gesture closes the quiz instead of leaving.
  useEffect(() => {
    if (!quizOpen) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setChoice(null);
      setQuizOpen(false);
      return true;
    });
    return () => subscription.remove();
  }, [quizOpen]);

  const lesson = lessonById.get(lessonId);
  const chapter = lesson ? chapterById.get(lesson.chapterId) : undefined;

  // Unknown lesson code (e.g. a bad link): go back to the library.
  if (!lesson || !chapter) return <Redirect href={'/(tabs)/learn' as Href} />;

  // The next lesson in the whole course (can be the first lesson of the next chapter).
  const nextLesson = lessons[lessons.indexOf(lesson) + 1];
  const quiz = makeQuiz(lesson, locale);

  const goToNext = () => {
    if (nextLesson) {
      router.replace(`/(learn)/lesson/${nextLesson.id}${fromLibrary ? '?from=library' : ''}` as Href);
    } else {
      router.dismissTo('/(tabs)/learn' as Href);
    }
  };

  return (
    <LearnPage>
      <LessonHeader
        lesson={lesson}
        chapter={chapter}
        locale={locale}
        fromLibrary={fromLibrary}
        onBack={quizOpen ? closeQuiz : undefined}
      />

      <View className="gap-[11px] rounded-2xl border border-[#D9E7EB] bg-white p-[15px]">
        <Text accessibilityRole="header" className="text-[20px] font-extrabold tracking-[-0.35px] text-[#19323E]">
          {t(quizOpen ? 'learn.quiz' : 'learn.lessonComplete')}
        </Text>

        {quizOpen ? (
          <>
            <Text className="text-[13px] leading-[19px] text-[#48636E]">{t('learn.optional')}</Text>
            <Text className="text-[14px] leading-[21px] text-[#48636E]">{t('learn.quizQuestion')}</Text>

            {quiz.options.map((label, option) => {
              const picked = choice === option;
              const pickedStyle = option === quiz.answer ? 'border-[#9BCABC] bg-[#E7F2EE]' : 'border-[#DEBAA5] bg-[#F9EDE5]';
              return (
                <Pressable
                  key={label}
                  className={`min-h-[44px] rounded-[10px] border p-[11px] ${picked ? pickedStyle : 'border-[#D9E7EB]'}`}
                  onPress={() => setChoice(option)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: picked }}
                >
                  <Text className="text-[15px] font-semibold text-[#19323E]">{label}</Text>
                </Pressable>
              );
            })}

            {choice !== null ? (
              <View accessibilityLiveRegion="polite" className="gap-[5px] rounded-[10px] bg-[#EFF6F7] p-[9px]">
                <Text className="text-[16px] font-bold text-[#19323E]">
                  {t(choice === quiz.answer ? 'learn.correct' : 'learn.retry')}
                </Text>
                {choice === quiz.answer ? (
                  <Text className="text-[14px] leading-[21px] text-[#48636E]">{quiz.explanation}</Text>
                ) : null}
              </View>
            ) : null}
          </>
        ) : (
          <>
            <Text className="text-[14px] leading-[21px] text-[#48636E]">{t('learn.finishedDescription')}</Text>
            <LearnButton label={t('learn.quiz')} onPress={openQuiz} secondary />
          </>
        )}

        <View className="flex-row flex-wrap justify-between gap-2">
          <LearnButton
            label={t(quizOpen ? 'learn.skipQuiz' : 'learn.backChapter')}
            onPress={quizOpen ? closeQuiz : () => router.dismissTo(`/(learn)/chapter/${chapter.id}` as Href)}
            secondary
          />
          <LearnButton label={t(nextLesson ? 'learn.nextLesson' : 'learn.backLibrary')} onPress={goToNext} />
        </View>
      </View>
    </LearnPage>
  );
}
