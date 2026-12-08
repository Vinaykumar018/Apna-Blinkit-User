import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { AppLanguage } from '@/store';

const HERO_BASKET_IMG = require('@/assets/images/home/hero-basket.jpg');

interface EmptySearchViewProps {
  language?: AppLanguage;
  recentSearches: string[];
  onSelectQuery: (term: string) => void;
  onClearRecent: () => void;
}

export function EmptySearchView({
  language = 'en',
  recentSearches,
  onSelectQuery,
  onClearRecent,
}: EmptySearchViewProps) {
  const isHindi = language === 'hi';

  return (
    <View style={styles.container}>
      {recentSearches.length > 0 ? (
        <View style={styles.recentSection}>
          <View style={styles.recentHeader}>
            <View style={styles.recentTitleRow}>
              <Ionicons name="time-outline" size={18} color={theme.colors.primary} />
              <Text
                style={[
                  styles.sectionTitle,
                  isHindi && { fontFamily: theme.typography.fonts.hindiBold },
                ]}
              >
                {isHindi ? 'हाल की खोज' : 'Recent Searches'}
              </Text>
            </View>

            <Pressable onPress={onClearRecent} hitSlop={8}>
              <Text
                style={[
                  styles.clearAllText,
                  isHindi && { fontFamily: theme.typography.fonts.hindiMedium },
                ]}
              >
                {isHindi ? 'सभी हटाएं' : 'Clear All'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.recentList}>
            {recentSearches.map((term) => (
              <Pressable
                key={term}
                onPress={() => onSelectQuery(term)}
                style={({ pressed }) => [
                  styles.recentRow,
                  pressed && styles.recentRowPressed,
                ]}
              >
                <View style={styles.recentLeft}>
                  <Ionicons name="time-outline" size={17} color={theme.colors.textMuted} />
                  <Text style={styles.recentText} numberOfLines={1}>
                    {term}
                  </Text>
                </View>

                <Ionicons
                  name="arrow-up-outline"
                  size={16}
                  color={theme.colors.textMuted}
                  style={styles.diagonalArrow}
                />
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}

      <View style={styles.discoverySection}>
        <View style={styles.discoveryHeader}>
          <Ionicons name="search" size={18} color={theme.colors.primary} />
          <View style={styles.discoveryTextCol}>
            <Text
              style={[
                styles.sectionTitle,
                isHindi && { fontFamily: theme.typography.fonts.hindiBold },
              ]}
            >
              {isHindi
                ? 'स्थानीय स्टोर से खोजें और मंगवाएं'
                : 'Search & Get from Local Stores'}
            </Text>
            <Text
              style={[
                styles.discoverySubtitle,
                isHindi && { fontFamily: theme.typography.fonts.hindiRegular },
              ]}
            >
              {isHindi
                ? 'पास के किराना, सब्ज़ी और डेयरी स्टोर से उत्पाद खोजें।'
                : 'Find products from nearby kirana, sabzi and dairy stores.'}
            </Text>
          </View>
        </View>

        <View style={styles.illustrationWrap}>
          <View style={styles.illustrationBackdrop}>
            <Image
              source={HERO_BASKET_IMG}
              style={styles.illustrationImage}
              contentFit="cover"
              transition={200}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

export function SearchLoadingView() {
  return (
    <View style={styles.stateCard}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      <Text style={styles.stateTitle}>Searching nearby stores...</Text>
      <Text style={styles.stateSubtitle}>Checking prices and live availability</Text>
    </View>
  );
}

interface NoSearchResultsViewProps {
  query: string;
  onReset: () => void;
}

export function NoSearchResultsView({ query, onReset }: NoSearchResultsViewProps) {
  return (
    <View style={styles.stateCard}>
      <View style={styles.iconCircle}>
        <Ionicons name="basket-outline" size={28} color={theme.colors.primary} />
      </View>
      <Text style={styles.stateTitle}>
        {query.trim() ? `No results for "${query.trim()}"` : 'No matching products'}
      </Text>
      <Text style={styles.stateSubtitle}>
        Try searching for items like aloo, atta, milk, dal, rice, or clear filters.
      </Text>
      <Pressable onPress={onReset} style={styles.resetButton}>
        <Text style={styles.resetText}>Clear Search & Filters</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: 4,
    paddingBottom: theme.spacing.lg,
    gap: 20,
  },
  recentSection: {
    gap: 10,
  },
  recentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recentTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15.5,
  },
  clearAllText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
  recentList: {
    gap: 8,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.radius.md,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  recentRowPressed: {
    opacity: 0.85,
  },
  recentLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minWidth: 0,
  },
  recentText: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 13.5,
  },
  diagonalArrow: {
    transform: [{ rotate: '-45deg' }],
  },
  discoverySection: {
    gap: 14,
  },
  discoveryHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  discoveryTextCol: {
    flex: 1,
    gap: 2,
  },
  discoverySubtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12.5,
    lineHeight: 17,
  },
  illustrationWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  illustrationBackdrop: {
    width: 240,
    height: 164,
    borderRadius: 120,
    backgroundColor: theme.colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  illustrationImage: {
    width: 210,
    height: 164,
  },
  stateCard: {
    marginHorizontal: theme.spacing.md,
    marginTop: 12,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.08)',
    padding: theme.spacing.lg,
    alignItems: 'center',
    gap: 8,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  stateTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16,
    textAlign: 'center',
  },
  stateSubtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  resetButton: {
    marginTop: 6,
    backgroundColor: theme.colors.primary,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },
  resetText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
});
