import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { DeliveryPartnerInfo } from '@/features/orders/types/order.types';

interface DeliveryPartnerCardProps {
  partner?: DeliveryPartnerInfo;
  isAssigned: boolean;
  onCallPress: () => void;
  onSupportPress: () => void;
}

export function DeliveryPartnerCard({
  partner,
  isAssigned,
  onCallPress,
  onSupportPress,
}: DeliveryPartnerCardProps) {
  if (!isAssigned || !partner) {
    return (
      <View style={styles.card}>
        <View style={styles.pendingAvatar}>
          <Ionicons name="bicycle" size={22} color={theme.colors.primary} />
        </View>

        <View style={styles.infoCol}>
          <Text style={styles.name}>Assigning Delivery Partner</Text>
          <Text style={styles.pendingSub}>
            Partner details will appear once the store hands over your order.
          </Text>
        </View>

        <Pressable
          onPress={onSupportPress}
          style={styles.actionCircle}
          hitSlop={6}
          accessibilityLabel="Contact support"
        >
          <Ionicons
            name="chatbox-ellipses-outline"
            size={19}
            color={theme.colors.primary}
          />
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: partner.avatarUrl }}
        style={styles.avatar}
        contentFit="cover"
        transition={200}
      />

      <View style={styles.infoCol}>
        <Text style={styles.name} numberOfLines={1}>
          {partner.name}
        </Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={13} color={theme.colors.accent} />
          <Text style={styles.ratingValue}>{partner.rating.toFixed(1)}</Text>
          <Text style={styles.deliveries}>
            ({partner.deliveriesCount.toLocaleString('en-IN')} deliveries)
          </Text>
        </View>
      </View>

      <View style={styles.actionsRow}>
        <Pressable
          onPress={onCallPress}
          style={styles.actionCircle}
          hitSlop={6}
          accessibilityLabel={`Call ${partner.name}`}
        >
          <Ionicons name="call" size={18} color={theme.colors.primary} />
        </Pressable>

        <Pressable
          onPress={onSupportPress}
          style={styles.actionCircle}
          hitSlop={6}
          accessibilityLabel="Support chat"
        >
          <Ionicons
            name="chatbox-ellipses"
            size={18}
            color={theme.colors.primary}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primaryLight,
  },
  pendingAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCol: {
    flex: 1,
    gap: 3,
  },
  name: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 15,
  },
  pendingSub: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11.5,
    lineHeight: 16,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingValue: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 12.5,
  },
  deliveries: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#C4B5FD',
    backgroundColor: '#FAF7FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
