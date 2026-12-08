import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';
import { OngoingOrderProgress } from '@/features/orders/components/OngoingOrderProgress';
import { ORDER_STATUS_DISPLAY } from '@/features/orders/data/ordersMockData';
import { isOngoingOrderStatus } from '@/features/orders/hooks/useOrdersHistory';
import { TrackedOrder } from '@/features/orders/types/order.types';
import { AppLanguage } from '@/store';

interface OrderHistoryCardProps {
  order: TrackedOrder;
  language?: AppLanguage;
  onViewDetails: () => void;
  onTrackOrder: () => void;
  onReorder: () => void;
  onContactSupport: () => void;
}

export function OrderHistoryCard({
  order,
  language = 'en',
  onViewDetails,
  onTrackOrder,
  onReorder,
  onContactSupport,
}: OrderHistoryCardProps) {
  const isHindi = language === 'hi';
  const isOngoing = isOngoingOrderStatus(order.status);
  const isDelivered = order.status === 'delivered';
  const isCancelled = order.status === 'cancelled';

  const statusMeta = ORDER_STATUS_DISPLAY[order.status];
  const totalItemUnits = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const badgeText = isOngoing ? statusMeta.heroHeadline : statusMeta.badgeLabel;

  return (
    <View style={styles.card}>
      <Pressable onPress={onViewDetails} style={styles.topRow}>
        <Image
          source={{ uri: order.storeImageUrl }}
          style={styles.storeImage}
          contentFit="cover"
          transition={200}
        />

        <View style={styles.infoCol}>
          <Text style={styles.storeName} numberOfLines={1}>
            {order.storeName}
          </Text>
          <Text style={styles.orderId}>Order ID: #{order.id}</Text>
          <Text style={styles.placedAt}>{order.placedAt}</Text>
        </View>

        <View style={styles.rightCol}>
          <View
            style={[
              styles.statusBadge,
              isOngoing
                ? styles.badgeOngoing
                : isDelivered
                  ? styles.badgeDelivered
                  : styles.badgeCancelled,
            ]}
          >
            <Ionicons
              name={
                isOngoing
                  ? 'bicycle'
                  : isDelivered
                    ? 'checkmark'
                    : 'close'
              }
              size={12}
              color={
                isOngoing
                  ? '#C2410C'
                  : isDelivered
                    ? theme.colors.success
                    : theme.colors.error
              }
            />
            <Text
              style={[
                styles.statusText,
                isOngoing
                  ? styles.textOngoing
                  : isDelivered
                    ? styles.textDelivered
                    : styles.textCancelled,
              ]}
              numberOfLines={1}
            >
              {badgeText}
            </Text>
          </View>

          <Text style={styles.amount}>{formatPrice(order.totalAmount)}</Text>
          <Text style={styles.itemCount}>
            {totalItemUnits} {totalItemUnits === 1 ? 'item' : 'items'}
          </Text>
        </View>
      </Pressable>

      {isOngoing ? (
        <>
          <OngoingOrderProgress status={order.status} />

          <View style={styles.ongoingActionsRow}>
            <Pressable
              onPress={onTrackOrder}
              style={({ pressed }) => [styles.trackBtn, pressed && styles.btnPressed]}
            >
              <Ionicons
                name="paper-plane"
                size={14}
                color={theme.colors.surface}
              />
              <Text
                style={[
                  styles.trackBtnText,
                  isHindi && { fontFamily: theme.typography.fonts.hindiBold },
                ]}
              >
                {isHindi ? 'ऑर्डर ट्रैक करें' : 'Track Order'}
              </Text>
            </Pressable>

            <Pressable
              onPress={onContactSupport}
              style={({ pressed }) => [styles.supportBtn, pressed && styles.btnPressed]}
            >
              <Ionicons
                name="call-outline"
                size={15}
                color={theme.colors.primary}
              />
              <Text
                style={[
                  styles.supportBtnText,
                  isHindi && { fontFamily: theme.typography.fonts.hindiMedium },
                ]}
              >
                {isHindi ? 'सहायता लें' : 'Contact Support'}
              </Text>
            </Pressable>
          </View>
        </>
      ) : (
        <View style={styles.pastFooterRow}>
          <Pressable
            onPress={onViewDetails}
            style={[
              styles.statusStrip,
              isCancelled ? styles.cancelledStrip : styles.deliveredStrip,
            ]}
          >
            <Ionicons
              name={
                isCancelled
                  ? 'information-circle-outline'
                  : 'checkmark-circle-outline'
              }
              size={15}
              color={isCancelled ? theme.colors.error : theme.colors.success}
            />
            <Text
              style={[
                styles.stripText,
                isCancelled ? styles.cancelledStripText : styles.deliveredStripText,
              ]}
              numberOfLines={2}
            >
              {isCancelled
                ? (order.cancellationReason ?? 'Order was cancelled.')
                : `Delivered on ${order.deliveredAt ?? order.placedAt}`}
            </Text>
          </Pressable>

          <Pressable
            onPress={onReorder}
            style={({ pressed }) => [styles.reorderBtn, pressed && styles.btnPressed]}
          >
            <Ionicons name="refresh" size={14} color={theme.colors.accent} />
            <Text
              style={[
                styles.reorderText,
                isHindi && { fontFamily: theme.typography.fonts.hindiMedium },
              ]}
            >
              {isHindi ? 'दोबारा ऑर्डर' : 'Reorder'}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.07)',
    padding: 12,
    gap: 10,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  storeImage: {
    width: 72,
    height: 60,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primaryLight,
    flexShrink: 0,
  },
  infoCol: {
    flex: 1,
    gap: 2,
    minWidth: 0,
  },
  storeName: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14.5,
    lineHeight: 19,
    includeFontPadding: false,
  },
  orderId: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    includeFontPadding: false,
  },
  placedAt: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
    lineHeight: 16,
    includeFontPadding: false,
  },
  rightCol: {
    alignItems: 'flex-end',
    gap: 2,
    flexShrink: 0,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 10,
    marginBottom: 2,
    flexShrink: 0,
  },
  badgeOngoing: {
    backgroundColor: '#FFE8D1',
  },
  badgeDelivered: {
    backgroundColor: theme.colors.successLight,
  },
  badgeCancelled: {
    backgroundColor: theme.colors.errorLight,
  },
  statusText: {
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 10.5,
    lineHeight: 14,
    includeFontPadding: false,
  },
  textOngoing: {
    color: '#C2410C',
  },
  textDelivered: {
    color: theme.colors.success,
  },
  textCancelled: {
    color: theme.colors.error,
  },
  amount: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16,
  },
  itemCount: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
  ongoingActionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 2,
  },
  btnPressed: {
    opacity: 0.88,
  },
  trackBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: theme.colors.accent,
    borderRadius: 22,
    paddingVertical: 9.5,
    shadowColor: theme.colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.22,
    shadowRadius: 4,
    elevation: 2,
  },
  trackBtnText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 12.5,
  },
  supportBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 22,
    paddingVertical: 9.5,
  },
  supportBtnText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12.5,
  },
  pastFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusStrip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  deliveredStrip: {
    backgroundColor: '#ECFDF5',
  },
  cancelledStrip: {
    backgroundColor: '#FEF2F2',
  },
  stripText: {
    flex: 1,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 11.5,
    lineHeight: 16,
    includeFontPadding: false,
  },
  deliveredStripText: {
    color: '#166534',
  },
  cancelledStripText: {
    color: theme.colors.error,
  },
  reorderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexShrink: 0,
    borderWidth: 1,
    borderColor: theme.colors.accent,
    backgroundColor: theme.colors.accentLight,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  reorderText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
    lineHeight: 16,
    includeFontPadding: false,
  },
});
