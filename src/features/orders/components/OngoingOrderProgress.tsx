import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import { OrderStatus } from '@/features/orders/types/order.types';

interface OngoingOrderProgressProps {
  status: OrderStatus;
}

const MILESTONES: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  { label: 'Order\nPlaced', icon: 'checkmark' },
  { label: 'Preparing', icon: 'cube-outline' },
  { label: 'Out for\nDelivery', icon: 'bicycle' },
  { label: 'Delivered', icon: 'home-outline' },
];

function resolveMilestoneIndex(status: OrderStatus): number {
  if (status === 'placed' || status === 'confirmed') return 0;
  if (status === 'preparing') return 1;
  if (status === 'picked_up' || status === 'out_for_delivery') return 2;
  if (status === 'delivered') return 3;
  return 0;
}

export function OngoingOrderProgress({ status }: OngoingOrderProgressProps) {
  const activeIndex = resolveMilestoneIndex(status);

  return (
    <View style={styles.container}>
      <View style={styles.trackRow}>
        {MILESTONES.map((step, index) => {
          const isCompleted = index < activeIndex;
          const isCurrent = index === activeIndex;
          const isLast = index === MILESTONES.length - 1;

          return (
            <View key={step.label} style={styles.stepWrapper}>
              <View style={styles.nodeRow}>
                {index > 0 ? (
                  <View
                    style={[
                      styles.lineSegment,
                      index <= activeIndex ? styles.lineActive : styles.linePending,
                    ]}
                  />
                ) : (
                  <View style={styles.lineSpacer} />
                )}

                <View
                  style={[
                    styles.circle,
                    isCompleted
                      ? styles.circleDone
                      : isCurrent
                        ? styles.circleCurrent
                        : styles.circlePending,
                  ]}
                >
                  <Ionicons
                    name={isCompleted ? 'checkmark' : step.icon}
                    size={isCompleted ? 14 : 15}
                    color={
                      isCompleted
                        ? theme.colors.surface
                        : isCurrent
                          ? theme.colors.primary
                          : theme.colors.textMuted
                    }
                  />
                </View>

                {!isLast ? (
                  <View
                    style={[
                      styles.lineSegment,
                      isCompleted ? styles.lineActive : styles.linePending,
                    ]}
                  />
                ) : (
                  <View style={styles.lineSpacer} />
                )}
              </View>

              <Text
                style={[
                  styles.label,
                  isCurrent && styles.labelCurrent,
                  !isCompleted && !isCurrent && styles.labelPending,
                ]}
              >
                {step.label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 4,
    paddingBottom: 2,
  },
  trackRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepWrapper: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
  },
  nodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  lineSegment: {
    flex: 1,
    height: 2,
  },
  lineSpacer: {
    flex: 1,
  },
  lineActive: {
    backgroundColor: theme.colors.success,
  },
  linePending: {
    backgroundColor: '#D1D5DB',
  },
  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleDone: {
    backgroundColor: theme.colors.success,
  },
  circleCurrent: {
    backgroundColor: theme.colors.primaryLight,
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  circlePending: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
  },
  label: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.semiBold,
    fontSize: 10.5,
    textAlign: 'center',
    lineHeight: 14,
    includeFontPadding: false,
  },
  labelCurrent: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fonts.bold,
  },
  labelPending: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
  },
});
