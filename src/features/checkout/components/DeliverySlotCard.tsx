import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { SCHEDULED_DELIVERY_SLOTS } from '@/features/checkout/data/checkoutMockData';
import { DeliverySlotMode } from '@/features/checkout/types/checkout.types';

interface DeliverySlotCardProps {
  mode: DeliverySlotMode;
  selectedSlot: string;
  onSelectMode: (mode: DeliverySlotMode) => void;
  onSelectSlot: (slot: string) => void;
}

export function DeliverySlotCard({
  mode,
  selectedSlot,
  onSelectMode,
  onSelectSlot,
}: DeliverySlotCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headerBlock}>
        <View style={styles.titleRow}>
          <Ionicons name="time-outline" size={18} color={theme.colors.primary} />
          <Text style={styles.title}>Delivery Slot</Text>
        </View>
        <Text style={styles.subtitle}>Choose when you want your order</Text>
      </View>

      <View style={styles.optionsRow}>
        <Pressable
          onPress={() => onSelectMode('asap')}
          style={[styles.optionPill, mode === 'asap' && styles.optionPillActive]}
        >
          <Ionicons
            name={mode === 'asap' ? 'radio-button-on' : 'radio-button-off'}
            size={17}
            color={mode === 'asap' ? theme.colors.primary : theme.colors.textMuted}
          />
          <Text
            style={[styles.optionText, mode === 'asap' && styles.optionTextActive]}
            numberOfLines={1}
          >
            ASAP (30–40 min)
          </Text>
        </Pressable>

        <Pressable
          onPress={() => onSelectMode('scheduled')}
          style={[
            styles.optionPill,
            mode === 'scheduled' && styles.optionPillActive,
          ]}
        >
          <Ionicons
            name={mode === 'scheduled' ? 'radio-button-on' : 'radio-button-off'}
            size={17}
            color={
              mode === 'scheduled' ? theme.colors.primary : theme.colors.textMuted
            }
          />
          <Ionicons name="calendar-outline" size={15} color={theme.colors.primary} />
          <Text
            style={[
              styles.optionText,
              mode === 'scheduled' && styles.optionTextActive,
            ]}
            numberOfLines={1}
          >
            Schedule Later
          </Text>
        </Pressable>
      </View>

      {mode === 'scheduled' ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.slotsScroll}
        >
          {SCHEDULED_DELIVERY_SLOTS.map((slot) => {
            const active = selectedSlot === slot;
            return (
              <Pressable
                key={slot}
                onPress={() => onSelectSlot(slot)}
                style={[styles.slotChip, active && styles.slotChipActive]}
              >
                <Text style={[styles.slotText, active && styles.slotTextActive]}>
                  {slot}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      ) : null}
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
  headerBlock: {
    gap: 2,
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
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
    marginLeft: 25,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  optionPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  optionPillActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  optionText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12,
    flexShrink: 1,
  },
  optionTextActive: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
  slotsScroll: {
    gap: 8,
    paddingTop: 2,
  },
  slotChip: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: theme.colors.background,
  },
  slotChipActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  slotText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 11.5,
  },
  slotTextActive: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
});
