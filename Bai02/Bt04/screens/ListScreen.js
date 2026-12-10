import { useState } from 'react';
import { FlatList, TextInput } from 'react-native';
import Ticket from '../components/Ticket';
import { PLACES } from '../data';

export default function ListScreen({ navigation }) {
  const [search, setSearch] = useState('');
  return (
    <FlatList
      data={PLACES.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))}
      keyExtractor={(p) => p.id}
      contentContainerStyle={{ padding: 16, gap: 12 }}
      ListHeaderComponent={
        <TextInput value={search} onChangeText={setSearch} placeholder="🔍 Tìm điểm đến"
          style={{ backgroundColor: '#fff', padding: 12, borderRadius: 30 }} />
      }
      renderItem={({ item }) => (
        <Ticket place={item} onPress={() => navigation.navigate('Chi tiết', { id: item.id })} />
      )}
    />
  );
}