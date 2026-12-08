import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { ProductHighlight } from '@/features/products/types/product.types';

interface ProductHighlightsProps {
  highlights: ProductHighlight[];
  description: string;
}

export function ProductHighlights({
  highlights,
  description,
}: ProductHighlightsProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Highlights</Text>

      <View style={styles.highlightsRow}>
        {highlights.map((item, index) => (
          <View
            key={item.label}
            style={[
              styles.highlightItem,
              index < highlights.length - 1 && styles.highlightDivider,
            ]}
          >
            <Ionicons name={item.icon} size={22} color={item.color} />
            <Text style={styles.highlightLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.descriptionBox}>
        <Text style={styles.descriptionHeading}>Description</Text>
        <Text style={styles.descriptionText}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 10,
  },
  heading: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15.5,
  },
  highlightsRow: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md + 2,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  highlightItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 6,
  },
  highlightDivider: {
    borderRightWidth: 1,
    borderRightColor: theme.colors.border,
  },
  highlightLabel: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 11,
    lineHeight: 14,
    flexShrink: 1,
  },
  descriptionBox: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md + 2,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 14,
    gap: 5,
  },
  descriptionHeading: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13.5,
  },
  descriptionText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12.5,
    lineHeight: 18.5,
  },
});
