import BackLink from '@/components/learn/BackLink';
import BookmarkButton from '@/components/learn/BookmarkButton';
import ScreenTitle from '@/components/learn/ScreenTitle';
import { toggleSaved } from '@/data/learn';
import type { LearnChapter, LearnLesson, LearnLocale } from '@/data/learnCurriculum';
import { useLearn } from '@/providers/LearnProvider';
import { useRouter, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

type LessonHeaderProps = {
  lesson: LearnLesson;
  chapter: LearnChapter;
  locale: LearnLocale;
  /** True when the lesson was opened from the library (link has `from=library`). */
  fromLibrary: boolean;
  /** Replaces the normal back action, e.g. to close the quiz first. */
  onBack?: () => void;
};

/**
 * Top of the lesson and lesson-complete screens: back link, lesson title and bookmark.
 * The back link goes to the library or to the lesson's chapter, matching its label.
 */
export default function LessonHeader({ lesson, chapter, locale, fromLibrary, onBack }: LessonHeaderProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const { progress, update } = useLearn();
  const saved = progress.saved.includes(lesson.id);

  // dismissTo goes back to that screen if it is already open, otherwise opens it in place.
  const goBack = () => {
    router.dismissTo((fromLibrary ? '/(tabs)/learn' : `/(learn)/chapter/${chapter.id}`) as Href);
  };

  return (
    <>
      <BackLink label={fromLibrary ? t('learn.backLibrary') : chapter.title[locale]} onPress={onBack ?? goBack} />
      <View className="flex-row items-start justify-between gap-2">
        <ScreenTitle title={lesson.title[locale]} description={lesson.description[locale]} />
        <BookmarkButton
          saved={saved}
          label={t(saved ? 'learn.unsave' : 'learn.save')}
          onPress={() => update((current) => toggleSaved(current, lesson.id))}
        />
      </View>
    </>
  );
}
