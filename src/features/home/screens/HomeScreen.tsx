import { useRouter } from 'expo-router';
import { useRef } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { CategorySection } from '@/features/home/components/CategorySection';
import { HeroBanner } from '@/features/home/components/HeroBanner';
import { HomeHeader } from '@/features/home/components/HomeHeader';
import { LocationSelector } from '@/features/home/components/LocationSelector';
import { NearbyStores } from '@/features/home/components/NearbyStores';
import { OffersSection } from '@/features/home/components/OffersSection';
import { PopularProducts } from '@/features/home/components/PopularProducts';
import { SearchBar } from '@/features/home/components/SearchBar';
import { ServiceHighlights } from '@/features/home/components/ServiceHighlights';
import { useHomeData } from '@/features/home/hooks/useHomeData';
import { CategoryItem } from '@/features/home/types/home.types';
import { StoreCategoryFilter } from '@/features/stores/types/stores.types';
import { normalizeStoreCategoryFilter } from '@/features/stores/utils/storeCategoryFilter';
import { LanguageSelectionModal } from '@/shared/components/LanguageSelectionModal';
import { ProductCard } from '@/shared/components/ProductCard';
import { SectionHeader } from '@/shared/components/SectionHeader';
import { TownSelectionModal } from '@/shared/components/TownSelectionModal';

export function HomeScreen() {
  const router = useRouter();
  const filterNonceRef = useRef(0);
  const {
    selectedTown,
    language,
    copy,
    cartQuantities,
    cartCount,
    searchQuery,
    setSearchQuery,
    isSearching,
    isTownModalVisible,
    setIsTownModalVisible,
    isLanguageModalVisible,
    setIsLanguageModalVisible,
    hasUnreadNotifications,
    banners,
    categories,
    serviceHighlights,
    stores,
    products,
    searchProductResults,
    offers,
    handleSelectTown,
    handleSelectLanguage,
    handleIncrementProduct,
    handleDecrementProduct,
    handleAddSearchProduct,
    handleNotificationsPress,
    handleVoiceSearchPress,
    handleOfferPress,
  } = useHomeData();

  const navigateToStores = (category: StoreCategoryFilter = 'all') => {
    filterNonceRef.current += 1;
    router.push({
      pathname: '/stores',
      params: {
        category,
        filterNonce: String(filterNonceRef.current),
      },
    });
  };

  const handleSelectCategory = (category: CategoryItem) => {
    navigateToStores(normalizeStoreCategoryFilter(category.storeCategory ?? category.id));
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <HomeHeader
        cartCount={cartCount}
        hasUnreadNotifications={hasUnreadNotifications}
        language={language}
        languageLabel={copy.languageLabel}
        tagline={copy.tagline}
        onLanguagePress={() => setIsLanguageModalVisible(true)}
        onNotificationsPress={handleNotificationsPress}
        onCartPress={() => router.push('/cart')}
      >
        <LocationSelector
          selectedTown={selectedTown}
          deliveringToLabel={copy.deliveringTo}
          subtext={copy.deliverySubtext}
          language={language}
          onPress={() => setIsTownModalVisible(true)}
        />

        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onVoicePress={handleVoiceSearchPress}
          placeholder={copy.searchPlaceholder}
          language={language}
        />
      </HomeHeader>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {isSearching ? (
          <View style={styles.searchResultsSection}>
            <SectionHeader
              title={`${copy.searchResultsTitle} (${searchProductResults.length})`}
              actionLabel={copy.viewAll}
              onActionPress={() => router.push('/search')}
              iconName="search"
              iconColor={theme.colors.primary}
            />

            {searchProductResults.length === 0 ? (
              <View style={styles.emptySearchCard}>
                <Text style={styles.emptySearchText}>{copy.noMatchingProducts}</Text>
              </View>
            ) : (
              <View style={styles.searchResultsList}>
                {searchProductResults.map((item) => (
                  <ProductCard
                    key={item.id}
                    variant="search"
                    product={{
                      id: item.id,
                      name: item.name,
                      unit: item.weight,
                      price: item.price,
                      mrp: item.mrp,
                      discountLabel: item.discountLabel,
                      imageUrl: item.imageUrl,
                      inStock: item.inStock,
                    }}
                    quantity={cartQuantities[item.id] ?? 0}
                    storeIsOpen={item.storeIsOpen}
                    storeMeta={{
                      storeName: item.storeName,
                      rating: item.storeRating,
                      reviewCount: item.storeReviewCount,
                      distanceKm: item.storeDistanceKm,
                      availabilityLabel: item.availabilityLabel,
                      availabilityTone: item.availabilityTone,
                      onStorePress: () =>
                        router.push({
                          pathname: '/store/[id]',
                          params: { id: item.storeId },
                        }),
                    }}
                    onPress={() => {
                      if (item.catalogueProductId) {
                        router.push({
                          pathname: '/product/[id]',
                          params: {
                            id: item.catalogueProductId,
                            storeId: item.storeId,
                          },
                        });
                        return;
                      }
                      router.push({
                        pathname: '/store/[id]',
                        params: { id: item.storeId },
                      });
                    }}
                    onAddPress={() => handleAddSearchProduct(item)}
                    onDecrementPress={() => handleDecrementProduct(item.id)}
                  />
                ))}
              </View>
            )}
          </View>
        ) : (
          <HeroBanner
            banners={banners}
            language={language}
            onShopNowPress={() => navigateToStores('all')}
          />
        )}

        <CategorySection
          title={copy.shopByCategory}
          actionLabel={copy.viewAll}
          categories={categories}
          language={language}
          onSelectCategory={handleSelectCategory}
          onAllCategoriesPress={() => navigateToStores('all')}
        />

        <ServiceHighlights items={serviceHighlights} language={language} />

        <NearbyStores
          title={copy.nearbyLocalStores}
          actionLabel={copy.seeAll}
          openNowLabel={copy.openNow}
          closedLabel={copy.closed}
          shopNowLabel={copy.shopNow}
          emptyLabel={copy.noMatchingStores}
          stores={stores}
          language={language}
          onExploreStore={(store) =>
            router.push({ pathname: '/store/[id]', params: { id: store.id } })
          }
          onViewAllPress={() => navigateToStores('all')}
        />

        <OffersSection
          offers={offers}
          language={language}
          onOfferPress={(offer) => {
            if (offer.code) {
              handleOfferPress(offer);
              return;
            }
            navigateToStores('all');
          }}
        />

        <PopularProducts
          title={copy.popularProducts}
          actionLabel={copy.viewAll}
          emptyLabel={copy.noMatchingProducts}
          products={products}
          cartQuantities={cartQuantities}
          onIncrement={handleIncrementProduct}
          onDecrement={handleDecrementProduct}
          onViewAllPress={() => router.push('/search')}
        />
      </ScrollView>

      <TownSelectionModal
        visible={isTownModalVisible}
        selectedTown={selectedTown}
        onSelectTown={handleSelectTown}
        onClose={() => setIsTownModalVisible(false)}
      />

      <LanguageSelectionModal
        visible={isLanguageModalVisible}
        selectedLanguage={language}
        onSelect={handleSelectLanguage}
        onClose={() => setIsLanguageModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  scroll: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingTop: 12,
    paddingBottom: theme.spacing.lg,
    gap: 20,
  },
  searchResultsSection: {
    paddingHorizontal: theme.spacing.md,
  },
  searchResultsList: {
    gap: 10,
  },
  emptySearchCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md + 2,
    padding: theme.spacing.md,
    alignItems: 'center',
  },
  emptySearchText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.medium,
    fontSize: theme.typography.sizes.sm,
  },
});
