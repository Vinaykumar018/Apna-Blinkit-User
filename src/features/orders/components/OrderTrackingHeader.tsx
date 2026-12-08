import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';

interface OrderTrackingHeaderProps {
  title?: string;
  onBackPress: () => void;
}

export function OrderTrackingHeader({
  title = 'Order Tracking',
  onBackPress,
}: OrderTrackingHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Pressable
          onPress={onBackPress}
          style={styles.backBtn}
          hitSlop={8}
          accessibilityLabel="Go back"
        >
          <Ionicons name="chevron-back" size={24} color={theme.colors.surface} />
        </Pressable>

        <View style={styles.brandRow}>
          <Ionicons name="cart-outline" size={24} color={theme.colors.accent} />
          <Text style={styles.brandApna}>Apna</Text>
          <Text style={styles.brandBlinkit}>Blinkit</Text>
        </View>

        <View style={styles.spacer} />
      </View>

      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.xs,
    paddingBottom: theme.spacing.md + 6,
    gap: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandApna: {
    marginLeft: 6,
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 18,
  },
  brandBlinkit: {
    color: theme.colors.accent,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 18,
  },
  spacer: {
    width: 36,
  },
  title: {
    textAlign: 'center',
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 18,
  },
});
