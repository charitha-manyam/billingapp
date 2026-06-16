import React from 'react';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { Spacing, FontSize } from '../../constants';

interface SectionHeaderProps {
  title: string;
  variant?: 'default' | 'label';
  style?: ViewStyle;
}

export function SectionHeader({ title, variant = 'default', style }: SectionHeaderProps) {
  const theme = useTheme();

  if (variant === 'label') {
    return (
      <Text style={[styles.label, { color: theme.colors.onSurfaceVariant }, style]}>{title}</Text>
    );
  }

  return <Text style={[styles.title, { color: theme.colors.onSurface }, style]}>{title}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSize.xs,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginLeft: 4,
    marginBottom: 2,
  },
});
