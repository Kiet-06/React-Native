import React, { useState } from 'react';
import { View, Text, FlatList, ImageBackground, StyleSheet } from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import TravelHeader from '../components/TravelHeader';
import CategoryList from '../components/CategoryList';
import DestinationCard from '../components/DestinationCard';
import { DESTINATIONS, CATEGORIES } from '../data/destinations';
import { useFavorites } from '../context/FavoritesContext';

export default function HomeScreen({ navigation }) {
  const [category, setCategory] = useState('Tất cả');
  const { isFavorite, toggleFavorite } = useFavorites();
  const data = category === 'Tất cả' ? DESTINATIONS : DESTINATIONS.filter((d) => d.category === category);

  const Header = (
    <View>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=1000' }}
        style={styles.banner}
        imageStyle={{ borderRadius: 18 }}
      >
        <View style={styles.overlay}>
          <Text style={styles.bannerTitle}>Khám phá vẻ đẹp Việt Nam</Text>
          <Text style={styles.bannerSub}>Hơn 8 điểm đến đang chờ bạn</Text>
        </View>
      </ImageBackground>
      <CategoryList categories={CATEGORIES} selected={category} onSelect={setCategory} />
    </View>
  );

  return (
    <View style={styles.container}>
      <TravelHeader
        title="Khám phá du lịch"
        subtitle="Xin chào, Kiệt 👋"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />
      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        ListHeaderComponent={Header}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            isFavorite={isFavorite(item.id)}
            onToggleFavorite={() => toggleFavorite(item.id)}
            onPress={() => navigation.navigate('Detail', { id: item.id })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  banner: { height: 160, backgroundColor: '#0EA5E9', borderRadius: 18 },
  overlay: { flex: 1, justifyContent: 'flex-end', padding: 16, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 18 },
  bannerTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
  bannerSub: { color: '#E0F2FE', marginTop: 2 },
});