import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';
import { ProductItem } from '@/features/home/types/home.types';
import { SectionHeader } from '@/shared/components/SectionHeader';

interface PopularProductsProps {
  title?: string;
  actionLabel?: string;
  emptyLabel?: string;
  products: ProductItem[];
  cartQuantities: Record<string, number>;
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onViewAllPress?: () => void;
}

export function PopularProducts({
  title = 'Popular Products',
  actionLabel = 'View All',
  emptyLabel = 'No matching groceries found.',
  products,
  cartQuantities,
  onIncrement,
  onDecrement,
  onViewAllPress,
}: PopularProductsProps) {
  return (
    <View style={styles.section}>
      <View style={styles.headerPadding}>
        <SectionHeader
          title={title}
          actionLabel={actionLabel}
          onActionPress={onViewAllPress}
          iconName="flash"
          iconColor={theme.colors.accent}
        />
      </View>

      {products.length === 0 ? (
        <View style={styles.emptyWrap}>
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>{emptyLabel}</Text>
          </View>
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {products.map((product) => {
            const qty = cartQuantities[product.id] ?? 0;

            return (
              <View key={product.id} style={styles.card}>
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

                  <View style={styles.vendorRow}>
                    <Ionicons
                      name="storefront-outline"
                      size={10}
                      color={theme.colors.primary}
                    />
                    <Text style={styles.vendorName} numberOfLines={1}>
                      {product.storeName}
                    </Text>
                  </View>

                  <View style={styles.priceRow}>
                    <Text style={styles.price}>{formatPrice(product.price)}</Text>
                    {product.mrp ? (
                      <Text style={styles.mrp}>{formatPrice(product.mrp)}</Text>
                    ) : null}
                  </View>

                  {qty === 0 ? (
                    <Pressable
                      onPress={() => onIncrement(product.id)}
                      style={styles.addButton}
                    >
                      <Text style={styles.addButtonText}>Add +</Text>
                    </Pressable>
                  ) : (
                    <View style={styles.stepper}>
                      <Pressable
                        onPress={() => onDecrement(product.id)}
                        style={styles.stepperBtn}
                        hitSlop={6}
                      >
                        <Ionicons name="remove" size={14} color={theme.colors.surface} />
                      </Pressable>
                      <Text style={styles.stepperQty}>{qty}</Text>
                      <Pressable
                        onPress={() => onIncrement(product.id)}
                        style={styles.stepperBtn}
                        hitSlop={6}
                      >
                        <Ionicons name="add" size={14} color={theme.colors.surface} />
                      </Pressable>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 2,
  },
  headerPadding: {
    paddingHorizontal: theme.spacing.md,
  },
  emptyWrap: {
    paddingHorizontal: theme.spacing.md,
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
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
    gap: 10,
  },
  card: {
    width: 136,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.07)',
    overflow: 'hidden',
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  imageBox: {
    height: 82,
    backgroundColor: theme.colors.background,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: theme.colors.error,
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: 6,
  },
  discountText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 9,
  },
  body: {
    padding: 8,
    gap: 3,
  },
  name: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12.5,
  },
  unit: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 10.5,
  },
  vendorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 5,
    paddingVertical: 2.5,
    borderRadius: 5,
    marginTop: 1,
  },
  vendorName: {
    flex: 1,
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 9.5,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 5,
    marginTop: 2,
  },
  price: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14,
  },
  mrp: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 10.5,
    textDecorationLine: 'line-through',
  },
  addButton: {
    marginTop: 4,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    paddingVertical: 6.5,
    alignItems: 'center',
  },
  addButtonText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
  stepper: {
    marginTop: 4,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    paddingVertical: 4.5,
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
    fontSize: 12.5,
  },
});
