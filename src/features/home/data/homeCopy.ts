import { AppLanguage } from '@/store';

export interface HomeLocalizedCopy {
  tagline: string;
  languageLabel: string;
  deliveringTo: string;
  deliverySubtext: string;
  searchPlaceholder: string;
  bannerTitlePrefix: string;
  bannerTitleHighlight: string;
  bannerSubtitle: string;
  exploreStores: string;
  shopByCategory: string;
  viewAll: string;
  serviceStores: string;
  serviceFresh: string;
  serviceFast: string;
  nearbyLocalStores: string;
  seeAll: string;
  openNow: string;
  closed: string;
  shopNow: string;
  specialOffersTitle: string;
  specialOffersSub: string;
  upTo: string;
  offLabel: string;
  popularProducts: string;
  searchResultsTitle: string;
  noMatchingProducts: string;
  noMatchingStores: string;
}

export const HOME_COPY: Record<AppLanguage, HomeLocalizedCopy> = {
  en: {
    tagline: 'Apni dukaan, ab aapke ghar!',
    languageLabel: 'English',
    deliveringTo: 'Delivering to',
    deliverySubtext: 'Balram Nagar',
    searchPlaceholder: 'Search for milk, atta, sabzi, fruits...',
    bannerTitlePrefix: 'Apni dukaan,',
    bannerTitleHighlight: 'ab aapke ghar!',
    bannerSubtitle: 'Fresh groceries from your\ntrusted local stores.',
    exploreStores: 'Explore Stores',
    shopByCategory: 'Shop by Category',
    viewAll: 'View All',
    serviceStores: 'Local Stores\nNear You',
    serviceFresh: 'Fresh &\nQuality Products',
    serviceFast: 'Fast\nHome Delivery',
    nearbyLocalStores: 'Nearby Local Stores',
    seeAll: 'See All',
    openNow: 'Open Now',
    closed: 'Closed',
    shopNow: 'Shop Now',
    specialOffersTitle: 'Special Offers',
    specialOffersSub: 'from Local Stores',
    upTo: 'Up to',
    offLabel: '30% OFF',
    popularProducts: 'Popular Products',
    searchResultsTitle: 'Matching Products',
    noMatchingProducts: 'No matching products found across stores.',
    noMatchingStores: 'No matching local stores found.',
  },
  hi: {
    tagline: 'अपनी दुकान, अब आपके घर!',
    languageLabel: 'हिन्दी',
    deliveringTo: 'डिलीवरी पता',
    deliverySubtext: 'बलराम नगर',
    searchPlaceholder: 'दूध, आटा, सब्ज़ी, फल खोजें...',
    bannerTitlePrefix: 'अपनी दुकान,',
    bannerTitleHighlight: 'अब आपके घर!',
    bannerSubtitle: 'आपके भरोसेमंद स्थानीय स्टोर से\nताज़ा किराना और सब्ज़ी।',
    exploreStores: 'स्टोर देखें',
    shopByCategory: 'श्रेणी के अनुसार खरीदें',
    viewAll: 'सभी देखें',
    serviceStores: 'आपके पास\nस्थानीय स्टोर',
    serviceFresh: 'ताज़ा और\nउत्तम उत्पाद',
    serviceFast: 'तेज़\nहोम डिलीवरी',
    nearbyLocalStores: 'पास के स्थानीय स्टोर',
    seeAll: 'सभी देखें',
    openNow: 'खुला है',
    closed: 'बंद है',
    shopNow: 'अभी खरीदें',
    specialOffersTitle: 'स्पेशल ऑफर',
    specialOffersSub: 'स्थानीय स्टोर से',
    upTo: 'छूट तक',
    offLabel: '30% OFF',
    popularProducts: 'लोकप्रिय उत्पाद',
    searchResultsTitle: 'मिलते-जुलते उत्पाद',
    noMatchingProducts: 'किसी भी स्टोर में मिलता उत्पाद नहीं मिला।',
    noMatchingStores: 'कोई मिलता-जुलता स्थानीय स्टोर नहीं मिला।',
  },
};
