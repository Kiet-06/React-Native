
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function StatsCard({ notes }) {
  const total = notes.length;

  const categories = [...new Set(notes.map(n => n.category))].length;

  return (
    <View style={styles.container}>
      <View style={styles.item}>
        <Ionicons name="document-text-outline" size={22} color="#E9A66B" />
        <Text style={styles.number}>{total}</Text>
        <Text style={styles.label}>Ghi chú</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.item}>
        <Ionicons name="albums-outline" size={22} color="#E9A66B" />
        <Text style={styles.number}>{categories}</Text>
        <Text style={styles.label}>Danh mục</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#1B2835',
    borderRadius: 18,
    padding: 20,
    marginBottom: 25,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  number: {
    color: '#F5F0E8',
    fontSize: 25,
    fontWeight: 'bold',
  },
  label: {
    color: '#91A0AD',
    fontSize: 12,
  },
  divider: {
    width: 1,
    backgroundColor: '#30404D',
  },
});
