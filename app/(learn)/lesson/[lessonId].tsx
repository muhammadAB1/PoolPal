import BookmarkButton from '@/components/learn/BookmarkButton';
import LearnPage from '@/components/learn/LearnPage';
import { icons, learnDiagramImages } from '@/constants/images';
import { colors, shadow } from '@/constants/theme';
import { chapterById, contentLocale, LESSON_CARD_COUNT, lessonById, recordCard, toggleSaved } from '@/data/learn';
import { useLearn } from '@/providers/LearnProvider';
import { Ionicons } from '@expo/vector-icons';
import { Redirect, useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { Fragment, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, Easing, Image, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';

/**
 * Lesson reader as a step-by-step guide: each of the lesson's 4 cards is a numbered step.
 * A 1–2–3–4 step line on top, one big step card, and a fixed bar with Back and Next step.
 */
export default function LessonScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const { progress, loadStatus, update } = useLearn();
  // `from=library` is added by the Learn tab's Up next, Saved / Completed and search lists:
  // the back button then returns to the Learn tab instead of the chapter.
  const { lessonId, from } = useLocalSearchParams<{ lessonId: string; from?: string }>();
  const fromLibrary = from === 'library';
  const locale = contentLocale(i18n.language);

  const lesson = lessonById.get(lessonId);
  const chapter = lesson ? chapterById.get(lesson.chapterId) : undefined;
  const index = lesson ? (progress.lessons[lesson.id]?.index ?? 0) : 0;

  // When the lesson opens: resume on the saved step, or start again from step 1
  // if the lesson was already completed. Runs once per lesson.
  const openedLessonId = useRef<string | null>(null);
  useEffect(() => {
    if (loadStatus !== 'ready' || !lesson || openedLessonId.current === lesson.id) return;
    openedLessonId.current = lesson.id;
    update((current) => {
      const saved = current.lessons[lesson.id];
      return recordCard(current, lesson.id, saved?.complete ? 0 : (saved?.index ?? 0));
    });
  }, [loadStatus, lesson, update]);

  // Fade the step card in whenever the step changes, so the change is easy to notice.
  const fade = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    fade.setValue(0);
    Animated.timing(fade, {
      toValue: 1,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [index, fade]);

  // Unknown lesson code (e.g. a bad link): go back to the library.
  if (!lesson || !chapter) return <Redirect href={'/(tabs)/learn' as Href} />;

  const card = lesson.cards[locale][index];
  const panels = lesson.illustrations[index];
  const isLastCard = index === LESSON_CARD_COUNT - 1;
  const lessonNumber = chapter.lessons.indexOf(lesson.id) + 1;
  const saved = progress.saved.includes(lesson.id);
  const stepLabel = (stepIndex: number) =>
    t('learn.stepPosition', { current: stepIndex + 1, total: LESSON_CARD_COUNT });

  // Diagram sizes in pixels, worked out from the screen width (a % width doesn't shrink images on Android).
  // Column width = screen minus page padding (20 + 20), at most 680; minus card padding (16 + 16).
  const cardInnerWidth = Math.min(width - 40, 680) - 32;
  // Two tiles per row with a 12px gap, or one wide tile when the step has a single diagram.
  const tileWidth = panels.length === 1 ? Math.round(cardInnerWidth * 0.78) : Math.floor((cardInnerWidth - 12) / 2);
  const imageWidth = tileWidth - 16; // tile padding 8 + 8
  const imageHeight = Math.round((imageWidth * 216) / 320); // the diagrams are drawn at 320 × 216

  // dismissTo goes back to that screen if it is already open, otherwise opens it in place.
  const goBack = () => {
    router.dismissTo((fromLibrary ? '/(tabs)/learn' : `/(learn)/chapter/${chapter.id}`) as Href);
  };

  const goToCard = (newIndex: number) => {
    if (newIndex < 0) return;
    if (newIndex >= LESSON_CARD_COUNT) {
      // Past the last step: mark the lesson complete and show the "Lesson complete" screen
      // in place of this one (keeping the `from` tag for its back button).
      update((current) => recordCard(current, lesson.id, LESSON_CARD_COUNT - 1, true));
      router.replace(`/(learn)/complete/${lesson.id}${fromLibrary ? '?from=library' : ''}` as Href);
    } else {
      update((current) => recordCard(current, lesson.id, newIndex));
    }
  };

  // Fixed bar under the content: round Back button and the wide Next step / Finish lesson button.
  const footer = (
    <View className="border-t border-border-default bg-surface-white px-5 py-3">
      <View className="w-full max-w-[680px] flex-row items-center gap-3 self-center">
        <TouchableOpacity
          className={`h-12 w-12 items-center justify-center rounded-full border border-border-default bg-surface-white ${
            index === 0 ? 'opacity-40' : ''
          }`}
          activeOpacity={0.7}
          disabled={index === 0}
          onPress={() => goToCard(index - 1)}
          accessibilityRole="button"
          accessibilityLabel={t('learn.previous')}
          accessibilityState={{ disabled: index === 0 }}
        >
          <Ionicons name="arrow-back" size={20} color={colors.brand.navy} />
        </TouchableOpacity>
        <TouchableOpacity
          className="btn btn--primary min-h-12 flex-1 gap-2"
          activeOpacity={0.85}
          onPress={() => goToCard(index + 1)}
          accessibilityRole="button"
        >
          <Text className="btn__label btn__label--primary">{t(isLastCard ? 'learn.finish' : 'learn.nextStep')}</Text>
          <Ionicons name={isLastCard ? 'checkmark' : 'arrow-forward'} size={18} color={colors.surface.white} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <LearnPage footer={footer}>
      {/* One readable column, centred on tablets. */}
      <View className="w-full max-w-[680px] self-center">
        {/* Back and bookmark */}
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

        {/* Lesson title, where it sits ("Lesson 2 in Get to Know Your Pool"), and what it's for */}
        <Text accessibilityRole="header" className="mt-4 text-h1 font-jakarta-extrabold text-brand-navy">
          {lesson.title[locale]}
        </Text>
        <Text className="mt-1 text-small font-jakarta-semibold text-sub">
          {t('learn.lessonInChapter', { number: lessonNumber, chapter: chapter.title[locale] })}
        </Text>
        <Text className="mt-3 text-body font-jakarta text-sub">{lesson.description[locale]}</Text>

        {/* Step line 1 — 2 — 3 — 4: steps up to this one are navy. Tap a number to jump to it. */}
        <View className="mt-5 flex-row items-center">
          {lesson.cards[locale].map((stepCard, stepIndex) => {
            const reached = stepIndex <= index;
            return (
              <Fragment key={stepCard.index}>
                {stepIndex > 0 ? (
                  <View className={`mx-1.5 h-0.5 flex-1 rounded-full ${reached ? 'bg-brand-navy' : 'bg-border-default'}`} />
                ) : null}
                <TouchableOpacity
                  className={`h-8 w-8 items-center justify-center rounded-full ${
                    reached ? 'bg-brand-navy' : 'border-2 border-border-default bg-surface-white'
                  }`}
                  activeOpacity={0.7}
                  hitSlop={8}
                  onPress={() => goToCard(stepIndex)}
                  accessibilityRole="button"
                  accessibilityLabel={stepLabel(stepIndex)}
                  accessibilityState={{ selected: stepIndex === index }}
                >
                  <Text className={`text-small font-jakarta-extrabold ${reached ? 'text-surface-white' : 'text-sub'}`}>
                    {stepIndex + 1}
                  </Text>
                </TouchableOpacity>
              </Fragment>
            );
          })}
        </View>

        {/* The step card: big number + title, the text, then large diagrams */}
        <Animated.View style={{ opacity: fade }}>
          <View className="card mt-5 p-4" style={[shadow.card, { minHeight: Math.round(height * 0.5) }]}>
            <View className="flex-row items-center gap-3.5">
              <View
                className="h-11 w-11 items-center justify-center rounded-full bg-brand-navy"
                accessible
                accessibilityLabel={stepLabel(index)}
              >
                <Text className="text-body-lg font-jakarta-extrabold text-surface-white">{index + 1}</Text>
              </View>
              <Text accessibilityRole="header" className="flex-1 text-h2 font-jakarta-extrabold text-brand-navy">
                {card.title}
              </Text>
            </View>

            <Text className="mt-4 text-body-lg font-jakarta leading-[26px] text-charcoal">{card.body}</Text>

            {/* Diagrams as big tiles: two per row, or one wide tile when the step has just one */}
            <View className="flex-1 justify-center pt-5">
              <View className="flex-row flex-wrap justify-center gap-3">
                {panels.map((panel, panelIndex) => (
                  <View
                    key={panelIndex}
                    className="items-center rounded-2xl bg-surface-soft-aqua p-2"
                    style={{ width: tileWidth }}
                  >
                    <Image
                      source={learnDiagramImages[panel.kind]}
                      style={{ width: imageWidth, height: imageHeight }}
                      resizeMode="contain"
                      accessible={false}
                    />
                    <Text className="mt-1.5 text-center text-small font-jakarta-semibold text-brand-navy">
                      {panel[locale]}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </Animated.View>
      </View>
    </LearnPage>
  );
}
