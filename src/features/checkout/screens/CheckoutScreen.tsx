import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';
import { EmptyCartView } from '@/features/cart/components/EmptyCartView';
import { AddressSelectionModal } from '@/features/checkout/components/AddressSelectionModal';
import { DeliveryAddressCard } from '@/features/checkout/components/DeliveryAddressCard';
import { DeliverySlotCard } from '@/features/checkout/components/DeliverySlotCard';
import { OrderSuccessModal } from '@/features/checkout/components/OrderSuccessModal';
import { OrderSummaryCard } from '@/features/checkout/components/OrderSummaryCard';
import { PaymentMethodSelector } from '@/features/checkout/components/PaymentMethodSelector';
import { useCheckoutData } from '@/features/checkout/hooks/useCheckoutData';
import { PageHeader } from '@/shared/components/PageHeader';

export function CheckoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'ios' ? 14 : 12);

  const {
    items,
    store,
    pricing,
    appliedPromoCode,
    addresses,
    selectedAddress,
    isAddressModalVisible,
    setIsAddressModalVisible,
    handleSelectAddress,
    handleAddAddress,
    deliveryMode,
    setDeliveryMode,
    selectedScheduledSlot,
    setSelectedScheduledSlot,
    selectedPaymentId,
    selectedPaymentOption,
    handleSelectPayment,
    validationError,
    confirmedOrder,
    clearConfirmedOrder,
    handlePlaceOrder,
    handlePackagingInfoPress,
    handleDeliveryInfoPress,
  } = useCheckoutData();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/cart');
    }
  };

  const isStoreClosed = Boolean(store && !store.isOpen);
  const isCashOnDelivery = Boolean(selectedPaymentOption?.isCashOnDelivery);
  const ctaLabel = isStoreClosed
    ? 'Store Currently Closed'
    : isCashOnDelivery
      ? `Place Order • ${formatPrice(pricing.totalAmount)}`
      : `Pay ${formatPrice(pricing.totalAmount)}`;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <PageHeader
        title="Checkout"
        subtitle="Confirm address & payment method"
        iconName="shield-checkmark-outline"
        onBackPress={handleBack}
      />

      <View style={styles.sheet}>
        {items.length === 0 && !confirmedOrder ? (
          <EmptyCartView onContinueShopping={() => router.replace('/(tabs)/stores')} />
        ) : (
          <>
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              <DeliveryAddressCard
                address={selectedAddress}
                onChangePress={() => setIsAddressModalVisible(true)}
              />

              <DeliverySlotCard
                mode={deliveryMode}
                selectedSlot={selectedScheduledSlot}
                onSelectMode={setDeliveryMode}
                onSelectSlot={setSelectedScheduledSlot}
              />

              <OrderSummaryCard
                store={store}
                items={items}
                pricing={pricing}
                appliedPromoCode={appliedPromoCode}
                onPackagingInfoPress={handlePackagingInfoPress}
                onDeliveryInfoPress={handleDeliveryInfoPress}
              />

              <PaymentMethodSelector
                selectedId={selectedPaymentId}
                onSelect={handleSelectPayment}
              />

              {validationError ? (
                <View style={styles.errorBanner}>
                  <Ionicons name="alert-circle" size={16} color={theme.colors.error} />
                  <Text style={styles.errorText}>{validationError}</Text>
                </View>
              ) : null}
            </ScrollView>

            <View style={[styles.footer, { paddingBottom: bottomPadding }]}>
              <Pressable
                onPress={handlePlaceOrder}
                disabled={isStoreClosed}
                style={[styles.payBtn, isStoreClosed && styles.payBtnDisabled]}
              >
                {!isStoreClosed ? (
                  <Ionicons
                    name={
                      isCashOnDelivery
                        ? 'checkmark-circle-outline'
                        : 'lock-closed-outline'
                    }
                    size={18}
                    color={theme.colors.surface}
                  />
                ) : null}
                <Text
                  style={[
                    styles.payBtnText,
                    isStoreClosed && styles.payBtnTextDisabled,
                  ]}
                >
                  {ctaLabel}
                </Text>
              </Pressable>
            </View>
          </>
        )}
      </View>

      <AddressSelectionModal
        visible={isAddressModalVisible}
        addresses={addresses}
        selectedAddressId={selectedAddress?.id ?? null}
        onSelectAddress={handleSelectAddress}
        onAddAddress={handleAddAddress}
        onClose={() => setIsAddressModalVisible(false)}
      />

      <OrderSuccessModal
        order={confirmedOrder}
        onViewOrders={() => {
          clearConfirmedOrder();
          router.replace('/(tabs)/orders');
        }}
        onContinueShopping={() => {
          clearConfirmedOrder();
          router.replace('/' as Href);
        }}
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
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
    gap: 12,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: theme.radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  errorText: {
    flex: 1,
    color: theme.colors.error,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12.5,
  },
  footer: {
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    paddingTop: 10,
  },
  payBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: theme.colors.accent,
    borderRadius: 28,
    paddingVertical: 14,
  },
  payBtnDisabled: {
    backgroundColor: theme.colors.border,
  },
  payBtnText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16.5,
  },
  payBtnTextDisabled: {
    color: theme.colors.textMuted,
  },
});
