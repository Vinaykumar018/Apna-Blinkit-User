import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { CartStoreSummary } from '@/features/cart/types/cart.types';

interface CartStoreCardProps {
  store: CartStoreSummary;
  onPress: () => void;
}

export function CartStoreCard({ store, onPress }: CartStoreCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image
        source={{ uri: store.imageUrl }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />

      <View style={styles.infoCol}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>
            {store.name}
          </Text>
          <View
            style={[
              styles.statusPill,
              store.isOpen ? styles.openPill : styles.closedPill,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                store.isOpen ? styles.openText : styles.closedText,
              ]}
            >
              {store.isOpen ? 'Open' : 'Closed'}
            </Text>
          </View>
        </View>

        <Text style={styles.subtitle} numberOfLines={1}>
          {store.subtitle}
        </Text>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={13} color={theme.colors.accent} />
          <Text style={styles.ratingValue}>{store.rating.toFixed(1)}</Text>
          <Text style={styles.reviews}>({store.reviewCount} reviews)</Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={18} color={theme.colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 10,
    gap: 10,
  },
  image: {
    width: 86,
    height: 64,
    borderRadius: theme.radius.sm + 2,
    backgroundColor: theme.colors.primaryLight,
  },
  infoCol: {
    flex: 1,
    gap: 3,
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
    fontSize: 15,
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 10,
  },
  openPill: {
    backgroundColor: theme.colors.successLight,
  },
  closedPill: {
    backgroundColor: '#FEE2E2',
  },
  statusText: {
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 10.5,
  },
  openText: {
    color: theme.colors.success,
  },
  closedText: {
    color: theme.colors.error,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 1,
  },
  ratingValue: {
    color: '#D9480F',
    fontFamily: theme.typography.fonts.bold,
    fontSize: 12,
  },
  reviews: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
});
