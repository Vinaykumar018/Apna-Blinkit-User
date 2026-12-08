const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export function normalizeIndianMobile(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  return digits.slice(0, 10);
}

export function formatIndianMobileDisplay(digits: string): string {
  const clean = normalizeIndianMobile(digits);
  if (clean.length <= 5) {
    return clean;
  }
  return `${clean.slice(0, 5)} ${clean.slice(5)}`;
}

export function validateIndianMobile(input: string): string | null {
  const clean = normalizeIndianMobile(input);
  if (!clean) {
    return 'Please enter your 10-digit mobile number.';
  }
  if (clean.length < 10) {
    return 'Mobile number must be 10 digits.';
  }
  if (!INDIAN_MOBILE_REGEX.test(clean)) {
    return 'Enter a valid Indian mobile number starting with 6, 7, 8, or 9.';
  }
  return null;
}

export function validateOtpCode(otpDigits: string[]): string | null {
  const joined = otpDigits.join('');
  if (joined.length < 6 || !/^\d{6}$/.test(joined)) {
    return 'Please enter the complete 6-digit OTP.';
  }
  return null;
}
