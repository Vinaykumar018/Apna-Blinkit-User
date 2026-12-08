import { useEffect, useState } from 'react';

import {
  clearAuthError,
  expireOtpSession,
  sendOtpThunk,
  verifyOtpThunk,
} from '@/features/auth/store/authSlice';
import {
  formatIndianMobileDisplay,
  validateOtpCode,
} from '@/features/auth/utils/authValidation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

const EMPTY_DIGITS = ['', '', '', '', '', ''];

export function useOtpVerification() {
  const dispatch = useAppDispatch();
  const mobileNumber = useAppSelector((state) => state.auth.mobileNumber);
  const otpExpiresAt = useAppSelector((state) => state.auth.otpExpiresAt);
  const resendCooldown = useAppSelector(
    (state) => state.auth.resendCooldownSeconds
  );
  const isSendingOtp = useAppSelector((state) => state.auth.isSendingOtp);
  const isVerifyingOtp = useAppSelector((state) => state.auth.isVerifyingOtp);
  const authError = useAppSelector((state) => state.auth.error);

  const [digits, setDigits] = useState<string[]>(EMPTY_DIGITS);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(resendCooldown);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const isExpired = otpExpiresAt !== null && nowMs > otpExpiresAt;

  const handleDigitsChange = (next: string[]) => {
    setDigits(next);
    if (validationError) setValidationError(null);
    if (authError) dispatch(clearAuthError());
  };

  const handleResendOtp = async () => {
    if (secondsLeft > 0 || isSendingOtp || !mobileNumber) return;
    const result = await dispatch(sendOtpThunk(mobileNumber));
    if (sendOtpThunk.fulfilled.match(result)) {
      setDigits(EMPTY_DIGITS);
      setValidationError(null);
      setSecondsLeft(result.payload.resendCooldownSeconds);
      setNowMs(Date.now());
    }
  };

  const handleVerifyOtp = async (onSuccess: () => void) => {
    if (isExpired) {
      setValidationError('OTP has expired. Please tap Resend OTP.');
      return;
    }

    const err = validateOtpCode(digits);
    if (err) {
      setValidationError(err);
      return;
    }

    const otpCode = digits.join('');
    const result = await dispatch(
      verifyOtpThunk({
        mobileNumber: mobileNumber || '9876543210',
        otp: otpCode,
        otpExpiresAt,
      })
    );

    if (verifyOtpThunk.fulfilled.match(result)) {
      onSuccess();
    }
  };

  const handleSimulateExpired = () => {
    dispatch(expireOtpSession());
    setNowMs(Date.now() + 2000);
    setSecondsLeft(0);
    setValidationError('OTP has expired. Please tap Resend OTP.');
  };

  const formattedPhone = `+91 ${formatIndianMobileDisplay(
    mobileNumber || '9876543210'
  )}`;
  const countdownText = `00:${String(secondsLeft).padStart(2, '0')}`;

  return {
    formattedPhone,
    digits,
    handleDigitsChange,
    secondsLeft,
    countdownText,
    isExpired,
    isSendingOtp,
    isVerifyingOtp,
    error: validationError ?? authError,
    handleResendOtp,
    handleVerifyOtp,
    handleSimulateExpired,
  };
}
