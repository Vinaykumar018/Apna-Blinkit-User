import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { DeliveryAddress } from '@/features/checkout/types/checkout.types';

interface DeliveryAddressCardProps {
  address: DeliveryAddress | null;
  onChangePress: () => void;
}

export function DeliveryAddressCard({
  address,
  onChangePress,
}: DeliveryAddressCardProps) {
  const iconName =
    address?.label === 'Work'
      ? 'briefcase-outline'
      : address?.label === 'Other'
        ? 'location-outline'
        : 'home-outline';

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.titleRow}>
          <Ionicons name="location" size={18} color={theme.colors.primary} />
          <Text style={styles.title}>Delivery Address</Text>
        </View>

        <Pressable onPress={onChangePress} hitSlop={8}>
          <Text style={styles.changeText}>
            {address ? 'Change' : 'Add Address'}
          </Text>
        </Pressable>
      </View>

      {address ? (
        <Pressable onPress={onChangePress} style={styles.addressRow}>
          <View style={styles.iconBox}>
            <Ionicons name={iconName} size={20} color={theme.colors.primary} />
          </View>

          <View style={styles.addressInfo}>
            <Text style={styles.label}>{address.label}</Text>
            <Text style={styles.addressText}>
              {address.addressLine}
              {'\n'}
              {address.cityStatePin}
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={18} color={theme.colors.text} />
        </Pressable>
      ) : (
        <Pressable onPress={onChangePress} style={styles.emptyAddressBtn}>
          <Ionicons name="add-circle-outline" size={18} color={theme.colors.primary} />
          <Text style={styles.emptyAddressText}>
            Select or add a delivery address
          </Text>
        </Pressable>
      )}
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
    gap: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15,
  },
  changeText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addressInfo: {
    flex: 1,
    gap: 2,
  },
  label: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13.5,
  },
  addressText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  emptyAddressBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.radius.md,
    paddingVertical: 12,
  },
  emptyAddressText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
});
