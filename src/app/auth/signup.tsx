import React, { useState, useMemo } from 'react';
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
// import { supabase } from '../../services/superbase';
import { useTheme } from '../../context/ThemeContext';
import { scale } from '../../theme';
import CustomButton from '../../components/atoms/customButton';
import { isValidEmail, isStrongPassword } from '../../utils/validators';
import { authApi } from '../../services/api';

import { useAuth } from '../../context/AuthContext';
import { RegisterRequest, RegisterResponse } from '../../types/auth.types';
import { RootStackParamList } from '../../types/navigator.type';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

function getStrength(pass: string): 0 | 1 | 2 | 3 | 4 {
  if (!pass) return 0;
  let s = 0;
  if (pass.length >= 8) s++;
  if (/[A-Z]/.test(pass)) s++;
  if (/[a-z]/.test(pass)) s++;
  if (/[0-9]/.test(pass)) s++;
  if (/[^A-Za-z0-9]/.test(pass)) s++;
  return Math.min(4, s) as 0 | 1 | 2 | 3 | 4;
}

const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];
type SignUpProps = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

export default function SignUp({ navigation }: SignUpProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const { loginUser } = useAuth();
  const { theme } = useTheme();
  const { colors, spacing, borderRadius, typography } = theme;

  const emailError =
    email.length > 0 && !isValidEmail(email)
      ? 'Enter a valid email address'
      : '';
  const passwordError =
    password.length > 0 && !isStrongPassword(password)
      ? 'Min 8 chars, uppercase, lowercase & number'
      : '';
  const confirmError =
    confirmPassword.length > 0 && confirmPassword !== password
      ? 'Passwords do not match'
      : '';
  const confirmOk = confirmPassword.length > 0 && confirmPassword === password;

  const strength = getStrength(password);
  const strengthColor =
    strength <= 1
      ? colors.expense
      : strength === 2
      ? colors.warning
      : strength === 3
      ? colors.secondary
      : '#15803D';

  const isFormValid = useMemo(
    () =>
      isValidEmail(email) &&
      isStrongPassword(password) &&
      confirmPassword === password &&
      confirmPassword.length > 0,
    [email, password, confirmPassword],
  );

  const signUp = async () => {
    if (!isFormValid) return;

    try {
      setLoading(true);

      const name = email
        .split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase());

      const response = await authApi.register({
        name,
        email,
        password,
      });

      if (response.data.success) {
        await loginUser(response.data);

        Alert.alert('Success', response.data.message, [
          {
            text: 'OK',
            onPress: () => navigation.replace('Home'),
          },
        ]);
      }

      if (response.data.success) {
        await loginUser(response.data);

        Alert.alert('Success', response.data.message, [
          {
            text: 'OK',
            onPress: () => navigation.replace('Home'), // Change to your home screen
          },
        ]);
      }
    } catch (error: any) {
      Alert.alert(
        'Signup Failed',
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
        },

        // App name header — centered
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

        // Section divider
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
        inputError: { borderColor: colors.error },
        inputOk: { borderColor: colors.secondary },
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

        // Feedback
        errorText: {
          ...typography.caption,
          color: colors.error,
          marginTop: spacing.xs,
        },
        okText: {
          ...typography.caption,
          color: colors.secondary,
          marginTop: spacing.xs,
        },

        // Strength bar
        strengthRow: {
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: spacing.sm,
          gap: spacing.xs,
        },
        strengthSeg: { flex: 1, height: scale(3), borderRadius: scale(2) },
        strengthLabel: {
          ...typography.caption,
          fontWeight: '600',
          width: scale(42),
        },

        // Bottom
        loginRow: {
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: spacing.xl,
          gap: spacing.xs,
        },
        loginLabel: { ...typography.body2, color: colors.textSecondary },
        loginLink: {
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
            {/* App Name — centered */}
            <View style={styles.header}>
              <Text style={styles.appName}>All Is Well</Text>
              <Text style={styles.tagline}>Track smarter, live better</Text>
            </View>

            <Text style={styles.sectionLabel}>Create your account</Text>

            {/* Email */}
            <View style={styles.field}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={[
                  styles.input,
                  emailError
                    ? styles.inputError
                    : email.length > 0
                    ? styles.inputOk
                    : null,
                ]}
                placeholder="you@example.com"
                placeholderTextColor={colors.placeholder}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                returnKeyType="next"
                autoCorrect={false}
              />
              {!!emailError && (
                <Text style={styles.errorText}>{emailError}</Text>
              )}
              {email.length > 0 && !emailError && (
                <Text style={styles.okText}>✓ Valid email</Text>
              )}
            </View>

            {/* Password */}
            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={[
                    styles.input,
                    styles.inputWithToggle,
                    passwordError ? styles.inputError : null,
                  ]}
                  placeholder="Create a password"
                  placeholderTextColor={colors.placeholder}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  returnKeyType="next"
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
              {password.length > 0 && (
                <View style={styles.strengthRow}>
                  {[1, 2, 3, 4].map(i => (
                    <View
                      key={i}
                      style={[
                        styles.strengthSeg,
                        {
                          backgroundColor:
                            i <= strength ? strengthColor : colors.border,
                        },
                      ]}
                    />
                  ))}
                  <Text
                    style={[styles.strengthLabel, { color: strengthColor }]}
                  >
                    {STRENGTH_LABELS[strength]}
                  </Text>
                </View>
              )}
              {!!passwordError && (
                <Text style={styles.errorText}>{passwordError}</Text>
              )}
            </View>

            {/* Confirm Password */}
            <View style={[styles.field, { marginBottom: spacing.xxl }]}>
              <Text style={styles.label}>Confirm Password</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={[
                    styles.input,
                    styles.inputWithToggle,
                    confirmError
                      ? styles.inputError
                      : confirmOk
                      ? styles.inputOk
                      : null,
                  ]}
                  placeholder="Repeat your password"
                  placeholderTextColor={colors.placeholder}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirm}
                  returnKeyType="done"
                  onSubmitEditing={signUp}
                />
                <TouchableOpacity
                  style={styles.eyeToggle}
                  onPress={() => setShowConfirm(p => !p)}
                >
                  <Text style={styles.eyeText}>
                    {showConfirm ? 'Hide' : 'Show'}
                  </Text>
                </TouchableOpacity>
              </View>
              {!!confirmError && (
                <Text style={styles.errorText}>{confirmError}</Text>
              )}
              {confirmOk && (
                <Text style={styles.okText}>✓ Passwords match</Text>
              )}
            </View>

            <CustomButton
              title="Create Account"
              onPress={signUp}
              loading={loading}
              disabled={!isFormValid}
            />

            <View style={styles.loginRow}>
              <Text style={styles.loginLabel}>Already have an account?</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLink}>Log In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
