import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { CustomerProfile } from '@/features/profile/types/profile.types';
import { AppLanguage } from '@/store';

interface ProfileCardProps {
  profile: CustomerProfile;
  editLabel: string;
  totalOrdersCount: number;
  totalOrdersLabel: string;
  savedStoresCount: number;
  savedStoresLabel: string;
  language: AppLanguage;
  onEditPress: () => void;
  onAvatarPress: () => void;
  onOrdersPress?: () => void;
  onSavedStoresPress?: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ProfileCard({
  profile,
  editLabel,
  totalOrdersCount,
  totalOrdersLabel,
  savedStoresCount,
  savedStoresLabel,
  language,
  onEditPress,
  onAvatarPress,
  onOrdersPress,
  onSavedStoresPress,
}: ProfileCardProps) {
  const isHindi = language === 'hi';
  const editFont = isHindi
    ? theme.typography.fonts.hindiMedium
    : theme.typography.fonts.semiBold;
  const statLabelFont = isHindi
    ? theme.typography.fonts.hindiRegular
    : theme.typography.fonts.regular;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Pressable onPress={onAvatarPress} style={styles.avatarCircle}>
          <Text style={styles.avatarInitials}>{getInitials(profile.name)}</Text>
        </Pressable>

        <View style={styles.infoCol}>
          <Text style={styles.name} numberOfLines={1}>
            {profile.name}
          </Text>
          <Text style={styles.phone} numberOfLines={1}>
            {profile.phone}
          </Text>
        </View>

        <Pressable onPress={onEditPress} style={styles.editBtn} hitSlop={6}>
          <Ionicons name="pencil-outline" size={13} color={theme.colors.primary} />
          <Text style={[styles.editBtnText, { fontFamily: editFont }]}>{editLabel}</Text>
        </Pressable>
      </View>

      <View style={styles.statsStrip}>
        <Pressable onPress={onOrdersPress} style={styles.statItem}>
          <Ionicons name="bag-handle-outline" size={24} color={theme.colors.accent} />
          <View>
            <Text style={styles.statValue}>{totalOrdersCount}</Text>
            <Text style={[styles.statLabel, { fontFamily: statLabelFont }]}>
              {totalOrdersLabel}
            </Text>
          </View>
        </Pressable>

        <View style={styles.statDivider} />

        <Pressable onPress={onSavedStoresPress} style={styles.statItem}>
          <Ionicons name="heart-outline" size={24} color={theme.colors.accent} />
          <View>
            <Text style={styles.statValue}>{savedStoresCount}</Text>
            <Text style={[styles.statLabel, { fontFamily: statLabelFont }]}>
              {savedStoresLabel}
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.07)',
    padding: 14,
    gap: 14,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: theme.colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 20,
    letterSpacing: 0.5,
  },
  infoCol: {
    flex: 1,
    gap: 3,
    minWidth: 0,
  },
  name: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 17,
  },
  phone: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.3)',
    borderRadius: 18,
    paddingHorizontal: 11,
    paddingVertical: 5.5,
  },
  editBtnText: {
    color: theme.colors.primary,
    fontSize: 12,
  },
  statsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
    paddingHorizontal: 12,
  },
  statItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  statValue: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16,
    lineHeight: 19,
  },
  statLabel: {
    color: theme.colors.textMuted,
    fontSize: 11.5,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(109, 40, 217, 0.14)',
  },
});
