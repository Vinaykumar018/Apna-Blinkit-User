import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { OrderItemLine } from '@/features/orders/types/order.types';

interface OrderTrackingSummaryCardProps {
  items: OrderItemLine[];
  storeName: string;
  storeTown: string;
  onViewDetailsPress: () => void;
  onStorePress: () => void;
}

export function OrderTrackingSummaryCard({
  items,
  storeName,
  storeTown,
  onViewDetailsPress,
  onStorePress,
}: OrderTrackingSummaryCardProps) {
  const thumbs = items.slice(0, 3);
  const extraCount = Math.max(0, items.length - thumbs.length);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Order Summary</Text>
        <Pressable
          onPress={onViewDetailsPress}
          style={styles.viewDetailsBtn}
          hitSlop={8}
        >
          <Text style={styles.viewDetailsText}>View Details</Text>
          <Ionicons name="chevron-forward" size={14} color={theme.colors.primary} />
        </Pressable>
      </View>

      <View style={styles.bodyRow}>
        <View style={styles.thumbsRow}>
          {thumbs.map((item) => (
            <Image
              key={item.id}
              source={{ uri: item.imageUrl }}
              style={styles.thumb}
              contentFit="cover"
              transition={200}
            />
          ))}
          {extraCount > 0 ? (
            <View style={styles.extraCircle}>
              <Text style={styles.extraText}>+{extraCount}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.divider} />

        <Pressable onPress={onStorePress} style={styles.storeCol}>
          <View style={styles.storeLine}>
            <Ionicons
              name="storefront-outline"
              size={15}
              color={theme.colors.primary}
            />
            <Text style={styles.storeName} numberOfLines={1}>
              {storeName}
            </Text>
          </View>
          <View style={styles.storeLine}>
            <Ionicons
              name="location-outline"
              size={15}
              color={theme.colors.primary}
            />
            <Text style={styles.storeTown} numberOfLines={1}>
              {storeTown}
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 14,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15.5,
  },
  viewDetailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewDetailsText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
  bodyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  thumbsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  thumb: {
    width: 40,
    height: 44,
    borderRadius: 8,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  extraCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  extraText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 11,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: theme.colors.border,
  },
  storeCol: {
    flex: 1,
    gap: 5,
  },
  storeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  storeName: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13,
  },
  storeTown: {
    flex: 1,
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
  },
});
