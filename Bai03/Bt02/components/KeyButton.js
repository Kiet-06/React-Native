import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function KeyButton({ label, color, edge, textColor, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.key,
        { backgroundColor: color, borderBottomColor: edge },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  key: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 12,
    borderBottomWidth: 6,
  },
  pressed: { borderBottomWidth: 2, marginTop: 4 },
  text: { fontSize: 16, fontWeight: 'bold' },
});