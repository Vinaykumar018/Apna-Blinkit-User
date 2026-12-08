import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { theme } from '@/core/theme';

interface SearchInputBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onVoicePress?: () => void;
  placeholder: string;
}

export function SearchInputBar({
  value,
  onChangeText,
  onVoicePress,
  placeholder,
}: SearchInputBarProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.inputBox}>
        <Ionicons name="search" size={19} color={theme.colors.primary} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textMuted}
          style={styles.input}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
        {value.length > 0 ? (
          <Pressable
            onPress={() => onChangeText('')}
            hitSlop={8}
            accessibilityLabel="Clear search"
          >
            <Ionicons name="close-circle" size={18} color={theme.colors.textMuted} />
          </Pressable>
        ) : null}
        {onVoicePress ? (
          <Pressable onPress={onVoicePress} hitSlop={8} accessibilityLabel="Voice search">
            <Ionicons name="mic" size={19} color={theme.colors.primary} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.md,
    paddingTop: 2,
    paddingBottom: 2,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.08)',
    paddingHorizontal: 14,
    height: 44,
    gap: theme.spacing.sm,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  input: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.regular,
    fontSize: theme.typography.sizes.sm,
    paddingVertical: 0,
  },
});
