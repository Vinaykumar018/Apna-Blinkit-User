import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';

interface StoreDetailsHeaderProps {
  title?: string;
  isFavorite: boolean;
  onBackPress: () => void;
  onFavoritePress: () => void;
  onSharePress: () => void;
}

export function StoreDetailsHeader({
  title = 'Store Details',
  isFavorite,
  onBackPress,
  onFavoritePress,
  onSharePress,
}: StoreDetailsHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.leftGroup}>
        <Pressable
          onPress={onBackPress}
          hitSlop={8}
          accessibilityLabel="Go back"
          style={styles.iconBtn}
        >
          <Ionicons name="arrow-back" size={22} color={theme.colors.surface} />
        </Pressable>

        <View style={styles.brandRow}>
          <Ionicons name="cart-outline" size={22} color={theme.colors.accent} />
          <Text style={styles.brandApna}>Apna</Text>
          <Text style={styles.brandBlinkit}>Blinkit</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      </View>

      <View style={styles.rightGroup}>
        <Pressable
          onPress={onFavoritePress}
          hitSlop={8}
          accessibilityLabel="Toggle favourite store"
          style={styles.iconBtn}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? theme.colors.accent : theme.colors.surface}
          />
        </Pressable>

        <Pressable
          onPress={onSharePress}
          hitSlop={8}
          accessibilityLabel="Share store"
          style={styles.iconBtn}
        >
          <Ionicons name="share-social-outline" size={21} color={theme.colors.surface} />
        </Pressable>
      </View>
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
    gap: 8,
  },
  leftGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    padding: 3,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandApna: {
    marginLeft: 4,
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16,
  },
  brandBlinkit: {
    color: theme.colors.accent,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16,
  },
  divider: {
    width: 1,
    height: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  title: {
    flex: 1,
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 14,
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});
