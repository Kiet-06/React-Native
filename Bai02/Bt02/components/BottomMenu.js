import { View, Text, Pressable } from 'react-native';

const ITEMS = [['🏠', 'Trang chủ'], ['📚', 'Môn học'], ['🔔', 'Thông báo'], ['👤', 'Cá nhân']];

export default function BottomMenu({ active, onChange, unread }) {
  return (
    <View style={{ flexDirection: 'row', backgroundColor: '#201d2f', padding: 10 }}>
      {ITEMS.map(([icon, label]) => (
        <Pressable key={label} onPress={() => onChange(label)} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
          <Text style={{ fontSize: 20 }}>{icon}</Text>
          <Text style={{ color: active === label ? '#7ee8c1' : '#807c99', fontSize: 12 }}>
            {label}{label === 'Thông báo' && unread > 0 ? ` (${unread})` : ''}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}