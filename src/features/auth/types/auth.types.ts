export interface AuthUserSummary {
  id: string;
  phone: string;
  name?: string;
  isNewCustomer?: boolean;
}

export interface SendOtpResponse {
  mobileNumber: string;
  expiresInSeconds: number;
  resendCooldownSeconds: number;
  demoOtpHint: string;
}

export interface VerifyOtpResponse {
  accessToken: string;
  user: AuthUserSummary;
}

export interface AuthState {
  isAuthenticated: boolean;
  isGuest: boolean;
  mobileNumber: string;
  accessToken: string | null;
  user: AuthUserSummary | null;
  otpExpiresAt: number | null;
  resendCooldownSeconds: number;
  isSendingOtp: boolean;
  isVerifyingOtp: boolean;
  error: string | null;
}
