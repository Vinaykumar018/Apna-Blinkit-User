import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { CatalogueCategoryChips } from '@/features/stores/components/CatalogueCategoryChips';
import { CatalogueSortModal } from '@/features/stores/components/CatalogueSortModal';
import { StickyCartBar } from '@/features/stores/components/StickyCartBar';
import { StoreHeroCard } from '@/features/stores/components/StoreHeroCard';
import { useStoreDetails } from '@/features/stores/hooks/useStoreDetails';
import { PageHeader } from '@/shared/components/PageHeader';
import { ProductCard } from '@/shared/components/ProductCard';
import { SearchInputBar } from '@/shared/components/SearchInputBar';

interface StoreCatalogueScreenProps {
  storeId: string;
}

export function StoreCatalogueScreen({ storeId }: StoreCatalogueScreenProps) {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const {
    store,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    productCategories,
    sortBy,
    setSortBy,
    isSortModalVisible,
    setIsSortModalVisible,
    isFavorite,
    handleToggleFavorite,
    favoriteProductIds,
    toggleFavoriteProduct,
    handleShareStore,
    products,
    cartQuantities,
    totalCartCount,
    cartSubtotal,
    handleAddProduct,
    handleDecrementProduct,
  } = useStoreDetails(storeId);

  const columns = width >= 900 ? 3 : width >= 350 ? 2 : 1;
  const gap = 10;
  const cardWidth = (width - theme.spacing.md * 2 - gap * (columns - 1)) / columns;

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/stores');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <PageHeader
        title="Store Details"
        subtitle={store?.name ?? 'Browse store products'}
        iconName="storefront-outline"
        onBackPress={handleBack}
        showCart
        rightActions={
          <View style={styles.headerAccessoryRow}>
            <Pressable
              onPress={handleToggleFavorite}
              hitSlop={8}
              accessibilityLabel="Toggle favourite store"
            >
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={21}
                color={isFavorite ? theme.colors.accent : theme.colors.surface}
              />
            </Pressable>
            <Pressable
              onPress={handleShareStore}
              hitSlop={8}
              accessibilityLabel="Share store"
            >
              <Ionicons
                name="share-social-outline"
                size={20}
                color={theme.colors.surface}
              />
            </Pressable>
          </View>
        }
      />

      <View style={styles.sheet}>
        {!store ? (
          <View style={styles.notFoundWrap}>
            <Ionicons name="storefront-outline" size={40} color={theme.colors.primary} />
            <Text style={styles.notFoundTitle}>Store not found</Text>
            <Pressable onPress={() => router.replace('/stores')} style={styles.backToStoresBtn}>
              <Text style={styles.backToStoresText}>Browse Local Stores</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <StoreHeroCard store={store} />

              <SearchInputBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder={`Search in ${store.name}...`}
              />

              <CatalogueCategoryChips
                categories={productCategories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />

              <View style={styles.sectionHeaderRow}>
                <View style={styles.sectionTitleGroup}>
                  <Ionicons name="bag-handle" size={18} color={theme.colors.accent} />
                  <Text style={styles.sectionTitle} numberOfLines={1}>
                    Products
                  </Text>
                </View>

                <Pressable
                  onPress={() => setIsSortModalVisible(true)}
                  style={styles.sortButton}
                  hitSlop={6}
                >
                  <Ionicons name="swap-vertical" size={15} color={theme.colors.primary} />
                  <Text style={styles.sortText}>Sort</Text>
                </Pressable>
              </View>

              {products.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Ionicons name="search-outline" size={28} color={theme.colors.primary} />
                  <Text style={styles.emptyText}>
                    No matching products in {store.name}.
                  </Text>
                  <Pressable
                    onPress={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    style={styles.resetBtn}
                  >
                    <Text style={styles.resetBtnText}>Show All Products</Text>
                  </Pressable>
                </View>
              ) : (
                <View style={[styles.grid, { gap }]}>
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      quantity={cartQuantities[product.id] ?? 0}
                      width={cardWidth}
                      storeIsOpen={store.isOpen}
                      isFavorite={favoriteProductIds.includes(product.id)}
                      onToggleFavorite={() => toggleFavoriteProduct(product.id)}
                      onPress={() =>
                        router.push({
                          pathname: '/product/[id]',
                          params: { id: product.id, storeId: store.id },
                        })
                      }
                      onAddPress={() => handleAddProduct(product)}
                      onDecrementPress={() => handleDecrementProduct(product.id)}
                    />
                  ))}
                </View>
              )}
            </ScrollView>

            <StickyCartBar
              itemCount={totalCartCount}
              subtotal={cartSubtotal}
              onViewCartPress={() => router.push('/cart')}
            />

            <CatalogueSortModal
              visible={isSortModalVisible}
              selectedSort={sortBy}
              onSelectSort={setSortBy}
              onClose={() => setIsSortModalVisible(false)}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  headerAccessoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sheet: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: theme.spacing.md - 2,
    paddingBottom: theme.spacing.lg,
    gap: 10,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    marginTop: 2,
    gap: theme.spacing.sm,
  },
  sectionTitleGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16.5,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  sortText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: theme.spacing.md,
  },
  emptyCard: {
    marginHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    alignItems: 'center',
    gap: 8,
  },
  emptyText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.medium,
    fontSize: theme.typography.sizes.sm,
    textAlign: 'center',
  },
  resetBtn: {
    marginTop: 4,
    backgroundColor: theme.colors.primary,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  resetBtnText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12.5,
  },
  notFoundWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    gap: 10,
  },
  notFoundTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: theme.typography.sizes.lg,
  },
  backToStoresBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  backToStoresText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
});
