import { View, Text } from 'react-native';

export default function StatCard({ label, value, color, big }) {
  return (
    <View style={{ flex: big ? 2 : 1, backgroundColor: color, borderRadius: 24, padding: 14, justifyContent: 'flex-end', minHeight: 110 }}>
      <Text style={{ fontSize: big ? 40 : 28, fontWeight: '900', color: '#13111c' }}>{value}</Text>
      <Text style={{ color: '#13111c' }}>{label}</Text>
    </View>
  );
}