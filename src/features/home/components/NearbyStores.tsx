import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { StoreItem } from '@/features/home/types/home.types';
import { SectionHeader } from '@/shared/components/SectionHeader';

interface NearbyStoresProps {
  town: string;
  stores: StoreItem[];
  onExploreStore?: (store: StoreItem) => void;
  onViewAllPress?: () => void;
}

export function NearbyStores({
  town,
  stores,
  onExploreStore,
  onViewAllPress,
}: NearbyStoresProps) {
  return (
    <View style={styles.section}>
      <View style={styles.headerPadding}>
        <SectionHeader
          title={`Nearby Local Stores in ${town}`}
          actionLabel="View All"
          onActionPress={onViewAllPress}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {stores.map((store) => (
          <View key={store.id} style={styles.card}>
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: store.imageUrl }}
                style={styles.image}
                contentFit="cover"
                transition={200}
              />
              <View style={styles.openBadge}>
                <Text style={styles.openBadgeText}>{store.isOpen ? 'Open' : 'Closed'}</Text>
              </View>
            </View>

            <View style={styles.content}>
              <Text style={styles.name} numberOfLines={1}>
                {store.name}
              </Text>
              <Text style={styles.subtitle} numberOfLines={1}>
                {store.subtitle}
              </Text>

              <View style={styles.metaRow}>
                <View style={styles.ratingGroup}>
                  <Ionicons name="star" size={13} color={theme.colors.accent} />
                  <Text style={styles.ratingValue}>{store.rating}</Text>
                  <Text style={styles.reviews}>({store.reviewCount})</Text>
                </View>

                <View style={styles.distanceGroup}>
                  <Ionicons name="location-outline" size={13} color={theme.colors.textMuted} />
                  <Text style={styles.distance}>{store.distance}</Text>
                </View>
              </View>

              <Pressable
                onPress={() => onExploreStore?.(store)}
                style={styles.exploreButton}
              >
                <Text style={styles.exploreText}>Explore Store</Text>
                <Ionicons name="arrow-forward" size={13} color={theme.colors.accent} />
              </Pressable>
            </View>
          </View>
        ))}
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
    gap: 12,
  },
  card: {
    width: 224,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md + 2,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 112,
    backgroundColor: theme.colors.primaryLight,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  openBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: theme.colors.success,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  openBadgeText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 10,
  },
  content: {
    padding: 12,
    gap: 4,
  },
  name: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  ratingGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingValue: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
  reviews: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
  },
  distanceGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  distance: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
  },
  exploreButton: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.accent,
    backgroundColor: theme.colors.accentLight,
  },
  exploreText: {
    color: theme.colors.accent,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
});
