import { useLocalSearchParams } from 'expo-router';

import { StoreCatalogueScreen } from '@/features/stores/screens/StoreCatalogueScreen';

export default function StoreDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const storeId = Array.isArray(id) ? id[0] : (id ?? '');

  return <StoreCatalogueScreen storeId={storeId} />;
}
