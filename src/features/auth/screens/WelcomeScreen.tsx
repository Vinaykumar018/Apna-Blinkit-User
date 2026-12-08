import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { APP_CONFIG } from '@/core/constants/appConstants';
import { theme } from '@/core/theme';
import { WelcomeIllustration } from '@/features/auth/components/WelcomeIllustration';
import { continueAsGuest } from '@/features/auth/store/authSlice';
import { useAppDispatch } from '@/store/hooks';

const BENEFITS = [
  {
    icon: 'flash' as const,
    color: theme.colors.accent,
    label: 'Fast\nDelivery',
  },
  {
    icon: 'storefront-outline' as const,
    color: theme.colors.primary,
    label: 'Local\nStores',
  },
  {
    icon: 'pricetag-outline' as const,
    color: theme.colors.accent,
    label: 'Great\nOffers',
  },
];

export function WelcomeScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'ios' ? 16 : 14);

  const handleContinueAsGuest = () => {
    dispatch(continueAsGuest());
    router.replace('/' as Href);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.brandHeader}>
        <View style={styles.logoRow}>
          <Ionicons name="cart-outline" size={30} color={theme.colors.accent} />
          <Text style={styles.brandApna}>Apna</Text>
          <Text style={styles.brandBlinkit}>Blinkit</Text>
        </View>
        <Text style={styles.tagline}>{APP_CONFIG.tagline}</Text>
      </View>

      <View style={styles.sheet}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <WelcomeIllustration />

          <Text style={styles.headline}>
            Groceries & Daily Essentials{'\n'}at Your Doorstep
          </Text>

          <View style={styles.benefitsRow}>
            {BENEFITS.map((item) => (
              <View key={item.label} style={styles.benefitCard}>
                <Ionicons name={item.icon} size={22} color={item.color} />
                <Text style={styles.benefitLabel}>{item.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.dotsRow}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </ScrollView>

        <View style={[styles.footer, { paddingBottom: bottomPadding }]}>
          <Pressable
            onPress={() => router.push('/auth/mobile')}
            style={styles.primaryBtn}
          >
            <Text style={styles.primaryBtnText}>Login / Register</Text>
          </Pressable>

          <Pressable onPress={handleContinueAsGuest} style={styles.guestBtn}>
            <Text style={styles.guestBtnText}>Continue as Guest</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  brandHeader: {
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg + 4,
    gap: 4,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandApna: {
    marginLeft: 8,
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 26,
  },
  brandBlinkit: {
    color: theme.colors.accent,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 26,
  },
  tagline: {
    color: theme.colors.primaryLight,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13,
  },
  sheet: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -12,
    overflow: 'hidden',
  },
  scrollContent: {
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    gap: 16,
  },
  headline: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 21,
    lineHeight: 27,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.md,
  },
  benefitsRow: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.md,
    gap: 10,
  },
  benefitCard: {
    flex: 1,
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.md + 2,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 6,
  },
  benefitLabel: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 16,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: theme.colors.border,
  },
  dotActive: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: theme.colors.primary,
  },
  footer: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: 8,
    gap: 10,
    backgroundColor: theme.colors.surface,
  },
  primaryBtn: {
    backgroundColor: theme.colors.accent,
    borderRadius: 26,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15.5,
  },
  guestBtn: {
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 26,
    paddingVertical: 14,
    alignItems: 'center',
  },
  guestBtnText: {
    color: theme.colors.primaryDark,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15,
  },
});
