import ChapterArt from '@/components/learn/ChapterArt';
import ChapterCard from '@/components/learn/ChapterCard';
import LearnButton from '@/components/learn/LearnButton';
import LearnPage from '@/components/learn/LearnPage';
import LessonRow from '@/components/learn/LessonRow';
import ProgressBar from '@/components/learn/ProgressBar';
import ScreenTitle from '@/components/learn/ScreenTitle';
import { contentLocale, LESSON_CARD_COUNT, matchesLesson, recommendedLesson, toggleSaved } from '@/data/learn';
import { chapters, lessons } from '@/data/learnCurriculum';
import { useLearn } from '@/providers/LearnProvider';
import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, TextInput, useWindowDimensions, View } from 'react-native';

type LibraryFilter = 'all' | 'saved' | 'completed';

/**
 * Learn tab: the Learning library (main Learn screen).
 * Chapter, lesson and lesson-complete screens live in the (learn) route group.
 */
export default function LearnScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { progress, update } = useLearn();
  const locale = contentLocale(i18n.language);
  const nextLesson = recommendedLesson(progress);
  const nextProgress = nextLesson ? progress.lessons[nextLesson.id] : undefined;
  const done = Object.values(progress.lessons).filter((lesson) => lesson.complete).length;

  // Up next button: "Start first lesson" for a brand-new user, "Resume" for a started lesson.
  const startLabel = nextProgress
    ? t('learn.resume')
    : done === 0 && nextLesson?.id === lessons[0]?.id
      ? t('learn.startFirst')
      : t('learn.start');

  // Which list shows under the filters. Resets to the chapter grid when the screen reloads.
  const [filter, setFilter] = useState<LibraryFilter>('all');
  const filters: { key: LibraryFilter; label: string }[] = [
    { key: 'all', label: t('learn.filterAll') },
    { key: 'saved', label: t('learn.filterSaved', { count: progress.saved.length }) },
    { key: 'completed', label: t('learn.filterCompleted', { count: done }) },
  ];
  // Search text. Searches inside the selected filter (all, saved or completed lessons).
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  // The chapter grid shows only when nothing is filtered or searched.
  const showGrid = filter === 'all' && !trimmedQuery;

  // Lessons for the list, in course order.
  const filteredLessons = showGrid
    ? []
    : lessons.filter((lesson) => {
        if (filter === 'saved' && !progress.saved.includes(lesson.id)) return false;
        if (filter === 'completed' && !progress.lessons[lesson.id]?.complete) return false;
        return !trimmedQuery || matchesLesson(lesson, locale, trimmedQuery);
      });
  const emptyMessage = trimmedQuery
    ? t('learn.noMatches')
    : t(filter === 'saved' ? 'learn.savedEmpty' : 'learn.completedEmpty');

  // 1 column on phones, 2 on small tablets, 3 on large screens.
  // Large text settings count as a narrower screen.
  const { width, fontScale } = useWindowDimensions();
  const usableWidth = width / Math.max(1, fontScale);
  const columns = usableWidth >= 940 ? 3 : usableWidth >= 560 ? 2 : 1;
  const rowCount = Math.ceil(chapters.length / columns);
  // Up next panel: side by side on wide screens, stacked on phones.
  const wide = usableWidth >= 760;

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

      {/* Up next: continue the recommended lesson, plus overall progress */}
      <View
        className={`gap-3 rounded-2xl border border-[#D9E7EB] bg-[#EFF6F7] p-[14px] ${wide ? 'flex-row items-center' : ''}`}
      >
        <View className={`gap-[10px] ${wide ? 'flex-1' : ''}`}>
          <View className="flex-row items-center gap-[11px]">
            {nextLesson ? (
              <ChapterArt chapterId={nextLesson.chapterId} />
            ) : (
              <Text className="px-[9px] text-[26px] font-extrabold text-[#285C66]">✓</Text>
            )}
            <View className="flex-1 gap-[2px]">
              {nextLesson ? (
                <Text className="text-[13px] leading-[19px] text-[#48636E]">
                  {nextProgress
                    ? t('learn.upNextCard', { current: nextProgress.index + 1, total: LESSON_CARD_COUNT })
                    : t('learn.upNextShortCards')}
                </Text>
              ) : null}
              <Text
                accessibilityRole="header"
                className="text-[20px] font-extrabold tracking-[-0.35px] text-[#19323E]"
              >
                {nextLesson ? nextLesson.title[locale] : t('learn.courseComplete')}
              </Text>
            </View>
          </View>
          {nextLesson ? (
            <LearnButton
              label={startLabel}
              onPress={() => router.push(`/(learn)/lesson/${nextLesson.id}?from=library` as Href)}
            />
          ) : null}
        </View>

        <View className="gap-[5px] rounded-[11px] border border-[#D9E7EB] bg-white p-[10px]">
          <Text className="text-[13px] font-bold text-[#285C66]">{t('learn.progress')}</Text>
          <View className="flex-row flex-wrap items-center justify-between gap-[6px]">
            <Text className="text-[13px] leading-[19px] text-[#48636E]">
              {t('learn.lessonsCompletedCount', { done, total: lessons.length })}
            </Text>
            <Text className="text-[13px] font-bold text-[#285C66]">{Math.round((done / lessons.length) * 100)}%</Text>
          </View>
          <ProgressBar label={t('learn.progress')} value={done} total={lessons.length} />
        </View>
      </View>

      {/* Filters: All chapters / Saved 3 / Completed 12 */}
      <View className="flex-row flex-wrap gap-[5px]">
        {filters.map(({ key, label }) => {
          const active = filter === key;
          return (
            <Pressable
              key={key}
              className={`min-h-[44px] justify-center rounded-[10px] border px-[10px] py-2 ${
                active ? 'border-[#C9DFD9] bg-[#E7F2EE]' : 'border-transparent'
              }`}
              onPress={() => setFilter(key)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
            >
              <Text className={`text-[13px] ${active ? 'font-extrabold text-[#285C66]' : 'font-semibold text-[#48636E]'}`}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Search box (TextInput styled inline, per AGENTS.md) */}
      <View className="flex-row items-center rounded-[11px] border border-[#D9E7EB] bg-white">
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t('learn.search')}
          placeholderTextColor="#48636E"
          accessibilityLabel={t('learn.search')}
          autoCorrect={false}
          returnKeyType="search"
          style={{ flex: 1, minHeight: 46, paddingVertical: 9, paddingHorizontal: 12, fontSize: 15, color: '#19323E' }}
        />
        {query ? (
          <Pressable
            className="h-[44px] w-[44px] items-center justify-center"
            onPress={() => setQuery('')}
            accessibilityRole="button"
            accessibilityLabel={t('learn.clearSearch')}
          >
            <Text className="text-[15px] font-bold text-[#285C66]">×</Text>
          </Pressable>
        ) : null}
      </View>

      {showGrid ? (
        /* Chapter grid */
        Array.from({ length: rowCount }, (_, row) => (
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
        ))
      ) : filteredLessons.length > 0 ? (
        /* Saved, Completed or search results */
        <View className="rounded-2xl border border-[#D9E7EB] bg-white px-[10px]">
          {filteredLessons.map((lesson, index) => (
            <LessonRow
              key={lesson.id}
              lesson={lesson}
              locale={locale}
              lessonProgress={progress.lessons[lesson.id]}
              showDivider={index > 0}
              saved={progress.saved.includes(lesson.id)}
              onPress={() => router.push(`/(learn)/lesson/${lesson.id}?from=library` as Href)}
              onToggleSaved={() => update((current) => toggleSaved(current, lesson.id))}
            />
          ))}
        </View>
      ) : (
        /* Empty list message */
        <View className="items-center justify-center gap-[9px] rounded-2xl border border-[#D9E7EB] bg-white p-4">
          <Text className="text-[14px] leading-[21px] text-[#48636E]">{emptyMessage}</Text>
        </View>
      )}
    </LearnPage>
  );
}
