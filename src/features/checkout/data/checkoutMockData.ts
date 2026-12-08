import {
  DeliveryAddress,
  PaymentMethodOption,
} from '@/features/checkout/types/checkout.types';

export const INITIAL_SAVED_ADDRESSES: DeliveryAddress[] = [
  {
    id: 'addr-1',
    label: 'Home',
    recipientName: 'Vinay Kumar',
    phone: '+91 98765 43210',
    addressLine: 'Near Primary School, Bilhaur,',
    cityStatePin: 'Kanpur Dehat, Uttar Pradesh – 209202',
  },
  {
    id: 'addr-2',
    label: 'Work',
    recipientName: 'Vinay Kumar',
    phone: '+91 98765 43210',
    addressLine: 'Main Market Road, Near Tehsil Crossing,',
    cityStatePin: 'Kannauj, Uttar Pradesh – 209725',
  },
];

export const SCHEDULED_DELIVERY_SLOTS = [
  'Today, 7:00 PM – 8:00 PM',
  'Tomorrow, 8:00 AM – 9:00 AM',
  'Tomorrow, 10:00 AM – 11:00 AM',
] as const;

export const PAYMENT_METHOD_OPTIONS: PaymentMethodOption[] = [
  {
    id: 'upi',
    title: 'Pay via UPI',
    subtitle: 'PhonePe, Google Pay, Paytm and more',
    icon: 'qr-code-outline',
    iconColor: '#6D28D9',
  },
  {
    id: 'card',
    title: 'Debit / Credit Card',
    subtitle: 'Visa, Mastercard, RuPay',
    icon: 'card-outline',
    iconColor: '#6D28D9',
  },
  {
    id: 'cod',
    title: 'Cash on Delivery',
    subtitle: 'Pay with cash or UPI at your doorstep',
    icon: 'cash-outline',
    iconColor: '#16A34A',
    isCashOnDelivery: true,
  },
  {
    id: 'netbanking',
    title: 'Net Banking',
    subtitle: 'All major banks',
    icon: 'business-outline',
    iconColor: '#6D28D9',
  },
  {
    id: 'wallet',
    title: 'Wallet',
    subtitle: 'Paytm, Amazon Pay, PhonePe',
    icon: 'wallet-outline',
    iconColor: '#FF8A00',
  },
];
