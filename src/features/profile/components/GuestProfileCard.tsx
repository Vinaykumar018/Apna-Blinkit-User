import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { AppLanguage } from '@/store';

interface GuestProfileCardProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  language: AppLanguage;
  onLoginPress: () => void;
}

export function GuestProfileCard({
  title,
  subtitle,
  ctaLabel,
  language,
  onLoginPress,
}: GuestProfileCardProps) {
  const boldFont =
    language === 'hi'
      ? theme.typography.fonts.hindiBold
      : theme.typography.fonts.bold;
  const regularFont =
    language === 'hi'
      ? theme.typography.fonts.hindiRegular
      : theme.typography.fonts.regular;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.avatarCircle}>
          <Ionicons name="person-outline" size={30} color={theme.colors.primary} />
        </View>

        <View style={styles.textCol}>
          <Text style={[styles.title, { fontFamily: boldFont }]}>{title}</Text>
          <Text style={[styles.subtitle, { fontFamily: regularFont }]}>
            {subtitle}
          </Text>
        </View>
      </View>

      <Pressable onPress={onLoginPress} style={styles.ctaBtn}>
        <Ionicons name="log-in-outline" size={18} color={theme.colors.surface} />
        <Text style={[styles.ctaText, { fontFamily: boldFont }]}>{ctaLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#EFEAFA',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2D9FA',
    padding: 16,
    gap: 14,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.surface,
    borderWidth: 2,
    borderColor: '#D6CCF5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flex: 1,
    gap: 3,
  },
  title: {
    color: theme.colors.text,
    fontSize: 17,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontSize: 12.5,
    lineHeight: 17.5,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: theme.colors.accent,
    borderRadius: 22,
    paddingVertical: 11,
  },
  ctaText: {
    color: theme.colors.surface,
    fontSize: 14,
  },
});
