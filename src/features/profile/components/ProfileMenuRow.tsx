import { Ionicons } from '@expo/vector-icons';
import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { AppLanguage } from '@/store';

interface ProfileMenuRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  language: AppLanguage;
  isLast?: boolean;
  onPress?: () => void;
  rightElement?: ReactNode;
}

export function ProfileMenuRow({
  icon,
  title,
  subtitle,
  language,
  isLast = false,
  onPress,
  rightElement,
}: ProfileMenuRowProps) {
  const titleFont =
    language === 'hi'
      ? theme.typography.fonts.hindiMedium
      : theme.typography.fonts.semiBold;
  const subFont =
    language === 'hi'
      ? theme.typography.fonts.hindiRegular
      : theme.typography.fonts.regular;

  const content = (
    <View style={[styles.row, !isLast && styles.rowBorder]}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon} size={20} color={theme.colors.primary} />
      </View>

      <View style={styles.textCol}>
        <Text style={[styles.title, { fontFamily: titleFont }]} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { fontFamily: subFont }]} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      {rightElement ?? (
        <Ionicons name="chevron-forward" size={17} color={theme.colors.textMuted} />
      )}
    </View>
  );

  if (!onPress) {
    return content;
  }

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [pressed && styles.rowPressed]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13.5,
    gap: 12,
  },
  rowPressed: {
    backgroundColor: 'rgba(243, 238, 255, 0.45)',
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  iconWrap: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flex: 1,
    gap: 2,
  },
  title: {
    color: theme.colors.text,
    fontSize: 14.5,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontSize: 12,
  },
});
