import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';

interface EmptyCartViewProps {
  onContinueShopping: () => void;
}

export function EmptyCartView({ onContinueShopping }: EmptyCartViewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons name="cart-outline" size={44} color={theme.colors.primary} />
      </View>

      <Text style={styles.title}>Your cart is empty</Text>
      <Text style={styles.subtitle}>
        Add fresh vegetables, kirana essentials, fruits, or dairy from your trusted
        nearby local stores.
      </Text>

      <Pressable onPress={onContinueShopping} style={styles.ctaButton}>
        <Text style={styles.ctaText}>Continue Shopping</Text>
        <Ionicons name="arrow-forward" size={16} color={theme.colors.surface} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
    gap: 10,
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 20,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13.5,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 300,
  },
  ctaButton: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: theme.colors.accent,
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingVertical: 12,
  },
  ctaText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14.5,
  },
});
