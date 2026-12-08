import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { EmptyOrdersView } from '@/features/orders/components/EmptyOrdersView';
import { OrderDetailsModal } from '@/features/orders/components/OrderDetailsModal';
import { OrderFilterTabs } from '@/features/orders/components/OrderFilterTabs';
import { OrderHistoryCard } from '@/features/orders/components/OrderHistoryCard';
import { useOrdersHistory } from '@/features/orders/hooks/useOrdersHistory';
import { PageHeader } from '@/shared/components/PageHeader';
import { useAppSelector } from '@/store/hooks';

export function OrdersScreen() {
  const router = useRouter();
  const language = useAppSelector((state) => state.app.language);
  const isHindi = language === 'hi';

  const {
    activeTab,
    setActiveTab,
    ongoingCount,
    filteredOrders,
    selectedOrderForDetails,
    setSelectedOrderForDetails,
    handleReorder,
    handleContactSupport,
  } = useOrdersHistory();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <PageHeader
        title={isHindi ? 'मेरे ऑर्डर' : 'My Orders'}
        subtitle={
          isHindi
            ? 'अपने ऑर्डर ट्रैक और मैनेज करें'
            : 'Track and manage your orders'
        }
        iconName="cube-outline"
        showNotifications
        showCart
        language={language}
      />

      <View style={styles.sheet}>
        <View style={styles.tabsSpacer}>
          <OrderFilterTabs
            activeTab={activeTab}
            ongoingCount={ongoingCount}
            language={language}
            onSelectTab={setActiveTab}
          />
        </View>

        <FlatList
          data={filteredOrders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <OrderHistoryCard
              order={item}
              language={language}
              onViewDetails={() => setSelectedOrderForDetails(item)}
              onTrackOrder={() =>
                router.push({ pathname: '/order/[id]', params: { id: item.id } })
              }
              onReorder={() => handleReorder(item, () => router.push('/cart'))}
              onContactSupport={() => handleContactSupport(item)}
            />
          )}
          ListEmptyComponent={
            <EmptyOrdersView
              activeTab={activeTab}
              onShowAllPress={() => setActiveTab('all')}
              onBrowseStoresPress={() => router.replace('/(tabs)/stores')}
            />
          }
        />
      </View>

      {selectedOrderForDetails ? (
        <OrderDetailsModal
          visible
          order={selectedOrderForDetails}
          onClose={() => setSelectedOrderForDetails(null)}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  sheet: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  tabsSpacer: {
    paddingTop: 10,
  },
  listContent: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: 2,
    paddingBottom: theme.spacing.lg,
    gap: 12,
  },
});
