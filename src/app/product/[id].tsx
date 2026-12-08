import { useLocalSearchParams } from 'expo-router';

import { ProductDetailsScreen } from '@/features/products/screens/ProductDetailsScreen';

export default function ProductDetailRoute() {
  const { id, storeId } = useLocalSearchParams<{ id: string; storeId?: string }>();
  const productId = Array.isArray(id) ? id[0] : (id ?? '');
  const resolvedStoreId = Array.isArray(storeId) ? storeId[0] : storeId;

  return <ProductDetailsScreen productId={productId} storeId={resolvedStoreId} />;
}
