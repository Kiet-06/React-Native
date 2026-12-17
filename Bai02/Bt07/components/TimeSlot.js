import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

// Props: time (chuỗi giờ), selected (true/false), onPress (hàm khi nhấn)
export default function TimeSlot({ time, selected, onPress }) {
  return (
    <Pressable
      style={[styles.slot, selected && styles.slotActive]}
      onPress={onPress}
    >
      <Text style={[styles.text, selected && styles.textActive]}>{time}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  slot: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    marginRight: 10,
    marginBottom: 10,
  },
  slotActive: { backgroundColor: '#0F766E', borderColor: '#0F766E' },
  text: { fontSize: 15, fontWeight: '600', color: '#111827' },
  textActive: { color: '#FFFFFF' },
});