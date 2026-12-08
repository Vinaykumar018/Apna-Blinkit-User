import { useMemo, useState } from 'react';
import { Alert } from 'react-native';

import { STORAGE_KEYS } from '@/core/constants/appConstants';
import { setStorageItem } from '@/core/storage/asyncStorage';
import { theme } from '@/core/theme';
import { HOME_COPY } from '@/features/home/data/homeCopy';
import {
  getDailyOffers,
  getHeroBanners,
  HOME_CATEGORIES,
  NEARBY_STORES,
  POPULAR_PRODUCTS,
} from '@/features/home/data/homeMockData';
import { OfferItem } from '@/features/home/types/home.types';
import { GLOBAL_SEARCH_PRODUCTS } from '@/features/search/data/searchMockData';
import { SearchProductResult } from '@/features/search/types/search.types';
import {
  addStoreCartItem,
  AppLanguage,
  decrementCartItem,
  incrementCartItem,
  replaceCartWithStoreItem,
  setLanguage,
  setSelectedTown,
} from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useHomeData() {
  const dispatch = useAppDispatch();
  const selectedTown = useAppSelector((state) => state.app.selectedTown);
  const language = useAppSelector((state) => state.app.language);
  const cartQuantities = useAppSelector((state) => state.app.cartQuantities);
  const cartStoreId = useAppSelector((state) => state.app.cartStoreId);
  const cartStoreName = useAppSelector((state) => state.app.cartStoreName);

  const [searchQuery, setSearchQuery] = useState('');
  const [isTownModalVisible, setIsTownModalVisible] = useState(false);
  const [isLanguageModalVisible, setIsLanguageModalVisible] = useState(false);
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);

  const copy = HOME_COPY[language];

  const cartCount = useMemo(
    () => Object.values(cartQuantities).reduce((sum, qty) => sum + qty, 0),
    [cartQuantities]
  );

  const isSearching = searchQuery.trim().length > 0;

  const filteredStores = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return NEARBY_STORES;
    }
    return NEARBY_STORES.filter(
      (store) =>
        store.name.toLowerCase().includes(query) ||
        store.subtitle.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const searchProductResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return [];
    }
    return GLOBAL_SEARCH_PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.storeName.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        Boolean(item.searchAliases?.some((alias) => alias.includes(query)))
    );
  }, [searchQuery]);

  const banners = useMemo(() => getHeroBanners(language), [language]);
  const offers = useMemo(() => getDailyOffers(language), [language]);

  const serviceHighlights = useMemo(
    () => [
      {
        id: 'stores',
        label: copy.serviceStores,
        iconName: 'bicycle-outline' as const,
        iconColor: theme.colors.primary,
      },
      {
        id: 'fresh',
        label: copy.serviceFresh,
        iconName: 'shield-checkmark-outline' as const,
        iconColor: theme.colors.accent,
      },
      {
        id: 'fast',
        label: copy.serviceFast,
        iconName: 'flash' as const,
        iconColor: theme.colors.accent,
      },
    ],
    [copy.serviceFast, copy.serviceFresh, copy.serviceStores]
  );

  const handleSelectTown = (town: string) => {
    dispatch(setSelectedTown(town));
    void setStorageItem(STORAGE_KEYS.selectedTown, town);
    setIsTownModalVisible(false);
  };

  const handleSelectLanguage = (lang: AppLanguage) => {
    dispatch(setLanguage(lang));
    void setStorageItem(STORAGE_KEYS.selectedLanguage, lang);
    setIsLanguageModalVisible(false);
  };

  const handleIncrementProduct = (productId: string) => {
    dispatch(incrementCartItem(productId));
  };

  const handleDecrementProduct = (productId: string) => {
    dispatch(decrementCartItem(productId));
  };

  const handleAddSearchProduct = (item: SearchProductResult) => {
    if (!item.storeIsOpen || !item.inStock) {
      Alert.alert(
        !item.storeIsOpen ? 'Store Currently Closed' : 'Out of Stock',
        !item.storeIsOpen
          ? `${item.storeName} is closed right now.`
          : `${item.name} is currently out of stock at ${item.storeName}.`
      );
      return;
    }

    const payload = {
      storeId: item.storeId,
      storeName: item.storeName,
      item: {
        id: item.id,
        name: item.name,
        unit: item.weight,
        price: item.price,
        mrp: item.mrp,
        imageUrl: item.imageUrl,
        storeId: item.storeId,
        storeName: item.storeName,
      },
    };

    const hasOtherStoreItems =
      cartCount > 0 && (cartStoreId === null || cartStoreId !== item.storeId);

    if (hasOtherStoreItems) {
      Alert.alert(
        'Replace Cart Items?',
        `Your cart currently has items from ${cartStoreName ?? 'another local store'}. Clear existing cart and add from ${item.storeName}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Clear & Add',
            style: 'destructive',
            onPress: () => dispatch(replaceCartWithStoreItem(payload)),
          },
        ]
      );
      return;
    }

    dispatch(addStoreCartItem(payload));
  };

  const handleNotificationsPress = () => {
    setHasUnreadNotifications(false);
    Alert.alert(
      'Notifications',
      `Fresh offers from local stores in ${selectedTown} are live today!`
    );
  };

  const handleVoiceSearchPress = () => {
    Alert.alert(
      'Voice Search',
      'Speak items like "atta, dal, milk, aloo" to search nearby stores.'
    );
  };

  const handleOfferPress = (offer: OfferItem) => {
    if (offer.code) {
      Alert.alert('Offer Code Ready', `Use code ${offer.code} at checkout.`);
    }
  };

  return {
    selectedTown,
    language,
    copy,
    cartQuantities,
    cartCount,
    searchQuery,
    setSearchQuery,
    isSearching,
    isTownModalVisible,
    setIsTownModalVisible,
    isLanguageModalVisible,
    setIsLanguageModalVisible,
    hasUnreadNotifications,
    banners,
    categories: HOME_CATEGORIES,
    serviceHighlights,
    stores: filteredStores,
    products: POPULAR_PRODUCTS,
    searchProductResults,
    offers,
    handleSelectTown,
    handleSelectLanguage,
    handleIncrementProduct,
    handleDecrementProduct,
    handleAddSearchProduct,
    handleNotificationsPress,
    handleVoiceSearchPress,
    handleOfferPress,
  };
}
