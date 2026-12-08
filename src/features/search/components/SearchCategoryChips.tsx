import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { theme } from '@/core/theme';
import { SEARCH_CATEGORY_FILTERS } from '@/features/search/data/searchMockData';
import { SearchCategoryFilter } from '@/features/search/types/search.types';

interface SearchCategoryChipsProps {
  selectedCategory: SearchCategoryFilter;
  onSelectCategory: (category: SearchCategoryFilter) => void;
}

export function SearchCategoryChips({
  selectedCategory,
  onSelectCategory,
}: SearchCategoryChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      style={styles.scroll}
    >
      {SEARCH_CATEGORY_FILTERS.map((item) => {
        const isAll = item.id === 'All';
        const isSelected = selectedCategory === item.id;

        return (
          <Pressable
            key={item.id}
            onPress={() => onSelectCategory(item.id)}
            style={[
              styles.chip,
              isSelected && (isAll ? styles.chipAllActive : styles.chipActive),
            ]}
          >
            {item.icon ? (
              <Ionicons
                name={item.icon}
                size={14}
                color={isSelected ? theme.colors.primary : item.color}
              />
            ) : null}
            <Text
              style={[
                styles.chipText,
                isSelected &&
                  (isAll ? styles.chipAllActiveText : styles.chipActiveText),
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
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
    paddingHorizontal: 14,
    paddingVertical: 7.5,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  chipAllActive: {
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
  chipAllActiveText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
  },
  chipActiveText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
});
