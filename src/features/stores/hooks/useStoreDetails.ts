import { useMemo, useState } from 'react';
import { Alert, Share } from 'react-native';

import { LOCAL_STORES } from '@/features/stores/data/storesMockData';
import {
  CatalogueSortOption,
  VendorCatalogueItem,
} from '@/features/stores/types/stores.types';
import {
  addStoreCartItem,
  decrementCartItem,
  replaceCartWithStoreItem,
} from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

function getDiscountPercent(item: VendorCatalogueItem): number {
  if (!item.mrp || item.mrp <= item.price) return 0;
  return Math.round(((item.mrp - item.price) / item.mrp) * 100);
}

export function useStoreDetails(storeId: string) {
  const dispatch = useAppDispatch();
  const cartQuantities = useAppSelector((state) => state.app.cartQuantities);
  const cartStoreId = useAppSelector((state) => state.app.cartStoreId);
  const cartStoreName = useAppSelector((state) => state.app.cartStoreName);
  const cartItems = useAppSelector((state) => state.app.cartItems);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<CatalogueSortOption>('recommended');
  const [isSortModalVisible, setIsSortModalVisible] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteProductIds, setFavoriteProductIds] = useState<string[]>([]);

  const store = useMemo(
    () => LOCAL_STORES.find((item) => item.id === storeId),
    [storeId]
  );

  const productCategories = useMemo(() => {
    if (!store) return ['All'];
    const unique = Array.from(new Set(store.catalogue.map((p) => p.categoryTag)));
    return ['All', ...unique];
  }, [store]);

  const filteredProducts = useMemo(() => {
    if (!store) return [];
    const query = searchQuery.trim().toLowerCase();

    const list = store.catalogue.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.categoryTag === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.categoryTag.toLowerCase().includes(query) ||
        product.unit.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...list];
    if (sortBy === 'price_asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      sorted.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
    } else {
      sorted.sort(
        (a, b) => Number(b.inStock !== false) - Number(a.inStock !== false)
      );
    }
    return sorted;
  }, [store, searchQuery, selectedCategory, sortBy]);

  const { totalCartCount, cartSubtotal } = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    for (const [id, qty] of Object.entries(cartQuantities)) {
      if (qty <= 0) continue;
      count += qty;
      const itemMeta = cartItems[id];
      if (itemMeta) {
        subtotal += itemMeta.price * qty;
      }
    }
    return { totalCartCount: count, cartSubtotal: subtotal };
  }, [cartQuantities, cartItems]);

  const handleAddProduct = (product: VendorCatalogueItem) => {
    if (!store) return;

    if (!store.isOpen) {
      Alert.alert(
        'Store Currently Closed',
        `${store.name} is closed right now${
          store.opensAt ? ` and opens at ${store.opensAt}` : ''
        }. Ordering is disabled while closed.`
      );
      return;
    }

    if (product.inStock === false) {
      Alert.alert('Out of Stock', `${product.name} is currently unavailable.`);
      return;
    }

    const payload = {
      storeId: store.id,
      storeName: store.name,
      item: {
        id: product.id,
        name: product.name,
        unit: product.unit,
        price: product.price,
        mrp: product.mrp,
        imageUrl: product.imageUrl,
        storeId: store.id,
        storeName: store.name,
      },
    };

    const hasOtherCartItems =
      totalCartCount > 0 && (cartStoreId === null || cartStoreId !== store.id);

    if (hasOtherCartItems) {
      const previousName = cartStoreName ?? 'another local store';
      Alert.alert(
        'Replace Cart Items?',
        `Your cart currently contains items from ${previousName}. You can only order from one local store at a time.`,
        [
          { text: 'Keep Existing', style: 'cancel' },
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

  const handleShareStore = async () => {
    if (!store) return;
    try {
      await Share.share({
        message: `Shop fresh groceries from ${store.name} (${store.subtitle}) on ApnaBlinkit!`,
      });
    } catch {
      // Ignore user cancel
    }
  };

  const handleToggleFavorite = () => {
    setIsFavorite((prev) => !prev);
  };

  const toggleFavoriteProduct = (productId: string) => {
    setFavoriteProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  return {
    store,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    productCategories,
    sortBy,
    setSortBy,
    isSortModalVisible,
    setIsSortModalVisible,
    isFavorite,
    handleToggleFavorite,
    favoriteProductIds,
    toggleFavoriteProduct,
    handleShareStore,
    products: filteredProducts,
    cartQuantities,
    totalCartCount,
    cartSubtotal,
    cartStoreId,
    handleAddProduct,
    handleDecrementProduct,
  };
}
