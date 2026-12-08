import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { theme } from '@/core/theme';
import { STORE_CATEGORY_FILTERS } from '@/features/stores/data/storesMockData';
import {
  StoreCategoryFilter,
  StoreFilterState,
} from '@/features/stores/types/stores.types';

interface StoreFilterChipsProps {
  selectedCategory: StoreCategoryFilter;
  filters: StoreFilterState;
  onSelectCategory: (category: StoreCategoryFilter) => void;
  onToggleQuickFilter: (key: 'openNowOnly' | 'nearbyOnly' | 'popularOnly') => void;
}

export function StoreFilterChips({
  selectedCategory,
  filters,
  onSelectCategory,
  onToggleQuickFilter,
}: StoreFilterChipsProps) {
  const hasQuickFilter =
    filters.openNowOnly ||
    filters.nearbyOnly ||
    filters.popularOnly ||
    filters.freeDeliveryOnly ||
    filters.minRating > 0 ||
    filters.maxDistanceKm !== null;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      style={styles.scroll}
    >
      {STORE_CATEGORY_FILTERS.map((item) => {
        const isAllActive = item.id === 'all' && selectedCategory === 'all' && !hasQuickFilter;
        const isCategoryActive = item.id !== 'all' && selectedCategory === item.id;
        const isActive = isAllActive || isCategoryActive;

        return (
          <Pressable
            key={item.id}
            onPress={() => onSelectCategory(item.id)}
            style={[
              styles.chip,
              isActive && (item.id === 'all' ? styles.chipPrimaryActive : styles.chipActive),
            ]}
          >
            {item.icon ? (
              <Ionicons
                name={item.icon}
                size={14}
                color={isActive ? theme.colors.primary : item.iconColor}
              />
            ) : null}
            <Text
              style={[
                styles.chipText,
                isActive &&
                  (item.id === 'all' ? styles.chipPrimaryText : styles.chipActiveText),
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}

      <Pressable
        onPress={() => onToggleQuickFilter('openNowOnly')}
        style={[styles.chip, filters.openNowOnly && styles.chipActive]}
      >
        <Ionicons name="time-outline" size={14} color={theme.colors.primary} />
        <Text style={[styles.chipText, filters.openNowOnly && styles.chipActiveText]}>
          Open Now
        </Text>
      </Pressable>

      <Pressable
        onPress={() => onToggleQuickFilter('nearbyOnly')}
        style={[styles.chip, filters.nearbyOnly && styles.chipActive]}
      >
        <Ionicons name="location-outline" size={14} color={theme.colors.primary} />
        <Text style={[styles.chipText, filters.nearbyOnly && styles.chipActiveText]}>
          Nearby
        </Text>
      </Pressable>

      <Pressable
        onPress={() => onToggleQuickFilter('popularOnly')}
        style={[styles.chip, filters.popularOnly && styles.chipActive]}
      >
        <Ionicons name="flame" size={14} color={theme.colors.accent} />
        <Text style={[styles.chipText, filters.popularOnly && styles.chipActiveText]}>
          Popular
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: 12,
    paddingBottom: 12,
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.08)',
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 7.5,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  chipPrimaryActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  chipActive: {
    backgroundColor: theme.colors.primaryLight,
    borderColor: theme.colors.primary,
  },
  chipText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12.5,
  },
  chipPrimaryText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
  },
  chipActiveText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
});
