import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { AuthBrandHeader } from '@/features/auth/components/AuthBrandHeader';
import { MobileFooterIllustration } from '@/features/auth/components/WelcomeIllustration';
import { useMobileAuth } from '@/features/auth/hooks/useMobileAuth';

export function MobileNumberScreen() {
  const router = useRouter();
  const {
    formattedMobile,
    isSendingOtp,
    error,
    handleChangeMobile,
    handleSendOtp,
    handleGooglePress,
  } = useMobileAuth();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/auth/welcome');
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
              <Text style={styles.title}>Login or Register</Text>
              <Text style={styles.subtitle}>
                Enter your mobile number to continue
              </Text>
            </View>

            <View style={[styles.inputBox, Boolean(error) && styles.inputBoxError]}>
              <View style={styles.countryCodeWrap}>
                <Text style={styles.countryCode}>+91</Text>
                <Ionicons
                  name="chevron-down"
                  size={15}
                  color={theme.colors.textMuted}
                />
              </View>

              <View style={styles.inputDivider} />

              <TextInput
                value={formattedMobile}
                onChangeText={handleChangeMobile}
                placeholder="98765 43210"
                placeholderTextColor={theme.colors.textMuted}
                keyboardType="phone-pad"
                maxLength={11}
                returnKeyType="done"
                onSubmitEditing={() =>
                  handleSendOtp(() => router.push('/auth/otp'))
                }
                style={styles.phoneInput}
                accessibilityLabel="Indian mobile number"
              />
            </View>

            {error ? (
              <View style={styles.errorRow}>
                <Ionicons name="alert-circle" size={15} color={theme.colors.error} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <Pressable
              onPress={() => handleSendOtp(() => router.push('/auth/otp'))}
              disabled={isSendingOtp}
              style={[styles.sendOtpBtn, isSendingOtp && styles.sendOtpBtnDisabled]}
            >
              {isSendingOtp ? (
                <ActivityIndicator size="small" color={theme.colors.surface} />
              ) : null}
              <Text style={styles.sendOtpText}>
                {isSendingOtp ? 'Sending OTP...' : 'Send OTP'}
              </Text>
            </Pressable>

            <View style={styles.orRow}>
              <View style={styles.orLine} />
              <Text style={styles.orText}>or</Text>
              <View style={styles.orLine} />
            </View>

            <Pressable onPress={handleGooglePress} style={styles.googleBtn}>
              <Ionicons name="logo-google" size={18} color="#EA4335" />
              <Text style={styles.googleText}>Continue with Google</Text>
            </Pressable>

            <Text style={styles.termsText}>
              By continuing, you agree to our{' '}
              <Text
                style={styles.termsLink}
                onPress={() =>
                  Alert.alert(
                    'Terms of Service',
                    'ApnaBlinkit connects you directly with verified local stores.'
                  )
                }
              >
                Terms of Service
              </Text>{' '}
              &{' '}
              <Text
                style={styles.termsLink}
                onPress={() =>
                  Alert.alert(
                    'Privacy Policy',
                    'Your mobile number is used securely for OTP verification and delivery updates.'
                  )
                }
              >
                Privacy Policy
              </Text>
              .
            </Text>

            <MobileFooterIllustration />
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
    gap: 16,
  },
  headingBlock: {
    alignItems: 'center',
    gap: 6,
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
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md + 2,
    height: 52,
    paddingHorizontal: 14,
    marginTop: 4,
  },
  inputBoxError: {
    borderColor: theme.colors.error,
    backgroundColor: '#FEF2F2',
  },
  countryCodeWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  countryCode: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15,
  },
  inputDivider: {
    width: 1,
    height: 24,
    backgroundColor: theme.colors.border,
    marginHorizontal: 12,
  },
  phoneInput: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 16,
    letterSpacing: 0.6,
    paddingVertical: 0,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: -6,
  },
  errorText: {
    flex: 1,
    color: theme.colors.error,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12,
  },
  sendOtpBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: theme.colors.accent,
    borderRadius: 26,
    height: 50,
  },
  sendOtpBtnDisabled: {
    opacity: 0.75,
  },
  sendOtpText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16,
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 2,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.border,
  },
  orText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 26,
    height: 48,
  },
  googleText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 14.5,
  },
  termsText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
});
