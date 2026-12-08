import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { theme } from '@/core/theme';
import { AppLanguage } from '@/store';

export interface AppSearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing?: () => void;
  onVoicePress?: () => void;
  placeholder?: string;
  language?: AppLanguage;
}

export function AppSearchBar({
  value,
  onChangeText,
  onSubmitEditing,
  onVoicePress,
  placeholder = 'Search for milk, atta, sabzi, fruits...',
  language = 'en',
}: AppSearchBarProps) {
  const isHindi = language === 'hi';

  return (
    <View style={styles.inputBox}>
      <Ionicons name="search" size={19} color={theme.colors.textMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textMuted}
        style={[
          styles.input,
          isHindi && { fontFamily: theme.typography.fonts.hindiRegular },
        ]}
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
      <Pressable onPress={onVoicePress} hitSlop={8} accessibilityLabel="Voice search">
        <Ionicons name="mic" size={19} color={theme.colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 44,
    gap: theme.spacing.sm,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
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
