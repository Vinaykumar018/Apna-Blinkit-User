import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';

interface SearchHeaderProps {
  cartCount: number;
  onBackPress: () => void;
  onCartPress: () => void;
}

export function SearchHeader({
  cartCount,
  onBackPress,
  onCartPress,
}: SearchHeaderProps) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onBackPress}
        style={styles.iconButton}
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

      <Pressable
        onPress={onCartPress}
        style={styles.iconButton}
        hitSlop={8}
        accessibilityLabel="Open cart"
      >
        <Ionicons name="cart-outline" size={24} color={theme.colors.surface} />
        {cartCount > 0 ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{cartCount > 99 ? '99+' : cartCount}</Text>
          </View>
        ) : null}
      </Pressable>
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
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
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
  badge: {
    position: 'absolute',
    top: 0,
    right: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
  },
  badgeText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 10,
    lineHeight: 12,
  },
});
