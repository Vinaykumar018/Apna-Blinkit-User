import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';
import {
  CartLineItem,
  CartPricingBreakdown,
  CartStoreSummary,
} from '@/features/cart/types/cart.types';

interface OrderSummaryCardProps {
  store: CartStoreSummary | null;
  items: CartLineItem[];
  pricing: CartPricingBreakdown;
  appliedPromoCode: string | null;
  onPackagingInfoPress: () => void;
  onDeliveryInfoPress: () => void;
}

export function OrderSummaryCard({
  store,
  items,
  pricing,
  appliedPromoCode,
  onPackagingInfoPress,
  onDeliveryInfoPress,
}: OrderSummaryCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const visibleThumbs = items.slice(0, 3);
  const extraCount = Math.max(0, items.length - visibleThumbs.length);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.titleRow}>
          <Ionicons name="bag-handle-outline" size={18} color={theme.colors.primary} />
          <Text style={styles.title}>Order Summary</Text>
        </View>

        <Pressable
          onPress={() => setIsExpanded((prev) => !prev)}
          style={styles.toggleBtn}
          hitSlop={8}
        >
          <Text style={styles.toggleText}>
            View Items ({pricing.distinctCount})
          </Text>
          <Ionicons
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={15}
            color={theme.colors.primary}
          />
        </Pressable>
      </View>

      {store ? (
        <View style={styles.storeStrip}>
          <Ionicons name="storefront-outline" size={14} color={theme.colors.primary} />
          <Text style={styles.storeName} numberOfLines={1}>
            {store.name}
          </Text>
          <Text style={styles.storeBadge}>Single-Store Order</Text>
        </View>
      ) : null}

      <View style={styles.summarySplit}>
        <View style={styles.thumbsRow}>
          {visibleThumbs.map((item) => (
            <Image
              key={item.id}
              source={{ uri: item.imageUrl }}
              style={styles.thumb}
              contentFit="cover"
              transition={200}
            />
          ))}
          {extraCount > 0 ? (
            <View style={styles.extraBadge}>
              <Text style={styles.extraText}>+{extraCount}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.pricingCol}>
          <View style={styles.priceLine}>
            <Text style={styles.priceLabel}>Item Total</Text>
            <Text style={styles.priceValue}>{formatPrice(pricing.itemSubtotal)}</Text>
          </View>

          <View style={styles.priceLine}>
            <View style={styles.infoLabelRow}>
              <Text style={styles.priceLabel}>Packaging Charge</Text>
              <Pressable onPress={onPackagingInfoPress} hitSlop={6}>
                <Ionicons
                  name="information-circle-outline"
                  size={13}
                  color={theme.colors.primary}
                />
              </Pressable>
            </View>
            <Text style={styles.priceValue}>
              {formatPrice(pricing.packagingCharge)}
            </Text>
          </View>

          <View style={styles.priceLine}>
            <View style={styles.infoLabelRow}>
              <Text style={styles.priceLabel}>Delivery Fee</Text>
              <Pressable onPress={onDeliveryInfoPress} hitSlop={6}>
                <Ionicons
                  name="information-circle-outline"
                  size={13}
                  color={theme.colors.primary}
                />
              </Pressable>
            </View>
            <Text
              style={[
                styles.priceValue,
                pricing.isFreeDelivery && styles.discountText,
              ]}
            >
              {pricing.isFreeDelivery ? 'FREE' : formatPrice(pricing.deliveryFee)}
            </Text>
          </View>

          {pricing.promoDiscount > 0 ? (
            <View style={styles.priceLine}>
              <Text style={styles.discountText}>Promo ({appliedPromoCode})</Text>
              <Text style={styles.discountText}>
                -{formatPrice(pricing.promoDiscount)}
              </Text>
            </View>
          ) : null}

          {pricing.productSavings > 0 ? (
            <View style={styles.priceLine}>
              <Text style={styles.discountText}>Savings</Text>
              <Text style={styles.discountText}>
                -{formatPrice(pricing.productSavings)}
              </Text>
            </View>
          ) : null}
        </View>
      </View>

      {isExpanded ? (
        <View style={styles.expandedItems}>
          {items.map((item) => (
            <View key={item.id} style={styles.expandedRow}>
              <Text style={styles.expandedName} numberOfLines={1}>
                {item.name} ({item.weight}) × {item.quantity}
              </Text>
              <Text style={styles.expandedPrice}>
                {formatPrice(item.price * item.quantity)}
              </Text>
            </View>
          ))}
        </View>
      ) : null}

      <View style={styles.totalBar}>
        <Text style={styles.totalLabel}>Total Amount</Text>
        <Text style={styles.totalValue}>{formatPrice(pricing.totalAmount)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 14,
    gap: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15,
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  toggleText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12.5,
  },
  storeStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  storeName: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
  storeBadge: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 10.5,
  },
  summarySplit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  thumbsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  thumb: {
    width: 38,
    height: 44,
    borderRadius: 8,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  extraBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  extraText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 11,
  },
  pricingCol: {
    flex: 1,
    gap: 4,
  },
  priceLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  infoLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  priceLabel: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
  priceValue: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
  discountText: {
    color: theme.colors.success,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 11.5,
  },
  expandedItems: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: 8,
    gap: 6,
  },
  expandedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  expandedName: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
  },
  expandedPrice: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
  totalBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  totalLabel: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15,
  },
  totalValue: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 17.5,
  },
});
