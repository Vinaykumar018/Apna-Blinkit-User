import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { ProductSpecRow } from '@/features/products/types/product.types';

interface ProductInfoAccordionProps {
  specifications: ProductSpecRow[];
  initiallyExpanded?: boolean;
}

export function ProductInfoAccordion({
  specifications,
  initiallyExpanded = true,
}: ProductInfoAccordionProps) {
  const [isExpanded, setIsExpanded] = useState(initiallyExpanded);

  return (
    <View style={styles.card}>
      <Pressable
        onPress={() => setIsExpanded((prev) => !prev)}
        style={styles.header}
        accessibilityRole="button"
        accessibilityState={{ expanded: isExpanded }}
      >
        <View style={styles.titleRow}>
          <Ionicons
            name="information-circle-outline"
            size={18}
            color={theme.colors.primary}
          />
          <Text style={styles.title}>Product Information</Text>
        </View>

        <Ionicons
          name={isExpanded ? 'chevron-up' : 'chevron-down'}
          size={18}
          color={theme.colors.text}
        />
      </Pressable>

      {isExpanded ? (
        <View style={styles.rowsWrap}>
          {specifications.map((spec, index) => (
            <View
              key={spec.label}
              style={[
                styles.specRow,
                index === specifications.length - 1 && styles.specRowLast,
              ]}
            >
              <Text style={styles.specLabel}>{spec.label}</Text>
              <Text style={styles.specValue}>{spec.value}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md + 2,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14.5,
  },
  rowsWrap: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingHorizontal: 14,
  },
  specRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8.5,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 12,
  },
  specRowLast: {
    borderBottomWidth: 0,
  },
  specLabel: {
    flex: 1,
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12.5,
  },
  specValue: {
    flex: 1.15,
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12.5,
  },
});
