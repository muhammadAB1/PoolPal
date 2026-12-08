import { Collapsible } from '@/components/problems/FilterCareGuide';
import TreatmentText from '@/components/problems/TreatmentText';
import { colors } from '@/constants/theme';
import type { PlanDetail, PlanExtras, TextBlock } from '@/data/problems/plan';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

/** Saved details shown above the checklist: salt system, pump observations, equipment (visible-view.js plan). */
export function PlanExtrasTop({ extras }: { extras: PlanExtras }) {
    const { t } = useTranslation();
    const { salt, saltAlert, pumpObservations, equipment } = extras;
    if (!salt && !saltAlert && !pumpObservations && !equipment) return null;

    return (
        <View className="mt-5 gap-3">
            {salt ? (
                <Collapsible title={t('problems_plan_salt_details')} icon="hardware-chip-outline" boxed>
                    <DetailList details={salt} />
                </Collapsible>
            ) : null}

            {saltAlert ? <Callout blocks={saltAlert} /> : null}

            {pumpObservations ? (
                <View className="gap-2">
                    <Text className="text-h3 font-jakarta-extrabold text-brand-navy">{pumpObservations.title}</Text>
                    <Text className="text-body font-jakarta text-sub leading-6">{pumpObservations.reason}</Text>
                    <Collapsible title={t('problems_plan_pump_observations')} icon="speedometer-outline" boxed>
                        <Text className="text-body font-jakarta text-charcoal leading-6">{pumpObservations.evidence}</Text>
                    </Collapsible>
                </View>
            ) : null}

            {equipment ? (
                <Collapsible title={t('problems_plan_equipment_details')} icon="construct-outline" boxed>
                    <DetailList details={equipment} />
                    <Text className="text-small font-jakarta text-sub leading-5">{t('problems_plan_equipment_manual')}</Text>
                </Collapsible>
            ) : null}
        </View>
    );
}

/** Notes shown after the checklist: heater guide, pump flow check, sunscreen, cleanup, sewage and professional help. */
export function PlanExtrasBottom({ extras }: { extras: PlanExtras }) {
    const { t } = useTranslation();
    const { heaterModel, heaterMessage, pumpFlowNote, sunscreen, cleanupNote, sewageAlternative, professionalHelp } = extras;
    if (!heaterModel && !heaterMessage && !pumpFlowNote && !sunscreen && !cleanupNote && !sewageAlternative && !professionalHelp) {
        return null;
    }

    return (
        <View className="mt-6 gap-3">
            {heaterModel ? (
                <Text className="text-body font-jakarta text-sub leading-6">
                    {t('problems_plan_heater_guide')} <Text className="font-jakarta-bold text-charcoal">{heaterModel}</Text>.
                </Text>
            ) : null}

            {heaterMessage ? <Callout blocks={heaterMessage} /> : null}

            {pumpFlowNote ? <Text className="text-body font-jakarta text-charcoal leading-6">{pumpFlowNote}</Text> : null}

            {sunscreen ? (
                <Collapsible title={t('problems_plan_sunscreen_title')} icon="sunny-outline" boxed>
                    <Text className="text-body font-jakarta text-charcoal leading-6">{t('problems_plan_sunscreen_body')}</Text>
                </Collapsible>
            ) : null}

            {cleanupNote ? (
                <View className="card--info flex-row items-start gap-2.5 px-3.5 py-3">
                    <Ionicons name="information-circle" size={20} color={colors.brand.blueDark} />
                    <Text className="flex-1 text-body font-jakarta text-charcoal leading-6">{cleanupNote}</Text>
                </View>
            ) : null}

            {sewageAlternative ? (
                <Collapsible title={sewageAlternative.title} icon="swap-horizontal-outline" boxed>
                    <TreatmentText blocks={sewageAlternative.blocks} />
                </Collapsible>
            ) : null}

            {professionalHelp ? <ProfessionalHelp help={professionalHelp} /> : null}
        </View>
    );
}

/** "Consider professional help": on the plan page, or at the top of the sewage step that offers it. */
export function ProfessionalHelp({ help }: { help: { title: string; body: string } }) {
    return (
        <Collapsible title={help.title} icon="people-outline" boxed>
            <Text className="text-body font-jakarta text-charcoal leading-6">{help.body}</Text>
        </Collapsible>
    );
}

function DetailList({ details }: { details: PlanDetail[] }) {
    return (
        <View className="gap-1.5">
            {details.map((detail) => (
                <Text key={detail.label} className="text-body font-jakarta text-charcoal leading-6">
                    <Text className="font-jakarta-bold">{detail.label}:</Text> {detail.value}
                </Text>
            ))}
        </View>
    );
}

/** A saved salt or heater message and what it means. */
function Callout({ blocks }: { blocks: TextBlock[] }) {
    return (
        <View className="card--info flex-row items-start gap-2.5 px-3.5 py-3">
            <Ionicons name="chatbox-ellipses-outline" size={20} color={colors.brand.blueDark} />
            <View className="flex-1">
                <TreatmentText blocks={blocks} />
            </View>
        </View>
    );
}
