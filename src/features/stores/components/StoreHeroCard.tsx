import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { LocalStore } from '@/features/stores/types/stores.types';

interface StoreHeroCardProps {
  store: LocalStore;
}

export function StoreHeroCard({ store }: StoreHeroCardProps) {
  const imageSource = store.localImage ?? { uri: store.imageUrl };

  return (
    <View style={styles.wrapper}>
      <View style={styles.coverWrap}>
        <Image
          source={imageSource}
          style={[styles.coverImage, !store.isOpen && styles.closedCover]}
          contentFit="cover"
          transition={200}
        />
        <View
          style={[
            styles.statusBadge,
            store.isOpen ? styles.openBadge : styles.closedBadge,
          ]}
        >
          <View
            style={[
              styles.statusDot,
              {
                backgroundColor: store.isOpen
                  ? theme.colors.success
                  : theme.colors.error,
              },
            ]}
          />
          <Text
            style={[
              styles.statusText,
              store.isOpen ? styles.openText : styles.closedText,
            ]}
          >
            {store.isOpen ? 'Open Now' : 'Closed'}
          </Text>
        </View>
      </View>

      <View style={styles.infoBody}>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="star" size={14} color={theme.colors.accent} />
            <Text style={styles.ratingValue}>{store.rating.toFixed(1)}</Text>
            <Text style={styles.metaMuted}>({store.reviewCount} reviews)</Text>
          </View>

          <View style={styles.metaDivider} />

          <View style={styles.metaItem}>
            <Ionicons name="location-sharp" size={14} color={theme.colors.accent} />
            <Text style={styles.metaValue}>{store.distanceKm} km</Text>
          </View>

          <View style={styles.metaDivider} />

          <View style={styles.metaItem}>
            <Ionicons
              name={store.isOpen ? 'bicycle' : 'time-outline'}
              size={14}
              color={store.isOpen ? theme.colors.accent : theme.colors.error}
            />
            <Text style={styles.metaValue}>
              {store.isOpen
                ? (store.deliveryWindow ?? `${store.deliveryTimeMins} min`)
                : `Opens ${store.opensAt ?? '9:00 AM'}`}
            </Text>
          </View>
        </View>

        <View style={styles.promoBar}>
          <View style={styles.promoHalf}>
            <Ionicons name={store.promoIcon} size={13} color={theme.colors.primary} />
            <Text style={styles.promoText} numberOfLines={1}>
              {store.promoTag}
            </Text>
          </View>

          {store.secondaryTag ? (
            <>
              <View style={styles.promoDivider} />
              <View style={styles.promoHalf}>
                <Ionicons
                  name={store.secondaryIcon ?? 'shield-checkmark-outline'}
                  size={13}
                  color={theme.colors.primary}
                />
                <Text style={styles.promoText} numberOfLines={1}>
                  {store.secondaryTag}
                </Text>
              </View>
            </>
          ) : null}
        </View>

        {!store.isOpen ? (
          <View style={styles.closedWarning}>
            <Ionicons name="alert-circle" size={16} color={theme.colors.error} />
            <Text style={styles.closedWarningText}>
              Store is currently closed. Ordering is paused until{' '}
              {store.opensAt ?? 'reopening'}.
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: theme.colors.surface,
    marginHorizontal: theme.spacing.md,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.08)',
    overflow: 'hidden',
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  coverWrap: {
    height: 132,
    backgroundColor: theme.colors.primaryLight,
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  closedCover: {
    opacity: 0.72,
  },
  statusBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4.5,
    borderRadius: 14,
  },
  openBadge: {
    backgroundColor: '#ECFDF5',
  },
  closedBadge: {
    backgroundColor: theme.colors.errorLight,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  statusText: {
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 11,
  },
  openText: {
    color: theme.colors.success,
  },
  closedText: {
    color: theme.colors.error,
  },
  infoBody: {
    padding: 12,
    gap: 10,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexShrink: 1,
  },
  ratingValue: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 12.5,
  },
  metaValue: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 12,
  },
  metaMuted: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
  },
  metaDivider: {
    width: 1,
    height: 14,
    backgroundColor: theme.colors.border,
  },
  promoBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 8,
  },
  promoHalf: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    minWidth: 0,
  },
  promoDivider: {
    width: 1,
    height: 14,
    backgroundColor: 'rgba(109, 40, 217, 0.2)',
  },
  promoText: {
    flexShrink: 1,
    color: theme.colors.primaryDark,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 10.5,
  },
  closedWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: theme.radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  closedWarningText: {
    flex: 1,
    color: theme.colors.error,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 11.5,
    lineHeight: 16,
  },
});
