import ChapterRow from '@/components/learn/ChapterRow';
import LearnPage from '@/components/learn/LearnPage';
import LessonRow from '@/components/learn/LessonRow';
import { learnChapterImages } from '@/constants/images';
import { colors, fontFamily, shadow } from '@/constants/theme';
import {
  chapterNumberById,
  contentLocale,
  LESSON_CARD_COUNT,
  matchesLesson,
  recommendedLesson,
  toggleSaved,
} from '@/data/learn';
import { chapters, lessons } from '@/data/learnCurriculum';
import { useLearn } from '@/providers/LearnProvider';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';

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
  const nextChapterNumber = nextLesson ? (chapterNumberById.get(nextLesson.chapterId) ?? 1) : 1;
  const done = Object.values(progress.lessons).filter((lesson) => lesson.complete).length;
  const courseProgressLabel = t('learn.courseProgress', { done, total: lessons.length });
  // The card the Up next lesson resumes on (0 for a lesson not started yet).
  const currentCard = nextProgress?.index ?? 0;

  // Up next button: "Start first lesson" for a brand-new user, "Resume" for a started lesson.
  const startLabel = nextProgress
    ? t('learn.resume')
    : done === 0 && nextLesson?.id === lessons[0]?.id
      ? t('learn.startFirst')
      : t('learn.start');

  // Which list shows under the filters. Resets to the chapter list when the screen reloads.
  const [filter, setFilter] = useState<LibraryFilter>('all');
  const filters: { key: LibraryFilter; label: string }[] = [
    { key: 'all', label: t('learn.filterAll') },
    { key: 'saved', label: t('learn.filterSaved', { count: progress.saved.length }) },
    { key: 'completed', label: t('learn.filterCompleted', { count: done }) },
  ];
  // Search text. Searches inside the selected filter (all, saved or completed lessons).
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  // The chapter list shows only when nothing is filtered or searched.
  const showChapters = filter === 'all' && !trimmedQuery;

  // Lessons for the list, in course order.
  const filteredLessons = showChapters
    ? []
    : lessons.filter((lesson) => {
        if (filter === 'saved' && !progress.saved.includes(lesson.id)) return false;
        if (filter === 'completed' && !progress.lessons[lesson.id]?.complete) return false;
        return !trimmedQuery || matchesLesson(lesson, locale, trimmedQuery);
      });
  const emptyMessage = trimmedQuery
    ? t('learn.noMatches')
    : t(filter === 'saved' ? 'learn.savedEmpty' : 'learn.completedEmpty');

  const openNextLesson = () => {
    if (nextLesson) router.push(`/(learn)/lesson/${nextLesson.id}?from=library` as Href);
  };

  return (
    <LearnPage inTabs>
      {/* One readable column, centred on tablets. */}
      <View className="w-full max-w-[680px] self-center">
        <Text accessibilityRole="header" className="text-h1 font-jakarta-extrabold text-brand-navy">
          {t('learn.title')}
        </Text>
        <Text className="mt-1 text-body font-jakarta text-sub">{t('learn.intro')}</Text>

        {/* Up next: the one lesson to continue, or a finished-course message */}
        <View className="mt-6">
          <Text className="section__title">{t('learn.upNext')}</Text>
          {nextLesson ? (
            <View className="mt-3 rounded-[20px] border border-[#C9E8F7] bg-surface-soft-aqua p-4">
              <View className="flex-row items-center gap-3.5">
                <View className="h-[60px] w-[60px] shrink-0 items-center justify-center rounded-2xl bg-surface-white">
                  <Image
                    source={learnChapterImages[nextLesson.chapterId]}
                    className="h-[52px] w-[52px]"
                    resizeMode="contain"
                    accessible={false}
                  />
                </View>
                <View className="min-w-0 flex-1">
                  <Text className="text-h3 font-jakarta-extrabold text-brand-navy" numberOfLines={2}>
                    {nextLesson.title[locale]}
                  </Text>
                  <Text className="mt-1 text-small font-jakarta-semibold text-sub" numberOfLines={1}>
                    {nextProgress
                      ? t('learn.upNextMeta', {
                          number: nextChapterNumber,
                          current: nextProgress.index + 1,
                          total: LESSON_CARD_COUNT,
                        })
                      : t('learn.upNextMetaNew', { number: nextChapterNumber })}
                  </Text>
                </View>
              </View>

              {/* The lesson's 4 cards as steps: done, where you are, still to come */}
              <View className="mt-4 border-t border-[#C9E8F7] pt-4">
                {nextLesson.cards[locale].map((card, index) => {
                  const step = index < currentCard ? 'done' : index === currentCard ? 'current' : 'todo';
                  const isLast = index === LESSON_CARD_COUNT - 1;
                  const stateLabel =
                    step === 'done' ? `, ${t('learn.complete')}` : step === 'current' ? `, ${t('learn.inProgress')}` : '';
                  return (
                    <View
                      key={card.index}
                      className="flex-row gap-3"
                      accessible
                      accessibilityLabel={`${t('learn.cardNumber', { number: index + 1 })}: ${card.title}${stateLabel}`}
                    >
                      <View className="w-6 items-center">
                        {step === 'done' ? (
                          <View className="h-6 w-6 items-center justify-center rounded-full bg-success">
                            <Ionicons name="checkmark" size={14} color={colors.surface.white} />
                          </View>
                        ) : step === 'current' ? (
                          <View className="h-6 w-6 items-center justify-center rounded-full border-2 border-brand-blue bg-surface-white">
                            <View className="h-2.5 w-2.5 rounded-full bg-brand-blue" />
                          </View>
                        ) : (
                          <View className="h-6 w-6 items-center justify-center rounded-full border-2 border-[#C9E8F7] bg-surface-white">
                            <Text className="text-tiny font-jakarta-bold text-sub">{index + 1}</Text>
                          </View>
                        )}
                        {/* Line down to the next step; teal once this step is done. */}
                        {!isLast ? (
                          <View
                            className={`my-1 w-0.5 flex-1 rounded-full ${step === 'done' ? 'bg-brand-aqua' : 'bg-[#C9E8F7]'}`}
                          />
                        ) : null}
                      </View>
                      <Text
                        className={`flex-1 pt-0.5 text-body ${isLast ? '' : 'pb-4'} ${
                          step === 'done'
                            ? 'font-jakarta text-sub'
                            : step === 'current'
                              ? 'font-jakarta-bold text-brand-navy'
                              : 'font-jakarta text-charcoal'
                        }`}
                        numberOfLines={2}
                      >
                        {card.title}
                      </Text>
                    </View>
                  );
                })}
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

          {/* Whole-course progress, in one quiet line */}
          <View
            className="mt-3 flex-row items-center gap-3"
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel={courseProgressLabel}
            accessibilityValue={{ min: 0, max: lessons.length, now: done }}
          >
            <View className="h-1.5 flex-1 overflow-hidden rounded-full bg-border-default">
              <View className="h-full rounded-full bg-brand-blue" style={{ width: `${(done / lessons.length) * 100}%` }} />
            </View>
            <Text className="text-small font-jakarta-semibold text-sub">{courseProgressLabel}</Text>
          </View>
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
                  onPress={() => setFilter(key)}
                  hitSlop={{ top: 6, bottom: 6 }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                >
                  <Text className={`filter-chip__label ${active ? 'filter-chip__label--active' : ''}`}>{label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View className="mt-4">
            {showChapters ? (
              <View className="card px-4">
                {chapters.map((chapter, index) => (
                  <ChapterRow
                    key={chapter.id}
                    chapter={chapter}
                    number={index + 1}
                    locale={locale}
                    lessonProgress={progress.lessons}
                    showDivider={index > 0}
                    onPress={() => router.push(`/(learn)/chapter/${chapter.id}` as Href)}
                  />
                ))}
              </View>
            ) : filteredLessons.length > 0 ? (
              /* Saved, Completed or search results */
              <View className="card px-4">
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
              <View className="search-empty pt-8">
                <View className="search-empty__icon">
                  <Ionicons
                    name={trimmedQuery ? 'search-outline' : filter === 'saved' ? 'bookmark-outline' : 'checkmark-done-outline'}
                    size={28}
                    color={colors.brand.blueDark}
                  />
                </View>
                <Text className="search-empty__body mt-3">{emptyMessage}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </LearnPage>
  );
}
