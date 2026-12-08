import { Ionicons } from '@expo/vector-icons';

export type AddressLabel = 'Home' | 'Work' | 'Other';

export interface DeliveryAddress {
  id: string;
  label: AddressLabel;
  recipientName: string;
  phone: string;
  addressLine: string;
  cityStatePin: string;
}

export type DeliverySlotMode = 'asap' | 'scheduled';

export type PaymentMethodId = 'upi' | 'card' | 'cod' | 'netbanking' | 'wallet';

export interface PaymentMethodOption {
  id: PaymentMethodId;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  isCashOnDelivery?: boolean;
}

export interface ConfirmedOrderSummary {
  orderId: string;
  storeName: string;
  itemCount: number;
  totalAmount: number;
  paymentMethodLabel: string;
  deliveryTiming: string;
  deliveryAddress: string;
}
