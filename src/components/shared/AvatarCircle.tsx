import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { FontSize } from '../../constants';
import { getInitials } from '../../utils';

interface AvatarCircleProps {
  name: string;
  size?: number;
  backgroundColor?: string;
  textColor?: string;
  fontSize?: number;
}

export function AvatarCircle({
  name,
  size = 44,
  backgroundColor = '#0D9488',
  textColor = '#fff',
  fontSize = FontSize.md,
}: AvatarCircleProps) {
  return (
    <View
      style={[
        styles.avatar,
        { width: size, height: size, borderRadius: size / 2, backgroundColor },
      ]}
    >
      <Text style={[styles.text, { color: textColor, fontSize }]}>{getInitials(name)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '800',
  },
});
