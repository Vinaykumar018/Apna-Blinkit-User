import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ReactNode, useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { AppLanguage } from '@/store';
import { useAppSelector } from '@/store/hooks';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  iconName: keyof typeof Ionicons.glyphMap;
  onBackPress?: () => void;
  showNotifications?: boolean;
  showCart?: boolean;
  rightActions?: ReactNode;
  language?: AppLanguage;
}

export function PageHeader({
  title,
  subtitle,
  iconName,
  onBackPress,
  showNotifications = false,
  showCart = false,
  rightActions,
  language: languageProp,
}: PageHeaderProps) {
  const router = useRouter();
  const storeLanguage = useAppSelector((state) => state.app.language);
  const selectedTown = useAppSelector((state) => state.app.selectedTown);
  const cartQuantities = useAppSelector((state) => state.app.cartQuantities);

  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);

  const language = languageProp ?? storeLanguage;
  const isHindi = language === 'hi';

  const cartCount = useMemo(
    () => Object.values(cartQuantities).reduce((sum, qty) => sum + qty, 0),
    [cartQuantities]
  );

  const handleNotificationsPress = () => {
    setHasUnreadNotifications(false);
    Alert.alert(
      'Notifications',
      `Fresh updates from local stores in ${selectedTown} are live today!`
    );
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <View style={styles.row}>
          <View style={styles.leftGroup}>
            {onBackPress ? (
              <Pressable
                onPress={onBackPress}
                hitSlop={8}
                accessibilityLabel="Go back"
                style={styles.backButton}
              >
                <Ionicons name="chevron-back" size={24} color={theme.colors.surface} />
              </Pressable>
            ) : null}

            <View style={styles.iconBadge}>
              <Ionicons name={iconName} size={21} color={theme.colors.surface} />
            </View>

            <View style={styles.textCol}>
              <Text
                style={[
                  styles.title,
                  isHindi && { fontFamily: theme.typography.fonts.hindiBold },
                ]}
                numberOfLines={1}
              >
                {title}
              </Text>
              {subtitle ? (
                <Text
                  style={[
                    styles.subtitle,
                    isHindi && { fontFamily: theme.typography.fonts.hindiRegular },
                  ]}
                  numberOfLines={1}
                >
                  {subtitle}
                </Text>
              ) : null}
            </View>
          </View>

          {rightActions || showNotifications || showCart ? (
            <View style={styles.rightGroup}>
              {rightActions}

              {showNotifications ? (
                <Pressable
                  onPress={handleNotificationsPress}
                  style={styles.actionBtn}
                  accessibilityLabel="Notifications"
                  hitSlop={6}
                >
                  <Ionicons
                    name="notifications-outline"
                    size={22}
                    color={theme.colors.surface}
                  />
                  {hasUnreadNotifications ? <View style={styles.notificationDot} /> : null}
                </Pressable>
              ) : null}

              {showCart ? (
                <Pressable
                  onPress={() => router.push('/cart')}
                  style={styles.actionBtn}
                  accessibilityLabel="Open cart"
                  hitSlop={6}
                >
                  <Ionicons name="cart-outline" size={23} color={theme.colors.surface} />
                  {cartCount > 0 ? (
                    <View style={styles.cartBadge}>
                      <Text style={styles.cartBadgeText}>
                        {cartCount > 99 ? '99+' : cartCount}
                      </Text>
                    </View>
                  ) : null}
                </Pressable>
              ) : null}
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: theme.colors.background,
  },
  container: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.xs + 4,
    paddingBottom: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  leftGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minWidth: 0,
  },
  backButton: {
    marginLeft: -6,
    padding: 4,
    flexShrink: 0,
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  textCol: {
    flex: 1,
    minWidth: 0,
    gap: 1,
  },
  title: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 18.5,
    lineHeight: 23,
    includeFontPadding: false,
  },
  subtitle: {
    color: theme.colors.primaryLight,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    includeFontPadding: false,
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexShrink: 0,
  },
  actionBtn: {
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
    right: -3,
    minWidth: 17,
    height: 17,
    borderRadius: 8.5,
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
    fontSize: 9.5,
    lineHeight: 11,
  },
});
