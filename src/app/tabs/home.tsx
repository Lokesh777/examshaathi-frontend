import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { scale } from '../../theme';

export default function ExpenseTracker() {
  const { theme } = useTheme();
  const { colors, spacing, typography, borderRadius } = theme;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { flex: 1, backgroundColor: colors.background },
        content: { padding: spacing.xl, paddingBottom: spacing.xxxl },

        // Balance card
        balanceCard: {
          backgroundColor: colors.primary,
          borderRadius: borderRadius.lg,
          paddingVertical: spacing.xxl,
          paddingHorizontal: spacing.xxl,
          marginBottom: spacing.xl,
          alignItems: 'center',
        },
        balanceLabel: {
          ...typography.label,
          color: 'rgba(255,255,255,0.75)',
          marginBottom: spacing.xs,
          letterSpacing: 1,
          textTransform: 'uppercase',
        },
        balanceAmount: {
          fontSize: scale(40),
          fontWeight: '800',
          color: '#FFFFFF',
          letterSpacing: -1.5,
        },
        balanceMonth: {
          ...typography.caption,
          color: 'rgba(255,255,255,0.6)',
          marginTop: spacing.xs,
        },

        // Stats row
        statsRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.xl },
        statCard: {
          flex: 1,
          backgroundColor: colors.surface,
          borderRadius: borderRadius.md,
          padding: spacing.lg,
          elevation: 1,
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
        },
        statLabel: { ...typography.caption, color: colors.textSecondary, marginBottom: spacing.xs },
        incomeValue: { ...typography.h3, color: colors.income },
        expenseValue: { ...typography.h3, color: colors.expense },

        // Section
        sectionTitle: {
          ...typography.h4,
          color: colors.textPrimary,
          marginBottom: spacing.md,
        },

        // Empty state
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
        {/* Balance */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Total Balance</Text>
          <Text style={styles.balanceAmount}>$0.00</Text>
          <Text style={styles.balanceMonth}>This month</Text>
        </View>

        {/* Income / Expense stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Income</Text>
            <Text style={styles.incomeValue}>$0.00</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Expenses</Text>
            <Text style={styles.expenseValue}>$0.00</Text>
          </View>
        </View>

        {/* Recent Transactions */}
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>
            No transactions yet.{'\n'}Start tracking your expenses!
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
