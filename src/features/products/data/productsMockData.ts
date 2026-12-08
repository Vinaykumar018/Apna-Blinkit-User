import {
  ProductDetailsExtra,
  ProductHighlight,
  StoreProductDetail,
} from '@/features/products/types/product.types';
import { LOCAL_STORES } from '@/features/stores/data/storesMockData';

const DEFAULT_HIGHLIGHTS: ProductHighlight[] = [
  { icon: 'ribbon-outline', color: '#FF8A00', label: 'Trusted Local\nQuality' },
  { icon: 'leaf-outline', color: '#6D28D9', label: 'Fresh Daily\nStock' },
  { icon: 'shield-checkmark-outline', color: '#FF8A00', label: 'Hygienically\nPacked' },
];

const PRODUCT_EXTRAS: Record<string, ProductDetailsExtra> = {
  'store-1-prod-1': {
    brand: 'Aashirvaad',
    typeLabel: 'Whole Wheat Atta',
    shelfLife: '6 Months',
    countryOfOrigin: 'India',
    rating: 4.6,
    reviewCount: 328,
    galleryImages: [
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: [
      { icon: 'leaf', color: '#FF8A00', label: '100% Whole\nWheat' },
      { icon: 'leaf-outline', color: '#6D28D9', label: 'No Added\nMaida' },
      { icon: 'shield-checkmark-outline', color: '#FF8A00', label: 'Hygienically\nPacked' },
    ],
    description:
      'Made from 100% MP Sharbati whole wheat grains, ground using traditional chakki process to lock in natural fibre and nutrients for soft, fluffy rotis.',
  },
  'store-1-prod-2': {
    brand: 'India Gate',
    typeLabel: 'Aged Basmati Rice',
    shelfLife: '12 Months',
    countryOfOrigin: 'India',
    rating: 4.7,
    reviewCount: 214,
    galleryImages: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: [
      { icon: 'sparkles-outline', color: '#FF8A00', label: 'Extra Long\nGrains' },
      { icon: 'leaf-outline', color: '#6D28D9', label: 'Naturally\nAged' },
      { icon: 'shield-checkmark-outline', color: '#FF8A00', label: 'Non-Sticky\nTexture' },
    ],
    description:
      'Naturally aged long-grain basmati rice with delicate aroma and fluffy non-sticky finish, perfect for everyday meals and festive pulao.',
  },
  'store-1-prod-3': {
    brand: 'Tata Sampann',
    typeLabel: 'Unpolished Toor Dal',
    shelfLife: '9 Months',
    countryOfOrigin: 'India',
    rating: 4.6,
    reviewCount: 189,
    galleryImages: [
      'https://images.unsplash.com/photo-1585996746233-d0eb1a382214?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: [
      { icon: 'nutrition-outline', color: '#FF8A00', label: 'Rich in\nProtein' },
      { icon: 'leaf-outline', color: '#6D28D9', label: 'Unpolished\nGrains' },
      { icon: 'shield-checkmark-outline', color: '#FF8A00', label: '5-Step\nPurity Check' },
    ],
    description:
      'Unpolished arhar toor dal retaining natural taste and nutrition, cooks evenly for comforting home-style dal tadka.',
  },
  'store-1-prod-4': {
    brand: 'Tata',
    typeLabel: 'Iodized Crystal Salt',
    shelfLife: '24 Months',
    countryOfOrigin: 'India',
    rating: 4.8,
    reviewCount: 412,
    galleryImages: [
      'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: [
      { icon: 'water-outline', color: '#FF8A00', label: 'Vacuum\nEvaporated' },
      { icon: 'medkit-outline', color: '#6D28D9', label: 'Balanced\nIodine' },
      { icon: 'shield-checkmark-outline', color: '#FF8A00', label: 'Free Flowing\nCrystals' },
    ],
    description:
      'Pure vacuum-evaporated iodized salt ensuring consistent taste and everyday iodine supplementation for your family.',
  },
  'store-1-prod-5': {
    brand: 'Fortune',
    typeLabel: 'Refined Sunflower Oil',
    shelfLife: '9 Months',
    countryOfOrigin: 'India',
    rating: 4.5,
    reviewCount: 167,
    galleryImages: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: [
      { icon: 'heart-outline', color: '#FF8A00', label: 'Light &\nEasy Digest' },
      { icon: 'sunny-outline', color: '#6D28D9', label: 'Vitamin A\n& D Rich' },
      { icon: 'shield-checkmark-outline', color: '#FF8A00', label: 'Low Oil\nAbsorption' },
    ],
    description:
      'Light refined sunflower cooking oil enriched with Vitamins A & D, ideal for daily Indian frying and tadka.',
  },
  'store-1-prod-9': {
    brand: 'Dhara',
    typeLabel: 'Kachi Ghani Mustard Oil',
    shelfLife: '9 Months',
    countryOfOrigin: 'India',
    rating: 4.6,
    reviewCount: 94,
    galleryImages: [
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: DEFAULT_HIGHLIGHTS,
    description: 'Traditional cold-pressed mustard oil with rich aroma and pungent flavour.',
  },
};

export function resolveStoreProductDetail(
  productId: string,
  preferredStoreId?: string
): StoreProductDetail | null {
  const store =
    (preferredStoreId
      ? LOCAL_STORES.find(
          (item) =>
            item.id === preferredStoreId &&
            item.catalogue.some((prod) => prod.id === productId)
        )
      : undefined) ??
    LOCAL_STORES.find((item) => item.catalogue.some((prod) => prod.id === productId));

  if (!store) return null;

  const item = store.catalogue.find((prod) => prod.id === productId);
  if (!item) return null;

  const extra = PRODUCT_EXTRAS[item.id];
  const brand = extra?.brand ?? item.name.split(' ')[0];
  const typeLabel = extra?.typeLabel ?? item.categoryTag;
  const shelfLife = extra?.shelfLife ?? 'Best before 7 days';
  const countryOfOrigin = extra?.countryOfOrigin ?? 'India';

  const savingsAmount = item.mrp && item.mrp > item.price ? item.mrp - item.price : 0;
  const discountPercent =
    item.mrp && item.mrp > item.price
      ? Math.round(((item.mrp - item.price) / item.mrp) * 100)
      : 0;

  return {
    id: item.id,
    storeId: store.id,
    storeName: store.name,
    storeSubtitle: store.subtitle,
    storeIsOpen: store.isOpen,
    storeOpensAt: store.opensAt,
    storeDistanceKm: store.distanceKm,
    storeDeliveryWindow: store.deliveryWindow ?? `${store.deliveryTimeMins} mins`,
    name: item.name,
    brand,
    typeLabel,
    weight: item.unit,
    price: item.price,
    mrp: item.mrp,
    discountLabel: item.discountLabel,
    savingsAmount,
    discountPercent,
    rating: extra?.rating ?? store.rating,
    reviewCount: extra?.reviewCount ?? store.reviewCount,
    inStock: item.inStock !== false,
    galleryImages: extra?.galleryImages ?? [item.imageUrl, store.imageUrl],
    specifications: [
      { label: 'Brand', value: brand },
      { label: 'Weight', value: item.unit },
      { label: 'Type', value: typeLabel },
      { label: 'Shelf Life', value: shelfLife },
      { label: 'Country of Origin', value: countryOfOrigin },
    ],
    highlights: extra?.highlights ?? DEFAULT_HIGHLIGHTS,
    description:
      extra?.description ??
      item.description ??
      `Freshly stocked by ${store.name} for reliable local doorstep delivery.`,
  };
}
