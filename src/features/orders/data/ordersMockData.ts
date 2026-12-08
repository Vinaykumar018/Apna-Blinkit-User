import {
  OrderStatus,
  OrderTimelineStepMeta,
  TrackedOrder,
} from '@/features/orders/types/order.types';

export const ORDER_TIMELINE_STEPS: OrderTimelineStepMeta[] = [
  {
    status: 'placed',
    title: 'Order Placed',
    subtitle: 'We have received your order',
    icon: 'receipt-outline',
  },
  {
    status: 'confirmed',
    title: 'Order Confirmed',
    subtitle: 'Local store accepted your order',
    icon: 'checkmark-done-outline',
  },
  {
    status: 'preparing',
    title: 'Preparing Order',
    subtitle: 'Store is packing your items',
    icon: 'cube-outline',
  },
  {
    status: 'picked_up',
    title: 'Picked Up',
    subtitle: 'Order picked up by our delivery partner',
    icon: 'bicycle-outline',
  },
  {
    status: 'out_for_delivery',
    title: 'Out for Delivery',
    subtitle: 'On the way to your location',
    icon: 'storefront-outline',
  },
  {
    status: 'delivered',
    title: 'Delivered',
    subtitle: 'Order will be marked as delivered once you receive it',
    icon: 'home-outline',
  },
];

export const ORDER_STATUS_DISPLAY: Record<
  OrderStatus,
  {
    confirmationTitle: string;
    heroHeadline: string;
    heroSubtitle: string;
    badgeLabel: string;
    etaLabel: (mins: number, deliveredAt?: string) => string;
  }
> = {
  placed: {
    confirmationTitle: 'Order Placed!',
    heroHeadline: 'Order Placed',
    heroSubtitle: 'Waiting for store confirmation',
    badgeLabel: 'Ongoing',
    etaLabel: (mins) => `~ ${mins} min`,
  },
  confirmed: {
    confirmationTitle: 'Order Confirmed!',
    heroHeadline: 'Order Confirmed',
    heroSubtitle: 'Estimated delivery in',
    badgeLabel: 'Ongoing',
    etaLabel: (mins) => `~ ${mins} min`,
  },
  preparing: {
    confirmationTitle: 'Order Confirmed!',
    heroHeadline: 'Preparing Order',
    heroSubtitle: 'Store is packing your groceries',
    badgeLabel: 'Ongoing',
    etaLabel: (mins) => `~ ${mins} min`,
  },
  picked_up: {
    confirmationTitle: 'Order Confirmed!',
    heroHeadline: 'Picked Up',
    heroSubtitle: 'Delivery partner is heading to you',
    badgeLabel: 'Ongoing',
    etaLabel: (mins) => `~ ${mins} min`,
  },
  out_for_delivery: {
    confirmationTitle: 'Order Confirmed!',
    heroHeadline: 'Out for Delivery',
    heroSubtitle: 'Your order will be delivered in',
    badgeLabel: 'Ongoing',
    etaLabel: (mins) => `~ ${mins} min`,
  },
  delivered: {
    confirmationTitle: 'Order Delivered!',
    heroHeadline: 'Delivered',
    heroSubtitle: 'Successfully delivered to your doorstep',
    badgeLabel: 'Delivered',
    etaLabel: (_, deliveredAt) => deliveredAt ?? 'Completed',
  },
  cancelled: {
    confirmationTitle: 'Order Cancelled',
    heroHeadline: 'Cancelled',
    heroSubtitle: 'This order was cancelled',
    badgeLabel: 'Cancelled',
    etaLabel: () => 'Cancelled',
  },
};

