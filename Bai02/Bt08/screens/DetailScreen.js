import React from 'react';
import { View, Text, Image, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DESTINATIONS } from '../data/destinations';
import { useFavorites } from '../context/FavoritesContext';

export default function DetailScreen({ route }) {
  const item = DESTINATIONS.find((d) => d.id === route.params.id);
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(item.id);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: item.image }} style={[styles.image, { backgroundColor: item.color }]} />
      <View style={styles.body}>
        <Text style={styles.name}>{item.emoji} {item.name}</Text>
        <Text style={styles.location}>📍 {item.location} · ⭐ {item.rating}</Text>
        <Text style={styles.price}>Từ {item.price}</Text>
        <Text style={styles.sectionTitle}>Giới thiệu</Text>
        <Text style={styles.desc}>{item.description}</Text>
        <Pressable style={[styles.btn, fav && styles.btnActive]} onPress={() => toggleFavorite(item.id)}>
          <Ionicons name={fav ? 'heart' : 'heart-outline'} size={20} color="#fff" />
          <Text style={styles.btnText}>{fav ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 260 },
  body: { padding: 20 },
  name: { fontSize: 26, fontWeight: '800', color: '#0F172A' },
  location: { color: '#64748B', marginTop: 6 },
  price: { color: '#0E7490', fontSize: 18, fontWeight: '700', marginTop: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginTop: 20 },
  desc: { color: '#334155', lineHeight: 24, marginTop: 8, fontSize: 15 },
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0E7490', padding: 14, borderRadius: 14, marginTop: 24 },
  btnActive: { backgroundColor: '#EF4444' },
  btnText: { color: '#fff', fontWeight: '700', marginLeft: 8, fontSize: 16 },
});