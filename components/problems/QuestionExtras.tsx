import FitImage from '@/components/problems/FitImage';
import { colors } from '@/constants/theme';
import { dashboardImages, icons } from '@/constants/images';
import { text } from '@/data/problems/flow';
import { infoText, type InfoCard, type InfoPart, type QuestionExtras } from '@/data/problems/questionExtras';
import type { Bilingual } from '@/data/problems/types';
import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * Notices above a question's answers: the engine's warning, the pump fault warning
 * and the calm "pump is scheduled off" note (visible-view.js followup).
 */
export function QuestionNotices({ notice, extras }: { notice?: Bilingual; extras: QuestionExtras }) {
    const { t, i18n } = useTranslation();
    const warnings = [notice, extras.pumpFault].filter((item): item is Bilingual => !!item);

    return (
        <>
            {warnings.map((warning) => (
                <View
                    key={warning.en}
                    accessibilityRole="alert"
                    className="flex-row items-start gap-3 rounded-2xl border border-error bg-[#FDECEC] px-4 py-3 mb-4"
                >
                    <Ionicons name="alert-circle" size={22} color="#E5484D" />
                    <Text className="flex-1 text-body font-jakarta-bold text-error">{text(warning, i18n.language)}</Text>
                </View>
            ))}

            {extras.pumpScheduled ? (
                <View className="card--info flex-row items-start gap-3 p-3.5 mb-4">
                    <Image source={icons.info} className="w-6 h-6" resizeMode="contain" />
                    <Text className="flex-1 text-body font-jakarta text-charcoal">{t('problems_notice_pump_scheduled')}</Text>
                </View>
            ) : null}
        </>
    );
}

/** "Saved pool type · Chlorine  Change": the pool profile answered a question, so the owner can check it. */
export function SavedPoolType({ extras }: { extras: QuestionExtras }) {
    const { t } = useTranslation();
    const router = useRouter();
    if (!extras.savedPoolType) return null;

    return (
        <View className="flex-row flex-wrap items-center gap-x-2 mt-1">
            <Text className="text-small font-jakarta text-sub">
                {t('problems_saved_pool_type', {
                    type: t(extras.savedPoolType === 'salt' ? 'problems_pool_type_salt' : 'problems_pool_type_chlorine'),
                })}
            </Text>
            <TouchableOpacity
                onPress={() => router.push('/(pool)/basics' as Href)}
                activeOpacity={0.7}
                accessibilityRole="link"
                className="min-h-11 justify-center"
            >
                <Text className="text-small font-jakarta-bold text-brand-navy underline">{t('problems_change')}</Text>
            </TouchableOpacity>
        </View>
    );
}

type QuestionHelpProps = {
    extras: QuestionExtras;
    /** "Trouble with your test?": one reason was picked. */
    onReportTest: (issue: string) => void;
};

/** Help under a question's answers: info cards, the saved salt reading, test trouble, chart meanings and notes. */
export function QuestionHelp({ extras, onReportTest }: QuestionHelpProps) {
    const { t, i18n } = useTranslation();
    const [showMeanings, setShowMeanings] = useState(false);
    const say = (value: Bilingual) => text(value, i18n.language);

    if (
        !extras.infoCards.length &&
        !extras.chartMeanings.length &&
        !extras.fireNote &&
        !extras.pumpPictureNote &&
        !extras.testProblems.length &&
        !extras.savedSalt
    ) {
        return null;
    }

    return (
        <View className="mt-4 gap-1">
            {extras.savedSalt ? (
                <View className="card--info flex-row items-center gap-3 px-4 py-3 mb-2">
                    <Ionicons name="water" size={18} color={colors.brand.blueDark} />
                    <Text className="flex-1 text-body font-jakarta text-charcoal">
                        <Text className="font-jakarta-bold">{say(extras.savedSalt.label)}</Text> {extras.savedSalt.value} ppm
                    </Text>
                </View>
            ) : null}

            {extras.pumpPictureNote ? (
                <Text className="pb-2 text-small font-jakarta text-sub">{t('problems_pump_picture_note')}</Text>
            ) : null}

            <InfoCardLinks cards={extras.infoCards} />

            {extras.fireNote ? (
                <View className="flex-row items-start gap-2.5 py-2">
                    <Image source={dashboardImages.smallInfoIcon} className="w-5 h-5" resizeMode="contain" />
                    <Text className="flex-1 text-small font-jakarta text-sub">{t('problems_notice_fire_equipment')}</Text>
                </View>
            ) : null}

            {extras.chartMeanings.length ? (
                <View className="card mt-2 overflow-hidden">
                    <TouchableOpacity
                        onPress={() => setShowMeanings(!showMeanings)}
                        activeOpacity={0.7}
                        accessibilityRole="button"
                        accessibilityState={{ expanded: showMeanings }}
                        className="flex-row items-center gap-2.5 px-4 min-h-13"
                    >
                        <Image source={icons.info} className="w-5 h-5" resizeMode="contain" />
                        <Text className="flex-1 text-body font-jakarta-bold text-brand-navy">{t('problems_chart_meanings')}</Text>
                        <Ionicons name={showMeanings ? 'chevron-up' : 'chevron-down'} size={18} color={colors.brand.blueDark} />
                    </TouchableOpacity>

                    {showMeanings
                        ? extras.chartMeanings.map((item) => (
                            <View key={item.label.en} className="px-4 py-3 border-t border-border-default">
                                <Text className="text-body font-jakarta-bold text-charcoal">{say(item.label)}</Text>
                                <Text className="mt-1 text-small font-jakarta text-sub leading-relaxed">{say(item.meaning)}</Text>
                            </View>
                        ))
                        : null}
                </View>
            ) : null}

            {extras.testProblems.length ? <TestTrouble problems={extras.testProblems} onReport={onReportTest} /> : null}

        </View>
    );
}

