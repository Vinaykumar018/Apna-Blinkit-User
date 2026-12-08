import { useState } from 'react';
import { Alert } from 'react-native';

import { clearAuthError, sendOtpThunk } from '@/features/auth/store/authSlice';
import {
  formatIndianMobileDisplay,
  normalizeIndianMobile,
  validateIndianMobile,
} from '@/features/auth/utils/authValidation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useMobileAuth() {
  const dispatch = useAppDispatch();
  const storedMobile = useAppSelector((state) => state.auth.mobileNumber);
  const isSendingOtp = useAppSelector((state) => state.auth.isSendingOtp);
  const authError = useAppSelector((state) => state.auth.error);

  const [rawDigits, setRawDigits] = useState(storedMobile || '');
  const [validationError, setValidationError] = useState<string | null>(null);

  const formattedMobile = formatIndianMobileDisplay(rawDigits);

  const handleChangeMobile = (text: string) => {
    const clean = normalizeIndianMobile(text);
    setRawDigits(clean);
    if (validationError) setValidationError(null);
    if (authError) dispatch(clearAuthError());
  };

  const handleSendOtp = async (onSuccess: () => void) => {
    const err = validateIndianMobile(rawDigits);
    if (err) {
      setValidationError(err);
      return;
    }

    const result = await dispatch(sendOtpThunk(rawDigits));
    if (sendOtpThunk.fulfilled.match(result)) {
      onSuccess();
    }
  };

  const handleGooglePress = () => {
    Alert.alert(
      'Mobile OTP Recommended',
      'Use your +91 mobile number for instant ApnaBlinkit OTP sign-in.'
    );
  };

  return {
    rawDigits,
    formattedMobile,
    isSendingOtp,
    error: validationError ?? authError,
    handleChangeMobile,
    handleSendOtp,
    handleGooglePress,
  };
}
