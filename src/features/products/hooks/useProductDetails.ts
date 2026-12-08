import { useMemo, useState } from 'react';
import { Alert, Share } from 'react-native';

import { resolveStoreProductDetail } from '@/features/products/data/productsMockData';
import {
  addStoreCartItem,
  replaceCartWithStoreItem,
  setStoreCartItemQuantity,
} from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useProductDetails(productId: string, preferredStoreId?: string) {
  const dispatch = useAppDispatch();
  const cartQuantities = useAppSelector((state) => state.app.cartQuantities);
  const cartStoreId = useAppSelector((state) => state.app.cartStoreId);
  const cartStoreName = useAppSelector((state) => state.app.cartStoreName);

  const product = useMemo(
    () => resolveStoreProductDetail(productId, preferredStoreId),
    [productId, preferredStoreId]
  );

  const cartQtyForProduct = product ? (cartQuantities[product.id] ?? 0) : 0;

  const [draftQuantity, setDraftQuantity] = useState<number | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const selectedQuantity = draftQuantity ?? Math.max(1, cartQtyForProduct);

  const totalCartCount = useMemo(
    () => Object.values(cartQuantities).reduce((sum, qty) => sum + qty, 0),
    [cartQuantities]
  );

  const isPurchasable = Boolean(product && product.storeIsOpen && product.inStock);

  const handleIncrementQuantity = () => {
    if (!isPurchasable) return;
    setDraftQuantity(Math.min(selectedQuantity + 1, 20));
  };

  const handleDecrementQuantity = () => {
    if (!isPurchasable) return;
    setDraftQuantity(Math.max(1, selectedQuantity - 1));
  };

  const commitToCart = (onDone?: () => void) => {
    if (!product) return;

    if (!product.storeIsOpen) {
      Alert.alert(
        'Store Closed',
        `${product.storeName} is currently closed${
          product.storeOpensAt ? ` and opens at ${product.storeOpensAt}` : ''
        }.`
      );
      return;
    }

    if (!product.inStock) {
      Alert.alert(
        'Out of Stock',
        `${product.name} is currently unavailable at ${product.storeName}.`
      );
      return;
    }

    const payload = {
      storeId: product.storeId,
      storeName: product.storeName,
      quantity: selectedQuantity,
      item: {
        id: product.id,
        name: product.name,
        unit: product.weight,
        price: product.price,
        mrp: product.mrp,
        imageUrl: product.galleryImages[0],
        storeId: product.storeId,
        storeName: product.storeName,
      },
    };

    const hasOtherStoreItems =
      totalCartCount > 0 && (cartStoreId === null || cartStoreId !== product.storeId);

    if (hasOtherStoreItems) {
      const previousStore = cartStoreName ?? 'another local store';
      Alert.alert(
        'Replace Cart Items?',
        `Your cart contains items from ${previousStore}. Only one local store can be ordered per checkout.`,
        [
          { text: 'Keep Existing', style: 'cancel' },
          {
            text: 'Clear & Add',
            style: 'destructive',
            onPress: () => {
              dispatch(replaceCartWithStoreItem(payload));
              setDraftQuantity(null);
              onDone?.();
            },
          },
        ]
      );
      return;
    }

    if (cartQtyForProduct > 0) {
      dispatch(setStoreCartItemQuantity(payload));
    } else {
      dispatch(addStoreCartItem(payload));
    }
    setDraftQuantity(null);
    onDone?.();
  };

  const handleShareProduct = async () => {
    if (!product) return;
    try {
      await Share.share({
        message: `${product.name} (${product.weight}) for ₹${product.price} at ${product.storeName} on ApnaBlinkit!`,
      });
    } catch {
      // Ignore cancelled share sheet
    }
  };

  return {
    product,
    selectedQuantity,
    cartQtyForProduct,
    totalCartCount,
    isPurchasable,
    isFavorite,
    toggleFavorite: () => setIsFavorite((prev) => !prev),
    handleIncrementQuantity,
    handleDecrementQuantity,
    commitToCart,
    handleShareProduct,
  };
}
