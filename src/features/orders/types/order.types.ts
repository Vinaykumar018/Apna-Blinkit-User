import { Ionicons } from '@expo/vector-icons';

export type OrderStatus =
  | 'placed'
  | 'confirmed'
  | 'preparing'
  | 'picked_up'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export type OrderFilterTab = 'all' | 'ongoing' | 'completed' | 'cancelled';

export interface OrderTimelineStepMeta {
  status: Exclude<OrderStatus, 'cancelled'>;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export interface DeliveryPartnerInfo {
  id: string;
  name: string;
  phone: string;
  rating: number;
  deliveriesCount: number;
  avatarUrl: string;
}

export interface OrderItemLine {
  id: string;
  name: string;
  weight: string;
  quantity: number;
  price: number;
  imageUrl: string;
}

export interface TrackedOrder {
  id: string;
  status: OrderStatus;
  placedAt: string;
  estimatedMinutes: number;
  deliveredAt?: string;
  cancellationReason?: string;
  totalAmount: number;
  itemSubtotal: number;
  packagingCharge: number;
  deliveryFee: number;
  discountAmount: number;
  paymentMethod: string;
  storeId: string;
  storeName: string;
  storeImageUrl: string;
  storeTown: string;
  deliveryAddress: string;
  stepTimestamps: Partial<Record<OrderStatus, string>>;
  deliveryPartner?: DeliveryPartnerInfo;
  items: OrderItemLine[];
}
