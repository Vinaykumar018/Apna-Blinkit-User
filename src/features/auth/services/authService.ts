import { STORAGE_KEYS } from '@/core/constants/appConstants';
import { removeSecureItem, setSecureItem } from '@/core/storage/secureStorage';
import {
  SendOtpResponse,
  VerifyOtpResponse,
} from '@/features/auth/types/auth.types';

const VALID_MOCK_OTPS = new Set(['123456', '427916']);

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function requestMobileOtp(
  mobileNumber: string
): Promise<SendOtpResponse> {
  await delay(450);

  return {
    mobileNumber,
    expiresInSeconds: 120,
    resendCooldownSeconds: 30,
    demoOtpHint: '123456',
  };
}

export async function verifyMobileOtp(
  mobileNumber: string,
  otp: string,
  otpExpiresAt: number | null
): Promise<VerifyOtpResponse> {
  await delay(500);

  if (otpExpiresAt !== null && Date.now() > otpExpiresAt) {
    throw new Error('OTP has expired. Please tap Resend OTP to get a new code.');
  }

  if (!VALID_MOCK_OTPS.has(otp)) {
    throw new Error('Invalid OTP entered. Use 123456 or 427916 for demo verification.');
  }

  const mockToken = `mock_apna_blinkit_${mobileNumber}_${Date.now()}`;
  await setSecureItem(STORAGE_KEYS.authToken, mockToken);

  return {
    accessToken: mockToken,
    user: {
      id: `cust-${mobileNumber.slice(-4)}`,
      phone: `+91 ${mobileNumber.slice(0, 5)} ${mobileNumber.slice(5)}`,
      isNewCustomer: mobileNumber.endsWith('0'),
    },
  };
}

export async function clearStoredAuthToken(): Promise<void> {
  await removeSecureItem(STORAGE_KEYS.authToken);
}
