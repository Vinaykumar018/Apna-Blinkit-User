import { Ionicons } from '@expo/vector-icons';
import { ImageSource } from 'expo-image';

export type StoreCategoryKey = 'kirana' | 'sabzi' | 'dairy' | 'fruits' | 'general';

export type StoreCategoryFilter = 'all' | 'kirana' | 'sabzi' | 'dairy' | 'fruits';

export type StoreSortOption = 'recommended' | 'nearest' | 'rating' | 'fastest';

export type CatalogueSortOption =
  | 'recommended'
  | 'price_asc'
  | 'price_desc'
  | 'discount';

export interface VendorCatalogueItem {
  id: string;
  name: string;
  unit: string;
  price: number;
  mrp?: number;
  discountLabel?: string;
  categoryTag: string;
  imageUrl: string;
  inStock?: boolean;
  description?: string;
}

export interface LocalStore {
  id: string;
  name: string;
  category: StoreCategoryKey;
  subtitle: string;
  rating: number;
  reviewCount: number;
  distanceKm: number;
  deliveryTimeMins: number;
  deliveryWindow?: string;
  isOpen: boolean;
  opensAt?: string;
  promoTag: string;
  promoIcon: keyof typeof Ionicons.glyphMap;
  secondaryTag?: string;
  secondaryIcon?: keyof typeof Ionicons.glyphMap;
  freeDeliveryAvailable?: boolean;
  isPopular?: boolean;
  ctaLabel: 'Shop Now' | 'View Store';
  imageUrl: string;
  localImage?: ImageSource;
  catalogue: VendorCatalogueItem[];
}

export interface StoreFilterState {
  openNowOnly: boolean;
  nearbyOnly: boolean;
  popularOnly: boolean;
  freeDeliveryOnly: boolean;
  minRating: 0 | 4.5 | 4.7;
  maxDistanceKm: number | null;
}
