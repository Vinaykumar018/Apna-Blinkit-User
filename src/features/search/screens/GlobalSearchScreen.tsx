import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { SearchSortModal } from '@/features/search/components/SearchSortModal';
import {
  EmptySearchView,
  NoSearchResultsView,
  SearchLoadingView,
} from '@/features/search/components/SearchStateViews';
import { useGlobalSearch } from '@/features/search/hooks/useGlobalSearch';
import { SearchProductResult } from '@/features/search/types/search.types';
import { AppHeader } from '@/shared/components/AppHeader';
import { AppLocationBar } from '@/shared/components/AppLocationBar';
import { AppSearchBar } from '@/shared/components/AppSearchBar';
import { ProductCard } from '@/shared/components/ProductCard';
import { TownSelectionModal } from '@/shared/components/TownSelectionModal';

export function GlobalSearchScreen() {
  const router = useRouter();
  const {
    selectedTown,
    language,
    copy,
    searchQuery,
    handleSearchChange,
    handleSubmitSearch,
    recentSearches,
    handleSelectRecentSearch,
    handleClearRecentSearches,
    handleClearSearch,
    sortBy,
    setSortBy,
    isLoading,
    hasActiveSearch,
    results,
    cartQuantities,
    totalCartCount,
    isSortModalVisible,
    setIsSortModalVisible,
    isTownModalVisible,
    setIsTownModalVisible,
    handleSelectTown,
    handleVoiceSearchPress,
    handleAddProduct,
    handleDecrementProduct,
  } = useGlobalSearch();

  const handleOpenProduct = (item: SearchProductResult) => {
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

  const handleOpenStore = (storeId: string) => {
    router.push({
      pathname: '/store/[id]',
      params: { id: storeId },
    });
  };

  const trimmedQuery = searchQuery.trim();
  const resultsHeading = `Search Results for "${trimmedQuery}"`;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AppHeader
        cartCount={totalCartCount}
        language={language}
        languageLabel={copy.languageLabel}
        tagline={copy.tagline}
        onCartPress={() => router.push('/cart')}
      >
        <AppLocationBar
          selectedTown={selectedTown}
          deliveringToLabel={copy.deliveringTo}
          subtext={copy.deliverySubtext}
          language={language}
          onPress={() => setIsTownModalVisible(true)}
        />

        <AppSearchBar
          value={searchQuery}
          onChangeText={handleSearchChange}
          onSubmitEditing={handleSubmitSearch}
          onVoicePress={handleVoiceSearchPress}
          placeholder={
            language === 'hi'
              ? 'आलू, आटा, दूध, दाल खोजें...'
              : 'Search for aloo, atta, milk, dal...'
          }
          language={language}
        />
      </AppHeader>

      <View style={styles.contentArea}>
        {!hasActiveSearch ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <EmptySearchView
              language={language}
              recentSearches={recentSearches}
              onSelectQuery={handleSelectRecentSearch}
              onClearRecent={handleClearRecentSearches}
            />
          </ScrollView>
        ) : isLoading ? (
          <SearchLoadingView />
        ) : (
          <>
            <View style={styles.resultsHeaderRow}>
              <Text style={styles.resultsTitle} numberOfLines={1}>
                {resultsHeading}{' '}
                <Text style={styles.resultsCount}>({results.length})</Text>
              </Text>

              <Pressable
                onPress={() => setIsSortModalVisible(true)}
                style={[
                  styles.sortButton,
                  sortBy !== 'relevance' && styles.sortButtonActive,
                ]}
              >
                <Ionicons name="swap-vertical" size={14} color={theme.colors.primary} />
                <Text
                  style={[
                    styles.sortText,
                    sortBy !== 'relevance' && styles.sortTextActive,
                  ]}
                >
                  Sort
                </Text>
              </Pressable>
            </View>

            {results.length === 0 ? (
              <NoSearchResultsView query={searchQuery} onReset={handleClearSearch} />
            ) : (
              <FlatList
                data={results}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item }) => (
                  <ProductCard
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
                      onStorePress: () => handleOpenStore(item.storeId),
                    }}
                    onPress={() => handleOpenProduct(item)}
                    onAddPress={() => handleAddProduct(item)}
                    onDecrementPress={() => handleDecrementProduct(item.id)}
                  />
                )}
                ListFooterComponent={
                  <View style={styles.footerInfo}>
                    <Ionicons
                      name="storefront-outline"
                      size={15}
                      color={theme.colors.primary}
                    />
                    <Text style={styles.footerInfoText}>
                      Compare items across trusted local stores in {selectedTown}
                    </Text>
                  </View>
                }
              />
            )}
          </>
        )}
      </View>

      <TownSelectionModal
        visible={isTownModalVisible}
        selectedTown={selectedTown}
        onSelectTown={handleSelectTown}
        onClose={() => setIsTownModalVisible(false)}
      />

      <SearchSortModal
        visible={isSortModalVisible}
        selectedSort={sortBy}
        onSelectSort={setSortBy}
        onClose={() => setIsSortModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  contentArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: 10,
  },
  resultsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingBottom: 10,
    gap: theme.spacing.sm,
  },
  resultsTitle: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15.5,
  },
  resultsCount: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.medium,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.08)',
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  sortButtonActive: {
    backgroundColor: theme.colors.primaryLight,
    borderColor: theme.colors.primary,
  },
  sortText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12.5,
  },
  sortTextActive: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
  listContent: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
    gap: 10,
  },
  footerInfo: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
  },
  footerInfoText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
});
