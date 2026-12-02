import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { APP_CONFIG } from '@/core/constants/appConstants';
import { theme } from '@/core/theme';
import { CategorySection } from '@/features/home/components/CategorySection';
import { HeroBanner } from '@/features/home/components/HeroBanner';
import { HomeHeader } from '@/features/home/components/HomeHeader';
import { NearbyStores } from '@/features/home/components/NearbyStores';
import { OffersSection } from '@/features/home/components/OffersSection';
import { PopularProducts } from '@/features/home/components/PopularProducts';
import { SearchBar } from '@/features/home/components/SearchBar';
import {
  DAILY_OFFERS,
  HERO_BANNERS,
  HOME_CATEGORIES,
  NEARBY_STORES,
  POPULAR_PRODUCTS,
} from '@/features/home/data/homeMockData';
import { decrementCartItem, incrementCartItem, setSelectedTown } from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function HomeScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const selectedTown = useAppSelector((state) => state.app.selectedTown);
  const cartQuantities = useAppSelector((state) => state.app.cartQuantities);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [isTownModalVisible, setIsTownModalVisible] = useState(false);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return POPULAR_PRODUCTS.filter((product) => {
      const matchesCategory =
        !selectedCategoryId || product.categoryId === selectedCategoryId;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.storeName.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategoryId]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <HomeHeader
        selectedTown={selectedTown}
        onLocationPress={() => setIsTownModalVisible(true)}
        onProfilePress={() => router.push('/profile')}
      />
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <HeroBanner
          banners={HERO_BANNERS}
          onShopNowPress={() => setSelectedCategoryId(null)}
          onExploreStoresPress={() => router.push('/categories')}
        />

        <CategorySection
          categories={HOME_CATEGORIES}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={setSelectedCategoryId}
          onViewAllPress={() => router.push('/categories')}
        />

        <NearbyStores town={selectedTown} stores={NEARBY_STORES} />

        <PopularProducts
          products={filteredProducts}
          cartQuantities={cartQuantities}
          onIncrement={(id) => dispatch(incrementCartItem(id))}
          onDecrement={(id) => dispatch(decrementCartItem(id))}
        />

        <OffersSection offers={DAILY_OFFERS} />
      </ScrollView>

      <Modal
        visible={isTownModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsTownModalVisible(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setIsTownModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Select Delivery Location</Text>
            <Text style={styles.modalSubtitle}>
              Currently serving trusted local stores in:
            </Text>

            {APP_CONFIG.serviceableTowns.map((town) => {
              const isSelected = town === selectedTown;
              return (
                <Pressable
                  key={town}
                  onPress={() => {
                    dispatch(setSelectedTown(town));
                    setIsTownModalVisible(false);
                  }}
                  style={[styles.townOption, isSelected && styles.townOptionActive]}
                >
                  <Text
                    style={[
                      styles.townOptionText,
                      isSelected && styles.townOptionTextActive,
                    ]}
                  >
                    {town}, Uttar Pradesh
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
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
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  modalCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  modalTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: theme.typography.sizes.lg,
  },
  modalSubtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: theme.typography.sizes.sm,
    marginBottom: theme.spacing.xs,
  },
  townOption: {
    padding: 14,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  townOptionActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  townOptionText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: theme.typography.sizes.sm,
  },
  townOptionTextActive: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
  },
});
