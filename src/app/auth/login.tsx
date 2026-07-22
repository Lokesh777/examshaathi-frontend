import React, { useMemo, useState } from 'react';
import {
  View,
  TextInput,
  Alert,
  StyleSheet,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { scale } from '../../theme';
import CustomButton from '../../components/atoms/customButton';
import { authApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function Login({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const { theme } = useTheme();
  const { colors, spacing, borderRadius, typography } = theme;

  const signIn = async () => {
    if (!email.trim() || !password) return;

    try {
      setLoading(true);

      const res = await authApi.login({
        email: email.trim(),
        password,
      });
     console.log(res.data);
      if (res.data.success) {
        await loginUser(res.data);
      }
    } catch (error: any) {
      Alert.alert(
        'Login Failed',
        error?.response?.data?.message || 'Something went wrong',
      );
    } finally {
      setLoading(false);
    }
  };

  const styles = useMemo(
    () =>
      StyleSheet.create({
        safe: { flex: 1, backgroundColor: colors.background },
        scroll: { flexGrow: 1 },
        inner: {
          paddingHorizontal: spacing.xl,
          paddingTop: spacing.xxxl,
          paddingBottom: spacing.xxxl,
          flex: 1,
          justifyContent: 'center',
        },

        // App name — centered
        header: { marginBottom: spacing.xxxl, alignItems: 'center' },
        appName: {
          fontSize: scale(38),
          fontWeight: '800',
          color: colors.primary,
          letterSpacing: -1,
          textAlign: 'center',
        },
        tagline: {
          ...typography.body2,
          color: colors.textSecondary,
          marginTop: spacing.xs,
          textAlign: 'center',
        },

        sectionLabel: {
          ...typography.h4,
          color: colors.textPrimary,
          marginBottom: spacing.xl,
        },

        // Field
        field: { marginBottom: spacing.lg },
        label: {
          ...typography.label,
          color: colors.textSecondary,
          marginBottom: spacing.xs,
        },

        // Input
        inputWrapper: { position: 'relative' },
        input: {
          ...typography.body1,
          color: colors.textPrimary,
          backgroundColor: colors.inputBackground,
          borderWidth: 1.5,
          borderColor: colors.border,
          borderRadius: borderRadius.md,
          paddingHorizontal: scale(14),
          height: scale(50),
        },
        inputWithToggle: { paddingRight: scale(56) },

        eyeToggle: {
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: scale(50),
          justifyContent: 'center',
          alignItems: 'center',
        },
        eyeText: {
          ...typography.caption,
          color: colors.textSecondary,
          fontWeight: '600',
        },

        forgotRow: {
          alignItems: 'flex-end',
          marginTop: spacing.sm,
          marginBottom: spacing.xxl,
        },
        forgotText: {
          ...typography.caption,
          color: colors.primary,
          fontWeight: '600',
        },

        signupRow: {
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: spacing.xl,
          gap: spacing.xs,
        },
        signupLabel: { ...typography.body2, color: colors.textSecondary },
        signupLink: {
          ...typography.body2,
          color: colors.primary,
          fontWeight: '700',
        },
      }),
    [colors, spacing, borderRadius, typography],
  );

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.inner}>
            {/* App Name */}
            <View style={styles.header}>
              <Text style={styles.appName}>All Is Well</Text>
              <Text style={styles.tagline}>Welcome back</Text>
            </View>

            <Text style={styles.sectionLabel}>Sign in to your account</Text>

            {/* Email */}
            <View style={styles.field}>
              <Text style={styles.label}>📧Email</Text>
              <TextInput
                style={styles.input}
                placeholder="you@example.com"
                placeholderTextColor={colors.placeholder}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                returnKeyType="next"
                autoCorrect={false}
              />
            </View>

            {/* Password */}
            <View style={styles.field}>
              <Text style={styles.label}>🔒Password</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={[styles.input, styles.inputWithToggle]}
                  placeholder="Your password"
                  placeholderTextColor={colors.placeholder}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  returnKeyType="done"
                  onSubmitEditing={signIn}
                />
                <TouchableOpacity
                  style={styles.eyeToggle}
                  onPress={() => setShowPassword(p => !p)}
                >
                  <Text style={styles.eyeText}>
                    {showPassword ? 'Hide' : 'Show'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Forgot password */}
            <View style={styles.forgotRow}>
              <TouchableOpacity>
                <Text style={styles.forgotText}>Forgot password?</Text>
              </TouchableOpacity>
            </View>

            <CustomButton
              title="Log In"
              onPress={signIn}
              loading={loading}
              disabled={!email.trim() || !password}
            />

            <View style={styles.signupRow}>
              <Text style={styles.signupLabel}>Don't have an account?</Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                <Text style={styles.signupLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
