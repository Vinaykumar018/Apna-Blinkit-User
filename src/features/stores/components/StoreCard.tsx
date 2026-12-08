import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { LocalStore } from '@/features/stores/types/stores.types';

interface StoreCardProps {
  store: LocalStore;
  isFavorite?: boolean;
  onToggleFavorite?: (storeId: string) => void;
  onPress: (store: LocalStore) => void;
}

export function StoreCard({
  store,
  isFavorite = false,
  onToggleFavorite,
  onPress,
}: StoreCardProps) {
  const imageSource = store.localImage ?? { uri: store.imageUrl };

  return (
    <Pressable
      onPress={() => onPress(store)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.imageWrap}>
        <Image
          source={imageSource}
          style={[styles.image, !store.isOpen && styles.closedImage]}
          contentFit="cover"
          transition={200}
        />
      </View>

      <View style={styles.detailsCol}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>
            {store.name}
          </Text>

          <View style={styles.topRightGroup}>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={12} color={theme.colors.accent} />
              <Text style={styles.ratingText}>{store.rating.toFixed(1)}</Text>
              <Text style={styles.mutedMeta}>({store.reviewCount})</Text>
            </View>

            {onToggleFavorite ? (
              <Pressable
                onPress={(e) => {
                  e.stopPropagation?.();
                  onToggleFavorite(store.id);
                }}
                hitSlop={8}
                accessibilityLabel={
                  isFavorite ? `Remove ${store.name} from favorites` : `Save ${store.name}`
                }
              >
                <Ionicons
                  name={isFavorite ? 'heart' : 'heart-outline'}
                  size={17}
                  color={isFavorite ? theme.colors.error : theme.colors.textMuted}
                />
              </Pressable>
            ) : null}
          </View>
        </View>

        <Text style={styles.subtitle} numberOfLines={1}>
          {store.subtitle}
        </Text>

        <View style={styles.metaRow}>
          <View
            style={[
              styles.statusPill,
              store.isOpen ? styles.openBadge : styles.closedBadge,
            ]}
          >
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor: store.isOpen
                    ? theme.colors.success
                    : theme.colors.error,
                },
              ]}
            />
            <Text
              style={[
                styles.statusText,
                store.isOpen ? styles.openText : styles.closedText,
              ]}
            >
              {store.isOpen ? 'Open Now' : 'Closed'}
            </Text>
          </View>

          <View style={styles.metaItem}>
            <Ionicons name="location-sharp" size={12} color={theme.colors.primary} />
            <Text style={styles.mutedMeta}>{store.distanceKm} km</Text>
          </View>

          {store.isOpen ? (
            <View style={styles.metaItem}>
              <Ionicons name="bicycle" size={13} color={theme.colors.primary} />
              <Text style={styles.mutedMeta}>
                {store.deliveryWindow
                  ? store.deliveryWindow.endsWith('s')
                    ? store.deliveryWindow
                    : `${store.deliveryWindow}s`
                  : `${store.deliveryTimeMins} mins`}
              </Text>
            </View>
          ) : (
            <Text style={styles.opensAtText} numberOfLines={1}>
              {store.opensAt ? `Opens ${store.opensAt}` : 'Opens soon'}
            </Text>
          )}
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.ctaButton}>
            <Text style={styles.ctaText}>{store.ctaLabel}</Text>
            <Ionicons name="arrow-forward" size={12} color={theme.colors.accent} />
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.07)',
    padding: 10,
    gap: 12,
    alignItems: 'center',
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.92,
  },
  imageWrap: {
    width: 104,
    height: 86,
    borderRadius: theme.radius.md,
    overflow: 'hidden',
    backgroundColor: theme.colors.primaryLight,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  closedImage: {
    opacity: 0.72,
  },
  detailsCol: {
    flex: 1,
    gap: 4,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  name: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14.5,
  },
  topRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2.5,
  },
  ratingText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 11.5,
  },
  mutedMeta: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 10,
  },
  openBadge: {
    backgroundColor: theme.colors.successLight,
  },
  closedBadge: {
    backgroundColor: theme.colors.errorLight,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 10,
  },
  openText: {
    color: theme.colors.success,
  },
  closedText: {
    color: theme.colors.error,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  opensAtText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 10.5,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: theme.colors.accent,
    backgroundColor: theme.colors.accentLight,
    borderRadius: 16,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  ctaText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 11,
  },
});
