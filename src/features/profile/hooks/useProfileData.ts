import { useState } from 'react';
import { Alert } from 'react-native';

import { STORAGE_KEYS } from '@/core/constants/appConstants';
import { setStorageItem } from '@/core/storage/asyncStorage';
import { INITIAL_SAVED_ADDRESSES } from '@/features/checkout/data/checkoutMockData';
import { NewAddressInput } from '@/features/checkout/hooks/useCheckoutData';
import { DeliveryAddress } from '@/features/checkout/types/checkout.types';
import {
  APP_VERSION,
  INITIAL_CUSTOMER_PROFILE,
  PROFILE_COPY,
} from '@/features/profile/data/profileMockData';
import { CustomerProfile } from '@/features/profile/types/profile.types';
import {
  AppLanguage,
  setLanguage,
  setLoggedIn,
  setNotificationsEnabled,
} from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useProfileData() {
  const dispatch = useAppDispatch();
  const language = useAppSelector((state) => state.app.language);
  const notificationsEnabled = useAppSelector(
    (state) => state.app.notificationsEnabled
  );
  const isLoggedIn = useAppSelector((state) => state.app.isLoggedIn);

  const [profile, setProfile] = useState<CustomerProfile>(
    INITIAL_CUSTOMER_PROFILE
  );
  const [addresses, setAddresses] = useState<DeliveryAddress[]>(
    INITIAL_SAVED_ADDRESSES
  );
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    INITIAL_SAVED_ADDRESSES[0]?.id ?? null
  );

  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isAddressModalVisible, setIsAddressModalVisible] = useState(false);
  const [isLanguageModalVisible, setIsLanguageModalVisible] = useState(false);
  const [isLogoutModalVisible, setIsLogoutModalVisible] = useState(false);
  const [isAuthModalVisible, setIsAuthModalVisible] = useState(false);

  const copy = PROFILE_COPY[language];

  const handleUpdateProfile = (input: {
    name: string;
    phone: string;
    email?: string;
  }): string | null => {
    const trimmedName = input.name.trim();
    const trimmedPhone = input.phone.trim();
    const trimmedEmail = input.email?.trim() ?? '';

    if (!trimmedName || !trimmedPhone) {
      return 'Please enter your name and mobile number.';
    }

    setProfile((prev) => ({
      ...prev,
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail || undefined,
    }));
    setIsEditModalVisible(false);
    return null;
  };

  const handleAddAddress = (input: NewAddressInput): string | null => {
    const recipient = input.recipientName.trim();
    const phone = input.phone.trim();
    const line = input.addressLine.trim();
    const cityPin = input.cityStatePin.trim();

    if (!recipient || !line || !cityPin) {
      return 'Please enter recipient name, street/landmark, and city/PIN code.';
    }

    const newAddr: DeliveryAddress = {
      id: `addr-${Date.now()}`,
      label: input.label,
      recipientName: recipient,
      phone: phone || profile.phone,
      addressLine: line,
      cityStatePin: cityPin,
    };

    setAddresses((prev) => [newAddr, ...prev]);
    setSelectedAddressId(newAddr.id);
    setIsAddressModalVisible(false);
    return null;
  };

  const handleSelectAddress = (id: string) => {
    setSelectedAddressId(id);
    setIsAddressModalVisible(false);
  };

  const handleSelectLanguage = (lang: AppLanguage) => {
    dispatch(setLanguage(lang));
    void setStorageItem(STORAGE_KEYS.selectedLanguage, lang);
    setIsLanguageModalVisible(false);
  };

  const handleToggleNotifications = (enabled: boolean) => {
    dispatch(setNotificationsEnabled(enabled));
  };

  const handleConfirmLogout = () => {
    dispatch(setLoggedIn(false));
    setIsLogoutModalVisible(false);
  };

  const handleMockLogin = (input: { name: string; phone: string }): string | null => {
    const trimmedPhone = input.phone.trim();
    const trimmedName = input.name.trim();
    if (!trimmedPhone || trimmedPhone.length < 10) {
      return 'Please enter a valid 10-digit mobile number.';
    }
    setProfile((prev) => ({
      ...prev,
      name: trimmedName || prev.name,
      phone: trimmedPhone.startsWith('+') ? trimmedPhone : `+91 ${trimmedPhone}`,
    }));
    dispatch(setLoggedIn(true));
    setIsAuthModalVisible(false);
    return null;
  };

  const handleAvatarPress = () => {
    Alert.alert(
      'Profile Photo',
      'Profile photo upload will be enabled when media picker permissions are configured.'
    );
  };

  return {
    profile,
    isLoggedIn,
    language,
    copy,
    appVersion: APP_VERSION,
    notificationsEnabled,
    addresses,
    selectedAddressId,
    isEditModalVisible,
    setIsEditModalVisible,
    isAddressModalVisible,
    setIsAddressModalVisible,
    isLanguageModalVisible,
    setIsLanguageModalVisible,
    isLogoutModalVisible,
    setIsLogoutModalVisible,
    isAuthModalVisible,
    setIsAuthModalVisible,
    handleUpdateProfile,
    handleAddAddress,
    handleSelectAddress,
    handleSelectLanguage,
    handleToggleNotifications,
    handleConfirmLogout,
    handleMockLogin,
    handleAvatarPress,
  };
}
