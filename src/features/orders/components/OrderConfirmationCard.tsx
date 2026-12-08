import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';

interface OrderConfirmationCardProps {
  title: string;
  orderId: string;
  totalAmount: number;
  itemCount: number;
}

export function OrderConfirmationCard({
  title,
  orderId,
  totalAmount,
  itemCount,
}: OrderConfirmationCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.checkCircle}>
        <Ionicons name="checkmark" size={22} color={theme.colors.surface} />
      </View>

      <View style={styles.middleCol}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.orderId}>Order ID: #{orderId}</Text>
      </View>

      <View style={styles.rightCol}>
        <Text style={styles.amount}>{formatPrice(totalAmount)}</Text>
        <Text style={styles.count}>
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFEAFA',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: '#E2D9FA',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  checkCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: theme.colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  middleCol: {
    flex: 1,
    gap: 2,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15.5,
  },
  orderId: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
  },
  rightCol: {
    alignItems: 'flex-end',
    gap: 1,
  },
  amount: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16.5,
  },
  count: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
});
