import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/core/theme';
import { StoreCard } from '@/features/stores/components/StoreCard';
import { StoreControlsBar } from '@/features/stores/components/StoreControlsBar';
import { StoreFilterChips } from '@/features/stores/components/StoreFilterChips';
import { StoreFilterModal } from '@/features/stores/components/StoreFilterModal';
import { StoreSortModal } from '@/features/stores/components/StoreSortModal';
import { useStoresData } from '@/features/stores/hooks/useStoresData';
import { LocalStore } from '@/features/stores/types/stores.types';
import { AppHeader } from '@/shared/components/AppHeader';
import { AppLocationBar } from '@/shared/components/AppLocationBar';
import { AppSearchBar } from '@/shared/components/AppSearchBar';
import { LanguageSelectionModal } from '@/shared/components/LanguageSelectionModal';
import { ServiceHighlightsStrip } from '@/shared/components/ServiceHighlightsStrip';
import { TownSelectionModal } from '@/shared/components/TownSelectionModal';

interface StoresScreenProps {
  categoryParam?: string;
  filterNonce?: string;
}

export function StoresScreen({ categoryParam, filterNonce }: StoresScreenProps = {}) {
  const router = useRouter();
  const {
    selectedTown,
    language,
    copy,
    cartCount,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    handleSelectCategory,
    sortBy,
    setSortBy,
    filters,
    setFilters,
    activeFilterCount,
    toggleQuickFilter,
    favoriteStoreIds,
    toggleFavoriteStore,
    resetAllFilters,
    stores,
    serviceHighlights,
    isTownModalVisible,
    setIsTownModalVisible,
    isLanguageModalVisible,
    setIsLanguageModalVisible,
    isSortModalVisible,
    setIsSortModalVisible,
    isFilterModalVisible,
    setIsFilterModalVisible,
    hasUnreadNotifications,
    handleSelectTown,
    handleSelectLanguage,
    handleNotificationsPress,
    handleVoiceSearchPress,
  } = useStoresData({ categoryParam, filterNonce });

  const handleOpenStore = (store: LocalStore) => {
    router.push({
      pathname: '/store/[id]',
      params: { id: store.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AppHeader
        cartCount={cartCount}
        hasUnreadNotifications={hasUnreadNotifications}
        language={language}
        languageLabel={copy.languageLabel}
        tagline={copy.tagline}
        onLanguagePress={() => setIsLanguageModalVisible(true)}
        onNotificationsPress={handleNotificationsPress}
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
          onChangeText={setSearchQuery}
          onVoicePress={handleVoiceSearchPress}
          placeholder={
            language === 'hi'
              ? 'स्टोर, किराना, सब्ज़ी, डेयरी खोजें...'
              : 'Search stores, kirana, sabzi, dairy...'
          }
          language={language}
        />
      </AppHeader>

      <StoreFilterChips
        selectedCategory={selectedCategory}
        filters={filters}
        onSelectCategory={handleSelectCategory}
        onToggleQuickFilter={toggleQuickFilter}
      />

      <StoreControlsBar
        title={language === 'hi' ? 'आपके पास के स्टोर' : 'Stores Near You'}
        sortBy={sortBy}
        activeFilterCount={activeFilterCount}
        onSortPress={() => setIsSortModalVisible(true)}
        onFilterPress={() => setIsFilterModalVisible(true)}
      />

      <FlatList
        data={stores}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <StoreCard
            store={item}
            isFavorite={favoriteStoreIds.includes(item.id)}
            onToggleFavorite={toggleFavoriteStore}
            onPress={handleOpenStore}
          />
        )}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListFooterComponent={
          stores.length > 0 ? (
            <View style={styles.footerWrap}>
              <ServiceHighlightsStrip
                items={serviceHighlights}
                language={language}
                horizontalInset={0}
              />
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Ionicons
              name="storefront-outline"
              size={34}
              color={theme.colors.primary}
            />
            <Text style={styles.emptyTitle}>No matching local stores</Text>
            <Text style={styles.emptySubtitle}>
              Try clearing your filters or searching another store name.
            </Text>
            <Pressable onPress={resetAllFilters} style={styles.resetButton}>
              <Text style={styles.resetButtonText}>Reset Filters</Text>
            </Pressable>
          </View>
        }
      />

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

      <StoreSortModal
        visible={isSortModalVisible}
        selectedSort={sortBy}
        onSelectSort={setSortBy}
        onClose={() => setIsSortModalVisible(false)}
      />

      <StoreFilterModal
        visible={isFilterModalVisible}
        filters={filters}
        onChangeFilters={setFilters}
        onReset={resetAllFilters}
        onClose={() => setIsFilterModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  list: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContent: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
    gap: 10,
  },
  footerWrap: {
    marginTop: 6,
  },
  emptyCard: {
    marginTop: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: theme.typography.sizes.md,
  },
  emptySubtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: theme.typography.sizes.sm,
    textAlign: 'center',
  },
  resetButton: {
    marginTop: 6,
    backgroundColor: theme.colors.primary,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },
  resetButtonText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
});
