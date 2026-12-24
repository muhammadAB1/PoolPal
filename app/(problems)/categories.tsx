import ProblemRow from '@/components/problems/ProblemRow';
import ProblemsHeader from '@/components/problems/ProblemsHeader';
import ProblemsLoadError from '@/components/problems/ProblemsLoadError';
import ProblemsLoadingBar from '@/components/problems/ProblemsLoadingBar';
import { colors } from '@/constants/colors';
import { PROBLEM_CATEGORIES, problemsInCategory } from '@/data/problems/categories';
import { presentations } from '@/data/problems/engine';
import { text } from '@/data/problems/flow';
import { toPlanTier } from '@/data/subscriptionPlans';
import { problemImage } from '@/data/problems/optionImages';
import { hasPlus } from '@/lib/user';
import { useAuth } from '@/providers/AuthProvider';
import { monthStart, useProblems } from '@/providers/ProblemsProvider';
import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/** First page of Solve Visible Problems: plan usage, the pool's open and resolved problems, then the 15 categories. */
export default function ProblemCategoriesScreen() {
    const router = useRouter();
    const { t, i18n } = useTranslation();
    const { plan } = useAuth();
    const { openCases, resolvedCases, usage, loadState, resume } = useProblems();
    const paid = hasPlus(plan);
    const tier = toPlanTier(plan);
    // The monthly reset is counted in UTC like the database; a resolved date uses the phone's time zone.
    const day = (date: Date, timeZone?: string) => date.toLocaleDateString(i18n.language, { month: 'long', day: 'numeric', timeZone });

    // One line under the bars: what is blocking a new problem, or when the monthly count starts again.
    const full = (key: string) => usage.some((item) => item.key === key && item.limit !== null && item.used >= item.limit);
    const reset = day(monthStart(1), 'UTC');
    const note = full('month')
        ? t('problems_usage_note_month', { date: reset })
        : full('open') || full('openPool')
          ? t(paid ? 'problems_usage_note_open_pool' : 'problems_usage_note_open')
          : paid
            ? null
            : t('problems_usage_note_reset', { date: reset });

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            <ProblemsHeader onBack={() => router.back()} />
            {loadState === 'loading' ? <ProblemsLoadingBar /> : null}

            <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
                <View className="px-5 pt-4">
                    <Text className="text-h1 font-jakarta-extrabold text-brand-navy">
                        {t('problems_categories_title')}
                    </Text>
                    <Text className="text-body font-jakarta text-sub mt-1">{t('problems_categories_subtitle')}</Text>

                    {loadState === 'error' ? (
                        <View className="mt-6">
                            <ProblemsLoadError />
                        </View>
                    ) : null}

                    {/* Plan usage: how many problems can still be started. Hidden until the read is done, so it never shows a false 0. */}
                    {loadState === 'ready' ? (
                        <View className="card px-4 py-4 mt-6">
                            <View className="flex-row items-center justify-between gap-3">
                                <Text className="text-body-lg font-jakarta-extrabold text-brand-navy">
                                    {t('problems_usage_title', { plan: t(`plans.names.${tier}`) })}
                                </Text>
                                {paid ? null : (
                                    <TouchableOpacity
                                        onPress={() => router.push('/(subscription)/plans' as Href)}
                                        activeOpacity={0.7}
                                        hitSlop={12}
                                        accessibilityRole="link"
                                    >
                                        <Text className="text-body font-jakarta-bold text-brand-blue-dark">{t('problems_usage_upgrade')}</Text>
                                    </TouchableOpacity>
                                )}
                            </View>

                            {usage.map((item) => {
                                const label = t(`problems_usage_${item.key}`);
                                const unlimited = item.limit === null;
                                const count = unlimited ? t('problems_usage_unlimited') : t('problems_usage_count', { used: item.used, limit: item.limit });
                                // Unlimited fills the bar with the plan's own gradient; a used-up limit turns amber.
                                const fill = unlimited ? `progress-bar__fill--${tier}` : item.used >= (item.limit ?? 0) ? 'progress-bar__fill--warning' : '';
                                return (
                                    <View
                                        key={item.key}
                                        className="mt-4"
                                        accessible
                                        accessibilityRole="progressbar"
                                        accessibilityLabel={`${label}, ${count}`}
                                        accessibilityValue={unlimited ? { text: count } : { min: 0, max: item.limit ?? 0, now: Math.min(item.used, item.limit ?? 0) }}
                                    >
                                        <View className="flex-row items-center justify-between mb-2">
                                            <Text className="text-body font-jakarta text-sub">{label}</Text>
                                            <Text className="text-body font-jakarta-bold text-charcoal" style={{ fontVariant: ['tabular-nums'] }}>
                                                {count}
                                            </Text>
                                        </View>
                                        <View className="progress-bar">
                                            <View
                                                className={`progress-bar__fill ${fill}`}
                                                style={{ width: unlimited ? '100%' : `${Math.min(1, item.used / (item.limit ?? 1)) * 100}%` }}
                                            />
                                        </View>
                                    </View>
                                );
                            })}

                            {note ? <Text className="text-body font-jakarta text-sub mt-4">{note}</Text> : null}
                        </View>
                    ) : null}

                    {openCases.length > 0 ? (
                        <View className="mt-6 gap-3">
                            <Text className="text-h3 font-jakarta-extrabold text-brand-navy">{t('problems_open_title')}</Text>
                            {openCases.map((row) => (
                                <ProblemRow
                                    key={row.id}
                                    title={text(presentations[row.problem_id].title, i18n.language)}
                                    subtitle={t('problems_open_steps', { count: row.completed_steps.length })}
                                    image={problemImage(row.problem_id)}
                                    onPress={() => resume(row)}
                                />
                            ))}
                        </View>
                    ) : null}

                    {/* Resolved this month: for information, so the usage numbers make sense. */}
                    {resolvedCases.length > 0 ? (
                        <View className="mt-6">
                            <Text className="text-h3 font-jakarta-extrabold text-brand-navy">{t('problems_resolved_title')}</Text>
                            <View className="card mt-3 px-4">
                                {resolvedCases.map((row, index) => (
                                    <View
                                        key={row.id}
                                        className={`flex-row items-center gap-3 py-3.5 ${index > 0 ? 'border-t border-border-default' : ''}`}
                                    >
                                        <Ionicons name="checkmark-circle" size={22} color={colors.status.success} />
                                        <View className="flex-1">
                                            <Text className="text-body-lg font-jakarta-bold text-charcoal">
                                                {text(presentations[row.problem_id].title, i18n.language)}
                                            </Text>
                                            <Text className="text-body font-jakarta text-sub mt-0.5">
                                                {t('problems_resolved_on', { date: day(new Date(row.completed_at)) })}
                                            </Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        </View>
                    ) : null}

                    <View className="mt-6 gap-3">
                        {PROBLEM_CATEGORIES.map((category) => (
                            <ProblemRow
                                key={category.id}
                                title={t(category.labelKey)}
                                subtitle={t('problems_category_count', {
                                    count: problemsInCategory(category.id).length,
                                })}
                                onPress={() => router.push(`/(problems)/category/${category.id}` as Href)}
                            />
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
