import React, { useState } from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DestinationCard({ item, isFavorite, onPress, onToggleFavorite }) {
  const [failed, setFailed] = useState(false);
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {failed ? (
        <View style={[styles.image, styles.fallback, { backgroundColor: item.color }]}>
          <Text style={{ fontSize: 56 }}>{item.emoji}</Text>
        </View>
      ) : (
        <Image source={{ uri: item.image }} style={styles.image} onError={() => setFailed(true)} />
      )}
      <Pressable style={styles.heart} onPress={onToggleFavorite}>
        <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={22} color={isFavorite ? '#EF4444' : '#334155'} />
      </Pressable>
      <View style={styles.info}>
        <View style={styles.row}>
          <Text style={styles.name}>{item.name}</Text>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color="#F59E0B" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
        <Text style={styles.location}>📍 {item.location}</Text>
        <Text style={styles.price}>Từ {item.price}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 16, marginBottom: 16, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  image: { width: '100%', height: 170 },
  fallback: { alignItems: 'center', justifyContent: 'center' },
  heart: { position: 'absolute', top: 12, right: 12, backgroundColor: '#fff', borderRadius: 20, padding: 8 },
  info: { padding: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  rating: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { marginLeft: 4, fontWeight: '600' },
  location: { color: '#64748B', marginTop: 4 },
  price: { color: '#0E7490', fontWeight: '700', marginTop: 6 },
});