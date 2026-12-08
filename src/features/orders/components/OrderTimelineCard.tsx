import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/core/theme';
import {
  OrderStatus,
  OrderTimelineStepMeta,
} from '@/features/orders/types/order.types';

interface OrderTimelineCardProps {
  steps: OrderTimelineStepMeta[];
  currentStepIndex: number;
  currentStatus: OrderStatus;
  timestamps: Partial<Record<OrderStatus, string>>;
  etaText: string;
}

export function OrderTimelineCard({
  steps,
  currentStepIndex,
  currentStatus,
  timestamps,
  etaText,
}: OrderTimelineCardProps) {
  return (
    <View style={styles.card}>
      {steps.map((step, index) => {
        const isDeliveredFinal =
          currentStatus === 'delivered' && index <= currentStepIndex;
        const isCompleted = isDeliveredFinal || index < currentStepIndex;
        const isCurrent =
          currentStatus !== 'delivered' && index === currentStepIndex;
        const isLast = index === steps.length - 1;
        const timestamp = timestamps[step.status];

        return (
          <View key={step.status} style={styles.stepRow}>
            <View style={styles.railCol}>
              {isCompleted ? (
                <View style={styles.completedCircle}>
                  <Ionicons name="checkmark" size={13} color={theme.colors.surface} />
                </View>
              ) : isCurrent ? (
                <View style={styles.currentOuterCircle}>
                  <View style={styles.currentInnerDot} />
                </View>
              ) : (
                <View style={styles.upcomingCircle} />
              )}

              {!isLast ? (
                <View
                  style={[
                    styles.connectorLine,
                    isCompleted ? styles.connectorDone : styles.connectorPending,
                  ]}
                />
              ) : null}
            </View>

            <View
              style={[
                styles.iconBox,
                isCompleted || isCurrent
                  ? styles.iconBoxActive
                  : styles.iconBoxMuted,
              ]}
            >
              <Ionicons
                name={step.icon}
                size={18}
                color={
                  isCompleted || isCurrent
                    ? theme.colors.primary
                    : theme.colors.textMuted
                }
              />
            </View>

            <View style={[styles.textCol, !isLast && styles.textColSpacing]}>
              <View style={styles.titleRow}>
                <Text
                  style={[
                    styles.stepTitle,
                    isCurrent && styles.stepTitleCurrent,
                    !isCompleted && !isCurrent && styles.stepTitleUpcoming,
                  ]}
                >
                  {step.title}
                </Text>

                {isCurrent && step.status === 'out_for_delivery' ? (
                  <View style={styles.etaBadge}>
                    <Text style={styles.etaBadgeText}>{etaText}</Text>
                  </View>
                ) : null}
              </View>

              <Text style={styles.stepSubtitle}>{step.subtitle}</Text>
              {timestamp ? <Text style={styles.timestamp}>{timestamp}</Text> : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  railCol: {
    width: 24,
    alignItems: 'center',
  },
  completedCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: theme.colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentOuterCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 3.5,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentInnerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
  },
  upcomingCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    backgroundColor: theme.colors.surface,
  },
  connectorLine: {
    width: 2,
    flex: 1,
    minHeight: 28,
    marginVertical: 3,
  },
  connectorDone: {
    backgroundColor: theme.colors.success,
  },
  connectorPending: {
    backgroundColor: '#D1D5DB',
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -4,
  },
  iconBoxActive: {
    backgroundColor: theme.colors.primaryLight,
  },
  iconBoxMuted: {
    backgroundColor: '#F3F4F6',
  },
  textCol: {
    flex: 1,
    gap: 2,
  },
  textColSpacing: {
    paddingBottom: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  stepTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.fonts.bold,
    fontSize: 14,
    flexShrink: 1,
  },
  stepTitleCurrent: {
    color: theme.colors.primary,
  },
  stepTitleUpcoming: {
    color: theme.colors.textMuted,
  },
  etaBadge: {
    backgroundColor: '#FFE8D1',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 10,
  },
  etaBadgeText: {
    color: '#C2410C',
    fontFamily: theme.typography.fonts.bold,
    fontSize: 11,
  },
  stepSubtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  timestamp: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.fonts.regular,
    fontSize: 11,
  },
});
