import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';

interface StickyCartBarProps {
  itemCount: number;
  subtotal: number;
  onViewCartPress: () => void;
}

export function StickyCartBar({
  itemCount,
  subtotal,
  onViewCartPress,
}: StickyCartBarProps) {
  const insets = useSafeAreaInsets();

  if (itemCount <= 0) {
    return null;
  }

  return (
    <Pressable
      onPress={onViewCartPress}
      style={({ pressed }) => [
        styles.container,
        { marginBottom: Math.max(insets.bottom, 10) },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.leftRow}>
        <Ionicons name="cart-outline" size={20} color={theme.colors.surface} />
        <Text style={styles.summaryText} numberOfLines={1}>
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
          {subtotal > 0 ? `  |  ${formatPrice(subtotal)}` : ''}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.ctaRow}>
        <Text style={styles.ctaText}>View Cart</Text>
        <Ionicons name="arrow-forward" size={15} color={theme.colors.surface} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.primary,
    marginHorizontal: theme.spacing.md,
    marginBottom: 10,
    marginTop: 4,
    borderRadius: theme.radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 4,
  },
  pressed: {
    opacity: 0.92,
  },
  leftRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  divider: {
    width: 1,
    height: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  summaryText: {
    flex: 1,
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 14,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ctaText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14,
  },
});
