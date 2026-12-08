import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { OrderFilterTab } from '@/features/orders/types/order.types';
import { AppLanguage } from '@/store';

interface OrderFilterTabsProps {
  activeTab: OrderFilterTab;
  ongoingCount: number;
  language?: AppLanguage;
  onSelectTab: (tab: OrderFilterTab) => void;
}

export function OrderFilterTabs({
  activeTab,
  ongoingCount,
  language = 'en',
  onSelectTab,
}: OrderFilterTabsProps) {
  const isHindi = language === 'hi';

  const tabs: { id: OrderFilterTab; label: string }[] = isHindi
    ? [
        { id: 'all', label: 'सभी ऑर्डर' },
        {
          id: 'ongoing',
          label: ongoingCount > 0 ? `चल रहे (${ongoingCount})` : 'चल रहे',
        },
        { id: 'completed', label: 'पूरे हुए' },
        { id: 'cancelled', label: 'रद्द' },
      ]
    : [
        { id: 'all', label: 'All Orders' },
        {
          id: 'ongoing',
          label: ongoingCount > 0 ? `Ongoing (${ongoingCount})` : 'Ongoing',
        },
        { id: 'completed', label: 'Completed' },
        { id: 'cancelled', label: 'Cancelled' },
      ];

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <Pressable
            key={tab.id}
            onPress={() => onSelectTab(tab.id)}
            style={({ pressed }) => [
              styles.pill,
              isActive && styles.pillActive,
              pressed && styles.pillPressed,
            ]}
          >
            <Text
              style={[
                styles.pillText,
                isActive && styles.pillTextActive,
                isHindi && { fontFamily: theme.typography.fonts.hindiMedium },
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingTop: 4,
    paddingBottom: 12,
    gap: 8,
  },
  pill: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 8,
    minHeight: 34,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  pillActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  pillPressed: {
    opacity: 0.88,
  },
  pillText: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 12,
    lineHeight: 17,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  pillTextActive: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
  },
});
