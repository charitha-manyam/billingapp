import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BorderRadius } from '../../constants';

interface IconBoxProps {
  icon: keyof typeof Ionicons.glyphMap;
  iconSize?: number;
  iconColor: string;
  backgroundColor: string;
  size?: number;
  borderRadius?: number;
}

export function IconBox({
  icon,
  iconSize = 22,
  iconColor,
  backgroundColor,
  size = 44,
  borderRadius = BorderRadius.lg,
}: IconBoxProps) {
  return (
    <View style={[styles.box, { width: size, height: size, borderRadius, backgroundColor }]}>
      <Ionicons name={icon} size={iconSize} color={iconColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
