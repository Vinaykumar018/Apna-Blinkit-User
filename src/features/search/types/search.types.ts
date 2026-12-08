export type SearchCategoryFilter =
  | 'All'
  | 'Vegetables'
  | 'Kirana'
  | 'Fruits'
  | 'Dairy';

export type SearchSortOption =
  | 'relevance'
  | 'price_asc'
  | 'price_desc'
  | 'rating'
  | 'nearest';

export type AvailabilityTone = 'in_stock' | 'low_stock' | 'out_of_stock' | 'closed';

export interface SearchProductResult {
  id: string;
  catalogueProductId?: string;
  name: string;
  searchAliases?: string[];
  category: Exclude<SearchCategoryFilter, 'All'>;
  weight: string;
  price: number;
  mrp?: number;
  discountLabel?: string;
  imageUrl: string;
  storeId: string;
  storeName: string;
  storeRating: number;
  storeReviewCount: number;
  storeDistanceKm: number;
  storeIsOpen: boolean;
  inStock: boolean;
  availabilityLabel: string;
  availabilityTone: AvailabilityTone;
}
