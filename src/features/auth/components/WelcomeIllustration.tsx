import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { theme } from '@/core/theme';

export function WelcomeIllustration() {
  return (
    <View style={styles.canvas}>
      <View style={styles.cloudLeft} />
      <View style={styles.cloudRight} />

      <View style={styles.sceneRow}>
        <View style={styles.treeWrap}>
          <View style={styles.treeCanopy} />
          <View style={styles.treeTrunk} />
        </View>

        <View style={styles.riderGroup}>
          <View style={styles.deliveryBox}>
            <Ionicons name="cart" size={18} color={theme.colors.surface} />
          </View>
          <View style={styles.scooterCircle}>
            <Ionicons name="bicycle" size={44} color={theme.colors.primary} />
          </View>
        </View>

        <View style={styles.shopGroup}>
          <View style={styles.awning}>
            <View style={[styles.awningStripe, { backgroundColor: theme.colors.accent }]} />
            <View style={[styles.awningStripe, { backgroundColor: theme.colors.surface }]} />
            <View style={[styles.awningStripe, { backgroundColor: theme.colors.accent }]} />
            <View style={[styles.awningStripe, { backgroundColor: theme.colors.surface }]} />
          </View>
          <View style={styles.shopBody}>
            <Ionicons name="storefront" size={30} color={theme.colors.primary} />
          </View>
        </View>
      </View>

      <View style={styles.roadStrip} />
    </View>
  );
}

export function MobileFooterIllustration() {
  return (
    <View style={styles.bagScene}>
      <View style={styles.bagGlow} />
      <View style={styles.bagBody}>
        <Ionicons name="cart-outline" size={28} color={theme.colors.surface} />
      </View>
      <View style={styles.produceBadge}>
        <Ionicons name="nutrition" size={18} color={theme.colors.success} />
      </View>
      <View style={styles.milkBadge}>
        <Ionicons name="water" size={16} color="#2563EB" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    height: 170,
    backgroundColor: '#EFEAFA',
    borderRadius: 24,
    marginHorizontal: theme.spacing.md,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    position: 'relative',
  },
  cloudLeft: {
    position: 'absolute',
    top: 18,
    left: 24,
    width: 90,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.75)',
  },
  cloudRight: {
    position: 'absolute',
    top: 26,
    right: 32,
    width: 72,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.75)',
  },
  sceneRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 14,
  },
  treeWrap: {
    alignItems: 'center',
  },
  treeCanopy: {
    width: 34,
    height: 44,
    borderRadius: 17,
    backgroundColor: '#6EE7B7',
  },
  treeTrunk: {
    width: 6,
    height: 18,
    backgroundColor: '#92400E',
  },
  riderGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  deliveryBox: {
    width: 34,
    height: 30,
    borderRadius: 7,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scooterCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#FDE68A',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.surface,
  },
  shopGroup: {
    width: 74,
    alignItems: 'center',
  },
  awning: {
    width: '100%',
    height: 14,
    flexDirection: 'row',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    overflow: 'hidden',
  },
  awningStripe: {
    flex: 1,
    height: '100%',
  },
  shopBody: {
    width: '92%',
    height: 46,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  roadStrip: {
    height: 12,
    backgroundColor: '#DDD6FE',
  },
  bagScene: {
    height: 108,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bagGlow: {
    position: 'absolute',
    bottom: 6,
    width: 150,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EFEAFA',
  },
  bagBody: {
    width: 68,
    height: 74,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#C4B5FD',
  },
  produceBadge: {
    position: 'absolute',
    top: 8,
    right: '35%',
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: theme.colors.successLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.surface,
  },
  milkBadge: {
    position: 'absolute',
    bottom: 14,
    left: '34%',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.surface,
  },
});
