import FitImage from '@/components/problems/FitImage';
import { infoCardImages } from '@/constants/images';
import { colors } from '@/constants/theme';
import { filterCare, type FilterCareKind, type FilterCareStep } from '@/data/problems/engine';
import { text } from '@/data/problems/flow';
import type { Bilingual } from '@/data/problems/types';
import { Ionicons } from '@expo/vector-icons';
import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

type FilterCareGuideProps = {
    /** The heater step calls it "Filter cleaning steps by type". */
    byType: boolean;
    /** The owner's filter type: the guide opens on that type only. */
    kind?: string;
};

/** "How to clean my filter" on filter steps (filter-care.js filterCareGuide). */
export default function FilterCareGuide({ byType, kind }: FilterCareGuideProps) {
    const { t, i18n } = useTranslation();
    const say = (value: Bilingual) => text(value, i18n.language);
    const selected = filterCare.find((item) => item.id === kind);
    const kinds = selected ? [selected] : filterCare;

    return (
        <Collapsible
            title={t(byType ? 'problems_filter_guide_by_type' : 'problems_filter_guide')}
            icon="construct-outline"
            startOpen={!!selected}
            boxed
        >
            <Text className="text-body font-jakarta text-charcoal leading-6">
                {t(selected ? 'problems_filter_guide_intro_selected' : 'problems_filter_guide_intro')}
            </Text>

            <View className="card--warning px-3.5 py-3 gap-2">
                <Text className="text-body font-jakarta-bold text-charcoal">{t('problems_filter_safety_title')}</Text>
                {['problems_filter_safety_pump', 'problems_filter_safety_pressure', 'problems_filter_safety_valves'].map((key) => (
                    <View key={key} className="flex-row items-start gap-2.5">
                        <View className="w-1.5 h-1.5 rounded-full bg-charcoal mt-2.5" />
                        <Text className="flex-1 text-body font-jakarta text-charcoal leading-6">{t(key)}</Text>
                    </View>
                ))}
            </View>

            {kinds.map((item) => (
                <Collapsible key={item.id} title={say(item.title)} startOpen={!!selected}>
                    <FilterKind item={item} />
                </Collapsible>
            ))}
        </Collapsible>
    );
}

/** One filter type: what it looks like, the example drawing and its cleaning steps. */
function FilterKind({ item }: { item: FilterCareKind }) {
    const { t, i18n } = useTranslation();
    const say = (value: Bilingual) => text(value, i18n.language);
    const picture = (i18n.language.startsWith('es') && infoCardImages[`filter:${item.id}:es`]) || infoCardImages[`filter:${item.id}`];

    return (
        <>
            <Text className="text-body font-jakarta text-charcoal leading-6">{say(item.intro)}</Text>
            {picture ? (
                <View className="gap-1.5">
                    <FitImage source={picture} />
                    <Text className="text-small font-jakarta text-sub">{t('problems_filter_example_caption')}</Text>
                </View>
            ) : null}
            {item.method ? <Text className="text-body font-jakarta-bold text-brand-navy">{say(item.method)}</Text> : null}
            <StepList steps={item.steps} />
            {item.deepTitle && item.deepSteps ? (
                <Collapsible title={say(item.deepTitle)}>
                    <StepList steps={item.deepSteps} />
                </Collapsible>
            ) : null}
            <Text className="text-small font-jakarta text-sub leading-5">{say(item.note)}</Text>
        </>
    );
}

function StepList({ steps }: { steps: FilterCareStep[] }) {
    const { i18n } = useTranslation();
    return (
        <View className="gap-3">
            {steps.map((step, index) => (
                <View key={index} className="flex-row items-start gap-3">
                    <View className="w-6 h-6 rounded-full bg-surface-soft-aqua items-center justify-center">
                        <Text className="text-tiny font-jakarta-extrabold text-brand-navy">{index + 1}</Text>
                    </View>
                    <View className="flex-1">
                        <Text className="text-body font-jakarta-bold text-charcoal">{text(step.title, i18n.language)}</Text>
                        <Text className="text-body font-jakarta text-sub leading-6 mt-0.5">{text(step.body, i18n.language)}</Text>
                    </View>
                </View>
            ))}
        </View>
    );
}

type CollapsibleProps = {
    title: string;
    children: ReactNode;
    startOpen?: boolean;
    icon?: keyof typeof Ionicons.glyphMap;
    /** The outer guide sits in a card; inner sections are plain rows. */
    boxed?: boolean;
};

/** A section that opens and closes, like the sibling's details/summary. */
export function Collapsible({ title, children, startOpen = false, icon, boxed = false }: CollapsibleProps) {
    const [open, setOpen] = useState(startOpen);
    return (
        <View className={boxed ? 'card overflow-hidden' : 'border-t border-border-default'}>
            <TouchableOpacity
                onPress={() => setOpen(!open)}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityState={{ expanded: open }}
                className={`flex-row items-center gap-2.5 min-h-12 ${boxed ? 'px-4' : ''}`}
            >
                {icon ? <Ionicons name={icon} size={18} color={colors.brand.blueDark} /> : null}
                <Text className="flex-1 text-body font-jakarta-bold text-brand-navy">{title}</Text>
                <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.brand.blueDark} />
            </TouchableOpacity>
            {open ? <View className={`gap-3 pb-4 ${boxed ? 'px-4' : ''}`}>{children}</View> : null}
        </View>
    );
}
