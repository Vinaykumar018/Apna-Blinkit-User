import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { OfferItem } from '@/features/home/types/home.types';
import { SectionHeader } from '@/shared/components/SectionHeader';

interface OffersSectionProps {
  offers: OfferItem[];
  onOfferPress?: (offer: OfferItem) => void;
}

export function OffersSection({ offers, onOfferPress }: OffersSectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.headerPadding}>
        <SectionHeader title="Offers & Daily Deals" />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {offers.map((offer) => (
          <View
            key={offer.id}
            style={[styles.card, { backgroundColor: offer.backgroundColor }]}
          >
            <View style={styles.leftCol}>
              <View style={[styles.badge, { backgroundColor: offer.accentColor }]}>
                <Text style={styles.badgeText}>{offer.badgeText}</Text>
              </View>

              <Text style={[styles.title, { color: offer.textColor }]}>{offer.title}</Text>
              <Text style={[styles.subtitle, { color: offer.textColor }]}>{offer.subtitle}</Text>

              <Pressable
                onPress={() => onOfferPress?.(offer)}
                style={[styles.ctaButton, { backgroundColor: offer.accentColor }]}
              >
                <Text style={styles.ctaText}>{offer.ctaLabel}</Text>
                <Ionicons name="arrow-forward" size={12} color={theme.colors.surface} />
              </Pressable>
            </View>

            <Image
              source={{ uri: offer.imageUrl }}
              style={styles.image}
              contentFit="cover"
              transition={200}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: theme.spacing.xs,
  },
  headerPadding: {
    paddingHorizontal: theme.spacing.md,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
    gap: 12,
  },
  card: {
    width: 276,
    borderRadius: theme.radius.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  leftCol: {
    flex: 1,
    gap: 6,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  badgeText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 10,
  },
  title: {
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15,
    lineHeight: 20,
  },
  subtitle: {
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
    opacity: 0.85,
  },
  ctaButton: {
    marginTop: 4,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 16,
  },
  ctaText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 11,
  },
  image: {
    width: 82,
    height: 96,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },
});
