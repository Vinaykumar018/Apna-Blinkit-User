import { Platform } from 'react-native';

const defaultApiUrl =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:5000/api/v1'
    : 'http://localhost:5000/api/v1';

export const env = {
  apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL || defaultApiUrl,
  appEnv: process.env.EXPO_PUBLIC_APP_ENV || 'development',
  isDev: __DEV__,
} as const;
