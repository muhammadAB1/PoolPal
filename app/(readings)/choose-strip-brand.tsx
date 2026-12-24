import PoolTonicLogo from '@/components/PoolTonicLogo';
import { icons, poolSurfaceImages } from '@/constants/images';
import { colors } from '@/constants/theme';
import { getPads, iconForProduct } from '@/data/testStripBrands';
import { useTestStrips } from '@/providers/TestStripProvider';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Image,
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  type ImageSourcePropType,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';

const OTHER_BRAND = 'Other';

export default function ChooseStripBrandScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { brands, selectedBrand, setSelectedBrand } = useTestStrips();
  const [query, setQuery] = useState('');

  const visibleBrands = brands.filter((brand) =>
    brand.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface.white }}>
      {/* Fixed header */}
      <View className="pt-1 pb-2 mx-5 flex-row items-center">
        <TouchableOpacity
          className="w-10 h-10 rounded-full bg-surface-white border border-border-default items-center justify-center"
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Image
            source={icons.backArrow}
            className="w-5 h-5"
            resizeMode="contain"
          />
        </TouchableOpacity>

        <View className="absolute w-full items-center justify-center" pointerEvents="none">
          <PoolTonicLogo width={152} height={43} />
        </View>
      </View>

      {/* Lets you scroll the whole list above the keyboard while searching. */}
      <KeyboardAwareScrollView
        bottomOffset={24}
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View className="px-5">
          {/* Step chip */}
          <View className="items-center mt-2">
            <View className="chip">
              <Text className="text-small font-jakarta-bold text-brand-navy">
                {t('strip_brand_step')}
              </Text>
            </View>
          </View>

          {/* Title + subtitle */}
          <Text className="text-h1 font-jakarta-extrabold text-brand-navy text-center mt-3">
            {t('strip_brand_title')}
          </Text>
          <Text className="text-body font-jakarta text-sub text-center mt-2 leading-5">
            {t('strip_brand_subtitle')}
          </Text>

          {/* Search */}
          <View className="flex-row items-center gap-2.5 rounded-2xl border border-border-default px-4 py-3.5 mt-4">
            <Ionicons name="search" size={18} color={colors.text.faint} />
            <TextInput
              className="flex-1 text-body font-jakarta text-charcoal p-0"
              value={query}
              onChangeText={setQuery}
              placeholder={t('strip_brand_search_placeholder')}
              placeholderTextColor={colors.text.faint}
            />
          </View>

          {/* Info callout */}
          <View className="card--info flex-row items-start gap-2.5 px-3.5 py-3 mt-3">
            <Image source={icons.info} className="w-6 h-6 -translate-x-1" resizeMode="contain" />
            <Text className="flex-1 text-small font-jakarta text-charcoal leading-5 -translate-x-1">
              {t('strip_brand_info')}
            </Text>
          </View>

          {/* Section label */}
          <Text className="text-tiny font-jakarta-bold text-faint uppercase mt-5 mb-2.5">
            {t('strip_brand_section')}
          </Text>

          {/* Brand + model products */}
          <View className="gap-2.5">
            {visibleBrands.map((brand) =>
              brand.models.map((model) => (
                <BrandRow
                  key={`${brand.name}-${model}`}
                  icon={iconForProduct(brand.name, model)}
                  title={`${brand.name} ${model}`}
                  description={t('strip_brand_supported')}
                  selected={selectedBrand === `${brand.name} ${model}`}
                  onPress={() => setSelectedBrand(`${brand.name} ${model}`)}
                />
              ))
            )}

            {visibleBrands.length === 0 ? (
              <Text className="text-small font-jakarta text-sub text-center py-4">
                {t('strip_brand_empty')}
              </Text>
            ) : null}

            <BrandRow
              icon={poolSurfaceImages.NotSure}
              title={t('strip_brand_other_title')}
              description={t('strip_brand_other_desc')}
              selected={selectedBrand === OTHER_BRAND}
              onPress={() => setSelectedBrand(OTHER_BRAND)}
            />
          </View>

          {/* Help callout */}
          <View className="card--info flex-row items-start gap-2.5 px-3.5 py-3 mt-3">
            <Ionicons
              name="help-circle-outline"
              size={18}
              color={colors.text.sub}
            />
            <View className="flex-1">
              <Text className="text-small font-jakarta-bold text-brand-navy">
                {t('strip_brand_help_title')}
              </Text>
              <Text className="text-small font-jakarta text-sub mt-0.5 leading-5">
                {t('strip_brand_help_desc')}
              </Text>
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>

      {/* Fixed footer */}
      <View className="px-5 pt-2 pb-3">
        <TouchableOpacity
          className={`btn ${selectedBrand ? 'btn--primary' : 'btn--disabled'}`}
          activeOpacity={0.85}
          disabled={!selectedBrand}
          onPress={() =>
            // No color chart ("Other" or a chartless custom strip): type the numbers instead of a dead end.
            router.push(
              selectedBrand && getPads(selectedBrand).length === 0
                ? '/(readings)/enter-test-results'
                : '/(readings)/select-strip-results',
            )
          }
        >
          <Text className="text-button font-jakarta-bold btn__label--primary">
            {t('strip_brand_continue')}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function BrandRow({
  icon,
  title,
  description,
  selected,
  onPress,
}: {
  icon: ImageSourcePropType;
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      className={`flex-row items-center rounded-2xl px-3.5 py-3 gap-3 border-[1.5px] ${selected
        ? 'bg-surface-soft-aqua border-brand-aqua'
        : 'bg-surface-white border-border-default'
        }`}
      activeOpacity={0.8}
      onPress={() => {
        // Close the keyboard so the Continue button is visible again.
        Keyboard.dismiss();
        onPress();
      }}
    >
      <Image source={icon} className="w-10 h-12" resizeMode="contain" />

      <View className="flex-1">
        <Text className="text-body-lg font-jakarta-bold text-brand-navy">
          {title}
        </Text>
        <Text className="text-small font-jakarta text-sub mt-0.5">
          {description}
        </Text>
      </View>

      {selected ? (
        <Image
          source={icons.selectedCheckBadge}
          className="w-6 h-6"
          resizeMode="contain"
        />
      ) : (
        <Ionicons
          name="chevron-forward"
          size={18}
          color={colors.text.faint}
        />
      )}
    </TouchableOpacity>
  );
}
