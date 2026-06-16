import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { Spacing, FontSize, BorderRadius } from '../../constants';
import { getStatusColor, getStatusLabel } from '../../utils';

interface StatusBadgeProps {
  status: string;
  variant?: 'light' | 'dark';
}

export function StatusBadge({ status, variant = 'light' }: StatusBadgeProps) {
  const color = getStatusColor(status);
  const isDark = variant === 'dark';

  return (
    <View
      style={[styles.badge, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : color + '20' }]}
    >
      <Text style={[styles.text, { color: isDark ? '#FFFFFF' : color }]}>
        {getStatusLabel(status)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.round,
  },
  text: {
    fontSize: FontSize.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
