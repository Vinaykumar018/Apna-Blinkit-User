import {
  CategoryItem,
  HeroBannerItem,
  OfferItem,
  ProductItem,
  StoreItem,
} from '@/features/home/types/home.types';
import { AppLanguage } from '@/store';

const HERO_BASKET_IMG = require('@/assets/images/home/hero-basket.jpg');
const OFFERS_BAG_IMG = require('@/assets/images/home/offers-bag.jpg');
const KIRANA_STORE_IMG = require('@/assets/images/home/kirana-store.jpg');
const SABZI_STORE_IMG = require('@/assets/images/home/sabzi-store.jpg');
const DAIRY_STORE_IMG = require('@/assets/images/home/dairy-store.jpg');

const CAT_VEGETABLES_IMG = require('@/assets/images/home/cat-vegetables.jpg');
const CAT_FRUITS_IMG = require('@/assets/images/home/cat-fruits.jpg');
const CAT_DAIRY_IMG = require('@/assets/images/home/cat-dairy.jpg');
const CAT_STAPLES_IMG = require('@/assets/images/home/cat-staples.jpg');
const CAT_SNACKS_IMG = require('@/assets/images/home/cat-snacks.jpg');
const CAT_HOUSEHOLD_IMG = require('@/assets/images/home/cat-household.jpg');

export function getHeroBanners(language: AppLanguage): HeroBannerItem[] {
  if (language === 'hi') {
    return [
      {
        id: 'banner-1',
        titlePrefix: 'अपनी दुकान,',
        titleHighlight: 'अब आपके घर!',
        subtitle: 'आपके भरोसेमंद स्थानीय स्टोर से\nताज़ा किराना और सब्ज़ी।',
        primaryCta: 'स्टोर देखें',
        image: HERO_BASKET_IMG,
        backgroundColor: '#EFE8FF',
      },
      {
        id: 'banner-2',
        titlePrefix: 'रोज़ की ज़रूरत,',
        titleHighlight: 'रोज़ की बचत!',
        subtitle: 'सब्ज़ी, आटा, दाल और दूध पर\n30% तक की बचत पाएं।',
        primaryCta: 'ऑफर देखें',
        image:
          'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80',
        backgroundColor: '#5B21B6',
        isDarkTheme: true,
      },
      {
        id: 'banner-3',
        titlePrefix: 'पहला ऑर्डर,',
        titleHighlight: 'Flat ₹100 OFF!',
        subtitle: 'पहले किराना डिलीवरी ऑर्डर पर\nकोड APNA100 उपयोग करें।',
        primaryCta: 'अभी ऑर्डर करें',
        image:
          'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?auto=format&fit=crop&w=600&q=80',
        backgroundColor: '#FFF4E5',
      },
    ];
  }

  return [
    {
      id: 'banner-1',
      titlePrefix: 'Apni dukaan,',
      titleHighlight: 'ab aapke ghar!',
      subtitle: 'Fresh groceries from your\ntrusted local stores.',
      primaryCta: 'Explore Stores',
      image: HERO_BASKET_IMG,
      backgroundColor: '#EFE8FF',
    },
    {
      id: 'banner-2',
      titlePrefix: 'Roz ki zaroorat,',
      titleHighlight: 'roz ki bachat!',
      subtitle: 'Save up to 30% on fresh vegetables,\natta, dal, milk & daily essentials.',
      primaryCta: 'Explore Stores',
      image:
        'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80',
      backgroundColor: '#5B21B6',
      isDarkTheme: true,
    },
    {
      id: 'banner-3',
      titlePrefix: 'First Order,',
      titleHighlight: 'Flat ₹100 OFF!',
      subtitle: 'Use code APNA100 on your first\nlocal kirana store delivery.',
      primaryCta: 'Explore Stores',
      image:
        'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?auto=format&fit=crop&w=600&q=80',
      backgroundColor: '#FFF4E5',
    },
  ];
}

export const HERO_BANNERS: HeroBannerItem[] = getHeroBanners('en');

export const HOME_CATEGORIES: CategoryItem[] = [
  {
    id: 'vegetables',
    name: 'Vegetables',
    nameHi: 'सब्ज़ियाँ',
    storeCategory: 'sabzi',
    image: CAT_VEGETABLES_IMG,
    tintColor: '#E7F6EC',
  },
  {
    id: 'fruits',
    name: 'Fruits',
    nameHi: 'ताज़े फल',
    storeCategory: 'fruits',
    image: CAT_FRUITS_IMG,
    tintColor: '#FCE8EC',
  },
  {
    id: 'dairy',
    name: 'Dairy &\nBread',
    nameHi: 'डेयरी और\nब्रेड',
    storeCategory: 'dairy',
    image: CAT_DAIRY_IMG,
    tintColor: '#E8F1FD',
  },
  {
    id: 'staples',
    name: 'Atta, Rice\n& Dal',
    nameHi: 'आटा, चावल\nऔर दाल',
    storeCategory: 'kirana',
    image: CAT_STAPLES_IMG,
    tintColor: '#FDF2E3',
  },
  {
    id: 'snacks',
    name: 'Snacks\n& Biscuits',
    nameHi: 'स्नैक्स और\nबिस्कुट',
    storeCategory: 'kirana',
    image: CAT_SNACKS_IMG,
    tintColor: '#FDECE4',
  },
  {
    id: 'beverages',
    name: 'Beverages',
    nameHi: 'ड्रिंक्स और\nजूस',
    storeCategory: 'kirana',
    image:
      'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=300&q=80',
    tintColor: '#FBEAEF',
  },
  {
    id: 'personal-care',
    name: 'Personal\nCare',
    nameHi: 'पर्सनल\nकेयर',
    storeCategory: 'kirana',
    image:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=300&q=80',
    tintColor: '#F3EEFF',
  },
  {
    id: 'household',
    name: 'Household\n& Cleaning',
    nameHi: 'घरेलू और\nसफ़ाई',
    storeCategory: 'kirana',
    image: CAT_HOUSEHOLD_IMG,
    tintColor: '#EDE8FD',
  },
];

