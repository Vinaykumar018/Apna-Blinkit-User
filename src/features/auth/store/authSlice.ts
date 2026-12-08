import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import {
  clearStoredAuthToken,
  requestMobileOtp,
  verifyMobileOtp,
} from '@/features/auth/services/authService';
import { AuthState } from '@/features/auth/types/auth.types';

const initialState: AuthState = {
  isAuthenticated: false,
  isGuest: false,
  mobileNumber: '',
  accessToken: null,
  user: null,
  otpExpiresAt: null,
  resendCooldownSeconds: 30,
  isSendingOtp: false,
  isVerifyingOtp: false,
  error: null,
};

export const sendOtpThunk = createAsyncThunk(
  'auth/sendOtp',
  async (mobileNumber: string, { rejectWithValue }) => {
    try {
      return await requestMobileOtp(mobileNumber);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Unable to send OTP.'
      );
    }
  }
);

export const verifyOtpThunk = createAsyncThunk(
  'auth/verifyOtp',
  async (
    {
      mobileNumber,
      otp,
      otpExpiresAt,
    }: { mobileNumber: string; otp: string; otpExpiresAt: number | null },
    { rejectWithValue }
  ) => {
    try {
      return await verifyMobileOtp(mobileNumber, otp, otpExpiresAt);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'OTP verification failed.'
      );
    }
  }
);

export const logoutAuthThunk = createAsyncThunk('auth/logout', async () => {
  await clearStoredAuthToken();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setMobileNumber(state, action: PayloadAction<string>) {
      state.mobileNumber = action.payload;
      state.error = null;
    },
    continueAsGuest(state) {
      state.isGuest = true;
      state.isAuthenticated = false;
      state.error = null;
    },
    clearAuthError(state) {
      state.error = null;
    },
    expireOtpSession(state) {
      state.otpExpiresAt = Date.now() - 1000;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendOtpThunk.pending, (state) => {
        state.isSendingOtp = true;
        state.error = null;
      })
      .addCase(sendOtpThunk.fulfilled, (state, action) => {
        state.isSendingOtp = false;
        state.mobileNumber = action.payload.mobileNumber;
        state.resendCooldownSeconds = action.payload.resendCooldownSeconds;
        state.otpExpiresAt =
          Date.now() + action.payload.expiresInSeconds * 1000;
      })
      .addCase(sendOtpThunk.rejected, (state, action) => {
        state.isSendingOtp = false;
        state.error =
          typeof action.payload === 'string'
            ? action.payload
            : 'Unable to send OTP. Please try again.';
      })
      .addCase(verifyOtpThunk.pending, (state) => {
        state.isVerifyingOtp = true;
        state.error = null;
      })
      .addCase(verifyOtpThunk.fulfilled, (state, action) => {
        state.isVerifyingOtp = false;
        state.isAuthenticated = true;
        state.isGuest = false;
        state.accessToken = action.payload.accessToken;
        state.user = action.payload.user;
        state.otpExpiresAt = null;
      })
      .addCase(verifyOtpThunk.rejected, (state, action) => {
        state.isVerifyingOtp = false;
        state.error =
          typeof action.payload === 'string'
            ? action.payload
            : 'Invalid OTP. Please try again.';
      })
      .addCase(logoutAuthThunk.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.isGuest = false;
        state.accessToken = null;
        state.user = null;
        state.otpExpiresAt = null;
        state.error = null;
      });
  },
});

export const {
  setMobileNumber,
  continueAsGuest,
  clearAuthError,
  expireOtpSession,
} = authSlice.actions;

export const authReducer = authSlice.reducer;
