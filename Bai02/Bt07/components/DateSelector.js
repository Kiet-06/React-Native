import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet } from 'react-native';

// Props: days (mảng ngày), selectedKey (key ngày đang chọn), onSelect (hàm chọn ngày)
export default function DateSelector({ days, selectedKey, onSelect }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {days.map((day) => {
        const active = day.key === selectedKey;
        return (
          <Pressable
            key={day.key}
            style={[styles.item, active && styles.itemActive]}
            onPress={() => onSelect(day)}
          >
            <Text style={[styles.label, active && styles.textActive]}>{day.dayLabel}</Text>
            <Text style={[styles.date, active && styles.textActive]}>{day.date}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingVertical: 4 },
  item: {
    width: 58,
    alignItems: 'center',
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  itemActive: { backgroundColor: '#0F766E', borderColor: '#0F766E' },
  label: { fontSize: 13, color: '#6B7280', fontWeight: '600' },
  date: { fontSize: 20, fontWeight: 'bold', color: '#111827', marginTop: 4 },
  textActive: { color: '#FFFFFF' },
});