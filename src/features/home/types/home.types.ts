import { ImageSource } from 'expo-image';

import { StoreCategoryFilter } from '@/features/stores/types/stores.types';

export type AppImageSource = ImageSource | string | number;

export interface HeroBannerItem {
  id: string;
  titlePrefix: string;
  titleHighlight?: string;
  subtitle: string;
  primaryCta: string;
  image: AppImageSource;
  backgroundColor: string;
  isDarkTheme?: boolean;
}

export interface CategoryItem {
  id: string;
  name: string;
  nameHi: string;
  storeCategory: StoreCategoryFilter;
  image: AppImageSource;
  tintColor: string;
}

export interface StoreItem {
  id: string;
  name: string;
  subtitle: string;
  rating: number;
  reviewCount: number;
  distance: string;
  isOpen: boolean;
  image: AppImageSource;
}

export interface ProductItem {
  id: string;
  name: string;
  categoryId: string;
  unit: string;
  price: number;
  mrp?: number;
  discountLabel?: string;
  storeName: string;
  imageUrl: string;
}

export interface OfferItem {
  id: string;
  title: string;
  subtitle: string;
  badgePrefix: string;
  badgeHighlight: string;
  code?: string;
  backgroundColor: string;
  accentColor: string;
  textColor: string;
  image: AppImageSource;
}
