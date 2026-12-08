import { useState } from 'react';
import { Alert } from 'react-native';

import { useCartData } from '@/features/cart/hooks/useCartData';
import {
  INITIAL_SAVED_ADDRESSES,
  PAYMENT_METHOD_OPTIONS,
  SCHEDULED_DELIVERY_SLOTS,
} from '@/features/checkout/data/checkoutMockData';
import {
  AddressLabel,
  ConfirmedOrderSummary,
  DeliveryAddress,
  DeliverySlotMode,
  PaymentMethodId,
} from '@/features/checkout/types/checkout.types';
import { clearCart } from '@/store';
import { useAppDispatch } from '@/store/hooks';

export interface NewAddressInput {
  label: AddressLabel;
  recipientName: string;
  phone: string;
  addressLine: string;
  cityStatePin: string;
}

export function useCheckoutData() {
  const dispatch = useAppDispatch();
  const {
    items,
    store,
    pricing,
    appliedPromoCode,
    handlePackagingInfoPress,
    handleDeliveryInfoPress,
  } = useCartData();

  const [addresses, setAddresses] = useState<DeliveryAddress[]>(INITIAL_SAVED_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    INITIAL_SAVED_ADDRESSES[0]?.id ?? null
  );
  const [isAddressModalVisible, setIsAddressModalVisible] = useState(false);

  const [deliveryMode, setDeliveryMode] = useState<DeliverySlotMode>('asap');
  const [selectedScheduledSlot, setSelectedScheduledSlot] = useState<string>(
    SCHEDULED_DELIVERY_SLOTS[0]
  );

  const [selectedPaymentId, setSelectedPaymentId] = useState<PaymentMethodId | null>('upi');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrderSummary | null>(
    null
  );

  const selectedAddress =
    addresses.find((addr) => addr.id === selectedAddressId) ?? null;

  const selectedPaymentOption =
    PAYMENT_METHOD_OPTIONS.find((opt) => opt.id === selectedPaymentId) ?? null;

  const handleSelectAddress = (id: string) => {
    setSelectedAddressId(id);
    setValidationError(null);
    setIsAddressModalVisible(false);
  };

  const handleAddAddress = (input: NewAddressInput): string | null => {
    const recipient = input.recipientName.trim();
    const phone = input.phone.trim();
    const line = input.addressLine.trim();
    const cityPin = input.cityStatePin.trim();

    if (!recipient || !line || !cityPin) {
      return 'Please enter recipient name, street/landmark, and city/PIN code.';
    }

    const newAddr: DeliveryAddress = {
      id: `addr-${Date.now()}`,
      label: input.label,
      recipientName: recipient,
      phone: phone || '+91 98765 43210',
      addressLine: line,
      cityStatePin: cityPin,
    };

    setAddresses((prev) => [newAddr, ...prev]);
    setSelectedAddressId(newAddr.id);
    setValidationError(null);
    setIsAddressModalVisible(false);
    return null;
  };

  const handleSelectPayment = (id: PaymentMethodId) => {
    setSelectedPaymentId(id);
    setValidationError(null);
  };

  const handlePlaceOrder = () => {
    if (items.length === 0 || !store) {
      Alert.alert('Empty Cart', 'Please add items from a local store before checkout.');
      return;
    }

    if (!store.isOpen) {
      const msg = `${store.name} is currently closed and cannot accept orders right now.`;
      setValidationError(msg);
      Alert.alert('Store Closed', msg);
      return;
    }

    if (!selectedAddress) {
      const msg = 'Please select or add a delivery address to continue.';
      setValidationError(msg);
      Alert.alert('Delivery Address Required', msg);
      return;
    }

    if (!selectedPaymentOption) {
      const msg = 'Please choose a payment method to place your order.';
      setValidationError(msg);
      Alert.alert('Payment Method Required', msg);
      return;
    }

    setValidationError(null);
    const orderNumber = `AB-${Math.floor(100000 + Math.random() * 900000)}`;
    const deliveryTiming =
      deliveryMode === 'asap' ? 'ASAP (30–40 min)' : selectedScheduledSlot;

    setConfirmedOrder({
      orderId: orderNumber,
      storeName: store.name,
      itemCount: pricing.totalQuantity,
      totalAmount: pricing.totalAmount,
      paymentMethodLabel: selectedPaymentOption.title,
      deliveryTiming,
      deliveryAddress: `${selectedAddress.label}: ${selectedAddress.addressLine} ${selectedAddress.cityStatePin}`,
    });

    dispatch(clearCart());
  };

  return {
    items,
    store,
    pricing,
    appliedPromoCode,
    addresses,
    selectedAddress,
    isAddressModalVisible,
    setIsAddressModalVisible,
    handleSelectAddress,
    handleAddAddress,
    deliveryMode,
    setDeliveryMode,
    selectedScheduledSlot,
    setSelectedScheduledSlot,
    selectedPaymentId,
    selectedPaymentOption,
    handleSelectPayment,
    validationError,
    confirmedOrder,
    clearConfirmedOrder: () => setConfirmedOrder(null),
    handlePlaceOrder,
    handlePackagingInfoPress,
    handleDeliveryInfoPress,
  };
}
