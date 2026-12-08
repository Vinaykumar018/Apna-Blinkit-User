import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';

interface CartHeaderProps {
  onBackPress: () => void;
}

export function CartHeader({ onBackPress }: CartHeaderProps) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onBackPress}
        style={styles.backBtn}
        hitSlop={8}
        accessibilityLabel="Go back"
      >
        <Ionicons name="chevron-back" size={24} color={theme.colors.surface} />
      </Pressable>

      <View style={styles.titleRow}>
        <Ionicons name="cart-outline" size={23} color={theme.colors.accent} />
        <Text style={styles.title}>My Cart</Text>
      </View>

      <View style={styles.spacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md + 4,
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 19,
  },
  spacer: {
    width: 36,
  },
});
