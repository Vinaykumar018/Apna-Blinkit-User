import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { PAYMENT_METHOD_OPTIONS } from '@/features/checkout/data/checkoutMockData';
import { PaymentMethodId } from '@/features/checkout/types/checkout.types';

interface PaymentMethodSelectorProps {
  selectedId: PaymentMethodId | null;
  onSelect: (id: PaymentMethodId) => void;
}

export function PaymentMethodSelector({
  selectedId,
  onSelect,
}: PaymentMethodSelectorProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Ionicons name="wallet-outline" size={18} color={theme.colors.primary} />
        <Text style={styles.title}>Payment Method</Text>
      </View>

      <View style={styles.list}>
        {PAYMENT_METHOD_OPTIONS.map((option) => {
          const isSelected = selectedId === option.id;
          return (
            <Pressable
              key={option.id}
              onPress={() => onSelect(option.id)}
              style={[styles.optionCard, isSelected && styles.optionCardActive]}
            >
              <Ionicons
                name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                size={19}
                color={isSelected ? theme.colors.primary : theme.colors.textMuted}
              />

              <View style={styles.iconWrap}>
                <Ionicons name={option.icon} size={20} color={option.iconColor} />
              </View>

              <View style={styles.textCol}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
              </View>
            </Pressable>
          );
        })}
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
    gap: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15,
  },
  list: {
    gap: 8,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  optionCardActive: {
    borderColor: theme.colors.primary,
    backgroundColor: '#FAF7FF',
  },
  iconWrap: {
    width: 34,
    height: 30,
    borderRadius: 8,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flex: 1,
    gap: 1,
  },
  optionTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13.5,
  },
  optionSubtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
});