export const NEARBY_STORES: StoreItem[] = [
  {
    id: 'store-1',
    name: 'Gupta Kirana Store',
    subtitle: 'Grocery • Daily Essentials',
    rating: 4.6,
    reviewCount: 328,
    distance: '0.8 km',
    isOpen: true,
    image: KIRANA_STORE_IMG,
  },
  {
    id: 'store-2',
    name: 'Ramesh Sabzi Bhandar',
    subtitle: 'Fresh Vegetables & Fruits',
    rating: 4.5,
    reviewCount: 219,
    distance: '1.2 km',
    isOpen: true,
    image: SABZI_STORE_IMG,
  },
  {
    id: 'store-4',
    name: 'Apna Dairy Store',
    subtitle: 'Milk, Curd, Paneer & Dairy',
    rating: 4.6,
    reviewCount: 295,
    distance: '0.9 km',
    isOpen: true,
    image: DAIRY_STORE_IMG,
  },
  {
    id: 'store-5',
    name: 'Verma Fresh Mart',
    subtitle: 'Fruits, Vegetables & Groceries',
    rating: 4.7,
    reviewCount: 412,
    distance: '1.5 km',
    isOpen: true,
    image:
      'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80',
  },
];

export const POPULAR_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    name: 'Aashirvaad Atta',
    categoryId: 'staples',
    unit: '5 kg',
    price: 245,
    mrp: 279,
    discountLabel: '12% OFF',
    storeName: 'Gupta Kirana Store',
    imageUrl:
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-2',
    name: 'Amul Milk',
    categoryId: 'dairy',
    unit: '500 ml',
    price: 28,
    storeName: 'Apna Dairy Store',
    imageUrl:
      'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-3',
    name: 'Fresh Potato',
    categoryId: 'vegetables',
    unit: '1 kg',
    price: 27,
    mrp: 30,
    discountLabel: '10% OFF',
    storeName: 'Ramesh Sabzi Bhandar',
    imageUrl:
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-4',
    name: 'Fresh Tomato',
    categoryId: 'vegetables',
    unit: '1 kg',
    price: 34,
    mrp: 40,
    discountLabel: '15% OFF',
    storeName: 'Ramesh Sabzi Bhandar',
    imageUrl:
      'https://images.unsplash.com/photo-1546470427-e26264be0b11?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-5',
    name: 'Fresh Banana',
    categoryId: 'fruits',
    unit: '1 dozen',
    price: 48,
    mrp: 55,
    discountLabel: '12% OFF',
    storeName: 'Ramesh Sabzi Bhandar',
    imageUrl:
      'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-6',
    name: 'Basmati Rice',
    categoryId: 'staples',
    unit: '1 kg',
    price: 119,
    storeName: 'Sharma General Store',
    imageUrl:
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-7',
    name: 'Parle-G Biscuits',
    categoryId: 'snacks',
    unit: '800 g',
    price: 95,
    storeName: 'Gupta Kirana Store',
    imageUrl:
      'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-8',
    name: 'Fresh Paneer',
    categoryId: 'dairy',
    unit: '200 g',
    price: 85,
    mrp: 95,
    discountLabel: '10% OFF',
    storeName: 'Apna Dairy Store',
    imageUrl:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80',
  },
];

export function getDailyOffers(language: AppLanguage): OfferItem[] {
  if (language === 'hi') {
    return [
      {
        id: 'offer-1',
        title: 'स्पेशल ऑफर',
        subtitle: 'स्थानीय स्टोर से',
        badgePrefix: 'छूट तक',
        badgeHighlight: '30% OFF',
        backgroundColor: '#6D28D9',
        accentColor: '#FF8A00',
        textColor: '#FFFFFF',
        image: OFFERS_BAG_IMG,
      },
      {
        id: 'offer-2',
        title: 'पहला ऑर्डर ऑफर',
        subtitle: 'कोड APNA100 लगाएं',
        badgePrefix: 'सीधी बचत',
        badgeHighlight: '₹100 OFF',
        code: 'APNA100',
        backgroundColor: '#5B21B6',
        accentColor: '#FF8A00',
        textColor: '#FFFFFF',
        image: OFFERS_BAG_IMG,
      },
    ];
  }

  return [
    {
      id: 'offer-1',
      title: 'Special Offers',
      subtitle: 'from Local Stores',
      badgePrefix: 'Up to',
      badgeHighlight: '30% OFF',
      backgroundColor: '#6D28D9',
      accentColor: '#FF8A00',
      textColor: '#FFFFFF',
      image: OFFERS_BAG_IMG,
    },
    {
      id: 'offer-2',
      title: 'First Order Deal',
      subtitle: 'Use Code: APNA100',
      badgePrefix: 'Flat',
      badgeHighlight: '₹100 OFF',
      code: 'APNA100',
      backgroundColor: '#5B21B6',
      accentColor: '#FF8A00',
      textColor: '#FFFFFF',
      image: OFFERS_BAG_IMG,
    },
  ];
}

export const DAILY_OFFERS: OfferItem[] = getDailyOffers('en');
