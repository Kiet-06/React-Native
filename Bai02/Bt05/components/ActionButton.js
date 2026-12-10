import { useRef } from 'react';
import { Animated, Pressable, Text } from 'react-native';

export default function ActionButton({ label, onPress }) {
  const move = useRef(new Animated.Value(0)).current;
  const go = (value) => Animated.spring(move, { toValue: value, useNativeDriver: false }).start();

  return (
    <Pressable onPress={onPress} onPressIn={() => go(6)} onPressOut={() => go(0)} style={{ backgroundColor: '#1c1917', borderRadius: 8 }}>
      <Animated.View style={{ backgroundColor: '#fde047', padding: 16, borderRadius: 8, borderWidth: 2, alignItems: 'center', transform: [{ translateX: -6 }, { translateY: -6 }, { translateX: move }, { translateY: move }] }}>
        <Text style={{ fontWeight: '900', fontSize: 16 }}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}