export const MOCK_ORDERS: TrackedOrder[] = [
  {
    id: 'AB38291',
    status: 'out_for_delivery',
    placedAt: 'Today, 10:24 AM',
    estimatedMinutes: 12,
    totalAmount: 390,
    itemSubtotal: 351,
    packagingCharge: 10,
    deliveryFee: 29,
    discountAmount: 0,
    paymentMethod: 'Pay via UPI',
    storeId: 'store-1',
    storeName: 'Gupta Kirana Store',
    storeImageUrl:
      'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=500&q=80',
    storeTown: 'Bilhaur, Uttar Pradesh',
    deliveryAddress: 'Near Primary School, Bilhaur, Kanpur Dehat, UP – 209202',
    stepTimestamps: {
      placed: 'Today, 10:24 AM',
      confirmed: 'Today, 10:25 AM',
      preparing: 'Today, 10:28 AM',
      picked_up: 'Today, 10:40 AM',
      out_for_delivery: 'Today, 10:44 AM',
    },
    deliveryPartner: {
      id: 'partner-1',
      name: 'Rohit Kumar',
      phone: '+919876543210',
      rating: 4.8,
      deliveriesCount: 1246,
      avatarUrl:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    },
    items: [
      {
        id: 'store-1-prod-1',
        name: 'Aashirvaad Atta',
        weight: '5 kg',
        quantity: 1,
        price: 245,
        imageUrl:
          'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'store-1-prod-3',
        name: 'Toor Dal',
        weight: '1 kg',
        quantity: 1,
        price: 82,
        imageUrl:
          'https://images.unsplash.com/photo-1585996746233-d0eb1a382214?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'store-1-prod-4',
        name: 'Tata Salt',
        weight: '1 kg',
        quantity: 1,
        price: 24,
        imageUrl:
          'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  {
    id: 'AB38102',
    status: 'delivered',
    placedAt: 'Yesterday, 6:10 PM',
    estimatedMinutes: 0,
    deliveredAt: 'Yesterday, 6:58 PM',
    totalAmount: 212,
    itemSubtotal: 173,
    packagingCharge: 10,
    deliveryFee: 29,
    discountAmount: 0,
    paymentMethod: 'Pay via UPI',
    storeId: 'store-2',
    storeName: 'Ramesh Sabzi Bhandar',
    storeImageUrl:
      'https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=500&q=80',
    storeTown: 'Bilhaur, Uttar Pradesh',
    deliveryAddress: 'Near Primary School, Bilhaur, Kanpur Dehat, UP – 209202',
    stepTimestamps: {
      placed: 'Yesterday, 6:10 PM',
      confirmed: 'Yesterday, 6:12 PM',
      preparing: 'Yesterday, 6:16 PM',
      picked_up: 'Yesterday, 6:30 PM',
      out_for_delivery: 'Yesterday, 6:36 PM',
      delivered: 'Yesterday, 6:58 PM',
    },
    deliveryPartner: {
      id: 'partner-2',
      name: 'Aman Verma',
      phone: '+919876500112',
      rating: 4.9,
      deliveriesCount: 980,
      avatarUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    items: [
      {
        id: 'store-2-prod-1',
        name: 'Fresh Farm Potato',
        weight: '2 kg',
        quantity: 2,
        price: 27,
        imageUrl:
          'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'store-2-prod-2',
        name: 'Desi Red Tomato',
        weight: '1 kg',
        quantity: 1,
        price: 34,
        imageUrl:
          'https://images.unsplash.com/photo-1546470427-e26264be0b11?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'store-2-prod-3',
        name: 'Fresh Red Onion',
        weight: '1 kg',
        quantity: 1,
        price: 85,
        imageUrl:
          'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  {
    id: 'AB37944',
    status: 'cancelled',
    placedAt: '28 Nov, 2:15 PM',
    estimatedMinutes: 0,
    cancellationReason: 'Order was cancelled by you.',
    totalAmount: 148,
    itemSubtotal: 109,
    packagingCharge: 10,
    deliveryFee: 29,
    discountAmount: 0,
    paymentMethod: 'Cash on Delivery',
    storeId: 'store-5',
    storeName: 'Verma Fresh Mart',
    storeImageUrl:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80',
    storeTown: 'Bilhaur, Uttar Pradesh',
    deliveryAddress: 'Near Primary School, Bilhaur, Kanpur Dehat, UP – 209202',
    stepTimestamps: {
      placed: '28 Nov, 2:15 PM',
      cancelled: '28 Nov, 2:18 PM',
    },
    items: [
      {
        id: 'store-5-prod-1',
        name: 'Fresh Robusta Banana',
        weight: '1 dozen',
        quantity: 1,
        price: 48,
        imageUrl:
          'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'store-5-prod-3',
        name: 'Fresh Pomegranate',
        weight: '500 g',
        quantity: 1,
        price: 61,
        imageUrl:
          'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  {
    id: 'AB37790',
    status: 'delivered',
    placedAt: '26 Nov, 11:30 AM',
    estimatedMinutes: 0,
    deliveredAt: '26 Nov, 12:20 PM',
    totalAmount: 520,
    itemSubtotal: 481,
    packagingCharge: 10,
    deliveryFee: 29,
    discountAmount: 0,
    paymentMethod: 'Pay via UPI',
    storeId: 'store-3',
    storeName: 'Sharma General Store',
    storeImageUrl:
      'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=500&q=80',
    storeTown: 'Kannauj, Uttar Pradesh',
    deliveryAddress: 'Main Market Road, Near Tehsil Crossing, Kannauj, UP – 209725',
    stepTimestamps: {
      placed: '26 Nov, 11:30 AM',
      confirmed: '26 Nov, 11:32 AM',
      preparing: '26 Nov, 11:36 AM',
      picked_up: '26 Nov, 11:52 AM',
      out_for_delivery: '26 Nov, 12:01 PM',
      delivered: '26 Nov, 12:20 PM',
    },
    deliveryPartner: {
      id: 'partner-1',
      name: 'Rohit Kumar',
      phone: '+919876543210',
      rating: 4.8,
      deliveriesCount: 1246,
      avatarUrl:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    },
    items: [
      {
        id: 'store-3-prod-1',
        name: 'India Gate Basmati Rice',
        weight: '1 kg',
        quantity: 2,
        price: 119,
        imageUrl:
          'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'store-3-prod-2',
        name: 'Fortune Mustard Oil',
        weight: '1 L',
        quantity: 1,
        price: 152,
        imageUrl:
          'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'store-3-prod-3',
        name: 'Surf Excel Easy Wash',
        weight: '1 kg',
        quantity: 3,
        price: 30.33,
        imageUrl:
          'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
];
