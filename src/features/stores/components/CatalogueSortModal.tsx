import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { CATALOGUE_SORT_OPTIONS } from '@/features/stores/data/storesMockData';
import { CatalogueSortOption } from '@/features/stores/types/stores.types';

interface CatalogueSortModalProps {
  visible: boolean;
  selectedSort: CatalogueSortOption;
  onSelectSort: (sort: CatalogueSortOption) => void;
  onClose: () => void;
}

export function CatalogueSortModal({
  visible,
  selectedSort,
  onSelectSort,
  onClose,
}: CatalogueSortModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.header}>
            <Text style={styles.title}>Sort Store Products</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={20} color={theme.colors.textMuted} />
            </Pressable>
          </View>

          {CATALOGUE_SORT_OPTIONS.map((option) => {
            const isSelected = option.id === selectedSort;
            return (
              <Pressable
                key={option.id}
                onPress={() => {
                  onSelectSort(option.id);
                  onClose();
                }}
                style={[styles.optionRow, isSelected && styles.optionRowActive]}
              >
                <Text style={[styles.optionText, isSelected && styles.optionTextActive]}>
                  {option.label}
                </Text>
                {isSelected ? (
                  <Ionicons name="checkmark-circle" size={18} color={theme.colors.primary} />
                ) : null}
              </Pressable>
            );
          })}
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
    gap: theme.spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: theme.typography.sizes.md,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 13,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  optionRowActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  optionText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: theme.typography.sizes.sm,
  },
  optionTextActive: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
});
