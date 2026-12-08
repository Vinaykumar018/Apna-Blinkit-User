import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { OrderStatus } from '@/features/orders/types/order.types';

interface DeliveryStatusHeroProps {
  status: OrderStatus;
  headline: string;
  subtitle: string;
  etaText: string;
}

export function DeliveryStatusHero({
  status,
  headline,
  subtitle,
  etaText,
}: DeliveryStatusHeroProps) {
  const isDelivered = status === 'delivered';

  return (
    <View style={styles.container}>
      <View style={styles.leftCol}>
        <Text style={[styles.headline, isDelivered && styles.headlineDelivered]}>
          {headline}
        </Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <View style={[styles.etaPill, isDelivered && styles.etaPillDelivered]}>
          <Text style={[styles.etaText, isDelivered && styles.etaTextDelivered]}>
            {etaText}
          </Text>
        </View>
      </View>

      <View style={styles.illustrationBox}>
        <View style={styles.skylineRow}>
          <View style={[styles.building, { height: 28, width: 16 }]} />
          <View style={[styles.building, { height: 42, width: 20 }]} />
          <View style={[styles.building, { height: 22, width: 14 }]} />
          <View style={[styles.building, { height: 34, width: 18 }]} />
        </View>

        <View style={styles.sceneRow}>
          <View style={styles.deliveryPack}>
            <View style={styles.brandBox}>
              <Text style={styles.brandBoxText}>Apna</Text>
              <Text style={styles.brandBoxText}>Blinkit</Text>
            </View>
            <Ionicons
              name={isDelivered ? 'checkmark-done-circle' : 'bicycle'}
              size={34}
              color={isDelivered ? theme.colors.success : theme.colors.primary}
            />
          </View>

          <View style={styles.speedLines}>
            <View style={styles.speedLineShort} />
            <View style={styles.speedLineLong} />
          </View>

          <View style={styles.homeTarget}>
            <Ionicons
              name="location-sharp"
              size={14}
              color={theme.colors.accent}
              style={styles.pinOverlay}
            />
            <Ionicons name="home" size={24} color={theme.colors.primaryDark} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 2,
  },
  leftCol: {
    flex: 1,
    alignItems: 'flex-start',
    gap: 4,
  },
  headline: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 21,
  },
  headlineDelivered: {
    color: theme.colors.success,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12.5,
  },
  etaPill: {
    marginTop: 2,
    backgroundColor: '#FFE8D1',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 12,
  },
  etaPillDelivered: {
    backgroundColor: theme.colors.successLight,
  },
  etaText: {
    color: '#C2410C',
    fontFamily: theme.typography.fonts.bold,
    fontSize: 13,
  },
  etaTextDelivered: {
    color: theme.colors.success,
  },
  illustrationBox: {
    width: 146,
    height: 80,
    borderRadius: theme.radius.md,
    backgroundColor: '#EFEAFA',
    padding: 8,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  skylineRow: {
    position: 'absolute',
    top: 8,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    opacity: 0.45,
  },
  building: {
    backgroundColor: '#D6CCF5',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  sceneRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  deliveryPack: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  brandBox: {
    backgroundColor: theme.colors.accent,
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  brandBoxText: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 6.5,
    lineHeight: 8,
    textAlign: 'center',
  },
  speedLines: {
    gap: 3,
    marginBottom: 10,
  },
  speedLineShort: {
    width: 12,
    height: 2,
    borderRadius: 1,
    backgroundColor: theme.colors.accent,
  },
  speedLineLong: {
    width: 18,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#C4B5FD',
  },
  homeTarget: {
    alignItems: 'center',
    position: 'relative',
  },
  pinOverlay: {
    marginBottom: -4,
  },
});
