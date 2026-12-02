import { AxiosError, create, isAxiosError } from 'axios';

import { env } from '@/config/env';
import { STORAGE_KEYS } from '@/core/constants/appConstants';
import { getSecureItem } from '@/core/storage/secureStorage';

export interface ApiErrorPayload {
  success?: boolean;
  message?: string;
}

export const apiClient = create({
  baseURL: env.apiBaseUrl,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(async (config) => {
  const token = await getSecureItem(STORAGE_KEYS.authToken);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getApiErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    const axiosErr = error as AxiosError<ApiErrorPayload>;
    return axiosErr.response?.data?.message || axiosErr.message || 'Network request failed';
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'Unexpected error occurred';
}
