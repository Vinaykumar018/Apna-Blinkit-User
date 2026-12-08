import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';
import { TrackedOrder } from '@/features/orders/types/order.types';

interface OrderDetailsModalProps {
  visible: boolean;
  order: TrackedOrder;
  onClose: () => void;
}

export function OrderDetailsModal({
  visible,
  order,
  onClose,
}: OrderDetailsModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Order #{order.id}</Text>
              <Text style={styles.subtitle}>
                {order.storeName} • {order.placedAt}
              </Text>
            </View>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={20} color={theme.colors.textMuted} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.itemsScroll}
            contentContainerStyle={styles.itemsContent}
            showsVerticalScrollIndicator={false}
          >
            {order.items.map((item) => (
              <View key={item.id} style={styles.itemRow}>
                <Image
                  source={{ uri: item.imageUrl }}
                  style={styles.itemImage}
                  contentFit="cover"
                  transition={200}
                />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.itemMeta}>
                    {item.weight} × {item.quantity}
                  </Text>
                </View>
                <Text style={styles.itemPrice}>
                  {formatPrice(item.price * item.quantity)}
                </Text>
              </View>
            ))}

            <View style={styles.breakdownBox}>
              <View style={styles.lineRow}>
                <Text style={styles.lineLabel}>Item Total</Text>
                <Text style={styles.lineValue}>{formatPrice(order.itemSubtotal)}</Text>
              </View>
              <View style={styles.lineRow}>
                <Text style={styles.lineLabel}>Packaging Charge</Text>
                <Text style={styles.lineValue}>
                  {formatPrice(order.packagingCharge)}
                </Text>
              </View>
              <View style={styles.lineRow}>
                <Text style={styles.lineLabel}>Delivery Fee</Text>
                <Text style={styles.lineValue}>
                  {order.deliveryFee === 0 ? 'FREE' : formatPrice(order.deliveryFee)}
                </Text>
              </View>
              {order.discountAmount > 0 ? (
                <View style={styles.lineRow}>
                  <Text style={styles.discountLabel}>Discount</Text>
                  <Text style={styles.discountValue}>
                    -{formatPrice(order.discountAmount)}
                  </Text>
                </View>
              ) : null}
              <View style={styles.divider} />
              <View style={styles.lineRow}>
                <Text style={styles.totalLabel}>Total Paid</Text>
                <Text style={styles.totalValue}>{formatPrice(order.totalAmount)}</Text>
              </View>
            </View>

            <View style={styles.metaBox}>
              <Text style={styles.metaHeading}>Payment Method</Text>
              <Text style={styles.metaText}>{order.paymentMethod}</Text>
              <Text style={[styles.metaHeading, styles.metaSpacing]}>
                Delivery Address
              </Text>
              <Text style={styles.metaText}>{order.deliveryAddress}</Text>
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    gap: 12,
    maxHeight: '84%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 17,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
    marginTop: 2,
  },
  itemsScroll: {
    maxHeight: 420,
  },
  itemsContent: {
    gap: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  itemImage: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: theme.colors.background,
  },
  itemInfo: {
    flex: 1,
    gap: 2,
  },
  itemName: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13.5,
  },
  itemMeta: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
  itemPrice: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13.5,
  },
  breakdownBox: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.md,
    padding: 12,
    gap: 6,
    marginTop: 4,
  },
  lineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lineLabel: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12.5,
  },
  lineValue: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12.5,
  },
  discountLabel: {
    color: theme.colors.success,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12.5,
  },
  discountValue: {
    color: theme.colors.success,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 12.5,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 2,
  },
  totalLabel: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14,
  },
  totalValue: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15.5,
  },
  metaBox: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: 10,
    gap: 2,
  },
  metaHeading: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
  metaSpacing: {
    marginTop: 6,
  },
  metaText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
    lineHeight: 17,
  },
});
