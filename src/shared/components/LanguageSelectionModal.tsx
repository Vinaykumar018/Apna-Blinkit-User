import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { AppLanguage } from '@/store';

const LANGUAGE_CHOICES: { id: AppLanguage; label: string; nativeLabel: string }[] = [
  { id: 'en', label: 'English', nativeLabel: 'English' },
  { id: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
];

interface LanguageSelectionModalProps {
  visible: boolean;
  selectedLanguage: AppLanguage;
  onSelect: (lang: AppLanguage) => void;
  onClose: () => void;
}

export function LanguageSelectionModal({
  visible,
  selectedLanguage,
  onSelect,
  onClose,
}: LanguageSelectionModalProps) {
  const isHindi = selectedLanguage === 'hi';

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.header}>
            <Text
              style={[
                styles.title,
                isHindi && { fontFamily: theme.typography.fonts.hindiBold },
              ]}
            >
              {isHindi ? 'ऐप की भाषा चुनें' : 'Choose App Language'}
            </Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={20} color={theme.colors.textMuted} />
            </Pressable>
          </View>

          {LANGUAGE_CHOICES.map((option) => {
            const isSelected = option.id === selectedLanguage;
            return (
              <Pressable
                key={option.id}
                onPress={() => onSelect(option.id)}
                style={[styles.langRow, isSelected && styles.langRowActive]}
              >
                <View>
                  <Text
                    style={[
                      styles.langNative,
                      option.id === 'hi' && {
                        fontFamily: theme.typography.fonts.hindiBold,
                      },
                    ]}
                  >
                    {option.nativeLabel}
                  </Text>
                  <Text style={styles.langSub}>{option.label}</Text>
                </View>

                {isSelected ? (
                  <Ionicons
                    name="checkmark-circle"
                    size={20}
                    color={theme.colors.primary}
                  />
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
});
