import { ComponentRef, useRef, useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputKeyPressEvent,
  View,
} from 'react-native';

import { theme } from '@/core/theme';

interface OtpInputRowProps {
  digits: string[];
  hasError?: boolean;
  disabled?: boolean;
  onChangeDigits: (next: string[]) => void;
}

type OtpInputRef = ComponentRef<typeof TextInput>;

export function OtpInputRow({
  digits,
  hasError = false,
  disabled = false,
  onChangeDigits,
}: OtpInputRowProps) {
  const inputRefs = useRef<(OtpInputRef | null)[]>([]);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  const handleChangeText = (index: number, text: string) => {
    const clean = text.replace(/\D/g, '');

    // Handle paste of multi-digit OTP
    if (clean.length > 1) {
      const next = [...digits];
      for (let i = 0; i < 6; i += 1) {
        next[i] = clean[i] ?? '';
      }
      onChangeDigits(next);
      const targetIndex = Math.min(clean.length, 5);
      inputRefs.current[targetIndex]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = clean;
    onChangeDigits(next);

    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (index: number, event: TextInputKeyPressEvent) => {
    if (event.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
      const next = [...digits];
      next[index - 1] = '';
      onChangeDigits(next);
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.row}>
      {digits.map((digit, index) => {
        const isFocused = focusedIndex === index;
        const isFilled = digit.length === 1;

        return (
          <TextInput
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            value={digit}
            onChangeText={(text) => handleChangeText(index, text)}
            onKeyPress={(e) => handleKeyPress(index, e)}
            onFocus={() => setFocusedIndex(index)}
            keyboardType="number-pad"
            maxLength={6}
            editable={!disabled}
            selectTextOnFocus
            textContentType="oneTimeCode"
            autoFocus={index === 0}
            style={[
              styles.box,
              (isFocused || isFilled) && styles.boxActive,
              hasError && styles.boxError,
            ]}
            accessibilityLabel={`OTP digit ${index + 1}`}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  box: {
    width: 46,
    height: 54,
    borderRadius: theme.radius.md,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    textAlign: 'center',
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 20,
  },
  boxActive: {
    borderColor: theme.colors.primary,
    backgroundColor: '#FAF7FF',
  },
  boxError: {
    borderColor: theme.colors.error,
    backgroundColor: '#FEF2F2',
  },
});
