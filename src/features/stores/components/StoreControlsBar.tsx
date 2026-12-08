import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { StoreSortOption } from '@/features/stores/types/stores.types';

interface StoreControlsBarProps {
  title?: string;
  sortBy: StoreSortOption;
  activeFilterCount: number;
  onSortPress: () => void;
  onFilterPress: () => void;
}

export function StoreControlsBar({
  title = 'Stores Near You',
  sortBy,
  activeFilterCount,
  onSortPress,
  onFilterPress,
}: StoreControlsBarProps) {
  const isSortActive = sortBy !== 'recommended';

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <Ionicons name="storefront-outline" size={18} color={theme.colors.primary} />
        <Text style={styles.titleText} numberOfLines={1}>
          {title}
        </Text>
      </View>

      <View style={styles.controlsRow}>
        <Pressable
          onPress={onSortPress}
          style={[styles.controlBtn, isSortActive && styles.controlBtnActive]}
        >
          <Ionicons name="swap-vertical" size={14} color={theme.colors.primary} />
          <Text style={[styles.controlText, isSortActive && styles.controlTextActive]}>
            Sort
          </Text>
          <Ionicons
            name="chevron-down"
            size={14}
            color={isSortActive ? theme.colors.primary : theme.colors.textMuted}
          />
        </Pressable>

        <Pressable
          onPress={onFilterPress}
          style={[styles.controlBtn, activeFilterCount > 0 && styles.controlBtnActive]}
        >
          <Ionicons name="options-outline" size={14} color={theme.colors.primary} />
          <Text
            style={[
              styles.controlText,
              activeFilterCount > 0 && styles.controlTextActive,
            ]}
          >
            Filters
          </Text>
          {activeFilterCount > 0 ? (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
            </View>
          ) : null}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingBottom: 12,
    backgroundColor: theme.colors.background,
    gap: theme.spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
    minWidth: 0,
  },
  titleText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15.5,
    lineHeight: 20,
    includeFontPadding: false,
    flexShrink: 1,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 0,
  },
  controlBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.08)',
    borderRadius: 18,
    paddingHorizontal: 11,
    paddingVertical: 6.5,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  controlBtnActive: {
    backgroundColor: theme.colors.primaryLight,
    borderColor: theme.colors.primary,
  },
  controlText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12.5,
    lineHeight: 16,
    includeFontPadding: false,
  },
  controlTextActive: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
  filterBadge: {
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  filterBadgeText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 10,
  },
});
