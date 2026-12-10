import { View, Text, Pressable } from 'react-native';
import { PLACES } from '../data';

export default function HomeScreen({ navigation }) {
  const tile = (p) => (
    <Pressable
      key={p.id}
      onPress={() => navigation.navigate('Chi tiết', { id: p.id })}
      style={{ flex: 1, backgroundColor: p.color, borderRadius: 20, padding: 12, justifyContent: 'space-between', overflow: 'hidden' }}>
      <Text style={{ fontSize: 28 }}>{p.icon}</Text>
      <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>{p.name}</Text>
    </Pressable>
  );
  const row = { flex: 1, flexDirection: 'row', gap: 10 };

  return (
    <View style={{ flex: 1, padding: 14, gap: 10 }}>
      <Text style={{ fontSize: 22, fontWeight: '800' }}>Khám phá Việt Nam 👋</Text>
      <Pressable
        onPress={() => navigation.navigate('Danh sách')}
        style={{ backgroundColor: '#fff', borderWidth: 1, borderColor: '#cbd5e1', padding: 14, borderRadius: 18 }}>
        <Text style={{ fontSize: 16, color: '#64748b' }}>🔍 Tìm điểm đến...</Text>
      </Pressable>
      <View style={row}>{tile(PLACES[0])}</View>
      <View style={row}>{PLACES.slice(1, 3).map(tile)}</View>
      <View style={row}>{PLACES.slice(3, 5).map(tile)}</View>
    </View>
  );
}