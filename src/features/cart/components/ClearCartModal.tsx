import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';

interface ClearCartModalProps {
  visible: boolean;
  storeName?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ClearCartModal({
  visible,
  storeName,
  onCancel,
  onConfirm,
}: ClearCartModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.iconWrap}>
            <Ionicons name="trash-outline" size={24} color={theme.colors.error} />
          </View>

          <Text style={styles.title}>Clear Cart?</Text>
          <Text style={styles.subtitle}>
            Remove all items{storeName ? ` from ${storeName}` : ''} in your cart?
          </Text>

          <View style={styles.actionsRow}>
            <Pressable onPress={onCancel} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Keep Items</Text>
            </Pressable>

            <Pressable onPress={onConfirm} style={styles.confirmBtn}>
              <Text style={styles.confirmText}>Clear Cart</Text>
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
    alignItems: 'center',
    gap: 10,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 17,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
    marginTop: 6,
  },
  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  cancelText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13.5,
  },
  confirmBtn: {
    flex: 1,
    backgroundColor: theme.colors.error,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  confirmText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13.5,
  },
});
