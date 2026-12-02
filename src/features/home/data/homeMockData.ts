import {
  CategoryItem,
  HeroBannerItem,
  OfferItem,
  ProductItem,
  StoreItem,
} from '@/features/home/types/home.types';

export const HERO_BANNERS: HeroBannerItem[] = [
  {
    id: 'banner-1',
    title: 'Apni dukaan,\nab aapke ghar!',
    subtitle:
      'Fresh groceries and daily essentials from your trusted local stores, delivered to your doorstep.',
    locationBadge: 'Now in Kannauj, UP',
    primaryCta: 'Shop Now',
    secondaryCta: 'Explore Stores',
    imageUrl:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
    backgroundColor: '#EDE9FE',
  },
  {
    id: 'banner-2',
    title: 'Roz ki zaroorat,\nroz ki bachat!',
    subtitle:
      'Save up to 30% on fresh vegetables, atta, dal, milk and everyday kitchen essentials.',
    locationBadge: 'Daily Deals',
    primaryCta: 'Grab Deals',
    secondaryCta: 'View Offers',
    imageUrl:
      'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80',
    backgroundColor: '#5B21B6',
    isDarkTheme: true,
  },
  {
    id: 'banner-3',
    title: 'First Order\nFlat ₹100 OFF',
    subtitle:
      'Use code APNA100 on your first grocery delivery from nearby trusted kirana stores.',
    locationBadge: 'Code: APNA100',
    primaryCta: 'Order Now',
    secondaryCta: 'See Products',
    imageUrl:
      'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?auto=format&fit=crop&w=600&q=80',
    backgroundColor: '#FFF4E5',
  },
];

export const HOME_CATEGORIES: CategoryItem[] = [
  {
    id: 'vegetables',
    name: 'Fresh Vegetables',
    imageUrl:
      'https://images.unsplash.com/photo-1566385101042-1a0aa0c12e8c?auto=format&fit=crop&w=300&q=80',
    tintColor: '#ECFDF5',
  },
  {
    id: 'fruits',
    name: 'Fresh Fruits',
    imageUrl:
      'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=300&q=80',
    tintColor: '#FFF1F2',
  },
  {
    id: 'dairy',
    name: 'Milk & Dairy',
    imageUrl:
      'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=300&q=80',
    tintColor: '#EFF6FF',
  },
  {
    id: 'staples',
    name: 'Atta, Rice & Dal',
    imageUrl:
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=300&q=80',
    tintColor: '#FEFCE8',
  },
  {
    id: 'oil-masala',
    name: 'Oil & Masala',
    imageUrl:
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=300&q=80',
    tintColor: '#FFF7ED',
  },
  {
    id: 'snacks',
    name: 'Snacks & Biscuits',
    imageUrl:
      'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=300&q=80',
    tintColor: '#FEF2F2',
  },
  {
    id: 'drinks',
    name: 'Cold Drinks',
    imageUrl:
      'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=300&q=80',
    tintColor: '#F0F9FF',
  },
  {
    id: 'household',
    name: 'Household Essentials',
    imageUrl:
      'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=300&q=80',
    tintColor: '#EEF2FF',
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    imageUrl:
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=300&q=80',
    tintColor: '#FAF5FF',
  },
  {
    id: 'baby-care',
    name: 'Baby Care',
    imageUrl:
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=300&q=80',
    tintColor: '#ECFEFF',
  },
];

export const NEARBY_STORES: StoreItem[] = [
  {
    id: 'store-1',
    name: 'Gupta General Store',
    subtitle: 'Kirana & Daily Essentials',
    rating: 4.6,
    reviewCount: 328,
    distance: '0.8 km',
    isOpen: true,
    imageUrl:
      'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'store-2',
    name: 'Sharma Kirana Store',
    subtitle: 'Kirana, Groceries & Household',
    rating: 4.5,
    reviewCount: 219,
    distance: '1.2 km',
    isOpen: true,
    imageUrl:
      'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'store-3',
    name: 'Verma Fresh Mart',
    subtitle: 'Fruits, Vegetables & Groceries',
    rating: 4.7,
    reviewCount: 412,
    distance: '1.5 km',
    isOpen: true,
    imageUrl:
      'https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'store-4',
    name: 'Apna Dairy Store',
    subtitle: 'Milk, Curd, Paneer & Dairy',
    rating: 4.6,
    reviewCount: 295,
    distance: '0.9 km',
    isOpen: true,
    imageUrl:
      'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?auto=format&fit=crop&w=500&q=80',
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
    storeName: 'Gupta General Store',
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
    storeName: 'Verma Fresh Mart',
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
    storeName: 'Verma Fresh Mart',
    imageUrl:
      'https://images.unsplash.com/photo-1546470427-e26264be0b11?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-5',
    name: 'Basmati Rice',
    categoryId: 'staples',
    unit: '1 kg',
    price: 119,
    storeName: 'Sharma Kirana Store',
    imageUrl:
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-6',
    name: 'Toor Dal',
    categoryId: 'staples',
    unit: '1 kg',
    price: 118,
    mrp: 135,
    storeName: 'Gupta General Store',
    imageUrl:
      'https://images.unsplash.com/photo-1585996746233-d0eb1a382214?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-7',
    name: 'Parle-G Biscuits',
    categoryId: 'snacks',
    unit: '800 g',
    price: 95,
    storeName: 'Sharma Kirana Store',
    imageUrl:
      'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-8',
    name: 'Tata Salt',
    categoryId: 'oil-masala',
    unit: '1 kg',
    price: 24,
    mrp: 26,
    discountLabel: '8% OFF',
    storeName: 'Gupta General Store',
    imageUrl:
      'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?auto=format&fit=crop&w=400&q=80',
  },
];

export const DAILY_OFFERS: OfferItem[] = [
  {
    id: 'offer-1',
    title: 'Roz ki zaroorat,\nroz ki bachat!',
    subtitle: 'Groceries & kitchen staples',
    badgeText: 'Up to 30% OFF',
    ctaLabel: 'Shop Now',
    backgroundColor: '#6D28D9',
    accentColor: '#FF8A00',
    textColor: '#FFFFFF',
    imageUrl:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'offer-2',
    title: 'Grocery par\nbachat hi bachat!',
    subtitle: 'Household Essentials',
    badgeText: 'Up to 40% OFF',
    ctaLabel: 'Shop Now',
    backgroundColor: '#FFF4E5',
    accentColor: '#FF8A00',
    textColor: '#222222',
    imageUrl:
      'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'offer-3',
    title: 'First Order Special\nFlat ₹100 OFF',
    subtitle: 'On your first order',
    badgeText: 'Use Code: APNA100',
    ctaLabel: 'Apply Code',
    code: 'APNA100',
    backgroundColor: '#F3EEFF',
    accentColor: '#6D28D9',
    textColor: '#222222',
    imageUrl:
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=400&q=80',
  },
];
