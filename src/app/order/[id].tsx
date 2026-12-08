import { useLocalSearchParams } from 'expo-router';

import { OrderTrackingScreen } from '@/features/orders/screens/OrderTrackingScreen';

export default function OrderTrackingRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const orderId = Array.isArray(id) ? id[0] : (id ?? '');

  return <OrderTrackingScreen orderId={orderId} />;
}
