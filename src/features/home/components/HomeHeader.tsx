import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { APP_CONFIG } from '@/core/constants/appConstants';
import { theme } from '@/core/theme';

interface HomeHeaderProps {
  selectedTown: string;
  onLocationPress: () => void;
  onProfilePress: () => void;
}

export function HomeHeader({
  selectedTown,
  onLocationPress,
  onProfilePress,
}: HomeHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.brandGroup}>
          <View style={styles.logoBadge}>
            <Ionicons name="cart" size={20} color={theme.colors.surface} />
          </View>
          <View>
            <View style={styles.brandTitleRow}>
              <Text style={styles.brandApna}>Apna</Text>
              <Text style={styles.brandBlinkit}>Blinkit</Text>
            </View>
            <Text style={styles.brandSubtitle}>Apne sheher ki online dukaan</Text>
          </View>
        </View>

        <Pressable
          onPress={onProfilePress}
          style={styles.profileButton}
          accessibilityLabel="Open profile"
        >
          <Ionicons name="person-outline" size={20} color={theme.colors.surface} />
        </Pressable>
      </View>

      <Pressable onPress={onLocationPress} style={styles.locationPill}>
        <Ionicons name="location-sharp" size={16} color={theme.colors.accent} />
        <Text style={styles.deliverLabel}>Delivering to</Text>
        <Text style={styles.townName}>{selectedTown}</Text>
        <Ionicons name="chevron-down" size={16} color={theme.colors.surface} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
    gap: theme.spacing.sm + 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm + 2,
    flex: 1,
  },
  logoBadge: {
    width: 38,
    height: 38,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandApna: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 19,
  },
  brandBlinkit: {
    color: theme.colors.accent,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 19,
  },
  brandSubtitle: {
    color: theme.colors.primaryLight,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
  },
  profileButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: theme.colors.primaryDark,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primaryDark,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 5,
  },
  deliverLabel: {
    color: theme.colors.primaryLight,
    fontFamily: theme.typography.fonts.regular,
    fontSize: theme.typography.sizes.xs,
  },
  townName: {
    color: theme.colors.surface,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: theme.typography.sizes.xs,
  },
});

export { APP_CONFIG };
