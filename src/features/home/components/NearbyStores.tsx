import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { StoreItem } from '@/features/home/types/home.types';
import { SectionHeader } from '@/shared/components/SectionHeader';
import { AppLanguage } from '@/store';

interface NearbyStoresProps {
  title: string;
  actionLabel: string;
  openNowLabel: string;
  closedLabel: string;
  shopNowLabel: string;
  emptyLabel: string;
  stores: StoreItem[];
  language?: AppLanguage;
  onExploreStore?: (store: StoreItem) => void;
  onViewAllPress?: () => void;
}

export function NearbyStores({
  title,
  actionLabel,
  openNowLabel,
  closedLabel,
  shopNowLabel,
  emptyLabel,
  stores,
  language = 'en',
  onExploreStore,
  onViewAllPress,
}: NearbyStoresProps) {
  const isHindi = language === 'hi';

  return (
    <View style={styles.section}>
      <SectionHeader
        title={title}
        actionLabel={actionLabel}
        onActionPress={onViewAllPress}
        iconName="storefront-outline"
        iconColor={theme.colors.primary}
      />

      {stores.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text
            style={[
              styles.emptyText,
              isHindi && { fontFamily: theme.typography.fonts.hindiMedium },
            ]}
          >
            {emptyLabel}
          </Text>
        </View>
      ) : (
        <View style={styles.list}>
          {stores.map((store) => (
            <Pressable
              key={store.id}
              onPress={() => onExploreStore?.(store)}
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            >
              <View style={styles.imageContainer}>
                <Image
                  source={
                    typeof store.image === 'string'
                      ? { uri: store.image }
                      : store.image
                  }
                  style={styles.image}
                  contentFit="cover"
                  transition={200}
                />
              </View>

              <View style={styles.content}>
                <View style={styles.topRow}>
                  <Text style={styles.name} numberOfLines={1}>
                    {store.name}
                  </Text>
                  <View style={styles.ratingGroup}>
                    <Ionicons name="star" size={12} color={theme.colors.accent} />
                    <Text style={styles.ratingValue}>{store.rating.toFixed(1)}</Text>
                    <Text style={styles.reviews}>({store.reviewCount})</Text>
                  </View>
                </View>

                <Text style={styles.subtitle} numberOfLines={1}>
                  {store.subtitle}
                </Text>

                <View style={styles.bottomRow}>
                  <View style={styles.metaGroup}>
                    <View
                      style={[
                        styles.statusPill,
                        store.isOpen ? styles.openPill : styles.closedPill,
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
                          isHindi && { fontFamily: theme.typography.fonts.hindiMedium },
                        ]}
                      >
                        {store.isOpen ? openNowLabel : closedLabel}
                      </Text>
                    </View>

                    <View style={styles.distanceGroup}>
                      <Ionicons
                        name="location-sharp"
                        size={12}
                        color={theme.colors.primary}
                      />
                      <Text style={styles.distance}>{store.distance}</Text>
                    </View>
                  </View>

                  <Pressable
                    onPress={() => onExploreStore?.(store)}
                    style={styles.shopButton}
                  >
                    <Text
                      style={[
                        styles.shopButtonText,
                        isHindi && { fontFamily: theme.typography.fonts.hindiMedium },
                      ]}
                    >
                      {shopNowLabel}
                    </Text>
                    <Ionicons
                      name="arrow-forward"
                      size={12}
                      color={theme.colors.accent}
                    />
                  </Pressable>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: theme.spacing.md,
  },
  emptyCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md + 2,
    padding: theme.spacing.md,
    alignItems: 'center',
    shadowColor: '#222222',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  emptyText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.medium,
    fontSize: theme.typography.sizes.sm,
  },
  list: {
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.07)',
    padding: 10,
    gap: 12,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.92,
  },
  imageContainer: {
    width: 104,
    height: 78,
    borderRadius: theme.radius.md,
    overflow: 'hidden',
    backgroundColor: theme.colors.primaryLight,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    gap: 4,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  name: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14.5,
  },
  ratingGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingValue: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 12,
  },
  reviews: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginTop: 4,
  },
  metaGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 10,
  },
  openPill: {
    backgroundColor: theme.colors.successLight,
  },
  closedPill: {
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
  distanceGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  distance: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 11,
  },
  shopButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5.5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.accent,
    backgroundColor: theme.colors.accentLight,
  },
  shopButtonText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 11,
  },
});
