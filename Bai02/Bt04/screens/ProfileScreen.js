import { useContext } from 'react';
import { ScrollView, Text } from 'react-native';
import Ticket from '../components/Ticket';
import { PLACES, Saved } from '../data';

export default function ProfileScreen({ navigation }) {
  const { saved } = useContext(Saved);
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: '900' }}>Nguyễn Anh Kiệt</Text>
      <Text>Chuyến đi đã lưu: {saved.length}</Text>
      {PLACES.filter((p) => saved.includes(p.id)).map((p) => (
        <Ticket key={p.id} place={p} onPress={() => navigation.navigate('Chi tiết', { id: p.id })} />
      ))}
    </ScrollView>
  );
}