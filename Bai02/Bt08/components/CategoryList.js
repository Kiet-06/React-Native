import React from 'react';
import { FlatList, Pressable, Text, StyleSheet } from 'react-native';

export default function CategoryList({ categories, selected, onSelect }) {
  return (
    <FlatList
      data={categories}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(c) => c}
      contentContainerStyle={{ paddingVertical: 12 }}
      renderItem={({ item }) => {
        const active = item === selected;
        return (
          <Pressable onPress={() => onSelect(item)} style={[styles.chip, active && styles.chipActive]}>
            <Text style={[styles.text, active && styles.textActive]}>{item}</Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#E2E8F0', marginRight: 8 },
  chipActive: { backgroundColor: '#0E7490' },
  text: { color: '#334155', fontWeight: '600' },
  textActive: { color: '#fff' },
});