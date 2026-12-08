import { useLocalSearchParams } from 'expo-router';

import { StoresScreen } from '@/features/stores/screens/StoresScreen';

export default function StoresRoute() {
  const { category, filterNonce } = useLocalSearchParams<{
    category?: string | string[];
    filterNonce?: string | string[];
  }>();

  const resolvedCategory = Array.isArray(category) ? category[0] : category;
  const resolvedNonce = Array.isArray(filterNonce) ? filterNonce[0] : filterNonce;

  return <StoresScreen categoryParam={resolvedCategory} filterNonce={resolvedNonce} />;
}
