import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';

interface AuthBrandHeaderProps {
  onBackPress: () => void;
}

export function AuthBrandHeader({ onBackPress }: AuthBrandHeaderProps) {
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

      <View style={styles.brandRow}>
        <Ionicons name="cart-outline" size={25} color={theme.colors.accent} />
        <Text style={styles.brandApna}>Apna</Text>
        <Text style={styles.brandBlinkit}>Blinkit</Text>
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
    paddingBottom: theme.spacing.md + 8,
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
    fontSize: 20,
  },
  brandBlinkit: {
    color: theme.colors.accent,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 20,
  },
  spacer: {
    width: 36,
  },
});
