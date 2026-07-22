import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { scale } from '../../theme';

export default function BudgetScreen() {
  const { theme } = useTheme();
  const { colors, spacing, typography, borderRadius } = theme;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { flex: 1, backgroundColor: colors.background },
        content: { padding: spacing.xl, paddingBottom: spacing.xxxl },

        overviewCard: {
          backgroundColor: colors.secondary,
          borderRadius: borderRadius.lg,
          paddingVertical: spacing.xxl,
          paddingHorizontal: spacing.xxl,
          marginBottom: spacing.xl,
          alignItems: 'center',
        },
        overviewLabel: {
          ...typography.label,
          color: 'rgba(255,255,255,0.75)',
          marginBottom: spacing.xs,
          letterSpacing: 1,
          textTransform: 'uppercase',
        },
        overviewAmount: {
          fontSize: scale(40),
          fontWeight: '800',
          color: '#FFFFFF',
          letterSpacing: -1.5,
        },
        overviewSub: {
          ...typography.caption,
          color: 'rgba(255,255,255,0.6)',
          marginTop: spacing.xs,
        },

        sectionTitle: {
          ...typography.h4,
          color: colors.textPrimary,
          marginBottom: spacing.md,
        },
        emptyState: {
          backgroundColor: colors.surface,
          borderRadius: borderRadius.md,
          paddingVertical: spacing.xxxl,
          paddingHorizontal: spacing.xl,
          alignItems: 'center',
          borderWidth: 1.5,
          borderColor: colors.border,
          borderStyle: 'dashed',
        },
        emptyText: {
          ...typography.body2,
          color: colors.textSecondary,
          textAlign: 'center',
          lineHeight: scale(24),
        },
      }),
    [colors, spacing, typography, borderRadius],
  );

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.overviewCard}>
          <Text style={styles.overviewLabel}>Monthly Budget</Text>
          <Text style={styles.overviewAmount}>$0.00</Text>
          <Text style={styles.overviewSub}>Not set</Text>
        </View>

        <Text style={styles.sectionTitle}>Budget Categories</Text>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>
            No budgets set yet.{'\n'}Create your first budget to get started!
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
