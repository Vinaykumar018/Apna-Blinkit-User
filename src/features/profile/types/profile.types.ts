import { AppLanguage } from '@/store';

export interface CustomerProfile {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatarUrl: string;
}

export interface ProfileLocalizedCopy {
  headerTitle: string;
  editProfile: string;
  totalOrders: string;
  savedStores: string;
  guestTitle: string;
  guestSubtitle: string;
  loginRegisterCta: string;
  myAddresses: string;
  myAddressesSub: string;
  savedItems: string;
  savedItemsSub: string;
  myOrders: string;
  myOrdersSub: string;
  paymentMethods: string;
  paymentMethodsSub: string;
  offersCoupons: string;
  language: string;
  languageSub: string;
  languageBadge: string;
  notifications: string;
  notificationsSub: string;
  helpSupport: string;
  helpSupportSub: string;
  aboutApp: string;
  appVersionPrefix: string;
  logout: string;
}

export type LanguageOption = {
  id: AppLanguage;
  label: string;
  nativeLabel: string;
};
