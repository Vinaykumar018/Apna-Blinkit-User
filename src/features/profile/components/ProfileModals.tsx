import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { theme } from '@/core/theme';
import { CustomerProfile } from '@/features/profile/types/profile.types';

export { LanguageSelectionModal } from '@/shared/components/LanguageSelectionModal';

interface EditProfileModalProps {
  visible: boolean;
  profile: CustomerProfile;
  onSave: (input: { name: string; phone: string; email?: string }) => string | null;
  onClose: () => void;
}

export function EditProfileModal({
  visible,
  profile,
  onSave,
  onClose,
}: EditProfileModalProps) {
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [email, setEmail] = useState(profile.email ?? '');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    const err = onSave({ name, phone, email });
    if (err) {
      setError(err);
      return;
    }
    setError(null);
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.header}>
            <Text style={styles.title}>Edit Profile</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={20} color={theme.colors.textMuted} />
            </Pressable>
          </View>

          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Full Name *"
            placeholderTextColor={theme.colors.textMuted}
            style={styles.input}
          />
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Mobile Number *"
            placeholderTextColor={theme.colors.textMuted}
            keyboardType="phone-pad"
            style={styles.input}
          />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email (optional)"
            placeholderTextColor={theme.colors.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <View style={styles.actionsRow}>
            <Pressable onPress={onClose} style={styles.secondaryBtn}>
              <Text style={styles.secondaryText}>Cancel</Text>
            </Pressable>
            <Pressable onPress={handleSubmit} style={styles.primaryBtn}>
              <Text style={styles.primaryText}>Save Changes</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

interface LogoutConfirmModalProps {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function LogoutConfirmModal({
  visible,
  onCancel,
  onConfirm,
}: LogoutConfirmModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.logoutIconCircle}>
            <Ionicons name="log-out-outline" size={24} color={theme.colors.error} />
          </View>
          <Text style={styles.centerTitle}>Logout from ApnaBlinkit?</Text>
          <Text style={styles.centerSubtitle}>
            You can continue browsing as a guest or sign back in anytime.
          </Text>

          <View style={styles.actionsRow}>
            <Pressable onPress={onCancel} style={styles.secondaryBtn}>
              <Text style={styles.secondaryText}>Cancel</Text>
            </Pressable>
            <Pressable onPress={onConfirm} style={styles.dangerBtn}>
              <Text style={styles.primaryText}>Logout</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

interface GuestLoginModalProps {
  visible: boolean;
  onLogin: (input: { name: string; phone: string }) => string | null;
  onClose: () => void;
}

export function GuestLoginModal({
  visible,
  onLogin,
  onClose,
}: GuestLoginModalProps) {
  const [name, setName] = useState('Vinay Kumar');
  const [phone, setPhone] = useState('9876543210');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    const err = onLogin({ name, phone });
    if (err) {
      setError(err);
      return;
    }
    setError(null);
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.header}>
            <Text style={styles.title}>Login / Register</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={20} color={theme.colors.textMuted} />
            </Pressable>
          </View>

          <Text style={styles.modalDesc}>
            Enter your mobile number to access your saved addresses and orders.
          </Text>

          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Your Name"
            placeholderTextColor={theme.colors.textMuted}
            style={styles.input}
          />
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="10-digit Mobile Number *"
            placeholderTextColor={theme.colors.textMuted}
            keyboardType="phone-pad"
            style={styles.input}
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <View style={styles.actionsRow}>
            <Pressable onPress={onClose} style={styles.secondaryBtn}>
              <Text style={styles.secondaryText}>Cancel</Text>
            </Pressable>
            <Pressable onPress={handleSubmit} style={styles.accentBtn}>
              <Text style={styles.primaryText}>Continue</Text>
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
    marginBottom: 2,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16.5,
  },
  modalDesc: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12.5,
    lineHeight: 18,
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
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  secondaryBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  secondaryText: {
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
  accentBtn: {
    flex: 1,
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  dangerBtn: {
    flex: 1,
    backgroundColor: theme.colors.error,
    borderRadius: theme.radius.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  primaryText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13.5,
  },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 13,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  langRowActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  langNative: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14.5,
  },
  langSub: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
  logoutIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  centerTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 17,
    textAlign: 'center',
  },
  centerSubtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
});
