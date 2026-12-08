import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';
import { ConfirmedOrderSummary } from '@/features/checkout/types/checkout.types';

interface OrderSuccessModalProps {
  order: ConfirmedOrderSummary | null;
  onViewOrders: () => void;
  onContinueShopping: () => void;
}

export function OrderSuccessModal({
  order,
  onViewOrders,
  onContinueShopping,
}: OrderSuccessModalProps) {
  if (!order) return null;

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onContinueShopping}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.checkCircle}>
            <Ionicons name="checkmark" size={32} color={theme.colors.success} />
          </View>

          <Text style={styles.title}>Order Placed Successfully!</Text>
          <Text style={styles.orderId}>Order ID: #{order.orderId}</Text>

          <View style={styles.detailsBox}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Store</Text>
              <Text style={styles.detailValue}>{order.storeName}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Items</Text>
              <Text style={styles.detailValue}>{order.itemCount}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Payment</Text>
              <Text style={styles.detailValue}>{order.paymentMethodLabel}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Delivery</Text>
              <Text style={styles.detailValue}>{order.deliveryTiming}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatPrice(order.totalAmount)}</Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <Pressable onPress={onViewOrders} style={styles.secondaryBtn}>
              <Text style={styles.secondaryText}>View Orders</Text>
            </Pressable>

            <Pressable onPress={onContinueShopping} style={styles.primaryBtn}>
              <Text style={styles.primaryText}>Back to Home</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    alignItems: 'center',
    gap: 10,
  },
  checkCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.successLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 18,
    textAlign: 'center',
  },
  orderId: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
  detailsBox: {
    width: '100%',
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.md,
    padding: 12,
    gap: 6,
    marginTop: 4,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  detailLabel: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12.5,
  },
  detailValue: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12.5,
    flexShrink: 1,
    textAlign: 'right',
  },
  totalValue: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
    marginTop: 6,
  },
  secondaryBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  secondaryText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13.5,
  },
  primaryBtn: {
    flex: 1,
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  primaryText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13.5,
  },
});
