import { useMemo, useState } from 'react';
import { Alert } from 'react-native';

import {
  CartLineItem,
  CartStoreSummary,
} from '@/features/cart/types/cart.types';
import {
  calculateCartPricing,
  CART_CHARGES_CONFIG,
  CART_PROMO_CODES,
} from '@/features/cart/utils/cartPricing';
import { POPULAR_PRODUCTS } from '@/features/home/data/homeMockData';
import { LOCAL_STORES } from '@/features/stores/data/storesMockData';
import {
  clearCart,
  decrementCartItem,
  incrementCartItem,
  removeCartItem,
  setAppliedPromoCode,
} from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

function formatDiscountLabel(price: number, mrp?: number): string | undefined {
  if (!mrp || mrp <= price) return undefined;
  const pct = Math.round(((mrp - price) / mrp) * 100);
  return pct > 0 ? `${pct}% OFF` : undefined;
}

export function useCartData() {
  const dispatch = useAppDispatch();
  const cartQuantities = useAppSelector((state) => state.app.cartQuantities);
  const cartItems = useAppSelector((state) => state.app.cartItems);
  const cartStoreId = useAppSelector((state) => state.app.cartStoreId);
  const cartStoreName = useAppSelector((state) => state.app.cartStoreName);
  const appliedPromoCode = useAppSelector((state) => state.app.appliedPromoCode);

  const [isClearModalVisible, setIsClearModalVisible] = useState(false);

  const lineItems: CartLineItem[] = useMemo(() => {
    const resolved: CartLineItem[] = [];
    const lockedStoreId = cartStoreId;

    for (const [id, qty] of Object.entries(cartQuantities)) {
      if (qty <= 0) continue;

      const storedMeta = cartItems[id];
      if (storedMeta) {
        if (lockedStoreId && storedMeta.storeId !== lockedStoreId) {
          continue;
        }
        const storeMatch = LOCAL_STORES.find((s) => s.id === storedMeta.storeId);
        const catalogueItem = storeMatch?.catalogue.find((p) => p.id === id);

        resolved.push({
          id,
          catalogueProductId: catalogueItem ? id : undefined,
          name: storedMeta.name,
          subtitle: catalogueItem?.categoryTag
            ? `${catalogueItem.categoryTag} • ${storedMeta.unit}`
            : storedMeta.unit,
          weight: storedMeta.unit,
          price: storedMeta.price,
          mrp: storedMeta.mrp,
          discountLabel:
            catalogueItem?.discountLabel ??
            formatDiscountLabel(storedMeta.price, storedMeta.mrp),
          quantity: qty,
          imageUrl: storedMeta.imageUrl,
          storeId: storedMeta.storeId,
          storeName: storedMeta.storeName,
        });
        continue;
      }

      // Fallback lookup if item was added from Home's PopularProducts
      const homeProd = POPULAR_PRODUCTS.find((p) => p.id === id);
      if (homeProd) {
        const matchedStore =
          LOCAL_STORES.find((s) => s.name === homeProd.storeName) ?? LOCAL_STORES[0];
        if (lockedStoreId && matchedStore.id !== lockedStoreId) {
          continue;
        }
        resolved.push({
          id: homeProd.id,
          name: homeProd.name,
          subtitle: homeProd.unit,
          weight: homeProd.unit,
          price: homeProd.price,
          mrp: homeProd.mrp,
          discountLabel:
            homeProd.discountLabel ??
            formatDiscountLabel(homeProd.price, homeProd.mrp),
          quantity: qty,
          imageUrl: homeProd.imageUrl,
          storeId: matchedStore.id,
          storeName: matchedStore.name,
        });
      }
    }

    return resolved;
  }, [cartQuantities, cartItems, cartStoreId]);

  const activeStore: CartStoreSummary | null = useMemo(() => {
    const resolvedStoreId = cartStoreId ?? lineItems[0]?.storeId ?? null;
    if (!resolvedStoreId) return null;

    const storeRecord = LOCAL_STORES.find((s) => s.id === resolvedStoreId);
    if (storeRecord) {
      return {
        id: storeRecord.id,
        name: storeRecord.name,
        subtitle: storeRecord.subtitle,
        rating: storeRecord.rating,
        reviewCount: storeRecord.reviewCount,
        isOpen: storeRecord.isOpen,
        opensAt: storeRecord.opensAt,
        imageUrl: storeRecord.imageUrl,
        freeDeliveryAvailable: storeRecord.freeDeliveryAvailable,
      };
    }

    return {
      id: resolvedStoreId,
      name: cartStoreName ?? lineItems[0]?.storeName ?? 'Local Store',
      subtitle: 'Local Grocery Store',
      rating: 4.6,
      reviewCount: 120,
      isOpen: true,
      imageUrl:
        'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=500&q=80',
    };
  }, [cartStoreId, cartStoreName, lineItems]);

  const pricing = useMemo(
    () => calculateCartPricing(lineItems, activeStore, appliedPromoCode),
    [lineItems, activeStore, appliedPromoCode]
  );

  const handleIncrement = (id: string) => {
    if (activeStore && !activeStore.isOpen) {
      Alert.alert(
        'Store Closed',
        `${activeStore.name} is currently closed and cannot accept new items.`
      );
      return;
    }
    dispatch(incrementCartItem(id));
  };

  const handleDecrement = (id: string) => {
    dispatch(decrementCartItem(id));
  };

  const handleRemoveItem = (id: string) => {
    dispatch(removeCartItem(id));
  };

  const handleConfirmClearCart = () => {
    dispatch(clearCart());
    setIsClearModalVisible(false);
  };

  const handleTogglePromo = (code: string) => {
    const promo = CART_PROMO_CODES[code];
    if (!promo) return;

    if (appliedPromoCode === code) {
      dispatch(setAppliedPromoCode(null));
      return;
    }

    if (pricing.itemSubtotal < promo.minSubtotal) {
      Alert.alert(
        'Promo Not Applicable',
        `Add ₹${promo.minSubtotal - pricing.itemSubtotal} more from ${
          activeStore?.name ?? 'this store'
        } to apply ${code}.`
      );
      return;
    }

    dispatch(setAppliedPromoCode(code));
  };

  const handlePackagingInfoPress = () => {
    Alert.alert(
      'Store Packaging Charge',
      `A nominal ₹${CART_CHARGES_CONFIG.packagingCharge} fee helps local stores pack groceries safely and hygienically.`
    );
  };

  const handleDeliveryInfoPress = () => {
    Alert.alert(
      'Delivery Fee',
      `Standard local delivery is ₹${CART_CHARGES_CONFIG.baseDeliveryFee}. Eligible stores offer free delivery on orders above ₹${CART_CHARGES_CONFIG.freeDeliveryThreshold}.`
    );
  };

  return {
    items: lineItems,
    store: activeStore,
    pricing,
    appliedPromoCode,
    isClearModalVisible,
    setIsClearModalVisible,
    handleIncrement,
    handleDecrement,
    handleRemoveItem,
    handleConfirmClearCart,
    handleTogglePromo,
    handlePackagingInfoPress,
    handleDeliveryInfoPress,
  };
}
