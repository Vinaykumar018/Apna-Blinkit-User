import { Ionicons } from '@expo/vector-icons';

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductHighlight {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  label: string;
}

export interface ProductDetailsExtra {
  brand: string;
  typeLabel: string;
  shelfLife: string;
  countryOfOrigin: string;
  rating: number;
  reviewCount: number;
  galleryImages: string[];
  highlights: ProductHighlight[];
  description: string;
}

export interface StoreProductDetail {
  id: string;
  storeId: string;
  storeName: string;
  storeSubtitle: string;
  storeIsOpen: boolean;
  storeOpensAt?: string;
  storeDistanceKm: number;
  storeDeliveryWindow: string;
  name: string;
  brand: string;
  typeLabel: string;
  weight: string;
  price: number;
  mrp?: number;
  discountLabel?: string;
  savingsAmount: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  galleryImages: string[];
  specifications: ProductSpecRow[];
  highlights: ProductHighlight[];
  description: string;
}
