import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';
import { ProductHighlights } from '@/features/products/components/ProductHighlights';
import { ProductImageGallery } from '@/features/products/components/ProductImageGallery';
import { ProductInfoAccordion } from '@/features/products/components/ProductInfoAccordion';
import { ProductStickyActions } from '@/features/products/components/ProductStickyActions';
import { useProductDetails } from '@/features/products/hooks/useProductDetails';
import { PageHeader } from '@/shared/components/PageHeader';

interface ProductDetailsScreenProps {
  productId: string;
  storeId?: string;
}

export function ProductDetailsScreen({ productId, storeId }: ProductDetailsScreenProps) {
  const router = useRouter();
  const {
    product,
    selectedQuantity,
    cartQtyForProduct,
    isPurchasable,
    isFavorite,
    toggleFavorite,
    handleIncrementQuantity,
    handleDecrementQuantity,
    commitToCart,
    handleShareProduct,
  } = useProductDetails(productId, storeId);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else if (product) {
      router.replace({ pathname: '/store/[id]', params: { id: product.storeId } });
    } else {
      router.replace('/stores');
    }
  };

  const handleAddToCart = () => {
    commitToCart(() => {
      if (product) {
        Alert.alert(
          'Added to Cart',
          `${selectedQuantity} × ${product.name} from ${product.storeName} is in your cart.`
        );
      }
    });
  };

  const handleBuyNow = () => {
    commitToCart(() => {
      router.push('/cart');
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <PageHeader
        title="Product Details"
        subtitle={product?.storeName ?? 'Product overview'}
        iconName="pricetag-outline"
        onBackPress={handleBack}
        showCart
      />

      <View style={styles.sheet}>
        {!product ? (
          <View style={styles.notFoundWrap}>
            <Ionicons name="cube-outline" size={42} color={theme.colors.primary} />
            <Text style={styles.notFoundTitle}>Product not found</Text>
            <Pressable onPress={() => router.replace('/stores')} style={styles.backBtn}>
              <Text style={styles.backBtnText}>Browse Local Stores</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              <ProductImageGallery
                images={product.galleryImages}
                discountLabel={product.discountLabel}
                inStock={product.inStock}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onSharePress={handleShareProduct}
              />

              <View style={styles.bodyPadding}>
                <View style={styles.titleRow}>
                  <View style={styles.titleLeft}>
                    <Text style={styles.name}>{product.name}</Text>
                    <Text style={styles.subtitle}>
                      {product.typeLabel} • {product.weight}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.availabilityPill,
                      product.inStock ? styles.inStockPill : styles.outOfStockPill,
                    ]}
                  >
                    <Ionicons
                      name={product.inStock ? 'checkmark-circle' : 'close-circle'}
                      size={14}
                      color={product.inStock ? theme.colors.success : theme.colors.error}
                    />
                    <Text
                      style={[
                        styles.availabilityText,
                        product.inStock ? styles.inStockText : styles.outOfStockText,
                      ]}
                    >
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </Text>
                  </View>
                </View>

                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={14} color={theme.colors.accent} />
                  <Text style={styles.ratingValue}>{product.rating.toFixed(1)}</Text>
                  <Text style={styles.reviewCount}>({product.reviewCount} reviews)</Text>
                </View>

                <View style={styles.priceRow}>
                  <View style={styles.priceGroup}>
                    <Text style={styles.price}>{formatPrice(product.price)}</Text>
                    {product.mrp ? (
                      <Text style={styles.mrp}>{formatPrice(product.mrp)}</Text>
                    ) : null}
                  </View>

                  {product.savingsAmount > 0 ? (
                    <View style={styles.savingsPill}>
                      <Text style={styles.savingsText}>
                        You save {formatPrice(product.savingsAmount)} ({product.discountPercent}%)
                      </Text>
                    </View>
                  ) : null}
                </View>

                <Pressable
                  onPress={() =>
                    router.push({
                      pathname: '/store/[id]',
                      params: { id: product.storeId },
                    })
                  }
                  style={styles.sellerCard}
                >
                  <View style={styles.sellerIconWrap}>
                    <Ionicons name="storefront" size={18} color={theme.colors.primary} />
                  </View>
                  <View style={styles.sellerInfo}>
                    <View style={styles.sellerTopRow}>
                      <Text style={styles.sellerName} numberOfLines={1}>
                        {product.storeName}
                      </Text>
                      <View
                        style={[
                          styles.storeStatusPill,
                          product.storeIsOpen
                            ? styles.storeOpenPill
                            : styles.storeClosedPill,
                        ]}
                      >
                        <Text
                          style={[
                            styles.storeStatusText,
                            product.storeIsOpen
                              ? styles.storeOpenText
                              : styles.storeClosedText,
                          ]}
                        >
                          {product.storeIsOpen ? 'Open' : 'Closed'}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.sellerMeta} numberOfLines={1}>
                      {product.storeDistanceKm} km away •{' '}
                      {product.storeIsOpen
                        ? product.storeDeliveryWindow
                        : `Opens at ${product.storeOpensAt ?? '9:00 AM'}`}
                    </Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={17}
                    color={theme.colors.primary}
                  />
                </Pressable>

                <View style={styles.quantityRow}>
                  <Text style={styles.quantityLabel}>Quantity</Text>

                  <View
                    style={[
                      styles.quantityStepper,
                      !isPurchasable && styles.quantityStepperDisabled,
                    ]}
                  >
                    <Pressable
                      onPress={handleDecrementQuantity}
                      disabled={!isPurchasable || selectedQuantity <= 1}
                      style={styles.qtyCircleBtn}
                      hitSlop={6}
                    >
                      <Ionicons
                        name="remove"
                        size={17}
                        color={
                          isPurchasable && selectedQuantity > 1
                            ? theme.colors.primary
                            : theme.colors.textMuted
                        }
                      />
                    </Pressable>

                    <Text style={styles.qtyValue}>{selectedQuantity}</Text>

                    <Pressable
                      onPress={handleIncrementQuantity}
                      disabled={!isPurchasable}
                      style={styles.qtyCircleBtn}
                      hitSlop={6}
                    >
                      <Ionicons
                        name="add"
                        size={17}
                        color={
                          isPurchasable ? theme.colors.primary : theme.colors.textMuted
                        }
                      />
                    </Pressable>
                  </View>
                </View>

                <ProductInfoAccordion
                  specifications={product.specifications}
                  initiallyExpanded
                />

                <ProductHighlights
                  highlights={product.highlights}
                  description={product.description}
                />
              </View>
            </ScrollView>

            <ProductStickyActions
              isPurchasable={isPurchasable}
              isInCart={cartQtyForProduct > 0}
              unavailableLabel={
                !product.storeIsOpen ? 'Store Closed' : 'Out of Stock'
              }
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  sheet: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing.lg,
  },
  bodyPadding: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: 14,
    gap: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  titleLeft: {
    flex: 1,
    gap: 2,
  },
  name: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 21,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13,
  },
  availabilityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },
  inStockPill: {
    backgroundColor: theme.colors.successLight,
  },
  outOfStockPill: {
    backgroundColor: '#FEE2E2',
  },
  availabilityText: {
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 11.5,
  },
  inStockText: {
    color: theme.colors.success,
  },
  outOfStockText: {
    color: theme.colors.error,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: -6,
  },
  ratingValue: {
    color: '#D9480F',
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13,
  },
  reviewCount: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12.5,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  price: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 25,
  },
  mrp: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 15,
    textDecorationLine: 'line-through',
  },
  savingsPill: {
    backgroundColor: theme.colors.successLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },
  savingsText: {
    color: theme.colors.success,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 11.5,
  },
  sellerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md + 2,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 11,
  },
  sellerIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sellerInfo: {
    flex: 1,
    gap: 2,
  },
  sellerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sellerName: {
    flexShrink: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13.5,
  },
  storeStatusPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
  },
  storeOpenPill: {
    backgroundColor: theme.colors.successLight,
  },
  storeClosedPill: {
    backgroundColor: '#FEE2E2',
  },
  storeStatusText: {
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 10,
  },
  storeOpenText: {
    color: theme.colors.success,
  },
  storeClosedText: {
    color: theme.colors.error,
  },
  sellerMeta: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  quantityLabel: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 15,
  },
  quantityStepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
    borderRadius: 22,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  quantityStepperDisabled: {
    opacity: 0.45,
    borderColor: theme.colors.border,
  },
  qtyCircleBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyValue: {
    minWidth: 18,
    textAlign: 'center',
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15,
  },
  notFoundWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    gap: 12,
  },
  notFoundTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: theme.typography.sizes.lg,
  },
  backBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  backBtnText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
});
