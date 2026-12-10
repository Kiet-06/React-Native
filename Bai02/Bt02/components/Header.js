import { View, Text } from 'react-native';

export default function Header({ title, subtitle, name }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', padding: 20, paddingTop: 48 }}>
      <View style={{ flex: 1 }}>
        <Text style={{ color: '#a5a1c2' }}>{subtitle}</Text>
        <Text style={{ color: '#fff', fontSize: 28, fontWeight: '900' }}>{title}</Text>
      </View>
      <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: '#ff7a66', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 20, fontWeight: 'bold' }}>{name.trim().split(' ').pop()[0] || '?'}</Text>
      </View>
    </View>
  );
}