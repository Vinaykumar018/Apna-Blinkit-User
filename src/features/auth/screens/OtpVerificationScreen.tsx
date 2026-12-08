import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { AuthBrandHeader } from '@/features/auth/components/AuthBrandHeader';
import { OtpInputRow } from '@/features/auth/components/OtpInputRow';
import { useOtpVerification } from '@/features/auth/hooks/useOtpVerification';

export function OtpVerificationScreen() {
  const router = useRouter();
  const {
    formattedPhone,
    digits,
    handleDigitsChange,
    secondsLeft,
    countdownText,
    isExpired,
    isSendingOtp,
    isVerifyingOtp,
    error,
    handleResendOtp,
    handleVerifyOtp,
  } = useOtpVerification();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/auth/mobile');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AuthBrandHeader onBackPress={handleBack} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.sheet}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.headingBlock}>
              <Text style={styles.title}>Verify OTP</Text>
              <Text style={styles.subtitle}>
                Enter the 6-digit OTP sent to{'\n'}
                <Text style={styles.phoneHighlight}>{formattedPhone}</Text>
              </Text>

              <Pressable onPress={handleBack} hitSlop={8}>
                <Text style={styles.changeNumberText}>Change Mobile Number</Text>
              </Pressable>
            </View>

            <OtpInputRow
              digits={digits}
              hasError={Boolean(error) || isExpired}
              disabled={isVerifyingOtp}
              onChangeDigits={handleDigitsChange}
            />

            {error ? (
              <View style={styles.errorBanner}>
                <Ionicons name="alert-circle" size={16} color={theme.colors.error} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <View style={styles.resendRow}>
              {secondsLeft > 0 ? (
                <Text style={styles.resendMuted}>
                  Resend OTP in{' '}
                  <Text style={styles.countdownText}>{countdownText}</Text>
                </Text>
              ) : (
                <Pressable
                  onPress={handleResendOtp}
                  disabled={isSendingOtp}
                  hitSlop={8}
                >
                  <Text style={styles.resendActionText}>
                    {isSendingOtp ? 'Sending new OTP...' : 'Resend OTP'}
                  </Text>
                </Pressable>
              )}
            </View>

            <Pressable
              onPress={() => handleVerifyOtp(() => router.replace('/' as Href))}
              disabled={isVerifyingOtp}
              style={[
                styles.verifyBtn,
                isVerifyingOtp && styles.verifyBtnDisabled,
              ]}
            >
              {isVerifyingOtp ? (
                <ActivityIndicator size="small" color={theme.colors.surface} />
              ) : null}
              <Text style={styles.verifyBtnText}>
                {isVerifyingOtp ? 'Verifying...' : 'Verify & Continue'}
              </Text>
            </Pressable>

            <View style={styles.demoHintCard}>
              <Ionicons
                name="information-circle-outline"
                size={16}
                color={theme.colors.primary}
              />
              <Text style={styles.demoHintText}>
                Demo verification codes: 123456 or 427916
              </Text>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  sheet: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -12,
    overflow: 'hidden',
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
    gap: 18,
  },
  headingBlock: {
    alignItems: 'center',
    gap: 8,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 23,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13.5,
    textAlign: 'center',
    lineHeight: 20,
  },
  phoneHighlight: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
  },
  changeNumberText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: theme.radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  errorText: {
    flex: 1,
    color: theme.colors.error,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12.5,
  },
  resendRow: {
    alignItems: 'center',
  },
  resendMuted: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13.5,
  },
  countdownText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
  },
  resendActionText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14,
  },
  verifyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: theme.colors.accent,
    borderRadius: 26,
    height: 50,
  },
  verifyBtnDisabled: {
    opacity: 0.75,
  },
  verifyBtnText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16,
  },
  demoHintCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  demoHintText: {
    color: theme.colors.primaryDark,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12,
  },
});
