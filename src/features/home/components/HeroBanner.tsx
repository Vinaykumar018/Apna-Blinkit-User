import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import { theme } from '@/core/theme';
import { HeroBannerItem } from '@/features/home/types/home.types';

interface HeroBannerProps {
  banners: HeroBannerItem[];
  onShopNowPress?: () => void;
  onExploreStoresPress?: () => void;
}

export function HeroBanner({
  banners,
  onShopNowPress,
  onExploreStoresPress,
}: HeroBannerProps) {
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);

  const horizontalMargin = theme.spacing.md;
  const slideWidth = Math.min(width - horizontalMargin * 2, 680);

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const nextIndex = Math.round(offsetX / (slideWidth + theme.spacing.sm));
    if (nextIndex >= 0 && nextIndex < banners.length) {
      setActiveIndex(nextIndex);
    }
  };

  return (
    <View style={styles.section}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={slideWidth + theme.spacing.sm}
        snapToAlignment="start"
        onMomentumScrollEnd={handleScrollEnd}
        contentContainerStyle={styles.scrollContent}
      >
        {banners.map((banner) => {
          const isDark = Boolean(banner.isDarkTheme);
          const headingColor = isDark ? theme.colors.surface : theme.colors.primaryDark;
          const bodyColor = isDark ? theme.colors.primaryLight : theme.colors.text;

          return (
            <View
              key={banner.id}
              style={[
                styles.card,
                { width: slideWidth, backgroundColor: banner.backgroundColor },
              ]}
            >
              <View style={styles.leftColumn}>
                <View style={styles.locationChip}>
                  <Ionicons name="location" size={12} color={theme.colors.accent} />
                  <Text style={styles.locationChipText}>{banner.locationBadge}</Text>
                </View>

                <Text style={[styles.title, { color: headingColor }]}>{banner.title}</Text>
                <Text style={[styles.subtitle, { color: bodyColor }]} numberOfLines={3}>
                  {banner.subtitle}
                </Text>

                <View style={styles.ctaRow}>
                  <Pressable onPress={onShopNowPress} style={styles.primaryBtn}>
                    <Text style={styles.primaryBtnText}>{banner.primaryCta}</Text>
                    <Ionicons name="arrow-forward" size={14} color={theme.colors.surface} />
                  </Pressable>

                  <Pressable onPress={onExploreStoresPress} style={styles.secondaryBtn}>
                    <Text style={styles.secondaryBtnText}>{banner.secondaryCta}</Text>
                  </Pressable>
                </View>
              </View>

              <Image
                source={{ uri: banner.imageUrl }}
                style={styles.bannerImage}
                contentFit="cover"
                transition={200}
              />
            </View>
          );
        })}
      </ScrollView>

      <View style={styles.dotsRow}>
        {banners.map((banner, index) => (
          <View
            key={banner.id}
            style={[styles.dot, index === activeIndex && styles.dotActive]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: theme.spacing.sm,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  card: {
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
    minHeight: 176,
    overflow: 'hidden',
  },
  leftColumn: {
    flex: 1,
    gap: 6,
  },
  locationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  locationChipText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 10,
  },
  title: {
    fontFamily: theme.typography.fonts.bold,
    fontSize: 19,
    lineHeight: 24,
  },
  subtitle: {
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  ctaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 4,
  },
  primaryBtnText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
  secondaryBtn: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  secondaryBtnText: {
    color: theme.colors.primaryDark,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12,
  },
  bannerImage: {
    width: 104,
    height: 128,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.border,
  },
  dotActive: {
    width: 18,
    backgroundColor: theme.colors.primary,
  },
});
