import ProductImage from '@/components/shop/ProductImage';
import Rating from '@/components/shop/Rating';
import { colors, shadow } from '@/constants/theme';
import { getProduct, type Product } from '@/data/shop';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

type AnswerProductsProps = {
  /** Shop product ids PoolTonic picked for this answer. */
  productIds: string[];
  /** Card heading. Defaults to "Products that can help". */
  title?: string;
};

/**
 * "Products that can help" under a PoolTonic answer: the shop products that fit what the answer says.
 * Also used on the reading Treatment Plan. Tapping one opens it in the Shop.
 */
export default function AnswerProducts({ productIds, title }: AnswerProductsProps) {
  const { t } = useTranslation();
  const router = useRouter();

  // An id can stop matching if a product leaves the shop, so only products that still exist are shown.
  const products = productIds.map((id) => getProduct(id)).filter((product): product is Product => !!product);
  if (products.length === 0) return null;

  return (
    <View className="ask-products" style={shadow.card}>
      <View className="ask-products__header">
        <Ionicons name="bag-handle-outline" size={18} color={colors.brand.blueDark} />
        <Text className="ask-products__title" accessibilityRole="header">
          {title ?? t('ask.productsTitle')}
        </Text>
      </View>

      {products.map((product) => (
        <TouchableOpacity
          key={product.id}
          className="ask-product"
          activeOpacity={0.7}
          onPress={() => router.push(`/(shop)/product/${product.id}` as Href)}
          accessibilityRole="button"
          accessibilityLabel={product.label ? `${product.name}, ${product.label}` : product.name}
          accessibilityHint={t('ask.productHint')}
        >
          <View className="ask-product__image">
            <ProductImage source={product.image} imageStyle={product.imageStyle} padding="10%" />
          </View>

          <View className="min-w-0 flex-1 gap-1">
            <Text className="ask-product__name" numberOfLines={2}>
              {product.name}
            </Text>
            <View className="flex-row flex-wrap items-center gap-x-2.5 gap-y-1">
              {product.label ? (
                <View className="flex-row items-center gap-1">
                  <MaterialCommunityIcons name="star-four-points" size={11} color={colors.brand.blueDark} />
                  <Text className="ask-product__label">{product.label}</Text>
                </View>
              ) : null}
              <Rating rating={product.rating} reviewCount={product.reviewCount} />
            </View>
          </View>

          <Ionicons name="chevron-forward" size={18} color={colors.text.sub} />
        </TouchableOpacity>
      ))}
    </View>
  );
}
