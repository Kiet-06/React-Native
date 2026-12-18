import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import TravelHeader from '../components/TravelHeader';
import FavoriteCard from '../components/FavoriteCard';
import { DESTINATIONS } from '../data/destinations';
import { useFavorites } from '../context/FavoritesContext';

export default function FavoritesScreen({ navigation }) {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const data = DESTINATIONS.filter((d) => favoriteIds.includes(d.id));

  return (
    <View style={styles.container}>
      <TravelHeader
        title="Địa điểm yêu thích"
        subtitle={`${data.length} địa điểm đã lưu`}
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />
      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 16, flexGrow: 1 }}
        ListEmptyComponent={<Text style={styles.empty}>Chưa có địa điểm yêu thích 💔{'\n'}Hãy nhấn ❤️ ở Trang chủ nhé!</Text>}
        renderItem={({ item }) => (
          <FavoriteCard
            item={item}
            onPress={() => navigation.navigate('Detail', { id: item.id })}
            onRemove={() => toggleFavorite(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  empty: { textAlign: 'center', color: '#64748B', marginTop: 60, fontSize: 16, lineHeight: 26 },
});