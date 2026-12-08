import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { AppLanguage } from '@/store';

export interface ServiceHighlightItem {
  id: string;
  label: string;
  iconName: keyof typeof Ionicons.glyphMap;
  iconColor: string;
}

export interface ServiceHighlightsStripProps {
  items: ServiceHighlightItem[];
  language: AppLanguage;
  horizontalInset?: number;
}

export function ServiceHighlightsStrip({
  items,
  language,
  horizontalInset = theme.spacing.md,
}: ServiceHighlightsStripProps) {
  const isHindi = language === 'hi';

  return (
    <View style={[styles.wrapper, { paddingHorizontal: horizontalInset }]}>
      <View style={styles.strip}>
        {items.map((item, index) => (
          <View key={item.id} style={styles.itemWrapper}>
            <View style={styles.item}>
              <View
                style={[
                  styles.iconCircle,
                  {
                    backgroundColor:
                      item.iconColor === theme.colors.primary
                        ? theme.colors.primaryLight
                        : theme.colors.accentLight,
                  },
                ]}
              >
                <Ionicons name={item.iconName} size={17} color={item.iconColor} />
              </View>
              <Text
                style={[
                  styles.label,
                  isHindi && { fontFamily: theme.typography.fonts.hindiMedium },
                ]}
                numberOfLines={2}
              >
                {item.label}
              </Text>
            </View>
            {index < items.length - 1 ? <View style={styles.divider} /> : null}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: theme.spacing.md,
  },
  strip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.radius.md + 2,
    paddingVertical: 10,
    paddingHorizontal: 8,
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  itemWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  item: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 4,
  },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flexShrink: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 10.5,
    lineHeight: 13.5,
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(109, 40, 217, 0.14)',
  },
});
