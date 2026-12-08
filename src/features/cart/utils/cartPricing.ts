import {
  CartLineItem,
  CartPricingBreakdown,
  CartStoreSummary,
} from '@/features/cart/types/cart.types';

export const CART_CHARGES_CONFIG = {
  packagingCharge: 10,
  baseDeliveryFee: 29,
  freeDeliveryThreshold: 499,
} as const;

export const CART_PROMO_CODES: Record<
  string,
  { discount: number; minSubtotal: number; label: string }
> = {
  APNA50: { discount: 50, minSubtotal: 199, label: '₹50 OFF above ₹199' },
  APNA100: { discount: 100, minSubtotal: 399, label: '₹100 OFF above ₹399' },
};

export function calculateCartPricing(
  items: CartLineItem[],
  store: CartStoreSummary | null,
  appliedPromoCode: string | null
): CartPricingBreakdown {
  if (items.length === 0) {
    return {
      distinctCount: 0,
      totalQuantity: 0,
      itemSubtotal: 0,
      mrpSubtotal: 0,
      productSavings: 0,
      packagingCharge: 0,
      deliveryFee: 0,
      isFreeDelivery: false,
      promoDiscount: 0,
      totalAmount: 0,
    };
  }

  let totalQuantity = 0;
  let itemSubtotal = 0;
  let mrpSubtotal = 0;

  for (const item of items) {
    totalQuantity += item.quantity;
    itemSubtotal += item.price * item.quantity;
    mrpSubtotal += (item.mrp ?? item.price) * item.quantity;
  }

  const productSavings = Math.max(0, mrpSubtotal - itemSubtotal);
  const packagingCharge = CART_CHARGES_CONFIG.packagingCharge;
  const isFreeDelivery =
    Boolean(store?.freeDeliveryAvailable) &&
    itemSubtotal >= CART_CHARGES_CONFIG.freeDeliveryThreshold;
  const deliveryFee = isFreeDelivery ? 0 : CART_CHARGES_CONFIG.baseDeliveryFee;

  let promoDiscount = 0;
  if (appliedPromoCode) {
    const promo = CART_PROMO_CODES[appliedPromoCode];
    if (promo && itemSubtotal >= promo.minSubtotal) {
      promoDiscount = promo.discount;
    }
  }

  const totalAmount = Math.max(
    0,
    itemSubtotal + packagingCharge + deliveryFee - promoDiscount
  );

  return {
    distinctCount: items.length,
    totalQuantity,
    itemSubtotal,
    mrpSubtotal,
    productSavings,
    packagingCharge,
    deliveryFee,
    isFreeDelivery,
    promoDiscount,
    totalAmount,
  };
}
