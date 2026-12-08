import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { AppLanguage } from '@/store';

export interface AppLocationBarProps {
  selectedTown: string;
  deliveringToLabel: string;
  subtext: string;
  language: AppLanguage;
  onPress: () => void;
}

export function AppLocationBar({
  selectedTown,
  deliveringToLabel,
  subtext,
  language,
  onPress,
}: AppLocationBarProps) {
  const isHindi = language === 'hi';

  return (
    <Pressable
      onPress={onPress}
      style={styles.row}
      accessibilityRole="button"
      accessibilityLabel={`Delivering to ${selectedTown}, Uttar Pradesh`}
    >
      <View style={styles.pinCircle}>
        <Ionicons name="location-sharp" size={18} color={theme.colors.accent} />
      </View>

      <View style={styles.textCol}>
        <Text
          style={[
            styles.deliverLabel,
            isHindi && { fontFamily: theme.typography.fonts.hindiRegular },
          ]}
        >
          {deliveringToLabel}
        </Text>
        <View style={styles.townRow}>
          <Text style={styles.townText} numberOfLines={1}>
            {selectedTown}, Uttar Pradesh
          </Text>
          <Ionicons name="chevron-down" size={15} color={theme.colors.surface} />
        </View>
        <Text
          style={[
            styles.subLocation,
            isHindi && { fontFamily: theme.typography.fonts.hindiRegular },
          ]}
          numberOfLines={1}
        >
          {subtext}, {selectedTown}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 2,
  },
  pinCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flex: 1,
    minWidth: 0,
  },
  deliverLabel: {
    color: theme.colors.primaryLight,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
    lineHeight: 14,
  },
  townRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  townText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14.5,
    lineHeight: 19,
    includeFontPadding: false,
    flexShrink: 1,
  },
  subLocation: {
    color: 'rgba(243, 238, 255, 0.85)',
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
    lineHeight: 14,
  },
});
