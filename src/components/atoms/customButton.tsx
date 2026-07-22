import React, { useMemo } from 'react';
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { scale } from '../../theme';

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  style?: ViewStyle;
}

const CustomButton = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  style,
}: Props) => {
  const { theme } = useTheme();
  const { colors, typography, borderRadius } = theme;
  const isDisabled = disabled || loading;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        base: {
          height: scale(50),
          borderRadius: borderRadius.md,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: scale(16),
        },
        primary: { backgroundColor: colors.primary },
        secondary: {
          backgroundColor: colors.inputBackground,
          borderWidth: 1,
          borderColor: colors.border,
        },
        danger: { backgroundColor: colors.expense },
        primaryText: { ...typography.button, color: '#FFFFFF' },
        secondaryText: { ...typography.button, color: colors.textPrimary },
        dangerText: { ...typography.button, color: '#FFFFFF' },
        disabled: { opacity: 0.55 },
      }),
    [colors, typography, borderRadius],
  );

  const textStyle =
    variant === 'secondary' ? styles.secondaryText
    : variant === 'danger'  ? styles.dangerText
    : styles.primaryText;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={isDisabled}
      style={[styles.base, styles[variant], isDisabled && styles.disabled, style]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'secondary' ? colors.primary : '#fff'} />
      ) : (
        <Text style={textStyle}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;