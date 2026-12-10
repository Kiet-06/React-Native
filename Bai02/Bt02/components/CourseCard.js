import { View, Text, Pressable } from 'react-native';

export default function CourseCard({ icon, title, color, progress, onPress }) {
  return (
    <Pressable onPress={onPress} style={{ backgroundColor: '#201d2f', borderRadius: 22, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
      <View style={{ width: 52, height: 52, borderRadius: 18, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 24 }}>{icon}</Text>
      </View>
      <View style={{ flex: 1, gap: 8 }}>
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>{title}</Text>
        <View style={{ height: 6, borderRadius: 3, backgroundColor: '#3a3650' }}>
          <View style={{ height: 6, borderRadius: 3, width: `${progress}%`, backgroundColor: color }} />
        </View>
      </View>
      <Text style={{ color, fontWeight: 'bold' }}>{progress}% ›</Text>
    </Pressable>
  );
}