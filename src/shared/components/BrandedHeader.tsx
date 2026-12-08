import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';

interface BrandedHeaderProps {
  cartCount: number;
  hasUnreadNotifications?: boolean;
  onNotificationsPress?: () => void;
  onCartPress?: () => void;
  title?: string;
  onBackPress?: () => void;
}

export function BrandedHeader({
  cartCount,
  hasUnreadNotifications = false,
  onNotificationsPress,
  onCartPress,
  title,
  onBackPress,
}: BrandedHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.brandGroup}>
          <Ionicons name="cart-outline" size={28} color={theme.colors.accent} />
          <View>
            <View style={styles.brandTitleRow}>
              <Text style={styles.brandApna}>Apna</Text>
              <Text style={styles.brandBlinkit}>Blinkit</Text>
            </View>
            <Text style={styles.brandSubtitle}>Apne sheher ki online dukaan</Text>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <Pressable
            onPress={onNotificationsPress}
            style={styles.iconButton}
            accessibilityLabel="Notifications"
            hitSlop={6}
          >
            <Ionicons name="notifications-outline" size={23} color={theme.colors.surface} />
            {hasUnreadNotifications ? <View style={styles.notificationDot} /> : null}
          </Pressable>

          <Pressable
            onPress={onCartPress}
            style={styles.iconButton}
            accessibilityLabel="Open cart"
            hitSlop={6}
          >
            <Ionicons name="cart-outline" size={24} color={theme.colors.surface} />
            {cartCount > 0 ? (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount > 99 ? '99+' : cartCount}</Text>
              </View>
            ) : null}
          </Pressable>
        </View>
      </View>

      {title ? (
        <View style={styles.subHeaderRow}>
          {onBackPress ? (
            <Pressable
              onPress={onBackPress}
              hitSlop={8}
              accessibilityLabel="Go back"
              style={styles.backButton}
            >
              <Ionicons name="arrow-back" size={21} color={theme.colors.surface} />
            </Pressable>
          ) : null}
          <Text style={styles.pageTitle} numberOfLines={1}>
            {title}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md + 6,
    gap: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    flex: 1,
  },
  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandApna: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 20,
    letterSpacing: -0.2,
  },
  brandBlinkit: {
    color: theme.colors.accent,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 20,
    letterSpacing: -0.2,
  },
  brandSubtitle: {
    color: theme.colors.primaryLight,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 10.5,
    marginTop: -2,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  iconButton: {
    position: 'relative',
    padding: 4,
  },
  notificationDot: {
    position: 'absolute',
    top: 3,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.accent,
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
  },
  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -4,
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
  cartBadgeText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 10,
    lineHeight: 12,
  },
  subHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backButton: {
    padding: 2,
  },
  pageTitle: {
    flex: 1,
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 18,
    letterSpacing: -0.2,
  },
});
