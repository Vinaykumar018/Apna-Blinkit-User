import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { theme } from '@/core/theme';

interface CatalogueCategoryChipsProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CATEGORY_ICON_MAP: Record<
  string,
  { icon: keyof typeof Ionicons.glyphMap; color: string }
> = {
  'Atta & Rice': { icon: 'leaf-outline', color: '#CA8A04' },
  Dals: { icon: 'ellipse-outline', color: '#D97706' },
  Oil: { icon: 'water-outline', color: '#EA580C' },
  Snacks: { icon: 'fast-food-outline', color: '#DC2626' },
  Beverages: { icon: 'cafe-outline', color: '#E11D48' },
  Household: { icon: 'sparkles-outline', color: '#4F46E5' },
  'Daily Sabzi': { icon: 'leaf-outline', color: '#16A34A' },
  'Fresh Herbs': { icon: 'flower-outline', color: '#15803D' },
  'Fresh Milk': { icon: 'water-outline', color: '#2563EB' },
  'Paneer & Curd': { icon: 'cube-outline', color: '#7C3AED' },
  'Ghee & Butter': { icon: 'flame-outline', color: '#D97706' },
  'Bakery & Bread': { icon: 'restaurant-outline', color: '#B45309' },
  'Fresh Fruits': { icon: 'nutrition-outline', color: '#EA580C' },
  'Seasonal Fruits': { icon: 'nutrition-outline', color: '#16A34A' },
  'First Aid': { icon: 'medkit-outline', color: '#DC2626' },
  Wellness: { icon: 'heart-outline', color: '#0284C7' },
};

export function CatalogueCategoryChips({
  categories,
  selectedCategory,
  onSelectCategory,
}: CatalogueCategoryChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      style={styles.scroll}
    >
      {categories.map((category) => {
        const isAll = category === 'All';
        const isSelected = selectedCategory === category;
        const iconSpec = CATEGORY_ICON_MAP[category];

        return (
          <Pressable
            key={category}
            onPress={() => onSelectCategory(category)}
            style={[
              styles.chip,
              isSelected && (isAll ? styles.chipAllActive : styles.chipActive),
            ]}
          >
            {!isAll && iconSpec ? (
              <Ionicons
                name={iconSpec.icon}
                size={13}
                color={isSelected ? theme.colors.primary : iconSpec.color}
              />
            ) : null}
            <Text
              style={[
                styles.chipText,
                isSelected &&
                  (isAll ? styles.chipAllActiveText : styles.chipActiveText),
              ]}
            >
              {category}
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
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 2,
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
    fontSize: 12,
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
