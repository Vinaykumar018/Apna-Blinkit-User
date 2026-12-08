import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { APP_CONFIG } from '@/core/constants/appConstants';
import { theme } from '@/core/theme';

interface TownSelectionModalProps {
  visible: boolean;
  selectedTown: string;
  onSelectTown: (town: string) => void;
  onClose: () => void;
}

export function TownSelectionModal({
  visible,
  selectedTown,
  onSelectTown,
  onClose,
}: TownSelectionModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        <Pressable style={styles.modalCard} onPress={() => {}}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Delivery Location</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={20} color={theme.colors.textMuted} />
            </Pressable>
          </View>
          <Text style={styles.modalSubtitle}>
            Shop directly from trusted local stores in:
          </Text>

          {APP_CONFIG.serviceableTowns.map((town) => {
            const isSelected = town === selectedTown;
            return (
              <Pressable
                key={town}
                onPress={() => onSelectTown(town)}
                style={[styles.townOption, isSelected && styles.townOptionActive]}
              >
                <Ionicons
                  name="location-sharp"
                  size={16}
                  color={isSelected ? theme.colors.primary : theme.colors.textMuted}
                />
                <Text
                  style={[
                    styles.townOptionText,
                    isSelected && styles.townOptionTextActive,
                  ]}
                >
                  {town}, Uttar Pradesh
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  modalCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: theme.typography.sizes.lg,
  },
  modalSubtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: theme.typography.sizes.sm,
    marginBottom: theme.spacing.xs,
  },
  townOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    padding: 14,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  townOptionActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  townOptionText: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: theme.typography.sizes.sm,
  },
  townOptionTextActive: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
});
