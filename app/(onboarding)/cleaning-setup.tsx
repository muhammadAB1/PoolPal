import AppImage from '@/components/AppImage';
import { cleaningSetupImages, icons } from '@/constants/images';
import {
    CLEANING_TYPES,
    cleaningTypeTranslationKeys,
} from '@/data/poolCleaningSetup';
import { useSupabase } from '@/hooks/supabaseHooks';
import { parseRemainingSteps, resumeOnboardingHref } from '@/lib/onboardingFlow';
import type { CleaningType } from '@/lib/types';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Image,
    ImageSourcePropType,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type CleaningSetupScreenProps = {
    /** Preselects a cleaning type, e.g. the pool's current `cleaning_type` when editing from the Pool tab. */
    initialCleaningType?: CleaningType | null;
    /** Hides "Skip for now". Defaults to true (onboarding keeps the skip option). */
    showSkip?: boolean;
    /**
     * When provided, this screen is being embedded (e.g. from the Cleaning review "Edit" action)
     * instead of rendered as an onboarding route. On success this is called instead of the
     * normal onboarding navigation, and the outer SafeAreaView is skipped so the parent screen
     * stays in control of the safe area and header.
     */
    onSuccess?: () => void;
    /** Defaults to true for onboarding. Pool tab Edit passes false because it refreshes the provider itself. */
    markStale?: boolean;
};

export default function CleaningSetupScreen({
    initialCleaningType,
    showSkip = true,
    onSuccess,
    markStale = true,
}: CleaningSetupScreenProps = {}) {
    const router = useRouter();
    const { t } = useTranslation();
    const { poolCleaningInsert } = useSupabase();
    const { resume, remaining } = useLocalSearchParams<{ resume?: string; remaining?: string }>();
    const isResuming = resume === '1';
    const remainingSteps = parseRemainingSteps(remaining);
    const isEmbedded = Boolean(onSuccess);

    const [cleaningType, setCleaningType] = useState<CleaningType>(initialCleaningType ?? 'Robotic');
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const scrollViewRef = useRef<ScrollView>(null);

    async function handleContinue() {
        setErrorMessage(null);
        setIsSubmitting(true);

        try {
            const { error } = await poolCleaningInsert({
                props: { cleaningType },
                markStale,
            });

            if (error) {
                setErrorMessage(error.message);
                return;
            }

            if (onSuccess) {
                onSuccess();
                return;
            }

            router.push(isResuming ? resumeOnboardingHref(remainingSteps) : ('/weekly-reminder' as Href));
        } catch (error) {
            setErrorMessage(
                error instanceof Error ? error.message : t('pool_basics_error')
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    function handleSkipForNow() {
        router.push(isResuming ? resumeOnboardingHref(remainingSteps) : ('/weekly-reminder' as Href));
    }

    const content = (
        <>
            <ScrollView
                contentContainerStyle={{ paddingBottom: 120 }}
                showsVerticalScrollIndicator={false}
                ref={scrollViewRef}
            >
                <View className="flex-1 px-5 pt-2 -mt-6">
                    <Text className="text-h1 font-jakarta-extrabold text-brand-navy mt-6">
                        {t('cleaning_setup_title')}
                    </Text>
                    <Text className="text-body font-jakarta text-sub mt-1">
                        {t('cleaning_setup_subtitle')}
                    </Text>

                    <View className="mt-6 gap-3">
                        {CLEANING_TYPES.map((value) => {
                            const keys = cleaningTypeTranslationKeys[value];

                            return (
                                <CleaningOptionCard
                                    key={value}
                                    image={cleaningSetupImages[value]}
                                    label={t(keys.label)}
                                    description={t(keys.description)}
                                    selected={cleaningType === value}
                                    onPress={() => {
                                        setCleaningType(value);
                                        setErrorMessage(null);
                                    }}
                                />
                            );
                        })}

                    </View>
                </View>
            </ScrollView>

            <View className="absolute bottom-0 left-0 right-0 bg-surface-white px-5 pt-3 pb-7 border-t border-border-default">
                {errorMessage ? (
                    <Text className="text-body font-jakarta text-error mb-3 text-center">
                        {errorMessage}
                    </Text>
                ) : null}
                <TouchableOpacity
                    className={`rounded-full py-4.25 items-center justify-center ${isSubmitting ? 'btn--disabled' : 'btn--primary'}`}
                    onPress={handleContinue}
                    activeOpacity={0.85}
                    disabled={isSubmitting}
                >
                    <Text className="text-button font-jakarta-bold btn__label--primary">
                        {t('cleaning_setup_continue')}
                    </Text>
                </TouchableOpacity>

                {showSkip ? (
                    <TouchableOpacity
                        className="items-center justify-center mt-3.5 py-1"
                        onPress={handleSkipForNow}
                        activeOpacity={0.7}
                    >
                        <Text className="text-body font-jakarta-bold text-brand-blue">
                            {t('cleaning_setup_skip_for_now')}
                        </Text>
                    </TouchableOpacity>
                ) : null}
            </View>
        </>
    );

    if (isEmbedded) {
        return <View className="flex-1">{content}</View>;
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            {content}
        </SafeAreaView>
    );
}

interface CleaningOptionCardProps {
    image: ImageSourcePropType;
    label: string;
    description: string;
    selected: boolean;
    onPress: () => void;
}

function CleaningOptionCard({
    image,
    label,
    description,
    selected,
    onPress,
}: CleaningOptionCardProps) {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            className={`flex-row items-center rounded-2xl px-3 py-3 border-[1.5px] gap-3 ${selected
                ? 'bg-surface-soft-aqua border-brand-aqua'
                : 'bg-surface-white border-border-default'
                }`}
        >
            <AppImage
                source={image}
                className="w-15 h-15 rounded-xl"
                contentFit="cover"
            />

            <View className="flex-1 pr-1">
                <Text className="text-body font-jakarta-bold text-charcoal">
                    {label}
                </Text>
                <Text className="mt-0.5 text-small font-jakarta text-sub">
                    {description}
                </Text>
            </View>

            <Image
                source={selected ? icons.selectedCheckBadge : icons.unselectedRadioIndicator}
                className="w-5.5 h-5.5"
                resizeMode="contain"
            />
        </TouchableOpacity>
    );
}
