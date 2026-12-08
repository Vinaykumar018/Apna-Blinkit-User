import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { formatPrice } from '@/core/utils/formatters';
import { CartLineItem } from '@/features/cart/types/cart.types';

interface CartItemCardProps {
  item: CartLineItem;
  onPress?: () => void;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
}

export function CartItemCard({
  item,
  onPress,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemCardProps) {
  return (
    <View style={styles.card}>
      <Pressable onPress={onPress} style={styles.imageWrap}>
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.image}
          contentFit="cover"
          transition={200}
        />
      </Pressable>

      <View style={styles.contentCol}>
        <View style={styles.topRow}>
          <Pressable onPress={onPress} style={styles.titleBlock}>
            <Text style={styles.name} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.subtitle} numberOfLines={1}>
              {item.subtitle}
            </Text>
          </Pressable>

          <Pressable
            onPress={onRemove}
            hitSlop={8}
            accessibilityLabel={`Remove ${item.name}`}
            style={styles.trashBtn}
          >
            <Ionicons name="trash-outline" size={18} color={theme.colors.error} />
          </Pressable>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.priceGroup}>
            <Text style={styles.price}>{formatPrice(item.price)}</Text>
            {item.mrp ? (
              <Text style={styles.mrp}>{formatPrice(item.mrp)}</Text>
            ) : null}
            {item.discountLabel ? (
              <View style={styles.discountPill}>
                <Text style={styles.discountText}>{item.discountLabel}</Text>
              </View>
            ) : null}
          </View>

          <View style={styles.stepper}>
            <Pressable
              onPress={onDecrement}
              style={styles.stepperBtn}
              hitSlop={6}
              accessibilityLabel={`Decrease ${item.name} quantity`}
            >
              <Ionicons name="remove" size={15} color={theme.colors.primary} />
            </Pressable>

            <Text style={styles.qtyText}>{item.quantity}</Text>

            <Pressable
              onPress={onIncrement}
              style={styles.stepperBtn}
              hitSlop={6}
              accessibilityLabel={`Increase ${item.name} quantity`}
            >
              <Ionicons name="add" size={15} color={theme.colors.primary} />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md + 2,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 10,
    gap: 10,
    alignItems: 'center',
  },
  imageWrap: {
    width: 62,
    height: 62,
    borderRadius: theme.radius.sm + 2,
    backgroundColor: theme.colors.background,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  contentCol: {
    flex: 1,
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  titleBlock: {
    flex: 1,
    gap: 1,
  },
  name: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
  trashBtn: {
    padding: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 5,
    flex: 1,
  },
  price: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15,
  },
  mrp: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
    textDecorationLine: 'line-through',
  },
  discountPill: {
    backgroundColor: '#F43F5E',
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 10,
  },
  discountText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 9.5,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    paddingHorizontal: 5,
    paddingVertical: 3,
  },
  stepperBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    minWidth: 16,
    textAlign: 'center',
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13.5,
  },
});
