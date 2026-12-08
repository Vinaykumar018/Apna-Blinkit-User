import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';

export interface ProductCardData {
  id: string;
  name: string;
  unit: string;
  price: number;
  mrp?: number;
  discountLabel?: string;
  imageUrl: string;
  inStock?: boolean;
}

export interface ProductCardStoreMeta {
  storeName: string;
  rating: number;
  reviewCount: number;
  distanceKm: number;
  availabilityLabel: string;
  availabilityTone: 'in_stock' | 'low_stock' | 'out_of_stock' | 'closed';
  onStorePress?: () => void;
}

interface ProductCardProps {
  product: ProductCardData;
  quantity: number;
  width?: number;
  variant?: 'catalogue' | 'search';
  storeIsOpen?: boolean;
  storeMeta?: ProductCardStoreMeta;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onPress?: () => void;
  onAddPress: () => void;
  onDecrementPress: () => void;
}

export function ProductCard({
  product,
  quantity,
  width,
  variant = 'catalogue',
  storeIsOpen = true,
  storeMeta,
  isFavorite = false,
  onToggleFavorite,
  onPress,
  onAddPress,
  onDecrementPress,
}: ProductCardProps) {
  const isAvailable = product.inStock !== false;
  const isOrderingDisabled = !storeIsOpen || !isAvailable;

  if (variant === 'search' && storeMeta) {
    const toneStyle =
      storeMeta.availabilityTone === 'in_stock'
        ? styles.availInStock
        : storeMeta.availabilityTone === 'low_stock'
          ? styles.availLowStock
          : styles.availOutStock;

    const toneTextStyle =
      storeMeta.availabilityTone === 'in_stock'
        ? styles.availTextInStock
        : storeMeta.availabilityTone === 'low_stock'
          ? styles.availTextLowStock
          : styles.availTextOutStock;

    return (
      <View style={[styles.searchCard, !isAvailable && styles.cardUnavailable]}>
        <Pressable onPress={onPress} style={styles.searchImageBox}>
          <Image
            source={{ uri: product.imageUrl }}
            style={[styles.image, !isAvailable && styles.imageMuted]}
            contentFit="cover"
            transition={200}
          />
        </Pressable>

        <View style={styles.searchMiddle}>
          <Pressable onPress={onPress} style={styles.searchTopPress}>
            <Text style={styles.searchName} numberOfLines={1}>
              {product.name}
            </Text>
            <Text style={styles.searchWeight} numberOfLines={1}>
              {product.unit}
            </Text>
          </Pressable>

          <Pressable
            onPress={storeMeta.onStorePress ?? onPress}
            style={styles.searchStoreRow}
            hitSlop={4}
          >
            <Ionicons
              name="storefront-outline"
              size={12}
              color={theme.colors.primary}
            />
            <Text style={styles.searchStoreName} numberOfLines={1}>
              {storeMeta.storeName}
            </Text>
          </Pressable>

          <View style={styles.searchMetaRow}>
            <Ionicons name="star" size={12} color={theme.colors.accent} />
            <Text style={styles.searchRating}>{storeMeta.rating.toFixed(1)}</Text>
            <Text style={styles.searchMuted}>({storeMeta.reviewCount})</Text>
            <Text style={styles.searchMuted}>•</Text>
            <Text style={styles.searchMuted}>{storeMeta.distanceKm} km</Text>
          </View>
        </View>

        <View style={styles.searchRight}>
          <View style={styles.searchPriceGroup}>
            <Text style={styles.searchPrice}>{formatPrice(product.price)}</Text>
            {product.mrp ? (
              <Text style={styles.searchMrp}>{formatPrice(product.mrp)}</Text>
            ) : null}
          </View>

          <View style={[styles.availBadge, toneStyle]}>
            <Text style={[styles.availBadgeText, toneTextStyle]} numberOfLines={1}>
              {storeMeta.availabilityLabel}
            </Text>
          </View>

          {isOrderingDisabled ? (
            <Pressable onPress={onAddPress} style={styles.searchDisabledBtn}>
              <Text style={styles.searchDisabledText}>
                {!storeIsOpen ? 'Closed' : 'Unavailable'}
              </Text>
            </Pressable>
          ) : quantity === 0 ? (
            <Pressable onPress={onAddPress} style={styles.searchAddBtn} hitSlop={4}>
              <Text style={styles.searchAddText}>Add +</Text>
            </Pressable>
          ) : (
            <View style={styles.searchStepper}>
              <Pressable onPress={onDecrementPress} hitSlop={6} style={styles.stepperBtn}>
                <Ionicons name="remove" size={14} color={theme.colors.surface} />
              </Pressable>
              <Text style={styles.stepperQty}>{quantity}</Text>
              <Pressable onPress={onAddPress} hitSlop={6} style={styles.stepperBtn}>
                <Ionicons name="add" size={14} color={theme.colors.surface} />
              </Pressable>
            </View>
          )}
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.card,
        width ? { width } : undefined,
        !isAvailable && styles.cardUnavailable,
      ]}
    >
      <Pressable onPress={onPress} style={styles.imageBox}>
        <Image
          source={{ uri: product.imageUrl }}
          style={[styles.image, !isAvailable && styles.imageMuted]}
          contentFit="cover"
          transition={200}
        />
        {product.discountLabel ? (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{product.discountLabel}</Text>
          </View>
        ) : null}
        {onToggleFavorite ? (
          <Pressable
            onPress={(e) => {
              e.stopPropagation?.();
              onToggleFavorite();
            }}
            hitSlop={8}
            style={styles.heartBtn}
            accessibilityLabel={isFavorite ? 'Remove favorite' : 'Add to favorites'}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={16}
              color={isFavorite ? theme.colors.error : theme.colors.text}
            />
          </Pressable>
        ) : null}
        {!isAvailable ? (
          <View style={styles.stockOverlay}>
            <Text style={styles.stockOverlayText}>Out of Stock</Text>
          </View>
        ) : null}
      </Pressable>

      <View style={styles.body}>
        <Pressable onPress={onPress} style={styles.infoTop}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <Text style={styles.unit} numberOfLines={1}>
            {product.unit}
          </Text>
        </Pressable>

        <View style={styles.bottomRow}>
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatPrice(product.price)}</Text>
            {product.mrp ? <Text style={styles.mrp}>{formatPrice(product.mrp)}</Text> : null}
          </View>

          {isOrderingDisabled ? (
            <Pressable onPress={onAddPress} style={styles.disabledBtn}>
              <Text style={styles.disabledBtnText}>
                {!storeIsOpen ? 'Closed' : 'Unavailable'}
              </Text>
            </Pressable>
          ) : quantity === 0 ? (
            <Pressable onPress={onAddPress} style={styles.addBtn} hitSlop={4}>
              <Text style={styles.addBtnText}>Add +</Text>
            </Pressable>
          ) : (
            <View style={styles.stepper}>
              <Pressable onPress={onDecrementPress} hitSlop={6} style={styles.stepperBtn}>
                <Ionicons name="remove" size={13} color={theme.colors.surface} />
              </Pressable>
              <Text style={styles.stepperQty}>{quantity}</Text>
              <Pressable onPress={onAddPress} hitSlop={6} style={styles.stepperBtn}>
                <Ionicons name="add" size={13} color={theme.colors.surface} />
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'column',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.08)',
    padding: 9,
    gap: 8,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardUnavailable: {
    backgroundColor: '#FAFAFC',
  },
  imageBox: {
    width: '100%',
    height: 102,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageMuted: {
    opacity: 0.45,
  },
  discountBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: theme.colors.successLight,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 10,
  },
  discountText: {
    color: '#15803D',
    fontFamily: theme.typography.fonts.bold,
    fontSize: 9.5,
  },
  heartBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stockOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(34, 34, 34, 0.78)',
    paddingVertical: 3,
    alignItems: 'center',
  },
  stockOverlayText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 9.5,
  },
  body: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 8,
  },
  infoTop: {
    gap: 2,
  },
  name: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13.5,
    lineHeight: 17.5,
  },
  unit: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    flexShrink: 1,
  },
  price: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14.5,
  },
  mrp: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
    textDecorationLine: 'line-through',
  },
  addBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingVertical: 6,
    alignItems: 'center',
    flexShrink: 0,
  },
  addBtnText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
  disabledBtn: {
    backgroundColor: theme.colors.border,
    borderRadius: 18,
    paddingHorizontal: 9,
    paddingVertical: 5.5,
    alignItems: 'center',
    flexShrink: 0,
  },
  disabledBtnText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 10.5,
  },
  stepper: {
    backgroundColor: theme.colors.primary,
    borderRadius: 18,
    paddingVertical: 5,
    paddingHorizontal: 8,
    minWidth: 74,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
  },
  stepperBtn: {
    padding: 2,
  },
  stepperQty: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 12,
  },
  searchCard: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 11,
    gap: 10,
    alignItems: 'center',
  },
  searchImageBox: {
    width: 78,
    height: 78,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
    overflow: 'hidden',
  },
  searchMiddle: {
    flex: 1,
    gap: 3,
  },
  searchTopPress: {
    gap: 1,
  },
  searchName: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14.5,
  },
  searchWeight: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
  },
  searchStoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  searchStoreName: {
    flex: 1,
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 11.5,
  },
  searchMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 1,
  },
  searchRating: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 11.5,
  },
  searchMuted: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
  searchRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 6,
    minWidth: 84,
  },
  searchPriceGroup: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  searchPrice: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 17,
  },
  searchMrp: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
    textDecorationLine: 'line-through',
  },
  availBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  availInStock: {
    backgroundColor: theme.colors.successLight,
  },
  availLowStock: {
    backgroundColor: '#FEE2E2',
  },
  availOutStock: {
    backgroundColor: '#F3F4F6',
  },
  availBadgeText: {
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 10,
  },
  availTextInStock: {
    color: theme.colors.success,
  },
  availTextLowStock: {
    color: theme.colors.error,
  },
  availTextOutStock: {
    color: theme.colors.textMuted,
  },
  searchAddBtn: {
    borderWidth: 1.4,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 5,
    minWidth: 78,
    alignItems: 'center',
  },
  searchAddText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 12.5,
  },
  searchDisabledBtn: {
    backgroundColor: theme.colors.border,
    borderRadius: 18,
    paddingHorizontal: 10,
    paddingVertical: 5,
    minWidth: 78,
    alignItems: 'center',
  },
  searchDisabledText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 11,
  },
  searchStepper: {
    backgroundColor: theme.colors.primary,
    borderRadius: 18,
    paddingVertical: 4.5,
    paddingHorizontal: 8,
    minWidth: 78,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
