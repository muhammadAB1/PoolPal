import ChapterRow from '@/components/learn/ChapterRow';
import LearnPage from '@/components/learn/LearnPage';
import LessonRow from '@/components/learn/LessonRow';
import ProfileCompletionRing from '@/components/ProfileCompletionRing';
import { learnChapterImages } from '@/constants/images';
import { colors, fontFamily, shadow } from '@/constants/theme';
import {
  chapterById,
  chapterNumberById,
  contentLocale,
  LEARN_STAGES,
  LESSON_CARD_COUNT,
  lessonById,
  matchesLesson,
  recommendedLesson,
  toggleSaved,
} from '@/data/learn';
import { chapters, lessons, type LearnLesson } from '@/data/learnCurriculum';
import { useLearn } from '@/providers/LearnProvider';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, Keyboard, Text, TextInput, TouchableOpacity, View } from 'react-native';

type LibraryFilter = 'all' | 'saved' | 'completed';

/**
 * Learn tab: the main Learn screen.
 * Chapter, lesson and lesson-complete screens live in the (learn) route group.
 */
export default function LearnScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { progress, update } = useLearn();
  const locale = contentLocale(i18n.language);
  const nextLesson = recommendedLesson(progress);
  const nextProgress = nextLesson ? progress.lessons[nextLesson.id] : undefined;
  const nextChapter = nextLesson ? chapterById.get(nextLesson.chapterId) : undefined;
  const nextChapterNumber = nextLesson ? (chapterNumberById.get(nextLesson.chapterId) ?? 1) : 1;
  // The Up next lesson's number inside its chapter ("Lesson 2").
  const nextLessonNumber = nextLesson && nextChapter ? nextChapter.lessons.indexOf(nextLesson.id) + 1 : 1;
  const done = Object.values(progress.lessons).filter((lesson) => lesson.complete).length;
  const courseProgressLabel = t('learn.courseProgress', { done, total: lessons.length });

  // Up next button: "Start first lesson" for a brand-new user, "Resume" for a started lesson.
  const startLabel = nextProgress
    ? t('learn.resume')
    : done === 0 && nextLesson?.id === lessons[0]?.id
      ? t('learn.startFirst')
      : t('learn.start');

  // Opening a lesson or chapter closes the search keyboard first.
  const openNextLesson = () => {
    Keyboard.dismiss();
    if (nextLesson) router.push(`/(learn)/lesson/${nextLesson.id}?from=library` as Href);
  };
  const openLesson = (lessonId: string) => {
    Keyboard.dismiss();
    router.push(`/(learn)/lesson/${lessonId}?from=library` as Href);
  };
  const openChapter = (chapterId: string) => {
    Keyboard.dismiss();
    router.push(`/(learn)/chapter/${chapterId}` as Href);
  };
  const toggleBookmark = (lessonId: string) => update((current) => toggleSaved(current, lessonId));

  // Which list shows under the filters. Resets to the chapter list when the screen reloads.
  const [filter, setFilter] = useState<LibraryFilter>('all');
  // Saved tab: the bookmarks it opened with. A lesson un-bookmarked there stays in the list
  // (greyed out) until the tab is left, so one more tap on its bookmark undoes a mistake.
  const [savedOnOpen, setSavedOnOpen] = useState<string[]>([]);
  const chooseFilter = (key: LibraryFilter) => {
    setSavedOnOpen(key === 'saved' ? progress.saved : []);
    setFilter(key);
  };
  const filters: { key: LibraryFilter; label: string }[] = [
    { key: 'all', label: t('learn.filterAll') },
    { key: 'saved', label: t('learn.filterSaved', { count: progress.saved.length }) },
    { key: 'completed', label: t('learn.filterCompleted', { count: done }) },
  ];

  // Search text. Searches inside the selected filter (all, saved or completed lessons).
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  const matchesQuery = (lesson: LearnLesson) => !trimmedQuery || matchesLesson(lesson, locale, trimmedQuery);

  // Saved tab shows bookmarked lessons, plus any just un-bookmarked there (greyed out, for undo).
  const savedIds = [...progress.saved, ...savedOnOpen];

  // Saved and Completed: the lessons grouped by chapter, in course order.
  const lessonGroups = chapters
    .map((chapter) => ({
      chapter,
      lessons: chapter.lessons
        .flatMap((lessonId) => lessonById.get(lessonId) ?? [])
        .filter(
          (lesson) =>
            (filter === 'saved' ? savedIds.includes(lesson.id) : progress.lessons[lesson.id]?.complete) &&
            matchesQuery(lesson),
        ),
    }))
    .filter((group) => group.lessons.length > 0);

  // Search results across all chapters, as one flat list.
  const listLessons = filter === 'all' && trimmedQuery ? lessons.filter(matchesQuery) : [];

  // What an empty list says, plus the one button that helps.
  const empty = trimmedQuery
    ? {
        icon: 'search-outline' as const,
        title: t('learn.noMatchesTitle', { query: trimmedQuery }),
        body: t('learn.noMatches'),
        action: t('learn.clearSearch'),
        onAction: () => setQuery(''),
      }
    : filter === 'saved'
      ? {
          icon: 'bookmark-outline' as const,
          title: t('learn.savedEmptyTitle'),
          body: t('learn.savedEmpty'),
          action: t('learn.browseChapters'),
          onAction: () => chooseFilter('all'),
        }
      : {
          icon: 'checkmark-done-outline' as const,
          title: t('learn.completedEmptyTitle'),
          body: t('learn.completedEmpty'),
          action: startLabel,
          onAction: openNextLesson,
        };

  return (
    <LearnPage inTabs>
      {/* One readable column, centred on tablets. */}
      <View className="w-full max-w-[680px] self-center">
        {/* Title, with whole-course progress as a ring on the right */}
        <View className="flex-row items-center gap-4">
          <View className="min-w-0 flex-1">
            <Text accessibilityRole="header" className="text-h1 font-jakarta-extrabold text-brand-navy">
              {t('learn.title')}
            </Text>
            <Text className="mt-1 text-body font-jakarta text-sub">{t('learn.intro')}</Text>
          </View>
          <View
            className="items-center"
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel={courseProgressLabel}
            accessibilityValue={{ min: 0, max: lessons.length, now: done }}
          >
            <View importantForAccessibility="no-hide-descendants">
              <ProfileCompletionRing percentage={(done / lessons.length) * 100} size={58} strokeWidth={6} />
            </View>
            <Text className="mt-1 text-tiny font-jakarta-bold text-sub">
              {t('learn.courseProgressShort', { done, total: lessons.length })}
            </Text>
          </View>
        </View>

        {/* Up next: the one lesson to continue, or a finished-course message */}
        <View className="mt-6">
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

              {/* The lesson itself: title + "Lesson 2 · Card 1 of 4" */}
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

              {/* One short bar per card, filled up to the card you're on (like the lesson screen).
                  Drawing only: the "Card 3 of 4" text above says the same for screen readers. */}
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

        {/* Browse: search, filters, then chapters or a lesson list */}
        <View className="mt-8">
          <Text className="section__title">{t('learn.browse')}</Text>

          <View className="search-field mt-3" style={shadow.card}>
            <Ionicons name="search" size={20} color={colors.text.sub} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={t('learn.search')}
              placeholderTextColor={colors.text.sub}
              selectionColor={colors.brand.blue}
              accessibilityLabel={t('learn.search')}
              autoCorrect={false}
              returnKeyType="search"
              style={{
                flex: 1,
                height: '100%',
                padding: 0,
                fontFamily: fontFamily.regular,
                fontSize: 14,
                color: colors.text.charcoal,
              }}
            />
            {query ? (
              <TouchableOpacity
                onPress={() => setQuery('')}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel={t('learn.clearSearch')}
              >
                <Ionicons name="close-circle" size={20} color={colors.text.faint} />
              </TouchableOpacity>
            ) : null}
          </View>

          <View className="mt-3 flex-row flex-wrap gap-2">
            {filters.map(({ key, label }) => {
              const active = filter === key;
              return (
                <TouchableOpacity
                  key={key}
                  className={`filter-chip ${active ? 'filter-chip--active' : ''}`}
                  activeOpacity={0.8}
                  onPress={() => chooseFilter(key)}
                  hitSlop={{ top: 6, bottom: 6 }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                >
                  <Text className={`filter-chip__label ${active ? 'filter-chip__label--active' : ''}`}>{label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View className="mt-5">
            {filter === 'all' && !trimmedQuery ? (
              /* Chapters grouped into stages, each with its own header and done count */
              LEARN_STAGES.map((stage) => {
                const stageChapters = stage.chapterIds.flatMap((chapterId) => chapterById.get(chapterId) ?? []);
                const stageDone = stageChapters.filter((chapter) =>
                  chapter.lessons.every((lessonId) => progress.lessons[lessonId]?.complete),
                ).length;
                const stageComplete = stageDone === stageChapters.length;
                return (
                  <View key={stage.id} className="mb-5">
                    <View className="mb-2.5 flex-row items-center gap-2">
                      <Ionicons name={stage.icon} size={16} color={colors.brand.blue} />
                      <Text
                        accessibilityRole="header"
                        className="flex-1 text-tiny font-jakarta-extrabold tracking-wide text-brand-navy"
                      >
                        {t(`learn.stages.${stage.id}`)}
                      </Text>
                      <Text
                        className={`text-small font-jakarta-semibold ${stageComplete ? 'text-success-text' : 'text-sub'}`}
                      >
                        {t('learn.stageDone', { done: stageDone, total: stageChapters.length })}
                      </Text>
                    </View>
                    <View className="card px-4">
                      {stageChapters.map((chapter, index) => (
                        <ChapterRow
                          key={chapter.id}
                          chapter={chapter}
                          number={chapterNumberById.get(chapter.id) ?? 1}
                          locale={locale}
                          lessonProgress={progress.lessons}
                          showDivider={index > 0}
                          onPress={() => openChapter(chapter.id)}
                        />
                      ))}
                    </View>
                  </View>
                );
              })
            ) : filter !== 'all' && lessonGroups.length > 0 ? (
              /* Saved or Completed: one card per chapter, under a header with the chapter's progress */
              <View>
                {!trimmedQuery ? (
                  <Text className="mb-4 text-small font-jakarta text-sub">
                    {t(filter === 'saved' ? 'learn.savedHint' : 'learn.completedHint')}
                  </Text>
                ) : null}
                {lessonGroups.map(({ chapter, lessons: groupLessons }) => {
                  const chapterDone = chapter.lessons.filter((lessonId) => progress.lessons[lessonId]?.complete).length;
                  const chapterComplete = chapterDone === chapter.lessons.length;
                  return (
                    <View key={chapter.id} className="mb-5">
                      <View className="mb-2.5 flex-row items-center gap-2.5">
                        <View className="h-8 w-8 items-center justify-center rounded-[10px] bg-surface-soft-aqua">
                          <Image
                            source={learnChapterImages[chapter.id]}
                            className="h-7 w-7"
                            resizeMode="contain"
                            accessible={false}
                          />
                        </View>
                        <Text
                          accessibilityRole="header"
                          className="flex-1 text-body font-jakarta-extrabold text-brand-navy"
                          numberOfLines={2}
                        >
                          {chapter.title[locale]}
                        </Text>
                        {chapterComplete ? (
                          <View className="flex-row items-center gap-1">
                            <Ionicons name="checkmark-circle" size={15} color={colors.status.success} />
                            <Text className="text-small font-jakarta-semibold text-success-text">
                              {t('learn.chapterComplete')}
                            </Text>
                          </View>
                        ) : (
                          <Text className="text-small font-jakarta-semibold text-sub">
                            {t('learn.chapterLessonsDone', { done: chapterDone, total: chapter.lessons.length })}
                          </Text>
                        )}
                      </View>
                      <View className="card px-4">
                        {groupLessons.map((lesson, index) => (
                          <LessonRow
                            key={lesson.id}
                            lesson={lesson}
                            locale={locale}
                            lessonProgress={progress.lessons[lesson.id]}
                            showDivider={index > 0}
                            saved={progress.saved.includes(lesson.id)}
                            removed={filter === 'saved' && !progress.saved.includes(lesson.id)}
                            onPress={() => openLesson(lesson.id)}
                            onToggleSaved={() => toggleBookmark(lesson.id)}
                          />
                        ))}
                      </View>
                    </View>
                  );
                })}
              </View>
            ) : listLessons.length > 0 ? (
              /* Search results: one card, each row with its chapter */
              <View className="card px-4">
                {listLessons.map((lesson, index) => (
                  <LessonRow
                    key={lesson.id}
                    lesson={lesson}
                    locale={locale}
                    lessonProgress={progress.lessons[lesson.id]}
                    showDivider={index > 0}
                    saved={progress.saved.includes(lesson.id)}
                    showChapter
                    onPress={() => openLesson(lesson.id)}
                    onToggleSaved={() => toggleBookmark(lesson.id)}
                  />
                ))}
              </View>
            ) : (
              /* Empty list: what's missing, and one button that helps */
              <View className="items-center px-6 pt-6">
                <View className="search-empty__icon">
                  <Ionicons name={empty.icon} size={28} color={colors.brand.blueDark} />
                </View>
                <Text className="search-empty__title">{empty.title}</Text>
                <Text className="search-empty__body">{empty.body}</Text>
                <TouchableOpacity
                  className="btn btn--secondary btn--sm mt-5 min-h-12"
                  activeOpacity={0.8}
                  onPress={empty.onAction}
                  accessibilityRole="button"
                >
                  <Text className="btn__label btn__label--secondary text-body">{empty.action}</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </View>
    </LearnPage>
  );
}
