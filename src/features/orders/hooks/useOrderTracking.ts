import { useMemo, useState } from 'react';
import { Alert, Linking } from 'react-native';

import {
  MOCK_ORDERS,
  ORDER_STATUS_DISPLAY,
  ORDER_TIMELINE_STEPS,
} from '@/features/orders/data/ordersMockData';
import { OrderStatus } from '@/features/orders/types/order.types';

const STATUS_SEQUENCE: OrderStatus[] = ORDER_TIMELINE_STEPS.map(
  (step) => step.status
);

export function useOrderTracking(orderId: string) {
  const baseOrder = useMemo(
    () =>
      MOCK_ORDERS.find((item) => item.id === orderId) ??
      MOCK_ORDERS[0],
    [orderId]
  );

  const [overrideStatus, setOverrideStatus] = useState<OrderStatus | null>(null);
  const [isDetailsModalVisible, setIsDetailsModalVisible] = useState(false);

  const currentStatus = overrideStatus ?? baseOrder.status;
  const currentStepIndex = STATUS_SEQUENCE.indexOf(currentStatus);

  const statusDisplay = ORDER_STATUS_DISPLAY[currentStatus];
  const etaText = statusDisplay.etaLabel(
    baseOrder.estimatedMinutes,
    baseOrder.deliveredAt
  );

  const isPartnerAssigned =
    Boolean(baseOrder.deliveryPartner) &&
    currentStepIndex >= STATUS_SEQUENCE.indexOf('picked_up');

  const totalItemCount = useMemo(
    () => baseOrder.items.reduce((sum, item) => sum + item.quantity, 0),
    [baseOrder.items]
  );

  const handleCallPartner = async () => {
    const partner = baseOrder.deliveryPartner;
    if (!partner || !isPartnerAssigned) {
      Alert.alert(
        'Delivery Partner',
        'A delivery partner will be assigned once your order is picked up.'
      );
      return;
    }

    const url = `tel:${partner.phone}`;
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        return;
      }
    } catch {
      // Fallback alert below
    }
    Alert.alert('Call Delivery Partner', `Calling ${partner.name} (${partner.phone})`);
  };

  const handleSupportPress = () => {
    Alert.alert(
      'ApnaBlinkit Support',
      `Need help with Order #${baseOrder.id} from ${baseOrder.storeName}? Our local support team is available 7 AM – 11 PM.`
    );
  };

  const handleCycleStatus = () => {
    const nextIndex = (currentStepIndex + 1) % STATUS_SEQUENCE.length;
    setOverrideStatus(STATUS_SEQUENCE[nextIndex]);
  };

  return {
    order: baseOrder,
    currentStatus,
    currentStepIndex,
    statusDisplay,
    etaText,
    isPartnerAssigned,
    totalItemCount,
    timelineSteps: ORDER_TIMELINE_STEPS,
    isDetailsModalVisible,
    setIsDetailsModalVisible,
    handleCallPartner,
    handleSupportPress,
    handleCycleStatus,
  };
}
