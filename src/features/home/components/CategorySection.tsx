import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { CategoryItem } from '@/features/home/types/home.types';
import { SectionHeader } from '@/shared/components/SectionHeader';

interface CategorySectionProps {
  categories: CategoryItem[];
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
  onViewAllPress?: () => void;
}

export function CategorySection({
  categories,
  selectedCategoryId,
  onSelectCategory,
  onViewAllPress,
}: CategorySectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.headerPadding}>
        <SectionHeader
          title="Shop by Category"
          actionLabel="View All"
          onActionPress={onViewAllPress}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((category) => {
          const isSelected = selectedCategoryId === category.id;
          return (
            <Pressable
              key={category.id}
              onPress={() => onSelectCategory(isSelected ? null : category.id)}
              style={[styles.card, isSelected && styles.cardSelected]}
            >
              <View style={[styles.imageWrap, { backgroundColor: category.tintColor }]}>
                <Image
                  source={{ uri: category.imageUrl }}
                  style={styles.image}
                  contentFit="cover"
                  transition={200}
                />
              </View>
              <Text
                style={[styles.label, isSelected && styles.labelSelected]}
                numberOfLines={2}
              >
                {category.name}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: theme.spacing.xs,
  },
  headerPadding: {
    paddingHorizontal: theme.spacing.md,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
    gap: 10,
  },
  card: {
    width: 88,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 8,
    alignItems: 'center',
    gap: 6,
  },
  cardSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  imageWrap: {
    width: 64,
    height: 64,
    borderRadius: theme.radius.sm + 2,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  label: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 14,
  },
  labelSelected: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
});
