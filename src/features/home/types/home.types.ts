export interface HeroBannerItem {
  id: string;
  title: string;
  subtitle: string;
  locationBadge: string;
  primaryCta: string;
  secondaryCta: string;
  imageUrl: string;
  backgroundColor: string;
  isDarkTheme?: boolean;
}

export interface CategoryItem {
  id: string;
  name: string;
  imageUrl: string;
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
  imageUrl: string;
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
  badgeText: string;
  ctaLabel: string;
  code?: string;
  backgroundColor: string;
  accentColor: string;
  textColor: string;
  imageUrl: string;
}
