import { Ionicons } from '@expo/vector-icons';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';

interface ProductStickyActionsProps {
  isPurchasable: boolean;
  isInCart: boolean;
  unavailableLabel?: string;
  onAddToCart: () => void;
  onBuyNow: () => void;
}

export function ProductStickyActions({
  isPurchasable,
  isInCart,
  unavailableLabel = 'Unavailable',
  onAddToCart,
  onBuyNow,
}: ProductStickyActionsProps) {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'ios' ? 14 : 12);

  return (
    <View style={[styles.container, { paddingBottom: bottomPadding }]}>
      <Pressable
        onPress={onAddToCart}
        disabled={!isPurchasable}
        style={[
          styles.addToCartBtn,
          !isPurchasable && styles.disabledOutlineBtn,
        ]}
      >
        <Ionicons
          name="cart-outline"
          size={18}
          color={isPurchasable ? theme.colors.primary : theme.colors.textMuted}
        />
        <Text
          style={[
            styles.addToCartText,
            !isPurchasable && styles.disabledText,
          ]}
        >
          {!isPurchasable
            ? unavailableLabel
            : isInCart
              ? 'Update Cart'
              : 'Add to Cart'}
        </Text>
      </Pressable>

      <Pressable
        onPress={onBuyNow}
        disabled={!isPurchasable}
        style={[styles.buyNowBtn, !isPurchasable && styles.disabledSolidBtn]}
      >
        <Ionicons
          name="flash"
          size={17}
          color={isPurchasable ? theme.colors.surface : theme.colors.textMuted}
        />
        <Text
          style={[
            styles.buyNowText,
            !isPurchasable && styles.disabledText,
          ]}
        >
          Buy Now
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    paddingTop: 10,
    flexDirection: 'row',
    gap: 10,
  },
  addToCartBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
    borderRadius: 24,
    paddingVertical: 12,
  },
  addToCartText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14,
  },
  buyNowBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: theme.colors.accent,
    borderRadius: 24,
    paddingVertical: 12,
  },
  buyNowText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14,
  },
  disabledOutlineBtn: {
    borderColor: theme.colors.border,
    backgroundColor: '#F3F4F6',
  },
  disabledSolidBtn: {
    backgroundColor: theme.colors.border,
  },
  disabledText: {
    color: theme.colors.textMuted,
  },
});
