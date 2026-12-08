import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';

interface DeliveryLocationBarProps {
  selectedTown: string;
  onPress: () => void;
}

export function DeliveryLocationBar({ selectedTown, onPress }: DeliveryLocationBarProps) {
  return (
    <View style={styles.sheetTop}>
      <Pressable
        onPress={onPress}
        style={styles.row}
        accessibilityRole="button"
        accessibilityLabel={`Delivering to ${selectedTown}, Uttar Pradesh`}
      >
        <Ionicons name="location-sharp" size={18} color={theme.colors.accent} />
        <View style={styles.textCol}>
          <Text style={styles.deliverLabel}>Delivering to</Text>
          <View style={styles.townRow}>
            <Text style={styles.townText} numberOfLines={1}>
              {selectedTown}, Uttar Pradesh
            </Text>
            <Ionicons name="chevron-down" size={16} color={theme.colors.primary} />
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  sheetTop: {
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    marginTop: -12,
    paddingHorizontal: theme.spacing.md,
    paddingTop: 12,
    paddingBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  textCol: {
    flex: 1,
  },
  deliverLabel: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
    lineHeight: 14,
  },
  townRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  townText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14,
    flexShrink: 1,
  },
});
