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
import { AppLanguage } from '@/store';

interface HeroBannerProps {
  banners: HeroBannerItem[];
  language?: AppLanguage;
  onShopNowPress?: (banner: HeroBannerItem) => void;
}

export function HeroBanner({
  banners,
  language = 'en',
  onShopNowPress,
}: HeroBannerProps) {
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);
  const isHindi = language === 'hi';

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
          const prefixColor = isDark ? theme.colors.surface : theme.colors.primaryDark;
          const bodyColor = isDark ? theme.colors.primaryLight : '#4B5563';

          return (
            <Pressable
              key={banner.id}
              onPress={() => onShopNowPress?.(banner)}
              style={[
                styles.card,
                { width: slideWidth, backgroundColor: banner.backgroundColor },
              ]}
            >
              {!isDark ? (
                <>
                  <View style={styles.glowTopLeft} />
                  <View style={styles.glowBottomRight} />
                </>
              ) : null}

              <View style={styles.leftColumn}>
                <View style={styles.titleBlock}>
                  <Text
                    style={[
                      styles.titlePrefix,
                      { color: prefixColor },
                      isHindi && { fontFamily: theme.typography.fonts.hindiBold },
                    ]}
                  >
                    {banner.titlePrefix}
                  </Text>
                  {banner.titleHighlight ? (
                    <View style={styles.highlightWrap}>
                      <Text
                        style={[
                          styles.titleHighlight,
                          isHindi && { fontFamily: theme.typography.fonts.hindiBold },
                        ]}
                      >
                        {banner.titleHighlight}
                      </Text>
                      <View style={styles.highlightUnderline} />
                    </View>
                  ) : null}
                </View>

                <Text
                  style={[
                    styles.subtitle,
                    { color: bodyColor },
                    isHindi && { fontFamily: theme.typography.fonts.hindiRegular },
                  ]}
                  numberOfLines={2}
                >
                  {banner.subtitle}
                </Text>

                <Pressable
                  onPress={() => onShopNowPress?.(banner)}
                  style={styles.primaryBtn}
                >
                  <Text
                    style={[
                      styles.primaryBtnText,
                      isHindi && { fontFamily: theme.typography.fonts.hindiBold },
                    ]}
                  >
                    {banner.primaryCta}
                  </Text>
                  <Ionicons name="arrow-forward" size={14} color={theme.colors.surface} />
                </Pressable>
              </View>

              <View style={styles.imageContainer}>
                <Image
                  source={
                    typeof banner.image === 'string'
                      ? { uri: banner.image }
                      : banner.image
                  }
                  style={styles.bannerImage}
                  contentFit="cover"
                  transition={200}
                />
              </View>
            </Pressable>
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
    gap: 8,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  card: {
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
    minHeight: 150,
    overflow: 'hidden',
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
  },
  glowTopLeft: {
    position: 'absolute',
    top: -36,
    left: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
  },
  glowBottomRight: {
    position: 'absolute',
    bottom: -44,
    right: -20,
    width: 156,
    height: 156,
    borderRadius: 78,
    backgroundColor: 'rgba(109, 40, 217, 0.09)',
  },
  leftColumn: {
    flex: 1,
    gap: 8,
    alignItems: 'flex-start',
  },
  titleBlock: {
    gap: 1,
  },
  titlePrefix: {
    fontFamily: theme.typography.fonts.bold,
    fontSize: 19,
    lineHeight: 23,
  },
  highlightWrap: {
    alignSelf: 'flex-start',
  },
  titleHighlight: {
    color: theme.colors.accent,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 19,
    lineHeight: 23,
  },
  highlightUnderline: {
    height: 2.5,
    width: '90%',
    backgroundColor: theme.colors.accent,
    borderRadius: 2,
    marginTop: 1,
  },
  subtitle: {
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
    lineHeight: 16.5,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.accent,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 5,
    marginTop: 2,
    shadowColor: theme.colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
  primaryBtnText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12.5,
  },
  imageContainer: {
    width: 126,
    height: 122,
    borderRadius: theme.radius.md,
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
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
    backgroundColor: '#D6CCF5',
  },
  dotActive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
  },
});
