import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { StoreFilterState } from '@/features/stores/types/stores.types';

interface StoreFilterModalProps {
  visible: boolean;
  filters: StoreFilterState;
  onChangeFilters: (next: StoreFilterState) => void;
  onReset: () => void;
  onClose: () => void;
}

const RATING_OPTIONS: { label: string; value: 0 | 4.5 | 4.7 }[] = [
  { label: 'Any Rating', value: 0 },
  { label: '4.5+ Stars', value: 4.5 },
  { label: '4.7+ Stars', value: 4.7 },
];

const DISTANCE_OPTIONS: { label: string; value: number | null }[] = [
  { label: 'Any Distance', value: null },
  { label: 'Within 1 km', value: 1 },
  { label: 'Within 1.5 km', value: 1.5 },
];

export function StoreFilterModal({
  visible,
  filters,
  onChangeFilters,
  onReset,
  onClose,
}: StoreFilterModalProps) {
  const toggleFlag = (key: 'openNowOnly' | 'freeDeliveryOnly' | 'popularOnly') => {
    onChangeFilters({ ...filters, [key]: !filters[key] });
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.header}>
            <Text style={styles.title}>Filter Local Stores</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={20} color={theme.colors.textMuted} />
            </Pressable>
          </View>

          <Text style={styles.sectionLabel}>Quick Preferences</Text>
          <View style={styles.pillWrap}>
            <Pressable
              onPress={() => toggleFlag('openNowOnly')}
              style={[styles.pill, filters.openNowOnly && styles.pillActive]}
            >
              <Text style={[styles.pillText, filters.openNowOnly && styles.pillTextActive]}>
                Open Now
              </Text>
            </Pressable>
            <Pressable
              onPress={() => toggleFlag('freeDeliveryOnly')}
              style={[styles.pill, filters.freeDeliveryOnly && styles.pillActive]}
            >
              <Text
                style={[
                  styles.pillText,
                  filters.freeDeliveryOnly && styles.pillTextActive,
                ]}
              >
                Free Delivery
              </Text>
            </Pressable>
            <Pressable
              onPress={() => toggleFlag('popularOnly')}
              style={[styles.pill, filters.popularOnly && styles.pillActive]}
            >
              <Text style={[styles.pillText, filters.popularOnly && styles.pillTextActive]}>
                Popular Stores
              </Text>
            </Pressable>
          </View>

          <Text style={styles.sectionLabel}>Minimum Rating</Text>
          <View style={styles.pillWrap}>
            {RATING_OPTIONS.map((opt) => {
              const active = filters.minRating === opt.value;
              return (
                <Pressable
                  key={opt.label}
                  onPress={() => onChangeFilters({ ...filters, minRating: opt.value })}
                  style={[styles.pill, active && styles.pillActive]}
                >
                  <Text style={[styles.pillText, active && styles.pillTextActive]}>
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.sectionLabel}>Distance</Text>
          <View style={styles.pillWrap}>
            {DISTANCE_OPTIONS.map((opt) => {
              const active = filters.maxDistanceKm === opt.value;
              return (
                <Pressable
                  key={opt.label}
                  onPress={() => onChangeFilters({ ...filters, maxDistanceKm: opt.value })}
                  style={[styles.pill, active && styles.pillActive]}
                >
                  <Text style={[styles.pillText, active && styles.pillTextActive]}>
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.footer}>
            <Pressable
              onPress={() => {
                onReset();
                onClose();
              }}
              style={styles.resetBtn}
            >
              <Text style={styles.resetText}>Reset All</Text>
            </Pressable>

            <Pressable onPress={onClose} style={styles.applyBtn}>
              <Text style={styles.applyText}>Show Stores</Text>
            </Pressable>
          </View>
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
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: theme.typography.sizes.md,
  },
  sectionLabel: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
    marginTop: 4,
  },
  pillWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  pillActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  pillText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12,
  },
  pillTextActive: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
  footer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  resetBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  resetText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
  applyBtn: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  applyText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
});
