export interface CartLineItem {
  id: string;
  catalogueProductId?: string;
  name: string;
  subtitle: string;
  weight: string;
  price: number;
  mrp?: number;
  discountLabel?: string;
  quantity: number;
  imageUrl: string;
  storeId: string;
  storeName: string;
}

export interface CartStoreSummary {
  id: string;
  name: string;
  subtitle: string;
  rating: number;
  reviewCount: number;
  isOpen: boolean;
  opensAt?: string;
  imageUrl: string;
  freeDeliveryAvailable?: boolean;
}

export interface CartPricingBreakdown {
  distinctCount: number;
  totalQuantity: number;
  itemSubtotal: number;
  mrpSubtotal: number;
  productSavings: number;
  packagingCharge: number;
  deliveryFee: number;
  isFreeDelivery: boolean;
  promoDiscount: number;
  totalAmount: number;
}
