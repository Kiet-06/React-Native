import { View, Text, Image, Pressable } from 'react-native';

export default function ProductCard({ name, image, price, description, color, grid, liked, onPress, onLike, onAdd }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#111a2e', borderRadius: 16, borderWidth: 1, borderColor: color + '66',
      marginBottom: 12, padding: 10, gap: 8, flexDirection: grid ? 'column' : 'row' }}>
      <Pressable onPress={onPress} style={{ backgroundColor: color + '1f', borderRadius: 12, alignItems: 'center' }}>
        <Image source={{ uri: image }} resizeMode="contain" style={{ width: grid ? '100%' : 104, height: 120 }} />
      </Pressable>
      <View style={{ flex: 1, gap: 6 }}>
        <Text onPress={onPress} numberOfLines={1} style={{ color: '#fff', fontWeight: 'bold', fontSize: 15 }}>{name}</Text>
        <Text numberOfLines={2} style={{ color: '#8b9bb8', fontSize: 11 }}>{description}</Text>
        <Text style={{ color, fontWeight: 'bold', fontSize: 15 }}>{price}</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Pressable onPress={onLike} style={{ padding: 8, borderRadius: 10, backgroundColor: '#1c2842' }}>
            <Text>{liked ? '❤️' : '🤍'}</Text>
          </Pressable>
          <Pressable onPress={onAdd} style={{ flex: 1, borderRadius: 10, borderWidth: 1, borderColor: color,
            alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color, fontWeight: 'bold' }}>+ Thêm</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}