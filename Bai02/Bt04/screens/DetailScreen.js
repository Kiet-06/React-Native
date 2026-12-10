import { useContext } from 'react';
import { View, Text, Pressable } from 'react-native';
import { PLACES, Saved } from '../data';

export default function DetailScreen({ route, navigation }) {
  const place = PLACES.find((p) => p.id === route.params.id);
  const { saved, toggle } = useContext(Saved);
  const button = (label, color, onPress) => (
    <Pressable onPress={onPress} style={{ backgroundColor: color, padding: 14, borderRadius: 30, alignItems: 'center' }}>
      <Text style={{ color: '#fff', fontWeight: 'bold' }}>{label}</Text>
    </Pressable>
  );
  return (
    <View style={{ flex: 1, padding: 16, gap: 14 }}>
      <View style={{ backgroundColor: place.color, borderRadius: 24, padding: 30, alignItems: 'center' }}>
        <Text style={{ fontSize: 80 }}>{place.icon}</Text>
        <Text style={{ color: '#fff', fontSize: 40, fontWeight: '900', letterSpacing: 8 }}>{place.id}</Text>
      </View>
      <Text style={{ fontSize: 26, fontWeight: 'bold' }}>{place.name}</Text>
      <Text>{place.text}</Text>
      <Text>Thời gian gợi ý: {place.days} ngày</Text>
      {button(saved.includes(place.id) ? '❤️ Bỏ lưu' : '🤍 Lưu chuyến đi', place.color, () => toggle(place.id))}
      {button('‹ Quay lại', '#1c1917', () => navigation.goBack())}
    </View>
  );
}