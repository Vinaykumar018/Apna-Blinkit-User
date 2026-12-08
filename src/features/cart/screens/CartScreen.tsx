import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { CartItemCard } from '@/features/cart/components/CartItemCard';
import { CartPriceDetails } from '@/features/cart/components/CartPriceDetails';
import { CartStoreCard } from '@/features/cart/components/CartStoreCard';
import { ClearCartModal } from '@/features/cart/components/ClearCartModal';
import { EmptyCartView } from '@/features/cart/components/EmptyCartView';
import { useCartData } from '@/features/cart/hooks/useCartData';
import { CartLineItem } from '@/features/cart/types/cart.types';
import { PageHeader } from '@/shared/components/PageHeader';

export function CartScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'ios' ? 14 : 12);

  const {
    items,
    store,
    pricing,
    appliedPromoCode,
    isClearModalVisible,
    setIsClearModalVisible,
    handleIncrement,
    handleDecrement,
    handleRemoveItem,
    handleConfirmClearCart,
    handleTogglePromo,
    handlePackagingInfoPress,
    handleDeliveryInfoPress,
  } = useCartData();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/' as Href);
    }
  };

  const handleOpenItem = (item: CartLineItem) => {
    if (item.catalogueProductId) {
      router.push({
        pathname: '/product/[id]',
        params: { id: item.catalogueProductId, storeId: item.storeId },
      });
      return;
    }
    router.push({
      pathname: '/store/[id]',
      params: { id: item.storeId },
    });
  };

  const handleProceedToCheckout = () => {
    if (!store) return;
    if (!store.isOpen) {
      Alert.alert(
        'Store Closed',
        `${store.name} is currently closed and cannot accept checkout orders right now.`
      );
      return;
    }
    router.push('/checkout');
  };

  const isStoreClosed = Boolean(store && !store.isOpen);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <PageHeader
        title="My Cart"
        subtitle="Review your items before checkout"
        iconName="cart-outline"
        onBackPress={handleBack}
      />

      <View style={styles.sheet}>
        {items.length === 0 ? (
          <EmptyCartView onContinueShopping={() => router.replace('/(tabs)/stores')} />
        ) : (
          <>
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              {store ? (
                <CartStoreCard
                  store={store}
                  onPress={() =>
                    router.push({ pathname: '/store/[id]', params: { id: store.id } })
                  }
                />
              ) : null}

              <View style={styles.singleStoreBanner}>
                <Ionicons
                  name="information-circle-outline"
                  size={18}
                  color={theme.colors.primary}
                />
                <Text style={styles.singleStoreText}>
                  You are shopping from a single store.
                </Text>
              </View>

              {isStoreClosed ? (
                <View style={styles.closedBanner}>
                  <Ionicons name="alert-circle" size={17} color={theme.colors.error} />
                  <Text style={styles.closedBannerText}>
                    {store?.name} is currently closed. Checkout is paused until it reopens.
                  </Text>
                </View>
              ) : null}

              <View style={styles.itemsHeaderRow}>
                <Text style={styles.itemsHeading}>
                  Cart Items ({pricing.distinctCount})
                </Text>

                <Pressable
                  onPress={() => setIsClearModalVisible(true)}
                  style={styles.clearBtn}
                  hitSlop={6}
                >
                  <Ionicons name="trash-outline" size={14} color={theme.colors.error} />
                  <Text style={styles.clearBtnText}>Clear Cart</Text>
                </Pressable>
              </View>

              <View style={styles.itemsList}>
                {items.map((item) => (
                  <CartItemCard
                    key={item.id}
                    item={item}
                    onPress={() => handleOpenItem(item)}
                    onIncrement={() => handleIncrement(item.id)}
                    onDecrement={() => handleDecrement(item.id)}
                    onRemove={() => handleRemoveItem(item.id)}
                  />
                ))}
              </View>

              <CartPriceDetails
                pricing={pricing}
                appliedPromoCode={appliedPromoCode}
                onTogglePromo={handleTogglePromo}
                onPackagingInfoPress={handlePackagingInfoPress}
                onDeliveryInfoPress={handleDeliveryInfoPress}
              />
            </ScrollView>

            <View style={[styles.footer, { paddingBottom: bottomPadding }]}>
              <Pressable
                onPress={handleProceedToCheckout}
                disabled={isStoreClosed}
                style={[styles.checkoutBtn, isStoreClosed && styles.checkoutBtnDisabled]}
              >
                <Text
                  style={[
                    styles.checkoutText,
                    isStoreClosed && styles.checkoutTextDisabled,
                  ]}
                >
                  {isStoreClosed ? 'Store Currently Closed' : 'Proceed to Checkout'}
                </Text>
                {!isStoreClosed ? (
                  <Ionicons name="arrow-forward" size={18} color={theme.colors.surface} />
                ) : null}
              </Pressable>
            </View>
          </>
        )}
      </View>

      <ClearCartModal
        visible={isClearModalVisible}
        storeName={store?.name}
        onCancel={() => setIsClearModalVisible(false)}
        onConfirm={handleConfirmClearCart}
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
  singleStoreBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#EFEAFA',
    borderRadius: theme.radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  singleStoreText: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12.5,
  },
  closedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: theme.radius.md,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  closedBannerText: {
    flex: 1,
    color: theme.colors.error,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12,
  },
  itemsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  itemsHeading: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16,
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 18,
    paddingHorizontal: 11,
    paddingVertical: 5.5,
  },
  clearBtnText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
  itemsList: {
    gap: 10,
  },
  footer: {
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    paddingTop: 10,
  },
  checkoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: theme.colors.accent,
    borderRadius: 28,
    paddingVertical: 14,
  },
  checkoutBtnDisabled: {
    backgroundColor: theme.colors.border,
  },
  checkoutText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16,
  },
  checkoutTextDisabled: {
    color: theme.colors.textMuted,
  },
});
