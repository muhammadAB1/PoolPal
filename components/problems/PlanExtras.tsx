import { Collapsible } from '@/components/problems/FilterCareGuide';
import TreatmentText from '@/components/problems/TreatmentText';
import ProductImage from '@/components/shop/ProductImage';
import { colors, shadow } from '@/constants/theme';
import type { PlanDetail, PlanExtras, PlanProducts, TextBlock } from '@/data/problems/plan';
import { getProduct } from '@/data/shop';
import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Linking, Text, TouchableOpacity, View } from 'react-native';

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

/**
 * "Recommended products & tools" under the plan (shop-products.js recommendedProductsSection).
 * A pick that is also in our Shop shows its photo and opens there; the others open the sibling's product link.
 */
export function PlanProductList({ products }: { products: PlanProducts }) {
    const router = useRouter();

    return (
        <View className="ask-products mt-6" style={shadow.card}>
            <View className="ask-products__header">
                <Ionicons name="bag-handle-outline" size={18} color={colors.brand.blueDark} />
                <Text className="ask-products__title" accessibilityRole="header">
                    {products.heading}
                </Text>
            </View>
            {products.intro ? <Text className="text-body font-jakarta text-sub pb-3">{products.intro}</Text> : null}
            {products.needs.map((need) => (
                <Text key={need} className="text-body font-jakarta text-charcoal pb-3">
                    {need}
                </Text>
            ))}

            {products.items.map((item) => {
                const shopProduct = getProduct(item.asin);
                return (
                    <TouchableOpacity
                        key={item.id}
                        className="ask-product items-start"
                        activeOpacity={0.7}
                        accessibilityRole={shopProduct ? 'button' : 'link'}
                        accessibilityLabel={`${item.name}, ${item.kind}`}
                        onPress={() =>
                            shopProduct ? router.push(`/(shop)/product/${shopProduct.id}` as Href) : Linking.openURL(item.url)
                        }
                    >
                        <View className="ask-product__image items-center justify-center">
                            {shopProduct ? (
                                <ProductImage source={shopProduct.image} imageStyle={shopProduct.imageStyle} padding="10%" />
                            ) : (
                                <Ionicons name="cube-outline" size={24} color={colors.brand.blueDark} />
                            )}
                        </View>
                        <View className="min-w-0 flex-1 gap-1">
                            <Text className="ask-product__label">{item.kind}</Text>
                            <Text className="ask-product__name">{item.name}</Text>
                            <Text className="text-small font-jakarta text-sub">{item.body}</Text>
                        </View>
                        <Ionicons
                            name={shopProduct ? 'chevron-forward' : 'open-outline'}
                            size={18}
                            color={colors.text.sub}
                            style={{ marginTop: 2 }}
                        />
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}
