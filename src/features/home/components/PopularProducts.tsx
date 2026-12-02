import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';
import { ProductItem } from '@/features/home/types/home.types';
import { SectionHeader } from '@/shared/components/SectionHeader';

interface PopularProductsProps {
  products: ProductItem[];
  cartQuantities: Record<string, number>;
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onViewAllPress?: () => void;
}

export function PopularProducts({
  products,
  cartQuantities,
  onIncrement,
  onDecrement,
  onViewAllPress,
}: PopularProductsProps) {
  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 4 : width >= 600 ? 3 : 2;
  const horizontalPadding = theme.spacing.md * 2;
  const gap = 12;
  const cardWidth = (width - horizontalPadding - gap * (columns - 1)) / columns;

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Popular Products"
        actionLabel="View All"
        onActionPress={onViewAllPress}
      />

      {products.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>No matching groceries found.</Text>
        </View>
      ) : (
        <View style={[styles.grid, { gap }]}>
          {products.map((product) => {
            const qty = cartQuantities[product.id] ?? 0;

            return (
              <View key={product.id} style={[styles.card, { width: cardWidth }]}>
                <View style={styles.imageBox}>
                  <Image
                    source={{ uri: product.imageUrl }}
                    style={styles.image}
                    contentFit="cover"
                    transition={200}
                  />
                  {product.discountLabel ? (
                    <View style={styles.discountBadge}>
                      <Text style={styles.discountText}>{product.discountLabel}</Text>
                    </View>
                  ) : null}
                </View>

                <View style={styles.body}>
                  <Text style={styles.name} numberOfLines={1}>
                    {product.name}
                  </Text>
                  <Text style={styles.unit}>{product.unit}</Text>

                  <View style={styles.priceRow}>
                    <Text style={styles.price}>{formatPrice(product.price)}</Text>
                    {product.mrp ? (
                      <Text style={styles.mrp}>{formatPrice(product.mrp)}</Text>
                    ) : null}
                  </View>

                  <View style={styles.storeTag}>
                    <Ionicons name="storefront-outline" size={11} color={theme.colors.primary} />
                    <Text style={styles.storeName} numberOfLines={1}>
                      {product.storeName}
                    </Text>
                  </View>

                  {qty === 0 ? (
                    <Pressable
                      onPress={() => onIncrement(product.id)}
                      style={styles.addButton}
                    >
                      <Text style={styles.addButtonText}>ADD +</Text>
                    </Pressable>
                  ) : (
                    <View style={styles.stepper}>
                      <Pressable
                        onPress={() => onDecrement(product.id)}
                        style={styles.stepperBtn}
                        hitSlop={6}
                      >
                        <Ionicons name="remove" size={16} color={theme.colors.surface} />
                      </Pressable>
                      <Text style={styles.stepperQty}>{qty}</Text>
                      <Pressable
                        onPress={() => onIncrement(product.id)}
                        style={styles.stepperBtn}
                        hitSlop={6}
                      >
                        <Ionicons name="add" size={16} color={theme.colors.surface} />
                      </Pressable>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: theme.spacing.md,
    marginTop: theme.spacing.xs,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  emptyCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    alignItems: 'center',
  },
  emptyText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.medium,
    fontSize: theme.typography.sizes.sm,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md + 2,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  imageBox: {
    height: 110,
    backgroundColor: theme.colors.background,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: theme.colors.accent,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  discountText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 10,
  },
  body: {
    padding: 10,
    gap: 4,
  },
  name: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 13,
  },
  unit: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 2,
  },
  price: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15,
  },
  mrp: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
    textDecorationLine: 'line-through',
  },
  storeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 2,
  },
  storeName: {
    flex: 1,
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 10,
  },
  addButton: {
    marginTop: 6,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    paddingVertical: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 12,
  },
  stepper: {
    marginTop: 6,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    paddingVertical: 5,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepperBtn: {
    padding: 2,
  },
  stepperQty: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13,
  },
});
