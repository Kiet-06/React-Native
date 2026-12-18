import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function FavoriteCard({ item, onPress, onRemove }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: item.image }} style={[styles.image, { backgroundColor: item.color }]} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.emoji} {item.name}</Text>
        <Text style={styles.location}>📍 {item.location}</Text>
        <Text style={styles.price}>{item.price}</Text>
      </View>
      <Pressable onPress={onRemove} style={styles.remove}>
        <Ionicons name="trash-outline" size={22} color="#EF4444" />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 10, marginBottom: 12, elevation: 2 },
  image: { width: 80, height: 80, borderRadius: 12 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  location: { color: '#64748B', marginTop: 2 },
  price: { color: '#0E7490', fontWeight: '700', marginTop: 4 },
  remove: { padding: 8 },
});