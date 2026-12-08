import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { DeliveryPartnerCard } from '@/features/orders/components/DeliveryPartnerCard';
import { DeliveryStatusHero } from '@/features/orders/components/DeliveryStatusHero';
import { OrderConfirmationCard } from '@/features/orders/components/OrderConfirmationCard';
import { OrderDetailsModal } from '@/features/orders/components/OrderDetailsModal';
import { OrderTimelineCard } from '@/features/orders/components/OrderTimelineCard';
import { OrderTrackingSummaryCard } from '@/features/orders/components/OrderTrackingSummaryCard';
import { useOrderTracking } from '@/features/orders/hooks/useOrderTracking';
import { PageHeader } from '@/shared/components/PageHeader';

interface OrderTrackingScreenProps {
  orderId: string;
}

export function OrderTrackingScreen({ orderId }: OrderTrackingScreenProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'ios' ? 14 : 12);

  const {
    order,
    currentStatus,
    currentStepIndex,
    statusDisplay,
    etaText,
    isPartnerAssigned,
    totalItemCount,
    timelineSteps,
    isDetailsModalVisible,
    setIsDetailsModalVisible,
    handleCallPartner,
    handleSupportPress,
    handleCycleStatus,
  } = useOrderTracking(orderId);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/orders');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <PageHeader
        title="Order Tracking"
        subtitle={`Order #${order.id}`}
        iconName="bicycle-outline"
        onBackPress={handleBack}
      />

      <View style={styles.sheet}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: bottomPadding + 10 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <OrderConfirmationCard
            title={statusDisplay.confirmationTitle}
            orderId={order.id}
            totalAmount={order.totalAmount}
            itemCount={totalItemCount}
          />

          <DeliveryStatusHero
            status={currentStatus}
            headline={statusDisplay.heroHeadline}
            subtitle={statusDisplay.heroSubtitle}
            etaText={etaText}
          />

          <OrderTimelineCard
            steps={timelineSteps}
            currentStepIndex={currentStepIndex}
            currentStatus={currentStatus}
            timestamps={order.stepTimestamps}
            etaText={etaText}
          />

          <DeliveryPartnerCard
            partner={order.deliveryPartner}
            isAssigned={isPartnerAssigned}
            onCallPress={handleCallPartner}
            onSupportPress={handleSupportPress}
          />

          <OrderTrackingSummaryCard
            items={order.items}
            storeName={order.storeName}
            storeTown={order.storeTown}
            onViewDetailsPress={() => setIsDetailsModalVisible(true)}
            onStorePress={() =>
              router.push({ pathname: '/store/[id]', params: { id: order.storeId } })
            }
          />

          <Pressable onPress={handleCycleStatus} style={styles.demoStatusBtn}>
            <Ionicons name="sync-outline" size={14} color={theme.colors.primary} />
            <Text style={styles.demoStatusText}>
              Preview Next Status ({statusDisplay.heroHeadline})
            </Text>
          </Pressable>
        </ScrollView>
      </View>

      <OrderDetailsModal
        visible={isDetailsModalVisible}
        order={order}
        onClose={() => setIsDetailsModalVisible(false)}
      />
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.md,
    gap: 12,
  },
  demoStatusBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    alignSelf: 'center',
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginTop: 2,
  },
  demoStatusText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
});
