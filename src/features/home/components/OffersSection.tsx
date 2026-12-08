import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { theme } from '@/core/theme';
import { OfferItem } from '@/features/home/types/home.types';
import { AppLanguage } from '@/store';

interface OffersSectionProps {
  offers: OfferItem[];
  language?: AppLanguage;
  onOfferPress?: (offer: OfferItem) => void;
}

export function OffersSection({
  offers,
  language = 'en',
  onOfferPress,
}: OffersSectionProps) {
  const { width } = useWindowDimensions();
  const isHindi = language === 'hi';
  const cardWidth = Math.min(width - theme.spacing.md * 2, 680);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      decelerationRate="fast"
      snapToInterval={cardWidth + theme.spacing.sm}
      snapToAlignment="start"
      contentContainerStyle={styles.scrollContent}
    >
      {offers.map((offer) => (
        <Pressable
          key={offer.id}
          onPress={() => onOfferPress?.(offer)}
          style={({ pressed }) => [
            styles.card,
            { width: cardWidth, backgroundColor: offer.backgroundColor },
            pressed && styles.cardPressed,
          ]}
        >
          <View style={styles.leftCol}>
            <Image
              source={
                typeof offer.image === 'string' ? { uri: offer.image } : offer.image
              }
              style={styles.bagImage}
              contentFit="cover"
              transition={200}
            />
            <View style={styles.percentTag}>
              <Text style={styles.percentText}>%</Text>
            </View>
          </View>

          <View style={styles.middleCol}>
            <Text
              style={[
                styles.title,
                { color: offer.textColor },
                isHindi && { fontFamily: theme.typography.fonts.hindiBold },
              ]}
              numberOfLines={1}
            >
              {offer.title}
            </Text>
            <Text
              style={[
                styles.subtitle,
                { color: offer.textColor },
                isHindi && { fontFamily: theme.typography.fonts.hindiRegular },
              ]}
              numberOfLines={1}
            >
              {offer.subtitle}
            </Text>
          </View>

          <View style={styles.rightWave}>
            <View style={styles.discountCol}>
              <Text
                style={[
                  styles.badgePrefix,
                  isHindi && { fontFamily: theme.typography.fonts.hindiMedium },
                ]}
              >
                {offer.badgePrefix}
              </Text>
              <Text style={styles.badgeHighlight}>{offer.badgeHighlight}</Text>
            </View>

            <View style={styles.arrowCircle}>
              <Ionicons name="chevron-forward" size={14} color={offer.accentColor} />
            </View>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  card: {
    height: 82,
    borderRadius: theme.radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: theme.colors.primaryDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.94,
  },
  leftCol: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 8,
    gap: 4,
  },
  bagImage: {
    width: 60,
    height: 70,
    borderRadius: theme.radius.sm,
  },
  percentTag: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: '#FDBA74',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-10deg' }],
  },
  percentText: {
    color: theme.colors.primaryDark,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 16,
  },
  middleCol: {
    flex: 1,
    paddingHorizontal: 10,
    gap: 2,
  },
  title: {
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15,
  },
  subtitle: {
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
    opacity: 0.9,
  },
  rightWave: {
    height: '100%',
    backgroundColor: theme.colors.accentLight,
    borderTopLeftRadius: 42,
    borderBottomLeftRadius: 42,
    paddingLeft: 18,
    paddingRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  discountCol: {
    alignItems: 'flex-start',
  },
  badgePrefix: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.medium,
    fontSize: 11,
  },
  badgeHighlight: {
    color: theme.colors.error,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15.5,
    lineHeight: 19,
  },
  arrowCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
});
