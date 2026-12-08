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

interface ProductImageGalleryProps {
  images: string[];
  discountLabel?: string;
  inStock: boolean;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onSharePress: () => void;
}

export function ProductImageGallery({
  images,
  discountLabel,
  inStock,
  isFavorite,
  onToggleFavorite,
  onSharePress,
}: ProductImageGalleryProps) {
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);
  const slideWidth = Math.min(width, 720);

  const handleMomentumEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / slideWidth);
    if (index >= 0 && index < images.length) {
      setActiveIndex(index);
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.galleryBox, { width: slideWidth, alignSelf: 'center' }]}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleMomentumEnd}
        >
          {images.map((uri, idx) => (
            <View key={`${uri}-${idx}`} style={[styles.slide, { width: slideWidth }]}>
              <Image
                source={{ uri }}
                style={[styles.image, !inStock && styles.imageMuted]}
                contentFit="cover"
                transition={200}
              />
            </View>
          ))}
        </ScrollView>

        {discountLabel ? (
          <View style={styles.discountPill}>
            <Text style={styles.discountText}>{discountLabel}</Text>
          </View>
        ) : null}

        <View style={styles.floatingActions}>
          <Pressable
            onPress={onSharePress}
            style={styles.circleBtn}
            accessibilityLabel="Share product"
            hitSlop={6}
          >
            <Ionicons name="share-social-outline" size={19} color={theme.colors.text} />
          </Pressable>

          <Pressable
            onPress={onToggleFavorite}
            style={styles.circleBtn}
            accessibilityLabel="Save product"
            hitSlop={6}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={19}
              color={isFavorite ? theme.colors.error : theme.colors.text}
            />
          </Pressable>
        </View>

        {!inStock ? (
          <View style={styles.outOfStockBanner}>
            <Text style={styles.outOfStockText}>Currently Out of Stock</Text>
          </View>
        ) : null}
      </View>

      {images.length > 1 ? (
        <View style={styles.dotsRow}>
          {images.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, index === activeIndex && styles.dotActive]}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#EFEAFA',
    paddingBottom: 10,
  },
  galleryBox: {
    height: 244,
    position: 'relative',
    backgroundColor: '#EFEAFA',
  },
  slide: {
    height: 244,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingTop: 12,
    paddingBottom: 8,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
  },
  imageMuted: {
    opacity: 0.45,
  },
  discountPill: {
    position: 'absolute',
    top: 18,
    left: 22,
    backgroundColor: theme.colors.error,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 16,
  },
  discountText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 11.5,
  },
  floatingActions: {
    position: 'absolute',
    top: 16,
    right: 22,
    gap: 10,
  },
  circleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  outOfStockBanner: {
    position: 'absolute',
    bottom: 14,
    alignSelf: 'center',
    backgroundColor: 'rgba(34, 34, 34, 0.85)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
  },
  outOfStockText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D1C4EE',
  },
  dotActive: {
    width: 16,
    backgroundColor: theme.colors.primary,
  },
});
