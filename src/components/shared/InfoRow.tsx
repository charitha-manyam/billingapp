import React from 'react';
import type { TextStyle } from 'react-native';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, FontSize } from '../../constants';

interface InfoRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
  iconSize?: number;
  iconColor?: string;
  textStyle?: TextStyle;
  gap?: number;
}

export function InfoRow({
  icon,
  text,
  iconSize = 14,
  iconColor,
  textStyle,
  gap = Spacing.xs,
}: InfoRowProps) {
  const theme = useTheme();
  const color = iconColor ?? theme.colors.onSurfaceVariant;

  return (
    <View style={[styles.row, { gap }]}>
      <Ionicons name={icon} size={iconSize} color={color} />
      <Text style={[styles.text, { color: theme.colors.onSurfaceVariant }, textStyle]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: FontSize.sm,
  },
});
