import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Switch,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
// import { supabase } from '../../services/superbase';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { scale } from '../../theme';
import ExpenseTracker from './home';
import BudgetScreen from './budget';

type Tab = 'expense' | 'budget';

const TABS: { key: Tab; label: string }[] = [
  { key: 'expense', label: 'Expense Tracker' },
  { key: 'budget', label: 'Budget' },
];

export default function TabNavigator({ navigation }: any) {
  const [activeTab, setActiveTab] = useState<Tab>('expense');
  const [menuVisible, setMenuVisible] = useState(false);

  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { colors, spacing, typography, borderRadius } = theme;
  const isDark = theme.mode === 'dark';
  const insets = useSafeAreaInsets();

  const userName = user?.name || user?.email?.split('@')[0] || 'User';

  const userEmail = user?.email || '';

  const initial = (user?.name || user?.email || 'U').charAt(0).toUpperCase();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        safe: { flex: 1, backgroundColor: colors.background },

        // ── Header ──────────────────────────────────────────────────────────
        header: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: spacing.xl,
          paddingVertical: spacing.md,
          backgroundColor: colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        },
        appName: {
          fontSize: scale(22),
          fontWeight: '800',
          color: colors.primary,
          letterSpacing: -0.5,
        },
        avatar: {
          width: scale(38),
          height: scale(38),
          borderRadius: scale(19),
          backgroundColor: colors.primaryLight,
          justifyContent: 'center',
          alignItems: 'center',
          borderWidth: 2,
          borderColor: colors.primary,
        },
        avatarText: {
          fontSize: scale(16),
          fontWeight: '800',
          color: colors.primary,
        },

        // ── Content ──────────────────────────────────────────────────────────
        content: { flex: 1 },

        // ── Tab Bar ──────────────────────────────────────────────────────────
        tabBar: {
          flexDirection: 'row',
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingBottom: insets.bottom,
        },
        tab: {
          flex: 1,
          paddingTop: spacing.md,
          paddingBottom: spacing.sm,
          alignItems: 'center',
          justifyContent: 'flex-start',
          position: 'relative',
        },
        tabIndicator: {
          position: 'absolute',
          top: 0,
          left: '15%',
          right: '15%',
          height: scale(3),
          borderBottomLeftRadius: scale(3),
          borderBottomRightRadius: scale(3),
          backgroundColor: colors.primary,
        },
        tabLabel: {
          ...typography.label,
          marginTop: scale(2),
        },

        // ── Profile Menu Modal ────────────────────────────────────────────────
        backdrop: {
          ...StyleSheet.absoluteFillObject,
          backgroundColor: 'rgba(0,0,0,0.35)',
        },
        menu: {
          position: 'absolute',
          top: scale(72),
          right: spacing.xl,
          width: scale(230),
          backgroundColor: colors.surface,
          borderRadius: borderRadius.lg,
          overflow: 'hidden',
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.18,
          shadowRadius: 14,
        },
        menuUserBlock: {
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.md,
          backgroundColor: colors.primaryLight,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        },
        menuName: {
          ...typography.label,
          color: colors.primary,
          fontWeight: '700',
        },
        menuEmail: {
          ...typography.caption,
          color: colors.textSecondary,
          marginTop: scale(2),
        },
        menuItem: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.md,
        },
        menuItemText: { ...typography.body2, color: colors.textPrimary },
        menuChevron: { ...typography.body1, color: colors.textSecondary },
        menuDivider: {
          height: 1,
          backgroundColor: colors.divider,
          marginHorizontal: spacing.lg,
        },
        menuLogoutText: {
          ...typography.body2,
          color: colors.expense,
          fontWeight: '600',
        },
      }),
    [colors, spacing, typography, borderRadius, insets],
  );

  const openProfileSetup = () => {
    setMenuVisible(false);
    navigation.navigate('ProfileSetup');
  };

  const handleLogout = async () => {
    setMenuVisible(false);

    logout();
  };
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <Text style={styles.appName}>All Is Well</Text>
        <TouchableOpacity
          onPress={() => setMenuVisible(true)}
          activeOpacity={0.8}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* ── Tab Content ── */}
      <View style={styles.content}>
        {activeTab === 'expense' ? <ExpenseTracker /> : <BudgetScreen />}
      </View>

      {/* ── Custom Tab Bar ── */}
      <View style={styles.tabBar}>
        {TABS.map(({ key, label }) => {
          const isActive = activeTab === key;
          return (
            <TouchableOpacity
              key={key}
              style={styles.tab}
              onPress={() => setActiveTab(key)}
              activeOpacity={0.7}
            >
              {isActive && <View style={styles.tabIndicator} />}
              <Text
                style={[
                  styles.tabLabel,
                  { color: isActive ? colors.primary : colors.textSecondary },
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ── Profile Menu Modal ── */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        {/* Wrapping View ensures backdrop and menu are in the same stacking context */}
        <View style={{ flex: 1 }}>
          {/* Backdrop — tap outside to close */}
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={() => setMenuVisible(false)}
          />

          {/* Menu panel — rendered on top of backdrop */}
          <View style={styles.menu}>
            {/* User info */}
            <View style={styles.menuUserBlock}>
              <Text style={styles.menuName} numberOfLines={1}>
                {userName}
              </Text>
              <Text style={styles.menuEmail} numberOfLines={1}>
                {userEmail}
              </Text>
            </View>

            {/* Update Profile */}
            <TouchableOpacity
              style={styles.menuItem}
              onPress={openProfileSetup}
            >
              <Text style={styles.menuItemText}>Update Profile</Text>
              <Text style={styles.menuChevron}>›</Text>
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            {/* Theme toggle */}
            <View style={styles.menuItem}>
              <Text style={styles.menuItemText}>
                {isDark ? 'Dark Mode' : 'Light Mode'}
              </Text>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={isDark ? colors.primaryLight : '#fff'}
                style={{ transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }] }}
              />
            </View>

            <View style={styles.menuDivider} />

            {/* Logout */}
            <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
              <Text style={styles.menuLogoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