/** "Trouble with your test?": a closed card that opens to the reasons, one tap reports one. */
export function TestTrouble({ problems, onReport }: { problems: { id: string; label: Bilingual }[]; onReport: (issue: string) => void }) {
    const { t, i18n } = useTranslation();
    const [open, setOpen] = useState(false);
    return (
        <View className="card mt-2 overflow-hidden">
            <TouchableOpacity
                onPress={() => setOpen(!open)}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityState={{ expanded: open }}
                className="flex-row items-center gap-2.5 px-4 min-h-13"
            >
                <Ionicons name="flask-outline" size={20} color={colors.brand.blueDark} />
                <Text className="flex-1 text-body font-jakarta-bold text-brand-navy">{t('problems_test_trouble')}</Text>
                <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.brand.blueDark} />
            </TouchableOpacity>

            {open ? (
                <View className="gap-2 px-4 pb-4 pt-3 border-t border-border-default">
                    {problems.map((problem) => (
                        <TouchableOpacity
                            key={problem.id}
                            onPress={() => onReport(problem.id)}
                            activeOpacity={0.7}
                            accessibilityRole="button"
                            className="rounded-2xl border border-border-default bg-surface-white px-4 py-3 min-h-11 justify-center"
                        >
                            <Text className="text-body font-jakarta-semibold text-charcoal">{text(problem.label, i18n.language)}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            ) : null}
        </View>
    );
}

/** "Learn more" links that open the info card sheet. Used under questions and on treatment steps. */
export function InfoCardLinks({ cards }: { cards: InfoCard[] }) {
    const { i18n } = useTranslation();
    const [openCard, setOpenCard] = useState<InfoCard | null>(null);
    if (!cards.length) return null;

    return (
        <>
            {cards.map((card) => (
                <TouchableOpacity
                    key={card.key}
                    onPress={() => setOpenCard(card)}
                    activeOpacity={0.7}
                    accessibilityRole="button"
                    className="flex-row items-center gap-2.5 self-start min-h-11"
                >
                    <Image source={icons.info} className="w-5 h-5" resizeMode="contain" />
                    <Text className="shrink text-body font-jakarta-bold text-brand-navy underline">
                        {text(card.title, i18n.language)}
                    </Text>
                </TouchableOpacity>
            ))}
            <InfoCardSheet card={openCard} onClose={() => setOpenCard(null)} />
        </>
    );
}

/** A "Learn more" card, full height like the readings info sheet. */
function InfoCardSheet({ card, onClose }: { card: InfoCard | null; onClose: () => void }) {
    const { t, i18n } = useTranslation();

    return (
        <Modal visible={!!card} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
            <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
                <View className="px-5 pt-2">
                    <TouchableOpacity
                        onPress={onClose}
                        activeOpacity={0.7}
                        accessibilityRole="button"
                        accessibilityLabel={t('problems_info_close')}
                        className="w-10 h-10 rounded-full bg-surface-white border border-border-default items-center justify-center"
                    >
                        <Ionicons name="close" size={20} color={colors.brand.navy} />
                    </TouchableOpacity>
                </View>

                {card ? (
                    <ScrollView
                        style={{ flex: 1 }}
                        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}
                        showsVerticalScrollIndicator={false}
                    >
                        <Image source={icons.info} className="w-10 h-10" resizeMode="contain" />
                        <Text className="mt-3 text-h1 font-jakarta-extrabold text-brand-navy">{text(card.title, i18n.language)}</Text>
                        <View className="mt-5 gap-4">
                            {card.blocks.map((block, index) => (
                                <InfoBlockView key={index} block={block} language={i18n.language} />
                            ))}
                        </View>
                    </ScrollView>
                ) : null}

                <View className="px-5 pb-6 pt-2">
                    <TouchableOpacity onPress={onClose} activeOpacity={0.85} className="btn btn--primary">
                        <Text className="btn__label btn__label--primary">{t('problems_info_close')}</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </Modal>
    );
}

/** One part of an info card: a picture or a text block. */
function InfoBlockView({ block, language }: { block: InfoPart; language: string }) {
    const say = (value: Bilingual) => text(value, language);

    if (block.picture) {
        return <FitImage source={(language.startsWith('es') && block.picture.es) || block.picture.en} />;
    }

    if (block.heading) {
        return <RichText value={say(block.heading)} className="mt-2 text-body-lg font-jakarta-bold text-brand-navy" />;
    }
    if (block.callout) {
        return (
            <View className="card--warning flex-row items-start gap-3 p-3.5">
                <Ionicons name="warning" size={20} color={colors.status.warning} />
                <RichText value={say(block.callout)} className="flex-1 text-body font-jakarta text-charcoal leading-relaxed" />
            </View>
        );
    }
    if (block.items || block.orderedItems) {
        const ordered = !!block.orderedItems;
        return (
            <View className="gap-3">
                {(block.orderedItems ?? block.items ?? []).map((item, index) => (
                    <View key={index} className="flex-row items-start gap-3">
                        {ordered ? (
                            <View className="w-6 h-6 rounded-full bg-surface-soft-aqua items-center justify-center">
                                <Text className="text-tiny font-jakarta-extrabold text-brand-navy">{index + 1}</Text>
                            </View>
                        ) : (
                            <View className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2.5 mx-1" />
                        )}
                        <RichText value={say(item)} className="flex-1 text-body font-jakarta text-charcoal leading-relaxed" />
                    </View>
                ))}
            </View>
        );
    }
    if (block.comparison || block.table) {
        const rows = block.comparison
            ? block.comparison.map(({ label, text: detail }) => [infoText(label, language), infoText(detail, language)])
            : (block.table?.rows ?? []).map((row) => [say(row[0]), say(row[1])]);
        const headers = block.table?.headers.map(say);
        return (
            <View className="card overflow-hidden">
                {headers ? (
                    <View className="flex-row gap-3 px-4 py-2.5 bg-surface-soft-aqua">
                        {headers.map((header) => (
                            <RichText key={header} value={header} className="flex-1 text-small font-jakarta-bold text-brand-navy" />
                        ))}
                    </View>
                ) : null}
                {rows.map(([label, detail], index) => (
                    <View key={index} className={`px-4 py-3 ${index > 0 || headers ? 'border-t border-border-default' : ''}`}>
                        <RichText value={label} className="text-body font-jakarta-bold text-charcoal" />
                        <RichText value={detail} className="mt-1 text-small font-jakarta text-sub leading-relaxed" />
                    </View>
                ))}
            </View>
        );
    }
    if (block.text) {
        return <RichText value={say(block.text)} className="text-body font-jakarta text-charcoal leading-relaxed" />;
    }
    return null;
}

/** Text with the sibling's **bold** marks. */
function RichText({ value, className }: { value: string; className: string }) {
    const parts = value.split(/\*\*([^*]+)\*\*/g);
    return (
        <Text className={className}>
            {parts.map((part, index) =>
                index % 2 === 1 ? (
                    <Text key={index} className="font-jakarta-bold">
                        {part}
                    </Text>
                ) : (
                    part
                ),
            )}
        </Text>
    );
}
