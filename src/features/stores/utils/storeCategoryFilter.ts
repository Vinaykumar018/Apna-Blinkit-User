import { StoreCategoryFilter } from '@/features/stores/types/stores.types';

const CATEGORY_FILTER_MAP: Record<string, StoreCategoryFilter> = {
  all: 'all',
  kirana: 'kirana',
  grocery: 'kirana',
  groceries: 'kirana',
  staples: 'kirana',
  snacks: 'kirana',
  beverages: 'kirana',
  'personal-care': 'kirana',
  household: 'kirana',
  sabzi: 'sabzi',
  vegetable: 'sabzi',
  vegetables: 'sabzi',
  dairy: 'dairy',
  fruit: 'fruits',
  fruits: 'fruits',
};

/**
 * Normalizes a route param or Home category identifier into a valid StoreCategoryFilter.
 */
export function normalizeStoreCategoryFilter(
  rawCategory?: string | string[] | null
): StoreCategoryFilter {
  const value = Array.isArray(rawCategory) ? rawCategory[0] : rawCategory;
  if (!value) {
    return 'all';
  }
  const normalized = value.trim().toLowerCase();
  return CATEGORY_FILTER_MAP[normalized] ?? 'all';
}
