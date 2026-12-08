import { useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';

import { STORAGE_KEYS } from '@/core/constants/appConstants';
import { getStorageItem, setStorageItem } from '@/core/storage/asyncStorage';
import { HOME_COPY } from '@/features/home/data/homeCopy';
import { GLOBAL_SEARCH_PRODUCTS } from '@/features/search/data/searchMockData';
import {
  SearchProductResult,
  SearchSortOption,
} from '@/features/search/types/search.types';
import {
  addStoreCartItem,
  decrementCartItem,
  replaceCartWithStoreItem,
  setSelectedTown,
} from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

const DEFAULT_RECENT_SEARCHES = ['Amul milk', 'Aloo', 'Wheat atta'];
const MAX_RECENT_SEARCHES = 6;

export function useGlobalSearch() {
  const dispatch = useAppDispatch();
  const selectedTown = useAppSelector((state) => state.app.selectedTown);
  const language = useAppSelector((state) => state.app.language);
  const cartQuantities = useAppSelector((state) => state.app.cartQuantities);
  const cartStoreId = useAppSelector((state) => state.app.cartStoreId);
  const cartStoreName = useAppSelector((state) => state.app.cartStoreName);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SearchSortOption>('relevance');
  const [recentSearches, setRecentSearches] = useState<string[]>(DEFAULT_RECENT_SEARCHES);
  const [isLoading, setIsLoading] = useState(false);
  const [isSortModalVisible, setIsSortModalVisible] = useState(false);
  const [isTownModalVisible, setIsTownModalVisible] = useState(false);

  const copy = HOME_COPY[language];

  useEffect(() => {
    let isMounted = true;
    getStorageItem(STORAGE_KEYS.recentSearches)
      .then((raw) => {
        if (!isMounted || raw === null) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setRecentSearches(parsed.filter((item): item is string => typeof item === 'string'));
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 180);
    return () => clearTimeout(timer);
  }, [isLoading]);

  const saveRecentSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => {
      const next = [
        trimmed,
        ...prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase()),
      ].slice(0, MAX_RECENT_SEARCHES);
      void setStorageItem(STORAGE_KEYS.recentSearches, JSON.stringify(next));
      return next;
    });
  };

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
    setIsLoading(text.trim().length > 0);
  };

  const handleSubmitSearch = () => {
    saveRecentSearch(searchQuery);
  };

  const handleSelectRecentSearch = (term: string) => {
    setSearchQuery(term);
    saveRecentSearch(term);
    setIsLoading(true);
  };

  const handleClearRecentSearches = () => {
    setRecentSearches([]);
    void setStorageItem(STORAGE_KEYS.recentSearches, JSON.stringify([]));
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSortBy('relevance');
    setIsLoading(false);
  };

  const handleSelectTown = (town: string) => {
    dispatch(setSelectedTown(town));
    void setStorageItem(STORAGE_KEYS.selectedTown, town);
    setIsTownModalVisible(false);
  };

  const handleVoiceSearchPress = () => {
    Alert.alert(
      'Voice Search',
      'Speak items like "aloo, atta, milk, dal" to search across local stores.'
    );
  };

  const hasActiveSearch = searchQuery.trim().length > 0;

  const results = useMemo(() => {
    if (!hasActiveSearch) {
      return [];
    }

    const query = searchQuery.trim().toLowerCase();

    const filtered = GLOBAL_SEARCH_PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.storeName.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        Boolean(item.searchAliases?.some((alias) => alias.includes(query)))
    );

    const sorted = [...filtered];
    if (sortBy === 'price_asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.storeRating - a.storeRating);
    } else if (sortBy === 'nearest') {
      sorted.sort((a, b) => a.storeDistanceKm - b.storeDistanceKm);
    } else {
      sorted.sort(
        (a, b) =>
          Number(b.inStock && b.storeIsOpen) - Number(a.inStock && a.storeIsOpen)
      );
    }
    return sorted;
  }, [hasActiveSearch, searchQuery, sortBy]);

  const totalCartCount = useMemo(
    () => Object.values(cartQuantities).reduce((sum, qty) => sum + qty, 0),
    [cartQuantities]
  );

  const handleAddProduct = (item: SearchProductResult) => {
    if (!item.storeIsOpen) {
      Alert.alert(
        'Store Currently Closed',
        `${item.storeName} is closed right now and cannot accept orders.`
      );
      return;
    }

    if (!item.inStock) {
      Alert.alert(
        'Out of Stock',
        `${item.name} is currently out of stock at ${item.storeName}.`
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
      totalCartCount > 0 && (cartStoreId === null || cartStoreId !== item.storeId);

    if (hasOtherStoreItems) {
      const previousStore = cartStoreName ?? 'another local store';
      Alert.alert(
        'Replace Cart Items?',
        `Your cart currently has items from ${previousStore}. You can only order from one store at a time. Clear existing cart and add from ${item.storeName}?`,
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

  const handleDecrementProduct = (productId: string) => {
    dispatch(decrementCartItem(productId));
  };

  return {
    selectedTown,
    language,
    copy,
    searchQuery,
    handleSearchChange,
    handleSubmitSearch,
    recentSearches,
    handleSelectRecentSearch,
    handleClearRecentSearches,
    handleClearSearch,
    sortBy,
    setSortBy,
    isLoading,
    hasActiveSearch,
    results,
    cartQuantities,
    totalCartCount,
    isSortModalVisible,
    setIsSortModalVisible,
    isTownModalVisible,
    setIsTownModalVisible,
    handleSelectTown,
    handleVoiceSearchPress,
    handleAddProduct,
    handleDecrementProduct,
  };
}
