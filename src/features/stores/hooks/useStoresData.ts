import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert } from 'react-native';

import { STORAGE_KEYS } from '@/core/constants/appConstants';
import { setStorageItem } from '@/core/storage/asyncStorage';
import { theme } from '@/core/theme';
import { HOME_COPY } from '@/features/home/data/homeCopy';
import { LOCAL_STORES } from '@/features/stores/data/storesMockData';
import {
  StoreCategoryFilter,
  StoreFilterState,
  StoreSortOption,
} from '@/features/stores/types/stores.types';
import { normalizeStoreCategoryFilter } from '@/features/stores/utils/storeCategoryFilter';
import { AppLanguage, setLanguage, setSelectedTown } from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

interface UseStoresDataOptions {
  categoryParam?: string;
  filterNonce?: string;
}

const INITIAL_FILTER_STATE: StoreFilterState = {
  openNowOnly: false,
  nearbyOnly: false,
  popularOnly: false,
  freeDeliveryOnly: false,
  minRating: 0,
  maxDistanceKm: null,
};

export function useStoresData({ categoryParam, filterNonce }: UseStoresDataOptions = {}) {
  const dispatch = useAppDispatch();
  const selectedTown = useAppSelector((state) => state.app.selectedTown);
  const language = useAppSelector((state) => state.app.language);
  const cartQuantities = useAppSelector((state) => state.app.cartQuantities);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<StoreCategoryFilter>(() =>
    normalizeStoreCategoryFilter(categoryParam)
  );
  const [sortBy, setSortBy] = useState<StoreSortOption>('recommended');
  const [filters, setFilters] = useState<StoreFilterState>(INITIAL_FILTER_STATE);
  const [favoriteStoreIds, setFavoriteStoreIds] = useState<string[]>([]);

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setSelectedCategory(normalizeStoreCategoryFilter(categoryParam));
    setSearchQuery('');
    setFilters(INITIAL_FILTER_STATE);
  }, [categoryParam, filterNonce]);

  const [isTownModalVisible, setIsTownModalVisible] = useState(false);
  const [isLanguageModalVisible, setIsLanguageModalVisible] = useState(false);
  const [isSortModalVisible, setIsSortModalVisible] = useState(false);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);

  const copy = HOME_COPY[language];

  const cartCount = useMemo(
    () => Object.values(cartQuantities).reduce((sum, qty) => sum + qty, 0),
    [cartQuantities]
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.openNowOnly) count += 1;
    if (filters.nearbyOnly) count += 1;
    if (filters.popularOnly) count += 1;
    if (filters.freeDeliveryOnly) count += 1;
    if (filters.minRating > 0) count += 1;
    if (filters.maxDistanceKm !== null) count += 1;
    return count;
  }, [filters]);

  const filteredStores = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = LOCAL_STORES.filter((store) => {
      const matchesCategory =
        selectedCategory === 'all' || store.category === selectedCategory;
      const matchesQuery =
        !query ||
        store.name.toLowerCase().includes(query) ||
        store.subtitle.toLowerCase().includes(query) ||
        store.category.toLowerCase().includes(query) ||
        store.promoTag.toLowerCase().includes(query);
      const matchesOpen = !filters.openNowOnly || store.isOpen;
      const matchesNearby = !filters.nearbyOnly || store.distanceKm <= 1.5;
      const matchesPopular = !filters.popularOnly || Boolean(store.isPopular);
      const matchesFreeDelivery =
        !filters.freeDeliveryOnly || Boolean(store.freeDeliveryAvailable);
      const matchesRating = store.rating >= filters.minRating;
      const matchesMaxDistance =
        filters.maxDistanceKm === null || store.distanceKm <= filters.maxDistanceKm;

      return (
        matchesCategory &&
        matchesQuery &&
        matchesOpen &&
        matchesNearby &&
        matchesPopular &&
        matchesFreeDelivery &&
        matchesRating &&
        matchesMaxDistance
      );
    });

    const sorted = [...list];
    if (sortBy === 'nearest') {
      sorted.sort((a, b) => a.distanceKm - b.distanceKm);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    } else if (sortBy === 'fastest') {
      sorted.sort((a, b) => a.deliveryTimeMins - b.deliveryTimeMins);
    } else {
      sorted.sort((a, b) => Number(b.isOpen) - Number(a.isOpen));
    }

    return sorted;
  }, [searchQuery, selectedCategory, filters, sortBy]);

  const serviceHighlights = useMemo(
    () => [
      {
        id: 'stores',
        label:
          language === 'hi'
            ? 'भरोसेमंद\nस्थानीय स्टोर'
            : 'Trusted\nLocal Stores',
        iconName: 'storefront-outline' as const,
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
        label: language === 'hi' ? 'तेज़\nहोम डिलीवरी' : 'Quick\nHome Delivery',
        iconName: 'flash' as const,
        iconColor: theme.colors.accent,
      },
    ],
    [copy.serviceFresh, language]
  );

  const handleSelectCategory = (category: StoreCategoryFilter) => {
    if (category === 'all') {
      setSelectedCategory('all');
      setFilters(INITIAL_FILTER_STATE);
      return;
    }
    setSelectedCategory((prev) => (prev === category ? 'all' : category));
  };

  const toggleQuickFilter = (key: 'openNowOnly' | 'nearbyOnly' | 'popularOnly') => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleFavoriteStore = (storeId: string) => {
    setFavoriteStoreIds((prev) =>
      prev.includes(storeId) ? prev.filter((id) => id !== storeId) : [...prev, storeId]
    );
  };

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setFilters(INITIAL_FILTER_STATE);
    setSortBy('recommended');
  };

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

  const handleNotificationsPress = () => {
    setHasUnreadNotifications(false);
    Alert.alert(
      'Store Updates',
      `Local stores in ${selectedTown} are open for fast doorstep delivery.`
    );
  };

  const handleVoiceSearchPress = () => {
    Alert.alert(
      'Voice Search',
      'Speak a store name or category like "Gupta Kirana" or "Sabzi".'
    );
  };

  return {
    selectedTown,
    language,
    copy,
    cartCount,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    handleSelectCategory,
    sortBy,
    setSortBy,
    filters,
    setFilters,
    activeFilterCount,
    toggleQuickFilter,
    favoriteStoreIds,
    toggleFavoriteStore,
    resetAllFilters,
    stores: filteredStores,
    totalStoreCount: filteredStores.length,
    serviceHighlights,
    isTownModalVisible,
    setIsTownModalVisible,
    isLanguageModalVisible,
    setIsLanguageModalVisible,
    isSortModalVisible,
    setIsSortModalVisible,
    isFilterModalVisible,
    setIsFilterModalVisible,
    hasUnreadNotifications,
    handleSelectTown,
    handleSelectLanguage,
    handleNotificationsPress,
    handleVoiceSearchPress,
  };
}
