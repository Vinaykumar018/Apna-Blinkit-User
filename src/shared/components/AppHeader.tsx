import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ReactNode, useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { STORAGE_KEYS } from '@/core/constants/appConstants';
import { setStorageItem } from '@/core/storage/asyncStorage';
import { theme } from '@/core/theme';
import { LanguageSelectionModal } from '@/shared/components/LanguageSelectionModal';
import { AppLanguage, setLanguage } from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export interface AppHeaderProps {
  cartCount?: number;
  hasUnreadNotifications?: boolean;
  language?: AppLanguage;
  languageLabel?: string;
  tagline?: string;
  onLanguagePress?: () => void;
  onNotificationsPress?: () => void;
  onCartPress?: () => void;
  children?: ReactNode;
}

export function AppHeader({
  cartCount: cartCountProp,
  hasUnreadNotifications: hasUnreadProp,
  language: languageProp,
  languageLabel: languageLabelProp,
  tagline: taglineProp,
  onLanguagePress,
  onNotificationsPress,
  onCartPress,
  children,
}: AppHeaderProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const storeLanguage = useAppSelector((state) => state.app.language);
  const selectedTown = useAppSelector((state) => state.app.selectedTown);
  const cartQuantities = useAppSelector((state) => state.app.cartQuantities);

  const [isLocalLangModalVisible, setIsLocalLangModalVisible] = useState(false);
  const [localUnreadNotifications, setLocalUnreadNotifications] = useState(true);

  const language = languageProp ?? storeLanguage;
  const isHindi = language === 'hi';
  const languageLabel = languageLabelProp ?? (isHindi ? 'हिन्दी' : 'English');
  const tagline =
    taglineProp ?? (isHindi ? 'अपनी दुकान, अब आपके घर!' : 'Apni dukaan, ab aapke ghar!');

  const storeCartCount = useMemo(
    () => Object.values(cartQuantities).reduce((sum, qty) => sum + qty, 0),
    [cartQuantities]
  );

  const cartCount = cartCountProp ?? storeCartCount;
  const hasUnreadNotifications = hasUnreadProp ?? localUnreadNotifications;

  const handleLangPress = () => {
    if (onLanguagePress) {
      onLanguagePress();
      return;
    }
    setIsLocalLangModalVisible(true);
  };

  const handleSelectLanguage = (lang: AppLanguage) => {
    dispatch(setLanguage(lang));
    void setStorageItem(STORAGE_KEYS.selectedLanguage, lang);
    setIsLocalLangModalVisible(false);
  };

  const handleNotifyPress = () => {
    if (onNotificationsPress) {
      onNotificationsPress();
      return;
    }
    setLocalUnreadNotifications(false);
    Alert.alert(
      'Notifications',
      `Fresh offers from local stores in ${selectedTown} are live today!`
    );
  };

  const handleCart = () => {
    if (onCartPress) {
      onCartPress();
      return;
    }
    router.push('/cart');
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <View style={styles.topRow}>
          <View style={styles.brandGroup}>
            <View style={styles.logoMark}>
              <View style={styles.speedLines}>
                <View style={[styles.speedLine, styles.speedLineShort]} />
                <View style={styles.speedLine} />
                <View style={[styles.speedLine, styles.speedLineShort]} />
              </View>
              <View style={styles.bagBadge}>
                <Ionicons name="bag-handle" size={20} color={theme.colors.surface} />
              </View>
            </View>

            <View style={styles.brandTextCol}>
              <View style={styles.brandTitleRow}>
                <Text style={styles.brandApna}>Apna</Text>
                <Text style={styles.brandBlinkit}>Blinkit</Text>
              </View>
              <Text
                style={[
                  styles.brandSubtitle,
                  isHindi && { fontFamily: theme.typography.fonts.hindiRegular },
                ]}
                numberOfLines={1}
              >
                {tagline}
              </Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <Pressable
              onPress={handleLangPress}
              style={styles.langPill}
              accessibilityRole="button"
              accessibilityLabel="Change language"
              hitSlop={6}
            >
              <Ionicons name="globe-outline" size={14} color={theme.colors.surface} />
              <Text
                style={[
                  styles.langPillText,
                  isHindi && { fontFamily: theme.typography.fonts.hindiMedium },
                ]}
              >
                {languageLabel}
              </Text>
              <Ionicons name="chevron-down" size={13} color={theme.colors.surface} />
            </Pressable>

            <Pressable
              onPress={handleNotifyPress}
              style={styles.iconButton}
              accessibilityLabel="Notifications"
              hitSlop={6}
            >
              <Ionicons name="notifications-outline" size={22} color={theme.colors.surface} />
              {hasUnreadNotifications ? <View style={styles.notificationDot} /> : null}
            </Pressable>

            <Pressable
              onPress={handleCart}
              style={styles.iconButton}
              accessibilityLabel="Open cart"
              hitSlop={6}
            >
              <Ionicons name="cart-outline" size={23} color={theme.colors.surface} />
              {cartCount > 0 ? (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount > 99 ? '99+' : cartCount}</Text>
                </View>
              ) : null}
            </Pressable>
          </View>
        </View>

        {children}
      </View>

      {!onLanguagePress ? (
        <LanguageSelectionModal
          visible={isLocalLangModalVisible}
          selectedLanguage={language}
          onSelect={handleSelectLanguage}
          onClose={() => setIsLocalLangModalVisible(false)}
        />
      ) : null}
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
    paddingTop: theme.spacing.xs + 2,
    paddingBottom: 14,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    gap: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    minWidth: 0,
  },
  logoMark: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  speedLines: {
    gap: 3,
    alignItems: 'flex-end',
  },
  speedLine: {
    width: 10,
    height: 2,
    borderRadius: 1,
    backgroundColor: theme.colors.accentLight,
  },
  speedLineShort: {
    width: 6,
  },
  bagBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTextCol: {
    flex: 1,
    minWidth: 0,
  },
  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandApna: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 19,
    letterSpacing: -0.3,
  },
  brandBlinkit: {
    color: theme.colors.accent,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 19,
    letterSpacing: -0.3,
  },
  brandSubtitle: {
    color: theme.colors.primaryLight,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 10,
    marginTop: -2,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  langPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  langPillText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 11.5,
  },
  iconButton: {
    position: 'relative',
    padding: 3,
  },
  notificationDot: {
    position: 'absolute',
    top: 2,
    right: 3,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.accent,
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
  },
  cartBadge: {
    position: 'absolute',
    top: -3,
    right: -4,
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
