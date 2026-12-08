import Constants from 'expo-constants';

import {
  CustomerProfile,
  LanguageOption,
  ProfileLocalizedCopy,
} from '@/features/profile/types/profile.types';
import { AppLanguage } from '@/store';

export const APP_VERSION = Constants.expoConfig?.version ?? '1.0.0';

export const INITIAL_CUSTOMER_PROFILE: CustomerProfile = {
  id: 'user-1',
  name: 'Vinay Kumar',
  phone: '+91 98765 43210',
  email: 'vinay.kumar@gmail.com',
  avatarUrl:
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
};

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'en', label: 'English', nativeLabel: 'English' },
  { id: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
];

export const PROFILE_COPY: Record<AppLanguage, ProfileLocalizedCopy> = {
  en: {
    headerTitle: 'My Profile',
    editProfile: 'Edit',
    totalOrders: 'Total Orders',
    savedStores: 'Saved Stores',
    guestTitle: 'Welcome to ApnaBlinkit!',
    guestSubtitle:
      'Login or register to manage your delivery addresses, orders, and wishlist.',
    loginRegisterCta: 'Login / Register',
    myAddresses: 'Delivery Addresses',
    myAddressesSub: 'Manage your delivery addresses',
    savedItems: 'Saved Stores',
    savedItemsSub: 'Your saved local stores',
    myOrders: 'My Orders',
    myOrdersSub: 'Track, reorder or view past orders',
    paymentMethods: 'Payment Methods',
    paymentMethodsSub: 'UPI, Cards and Wallets',
    offersCoupons: 'Offers & Coupons',
    language: 'Language',
    languageSub: 'Choose your app language',
    languageBadge: 'English',
    notifications: 'Notifications',
    notificationsSub: 'Order updates, offers and more',
    helpSupport: 'Help & Support',
    helpSupportSub: 'Get help, chat with us or raise a request',
    aboutApp: 'About ApnaBlinkit',
    appVersionPrefix: 'App version',
    logout: 'Logout',
  },
  hi: {
    headerTitle: 'मेरा प्रोफ़ाइल',
    editProfile: 'बदलें',
    totalOrders: 'कुल ऑर्डर',
    savedStores: 'पसंदीदा स्टोर',
    guestTitle: 'ApnaBlinkit में स्वागत है!',
    guestSubtitle:
      'अपने डिलीवरी पते, ऑर्डर और पसंदीदा सामान देखने के लिए लॉगिन करें।',
    loginRegisterCta: 'लॉगिन / रजिस्टर करें',
    myAddresses: 'डिलीवरी पते',
    myAddressesSub: 'अपने डिलीवरी पते जोड़ें या बदलें',
    savedItems: 'पसंदीदा स्टोर',
    savedItemsSub: 'आपके सहेजे गए स्थानीय स्टोर',
    myOrders: 'मेरे ऑर्डर',
    myOrdersSub: 'ऑर्डर ट्रैक करें, रीऑर्डर करें या पुराने ऑर्डर देखें',
    paymentMethods: 'भुगतान के तरीके',
    paymentMethodsSub: 'UPI, कार्ड और वॉलेट',
    offersCoupons: 'ऑफर और कूपन',
    language: 'भाषा',
    languageSub: 'ऐप की भाषा चुनें',
    languageBadge: 'हिन्दी',
    notifications: 'सूचनाएं',
    notificationsSub: 'ऑर्डर अपडेट, ऑफर और जानकारी',
    helpSupport: 'सहायता और सपोर्ट',
    helpSupportSub: 'मदद पाएं या सहायता अनुरोध भेजें',
    aboutApp: 'ApnaBlinkit के बारे में',
    appVersionPrefix: 'ऐप संस्करण',
    logout: 'लॉगआउट',
  },
};

export const PROFILE_PLACEHOLDER_SECTIONS: Record<
  string,
  {
    title: string;
    subtitle: string;
    iconName:
      | 'heart-outline'
      | 'card-outline'
      | 'pricetag-outline'
      | 'headset-outline'
      | 'information-circle-outline';
  }
> = {
  saved: {
    title: 'Saved Stores',
    subtitle: 'Your saved local stores and favorite grocery items will appear here.',
    iconName: 'heart-outline',
  },
  payments: {
    title: 'Payment Methods',
    subtitle: 'Manage your saved UPI IDs, Debit/Credit Cards, and mobile wallets.',
    iconName: 'card-outline',
  },
  offers: {
    title: 'Offers & Coupons',
    subtitle: 'Use code APNA100 at checkout for ₹100 OFF on your first local store order.',
    iconName: 'pricetag-outline',
  },
  support: {
    title: 'Help & Support',
    subtitle: 'Chat with ApnaBlinkit local customer support or track open tickets.',
    iconName: 'headset-outline',
  },
  about: {
    title: 'About ApnaBlinkit',
    subtitle: `ApnaBlinkit • Apni dukaan, ab aapke ghar!\nApp version ${APP_VERSION}\nConnecting local kirana, sabzi, and dairy stores directly to your home.`,
    iconName: 'information-circle-outline',
  },
};
