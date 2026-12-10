import { View, Text, Pressable } from 'react-native';

export default function Ticket({ place, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={{ backgroundColor: place.color, borderRadius: 28, padding: 20, minHeight: 150, justifyContent: 'flex-end', overflow: 'hidden' }}>
      <Text style={{ position: 'absolute', right: -10, top: -10, fontSize: 110 }}>{place.icon}</Text>
      <Text style={{ color: '#fff', fontSize: 28, fontWeight: '800' }}>{place.name}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <Text style={{ color: '#fff', fontSize: 16 }}>🗓️ {place.days} ngày</Text>
        <Text style={{ backgroundColor: '#fff', fontWeight: 'bold', fontSize: 15, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, overflow: 'hidden' }}>
          Xem →
        </Text>
      </View>
    </Pressable>
  );
}