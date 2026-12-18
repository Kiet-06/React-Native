import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const PALETTE = {
  error: { bar: '#F06A6A', bg: '#3F2A2E', text: '#FFC9C9' },
  success: { bar: '#5EC8A8', bg: '#23403A', text: '#BFF0E0' },
  info: { bar: '#8A94A3', bg: '#343B45', text: '#C9D0DA' },
};

export default function StatusMessage({ type, message }) {
  const c = PALETTE[type] || PALETTE.info;
  return (
    <View style={[styles.box, { backgroundColor: c.bg }]}>
      <View style={[styles.bar, { backgroundColor: c.bar }]} />
      <Text style={[styles.text, { color: c.text }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'stretch',
    borderRadius: 8,
    overflow: 'hidden',
  },
  bar: { width: 5 },
  text: { flex: 1, padding: 12, fontSize: 14, lineHeight: 20 },
});
