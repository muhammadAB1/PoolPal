import LearnButton from '@/components/learn/LearnButton';
import LearnPage from '@/components/learn/LearnPage';
import LessonHeader from '@/components/learn/LessonHeader';
import { learnDiagramImages } from '@/constants/images';
import { chapterById, contentLocale, LESSON_CARD_COUNT, lessonById, recordCard } from '@/data/learn';
import { useLearn } from '@/providers/LearnProvider';
import { Redirect, useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, Pressable, Text, View } from 'react-native';

/** Lesson reader: one card at a time, with pictures, Previous / Next card buttons. */
export default function LessonScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { progress, loadStatus, update } = useLearn();
  // `from=library` is added by the library's Up next, Saved / Completed and search lists.
  // Without it (chapter list, direct link) the back link shows the chapter title.
  const { lessonId, from } = useLocalSearchParams<{ lessonId: string; from?: string }>();
  const fromLibrary = from === 'library';
  const locale = contentLocale(i18n.language);

  const lesson = lessonById.get(lessonId);
  const chapter = lesson ? chapterById.get(lesson.chapterId) : undefined;

  // When the lesson opens: resume on the saved card, or start again from card 1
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

  // Unknown lesson code (e.g. a bad link): go back to the library.
  if (!lesson || !chapter) return <Redirect href={'/(tabs)/learn' as Href} />;

  const index = progress.lessons[lesson.id]?.index ?? 0;
  const card = lesson.cards[locale][index];
  const panels = lesson.illustrations[index];
  const isLastCard = index === LESSON_CARD_COUNT - 1;

  const goToCard = (newIndex: number) => {
    if (newIndex < 0) return;
    if (newIndex >= LESSON_CARD_COUNT) {
      // Past the last card: mark the lesson complete and show the "Lesson complete" screen
      // in place of this one (keeping the `from` tag for the back label).
      update((current) => recordCard(current, lesson.id, LESSON_CARD_COUNT - 1, true));
      router.replace(`/(learn)/complete/${lesson.id}${fromLibrary ? '?from=library' : ''}` as Href);
    } else {
      update((current) => recordCard(current, lesson.id, newIndex));
    }
  };

  return (
    <LearnPage>
      <LessonHeader lesson={lesson} chapter={chapter} locale={locale} fromLibrary={fromLibrary} />

      {/* Card bars: filled up to the current card. Tap one to jump to it. */}
      <View className="flex-row gap-[7px]">
        {lesson.cards[locale].map((_, cardIndex) => (
          <Pressable
            key={cardIndex}
            className="min-h-[44px] flex-1 justify-center"
            onPress={() => goToCard(cardIndex)}
            accessibilityRole="button"
            accessibilityLabel={t('learn.cardNumber', { number: cardIndex + 1 })}
            accessibilityState={{ selected: index === cardIndex }}
          >
            <View className={`h-[6px] rounded-[5px] ${cardIndex <= index ? 'bg-[#5D948D]' : 'bg-[#DCE8EA]'}`} />
          </Pressable>
        ))}
      </View>

      {/* The current card */}
      <View className="items-center gap-[11px] rounded-[18px] border border-[#CFE6E2] bg-[#F0F8F6] px-3 py-[14px]">
        <Text className="self-start text-[13px] font-extrabold text-[#285C66]">
          {t('learn.cardPosition', { current: index + 1, total: LESSON_CARD_COUNT })}
        </Text>
        <Text
          accessibilityRole="header"
          className="text-center text-[23px] font-extrabold tracking-[-0.4px] text-[#19323E]"
        >
          {card.title}
        </Text>

        {/* Small pictures with labels */}
        <View className="max-w-[710px] flex-row flex-wrap justify-center gap-[6px] self-stretch">
          {panels.map((panel, panelIndex) => (
            <View
              key={panelIndex}
              className="max-w-[132px] grow basis-[95px] items-center gap-[2px] rounded-[10px] border border-[#D5E9E6] bg-white p-1"
            >
              <Image
                source={learnDiagramImages[panel.kind]}
                className="aspect-[320/216] max-h-[78px] w-full"
                resizeMode="contain"
                accessible={false}
              />
              <Text className="text-center text-[12px] font-bold leading-[16px] text-[#48636E]">{panel[locale]}</Text>
            </View>
          ))}
        </View>

        <Text className="max-w-[510px] text-center text-[16px] leading-[24px] text-[#48636E]">{card.body}</Text>
      </View>

      <View className="flex-row flex-wrap justify-between gap-2">
        <LearnButton label={t('learn.previous')} onPress={() => goToCard(index - 1)} secondary disabled={index === 0} />
        <LearnButton label={t(isLastCard ? 'learn.finish' : 'learn.next')} onPress={() => goToCard(index + 1)} />
      </View>
    </LearnPage>
  );
}
