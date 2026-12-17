import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function WeekBar({ days, selected, onSelect }) {
  return (
    <View style={styles.row}>
      {days.map((day) => {
        const active = day.index === selected;
        return (
          <TouchableOpacity
            key={day.index}
            style={[styles.item, active && styles.itemActive]}
            onPress={() => onSelect(day.index)}
            activeOpacity={0.7}
          >
            <Text style={[styles.label, active && styles.textActive]}>{day.label}</Text>
            <Text style={[styles.date, active && styles.textActive]}>{day.date}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  item: { alignItems: 'center', paddingVertical: 8, width: 46, borderRadius: 12 },
  itemActive: { backgroundColor: '#1E3A8A' },
  label: { fontSize: 13, color: '#6B7280', fontWeight: '600' },
  date: { fontSize: 18, color: '#111827', fontWeight: 'bold', marginTop: 4 },
  textActive: { color: '#FFFFFF' },
});