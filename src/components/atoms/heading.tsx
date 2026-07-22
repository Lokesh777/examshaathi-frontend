import React, { useMemo } from 'react';
import { Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

type HeadingVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'label' | 'caption';

interface Props {
  children: React.ReactNode;
  variant?: HeadingVariant;
  align?: 'left' | 'center' | 'right';
  color?: string;
  mt?: number;
  mb?: number;
}

const Heading = ({
  children,
  variant = 'h2',
  align = 'left',
  color,
  mt,
  mb,
}: Props) => {
  const { theme } = useTheme();
  const { colors, typography } = theme;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        h1: { ...typography.h1, color: colors.textPrimary },
        h2: { ...typography.h2, color: colors.textPrimary },
        h3: { ...typography.h3, color: colors.textPrimary },
        h4: { ...typography.h4, color: colors.textPrimary },
        label: { ...typography.label, color: colors.textSecondary },
        caption: { ...typography.caption, color: colors.textSecondary },
      }),
    [colors, typography],
  );

  return (
    <Text
      accessibilityRole="header"
      style={[
        styles[variant],
        {
          textAlign: align,
          marginTop: mt,
          marginBottom: mb,
          ...(color ? { color } : {}),
        },
      ]}
    >
      {children}
    </Text>
  );
};

export default Heading;