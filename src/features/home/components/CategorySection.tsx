import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { theme } from '@/core/theme';
import { CategoryItem } from '@/features/home/types/home.types';
import { SectionHeader } from '@/shared/components/SectionHeader';
import { AppLanguage } from '@/store';

interface CategorySectionProps {
  title: string;
  actionLabel: string;
  categories: CategoryItem[];
  language?: AppLanguage;
  onSelectCategory: (category: CategoryItem) => void;
  onAllCategoriesPress?: () => void;
}

export function CategorySection({
  title,
  actionLabel,
  categories,
  language = 'en',
  onSelectCategory,
  onAllCategoriesPress,
}: CategorySectionProps) {
  const { width } = useWindowDimensions();
  const isHindi = language === 'hi';

  const horizontalPadding = theme.spacing.md * 2;
  const gridGap = 10;
  const containerWidth = Math.min(width, 720);
  const tileWidth = Math.floor((containerWidth - horizontalPadding - gridGap * 3) / 4);

  return (
    <View style={styles.section}>
      <SectionHeader
        title={title}
        actionLabel={actionLabel}
        onActionPress={onAllCategoriesPress}
        iconName="grid-outline"
        iconColor={theme.colors.primary}
      />

      <View style={styles.grid}>
        {categories.map((category) => (
          <Pressable
            key={category.id}
            onPress={() => onSelectCategory(category)}
            style={({ pressed }) => [
              styles.card,
              {
                width: tileWidth,
                backgroundColor: category.tintColor,
                opacity: pressed ? 0.88 : 1,
              },
            ]}
          >
            <View style={styles.imageWrap}>
              <Image
                source={
                  typeof category.image === 'string'
                    ? { uri: category.image }
                    : category.image
                }
                style={styles.image}
                contentFit="cover"
                transition={200}
              />
            </View>
            <Text
              style={[
                styles.label,
                isHindi && { fontFamily: theme.typography.fonts.hindiMedium },
              ]}
              numberOfLines={2}
            >
              {isHindi ? category.nameHi : category.name}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: theme.spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  card: {
    borderRadius: 14,
    paddingTop: 8,
    paddingBottom: 9,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 96,
    gap: 6,
    shadowColor: '#222222',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  imageWrap: {
    width: 54,
    height: 50,
    borderRadius: 10,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  label: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 14,
  },
});
