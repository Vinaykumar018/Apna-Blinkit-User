import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { theme } from '@/core/theme';
import { NewAddressInput } from '@/features/checkout/hooks/useCheckoutData';
import {
  AddressLabel,
  DeliveryAddress,
} from '@/features/checkout/types/checkout.types';

interface AddressSelectionModalProps {
  visible: boolean;
  addresses: DeliveryAddress[];
  selectedAddressId: string | null;
  onSelectAddress: (id: string) => void;
  onAddAddress: (input: NewAddressInput) => string | null;
  onClose: () => void;
}

const LABELS: AddressLabel[] = ['Home', 'Work', 'Other'];

export function AddressSelectionModal({
  visible,
  addresses,
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
  onClose,
}: AddressSelectionModalProps) {
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [label, setLabel] = useState<AddressLabel>('Home');
  const [recipientName, setRecipientName] = useState('');
  const [phone, setPhone] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [cityStatePin, setCityStatePin] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSaveNew = () => {
    const error = onAddAddress({
      label,
      recipientName,
      phone,
      addressLine,
      cityStatePin,
    });
    if (error) {
      setFormError(error);
      return;
    }
    setFormError(null);
    setIsAddingNew(false);
    setRecipientName('');
    setPhone('');
    setAddressLine('');
    setCityStatePin('');
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.header}>
            <Text style={styles.title}>
              {isAddingNew ? 'Add New Address' : 'Select Delivery Address'}
            </Text>
            <Pressable
              onPress={() => {
                setIsAddingNew(false);
                setFormError(null);
                onClose();
              }}
              hitSlop={8}
            >
              <Ionicons name="close" size={20} color={theme.colors.textMuted} />
            </Pressable>
          </View>

          {isAddingNew ? (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.formContent}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.labelRow}>
                {LABELS.map((item) => {
                  const active = label === item;
                  return (
                    <Pressable
                      key={item}
                      onPress={() => setLabel(item)}
                      style={[styles.labelChip, active && styles.labelChipActive]}
                    >
                      <Text
                        style={[
                          styles.labelChipText,
                          active && styles.labelChipTextActive,
                        ]}
                      >
                        {item}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <TextInput
                value={recipientName}
                onChangeText={setRecipientName}
                placeholder="Recipient Full Name *"
                placeholderTextColor={theme.colors.textMuted}
                style={styles.input}
              />

              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="Mobile Number (optional)"
                placeholderTextColor={theme.colors.textMuted}
                keyboardType="phone-pad"
                style={styles.input}
              />

              <TextInput
                value={addressLine}
                onChangeText={setAddressLine}
                placeholder="House No, Street / Landmark *"
                placeholderTextColor={theme.colors.textMuted}
                style={styles.input}
              />

              <TextInput
                value={cityStatePin}
                onChangeText={setCityStatePin}
                placeholder="Town, District, UP – PIN Code *"
                placeholderTextColor={theme.colors.textMuted}
                style={styles.input}
              />

              {formError ? <Text style={styles.errorText}>{formError}</Text> : null}

              <View style={styles.formActions}>
                <Pressable
                  onPress={() => {
                    setIsAddingNew(false);
                    setFormError(null);
                  }}
                  style={styles.secondaryBtn}
                >
                  <Text style={styles.secondaryBtnText}>Back</Text>
                </Pressable>

                <Pressable onPress={handleSaveNew} style={styles.primaryBtn}>
                  <Text style={styles.primaryBtnText}>Save Address</Text>
                </Pressable>
              </View>
            </ScrollView>
          ) : (
            <>
              <ScrollView
                style={styles.listScroll}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
              >
                {addresses.map((addr) => {
                  const isSelected = addr.id === selectedAddressId;
                  return (
                    <Pressable
                      key={addr.id}
                      onPress={() => onSelectAddress(addr.id)}
                      style={[styles.addrOption, isSelected && styles.addrOptionActive]}
                    >
                      <Ionicons
                        name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                        size={18}
                        color={isSelected ? theme.colors.primary : theme.colors.textMuted}
                      />
                      <View style={styles.addrBody}>
                        <Text style={styles.addrTitle}>
                          {addr.label} • {addr.recipientName}
                        </Text>
                        <Text style={styles.addrSub}>
                          {addr.addressLine} {addr.cityStatePin}
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
              </ScrollView>

              <Pressable
                onPress={() => setIsAddingNew(true)}
                style={styles.addNewBtn}
              >
                <Ionicons name="add-circle-outline" size={18} color={theme.colors.primary} />
                <Text style={styles.addNewText}>Add New Address</Text>
              </Pressable>
            </>
          )}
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
    maxHeight: '82%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16.5,
  },
  listScroll: {
    maxHeight: 260,
  },
  listContent: {
    gap: 8,
  },
  addrOption: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 12,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  addrOptionActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  addrBody: {
    flex: 1,
    gap: 2,
  },
  addrTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13.5,
  },
  addrSub: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  addNewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
  },
  addNewText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13.5,
  },
  formContent: {
    gap: 10,
  },
  labelRow: {
    flexDirection: 'row',
    gap: 8,
  },
  labelChip: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 18,
    paddingVertical: 7,
    alignItems: 'center',
  },
  labelChipActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  labelChipText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12.5,
  },
  labelChipTextActive: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13.5,
  },
  errorText: {
    color: theme.colors.error,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12,
  },
  formActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  secondaryBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13.5,
  },
  primaryBtn: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13.5,
  },
});
