import { useMemo, useState } from 'react';
import { Alert } from 'react-native';

import { MOCK_ORDERS } from '@/features/orders/data/ordersMockData';
import {
  OrderFilterTab,
  OrderStatus,
  TrackedOrder,
} from '@/features/orders/types/order.types';
import { addStoreCartItem, replaceCartWithStoreItem } from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function isOngoingOrderStatus(status: OrderStatus): boolean {
  return status !== 'delivered' && status !== 'cancelled';
}

export function useOrdersHistory() {
  const dispatch = useAppDispatch();
  const cartQuantities = useAppSelector((state) => state.app.cartQuantities);
  const cartStoreId = useAppSelector((state) => state.app.cartStoreId);
  const cartStoreName = useAppSelector((state) => state.app.cartStoreName);

  const [activeTab, setActiveTab] = useState<OrderFilterTab>('all');
  const [selectedOrderForDetails, setSelectedOrderForDetails] =
    useState<TrackedOrder | null>(null);

  const ongoingCount = useMemo(
    () => MOCK_ORDERS.filter((order) => isOngoingOrderStatus(order.status)).length,
    []
  );

  const filteredOrders = useMemo(() => {
    if (activeTab === 'ongoing') {
      return MOCK_ORDERS.filter((order) => isOngoingOrderStatus(order.status));
    }
    if (activeTab === 'completed') {
      return MOCK_ORDERS.filter((order) => order.status === 'delivered');
    }
    if (activeTab === 'cancelled') {
      return MOCK_ORDERS.filter((order) => order.status === 'cancelled');
    }
    return MOCK_ORDERS;
  }, [activeTab]);

  const totalCartCount = useMemo(
    () => Object.values(cartQuantities).reduce((sum, qty) => sum + qty, 0),
    [cartQuantities]
  );

  const applyReorderToCart = (order: TrackedOrder, onDone: () => void) => {
    const [firstItem, ...restItems] = order.items;
    if (!firstItem) return;

    dispatch(
      replaceCartWithStoreItem({
        storeId: order.storeId,
        storeName: order.storeName,
        quantity: firstItem.quantity,
        item: {
          id: firstItem.id,
          name: firstItem.name,
          unit: firstItem.weight,
          price: firstItem.price,
          imageUrl: firstItem.imageUrl,
          storeId: order.storeId,
          storeName: order.storeName,
        },
      })
    );

    for (const nextItem of restItems) {
      dispatch(
        addStoreCartItem({
          storeId: order.storeId,
          storeName: order.storeName,
          quantity: nextItem.quantity,
          item: {
            id: nextItem.id,
            name: nextItem.name,
            unit: nextItem.weight,
            price: nextItem.price,
            imageUrl: nextItem.imageUrl,
            storeId: order.storeId,
            storeName: order.storeName,
          },
        })
      );
    }

    onDone();
  };

  const handleReorder = (order: TrackedOrder, onNavigateToCart: () => void) => {
    const hasOtherStoreItems =
      totalCartCount > 0 && (cartStoreId === null || cartStoreId !== order.storeId);

    if (hasOtherStoreItems) {
      const previousName = cartStoreName ?? 'another local store';
      Alert.alert(
        'Replace Cart Items?',
        `Your cart contains items from ${previousName}. Clear existing cart and reorder from ${order.storeName}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Clear & Reorder',
            style: 'destructive',
            onPress: () => applyReorderToCart(order, onNavigateToCart),
          },
        ]
      );
      return;
    }

    applyReorderToCart(order, onNavigateToCart);
  };

  const handleContactSupport = (order: TrackedOrder) => {
    Alert.alert(
      'ApnaBlinkit Support',
      `Need help with Order #${order.id} from ${order.storeName}? Our support team is ready to assist you.`
    );
  };

  return {
    activeTab,
    setActiveTab,
    ongoingCount,
    filteredOrders,
    selectedOrderForDetails,
    setSelectedOrderForDetails,
    handleReorder,
    handleContactSupport,
  };
}
