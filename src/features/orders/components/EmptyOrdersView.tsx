import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { OrderFilterTab } from '@/features/orders/types/order.types';

interface EmptyOrdersViewProps {
  activeTab: OrderFilterTab;
  onShowAllPress: () => void;
  onBrowseStoresPress: () => void;
}

export function EmptyOrdersView({
  activeTab,
  onShowAllPress,
  onBrowseStoresPress,
}: EmptyOrdersViewProps) {
  const isFiltered = activeTab !== 'all';

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons name="receipt-outline" size={38} color={theme.colors.primary} />
      </View>

      <Text style={styles.title}>
        {isFiltered ? `No ${activeTab} orders` : 'No orders placed yet'}
      </Text>

      <Text style={styles.subtitle}>
        {isFiltered
          ? 'Switch back to All Orders or start a new order from local stores.'
          : 'Order fresh groceries, sabzi, and daily essentials from nearby stores.'}
      </Text>

      <Pressable
        onPress={isFiltered ? onShowAllPress : onBrowseStoresPress}
        style={styles.ctaBtn}
      >
        <Text style={styles.ctaText}>
          {isFiltered ? 'View All Orders' : 'Browse Local Stores'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: theme.spacing.xl,
    marginHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.08)',
    padding: theme.spacing.xl,
    alignItems: 'center',
    gap: 10,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 17,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  ctaBtn: {
    marginTop: 6,
    backgroundColor: theme.colors.accent,
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  ctaText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13.5,
  },
});
