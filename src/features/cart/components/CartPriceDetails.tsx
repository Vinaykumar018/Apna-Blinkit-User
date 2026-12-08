import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';
import { CartPricingBreakdown } from '@/features/cart/types/cart.types';
import { CART_PROMO_CODES } from '@/features/cart/utils/cartPricing';

interface CartPriceDetailsProps {
  pricing: CartPricingBreakdown;
  appliedPromoCode: string | null;
  onTogglePromo: (code: string) => void;
  onPackagingInfoPress: () => void;
  onDeliveryInfoPress: () => void;
}

export function CartPriceDetails({
  pricing,
  appliedPromoCode,
  onTogglePromo,
  onPackagingInfoPress,
  onDeliveryInfoPress,
}: CartPriceDetailsProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Price Details</Text>

      <View style={styles.promoRow}>
        {Object.entries(CART_PROMO_CODES).map(([code, meta]) => {
          const isApplied = appliedPromoCode === code;
          return (
            <Pressable
              key={code}
              onPress={() => onTogglePromo(code)}
              style={[styles.promoChip, isApplied && styles.promoChipActive]}
            >
              <Ionicons
                name={isApplied ? 'pricetag' : 'pricetag-outline'}
                size={12}
                color={isApplied ? theme.colors.surface : theme.colors.primary}
              />
              <Text style={[styles.promoChipText, isApplied && styles.promoChipTextActive]}>
                {code} ({meta.label})
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.rowsWrap}>
        <View style={styles.lineRow}>
          <Text style={styles.label}>
            Item Total ({pricing.totalQuantity}{' '}
            {pricing.totalQuantity === 1 ? 'item' : 'items'})
          </Text>
          <Text style={styles.value}>{formatPrice(pricing.itemSubtotal)}</Text>
        </View>

        <View style={styles.lineRow}>
          <View style={styles.labelWithInfo}>
            <Text style={styles.label}>Store Packaging Charge</Text>
            <Pressable onPress={onPackagingInfoPress} hitSlop={8}>
              <Ionicons
                name="information-circle-outline"
                size={15}
                color={theme.colors.primary}
              />
            </Pressable>
          </View>
          <Text style={styles.value}>{formatPrice(pricing.packagingCharge)}</Text>
        </View>

        <View style={styles.lineRow}>
          <View style={styles.labelWithInfo}>
            <Text style={styles.label}>Delivery Fee</Text>
            <Pressable onPress={onDeliveryInfoPress} hitSlop={8}>
              <Ionicons
                name="information-circle-outline"
                size={15}
                color={theme.colors.primary}
              />
            </Pressable>
          </View>
          <Text style={[styles.value, pricing.isFreeDelivery && styles.freeText]}>
            {pricing.isFreeDelivery ? 'FREE' : formatPrice(pricing.deliveryFee)}
          </Text>
        </View>

        {pricing.promoDiscount > 0 ? (
          <View style={styles.lineRow}>
            <Text style={styles.discountLabel}>
              Promo Discount ({appliedPromoCode})
            </Text>
            <Text style={styles.discountValue}>
              -{formatPrice(pricing.promoDiscount)}
            </Text>
          </View>
        ) : null}

        {pricing.productSavings > 0 ? (
          <View style={styles.lineRow}>
            <Text style={styles.discountLabel}>Product Discount Savings</Text>
            <Text style={styles.discountValue}>
              -{formatPrice(pricing.productSavings)}
            </Text>
          </View>
        ) : null}
      </View>

      <View style={styles.divider} />

      <View style={styles.totalRow}>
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
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15.5,
  },
  promoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  promoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.2)',
  },
  promoChipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  promoChipText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 10.5,
  },
  promoChipTextActive: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
  },
  rowsWrap: {
    gap: 8,
  },
  lineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  labelWithInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  label: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13.5,
  },
  value: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13.5,
  },
  freeText: {
    color: theme.colors.success,
    fontFamily: theme.typography.fonts.bold,
  },
  discountLabel: {
    color: theme.colors.success,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 13,
  },
  discountValue: {
    color: theme.colors.success,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalLabel: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15.5,
  },
  totalValue: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 18,
  },
});
