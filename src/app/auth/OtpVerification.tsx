import React, { useRef, useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../../services/superbase';
import { useTheme } from '../../context/ThemeContext';
import { scale } from '../../theme';
import Heading from '../../components/atoms/heading';
import CustomButton from '../../components/atoms/customButton';

const OTP_LENGTH = 6;

export default function OtpVerification({ route, navigation }: any) {
  const { email } = route.params as { email: string };
  const { theme } = useTheme();
  const { colors, spacing, typography, borderRadius } = theme;

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const inputRefs = useRef<Array<TextInput | null>>(Array(OTP_LENGTH).fill(null));
  const cooldownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const otp = digits.join('');
  const isComplete = otp.length === OTP_LENGTH;

  // ─── OTP box handlers ────────────────────────────────────────────────────────

  const handleChange = useCallback((text: string, index: number) => {
    // Accept only digits
    const digit = text.replace(/[^0-9]/g, '').slice(-1);
    const next = [...digits];
    next[index] = digit;
    setDigits(next);

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }, [digits]);

  const handleKeyPress = useCallback((key: string, index: number) => {
    if (key === 'Backspace') {
      if (digits[index]) {
        // Clear current box
        const next = [...digits];
        next[index] = '';
        setDigits(next);
      } else if (index > 0) {
        // Move to previous box and clear it
        const next = [...digits];
        next[index - 1] = '';
        setDigits(next);
        inputRefs.current[index - 1]?.focus();
      }
    }
  }, [digits]);

  // ─── Verify OTP ──────────────────────────────────────────────────────────────

  const verify = async () => {
    if (!isComplete || verifying) return;

    try {
      setVerifying(true);
      const { error } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: 'email',
      });

      if (error) {
        Alert.alert('Invalid Code', error.message);
        // Clear digits and re-focus first box
        setDigits(Array(OTP_LENGTH).fill(''));
        inputRefs.current[0]?.focus();
      }
      // On success, Supabase updates the session → RootNavigator auto-navigates to Home
    } finally {
      setVerifying(false);
    }
  };

  // ─── Resend ───────────────────────────────────────────────────────────────────

  const startCooldown = () => {
    setResendCooldown(60);
    cooldownRef.current = setInterval(() => {
      setResendCooldown(prev => {
        if (prev <= 1) {
          clearInterval(cooldownRef.current!);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const resend = async () => {
    if (resendCooldown > 0 || resending) return;

    try {
      setResending(true);
      const { error } = await supabase.auth.resend({ type: 'signup', email });

      if (error) {
        Alert.alert('Resend Failed', error.message);
      } else {
        setDigits(Array(OTP_LENGTH).fill(''));
        inputRefs.current[0]?.focus();
        startCooldown();
      }
    } finally {
      setResending(false);
    }
  };

  // ─── Styles ───────────────────────────────────────────────────────────────────

  const styles = useMemo(
    () =>
      StyleSheet.create({
        safe: { flex: 1, backgroundColor: colors.background },
        inner: { flex: 1, justifyContent: 'center', paddingHorizontal: spacing.xl },
        subtitle: {
          ...typography.body2,
          color: colors.textSecondary,
          textAlign: 'center',
          marginBottom: spacing.xxxl,
        },
        emailHighlight: { color: colors.primary, fontWeight: '600' },
        boxRow: {
          flexDirection: 'row',
          justifyContent: 'center',
          gap: spacing.sm,
          marginBottom: spacing.xxxl,
        },
        box: {
          width: scale(46),
          height: scale(56),
          borderRadius: borderRadius.md,
          borderWidth: 2,
          borderColor: colors.border,
          backgroundColor: colors.inputBackground,
          justifyContent: 'center',
          alignItems: 'center',
        },
        boxFilled: { borderColor: colors.primary, backgroundColor: colors.primaryLight },
        boxText: {
          ...typography.h2,
          color: colors.textPrimary,
          textAlign: 'center',
        },
        hiddenInput: {
          position: 'absolute',
          width: 1,
          height: 1,
          opacity: 0,
        },
        resendRow: {
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: spacing.xl,
          gap: spacing.xs,
        },
        resendLabel: { ...typography.body2, color: colors.textSecondary },
        resendBtn: { ...typography.body2, color: colors.primary, fontWeight: '600' },
        resendDisabled: { color: colors.placeholder },
        backBtn: {
          marginTop: spacing.lg,
          alignItems: 'center',
        },
        backText: { ...typography.body2, color: colors.textSecondary },
      }),
    [colors, spacing, typography, borderRadius],
  );

  // ─── Render ───────────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.inner}>
          <Heading variant="h1" align="center" mb={spacing.md}>
            Verify Email
          </Heading>

          <Text style={styles.subtitle}>
            Enter the 6-digit code sent to{'\n'}
            <Text style={styles.emailHighlight}>{email}</Text>
          </Text>

          {/* OTP Boxes */}
          <View style={styles.boxRow}>
            {digits.map((digit, i) => (
              <TouchableOpacity
                key={i}
                activeOpacity={1}
                onPress={() => inputRefs.current[i]?.focus()}
              >
                <View style={[styles.box, digit ? styles.boxFilled : null]}>
                  <TextInput
                    ref={ref => { inputRefs.current[i] = ref; }}
                    style={styles.boxText}
                    value={digit}
                    onChangeText={text => handleChange(text, i)}
                    onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, i)}
                    keyboardType="number-pad"
                    maxLength={1}
                    selectTextOnFocus
                    caretHidden
                    autoFocus={i === 0}
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <CustomButton
            title="Verify & Continue"
            onPress={verify}
            loading={verifying}
            disabled={!isComplete}
          />

          {/* Resend */}
          <View style={styles.resendRow}>
            <Text style={styles.resendLabel}>Didn't receive a code?</Text>
            <TouchableOpacity onPress={resend} disabled={resendCooldown > 0 || resending}>
              <Text
                style={[styles.resendBtn, resendCooldown > 0 && styles.resendDisabled]}
              >
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Back to signup */}
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.navigate('SignUp')}
          >
            <Text style={styles.backText}>← Back to Sign Up</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
