import { useEffect, useRef } from 'react';
import { Animated, Text, View } from 'react-native';

function Stamp() {
  const press = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(press, { toValue: 1, friction: 4, useNativeDriver: false }).start();
  }, []);
  const scale = press.interpolate({ inputRange: [0, 1], outputRange: [3, 1] });

  return (
    <Animated.View style={{ width: 52, height: 52, borderRadius: 26, borderWidth: 3, borderColor: '#dc2626', justifyContent: 'center', alignItems: 'center', opacity: press, transform: [{ scale }, { rotate: '-15deg' }] }}>
      <Text style={{ color: '#dc2626', fontWeight: '900' }}>ĐÃ HỌC</Text>
    </Animated.View>
  );
}

export default function ProgressCard({ done, total }) {
  const line = { borderBottomWidth: 1, borderColor: '#bfdbfe', paddingVertical: 12 };

  return (
    <View style={{ backgroundColor: '#fffdf5', padding: 20, paddingLeft: 36, borderRadius: 6, borderLeftWidth: 10, borderColor: '#1e3a8a' }}>
      <Text style={[line, { fontSize: 20, fontWeight: 'bold', color: '#1e3a8a' }]}>Môn: React Native</Text>
      <Text style={line}>Mục tiêu: {total} phiên học</Text>
      <View style={[line, { flexDirection: 'row', justifyContent: 'space-between' }]}>
        {Array.from({ length: total }, (_, i) => (
          <View key={i} style={{ width: 56, height: 56, borderRadius: 28, borderWidth: 1, borderStyle: 'dashed', borderColor: '#9ca3af', justifyContent: 'center', alignItems: 'center' }}>
            {i < done ? <Stamp /> : <Text style={{ color: '#9ca3af' }}>{i + 1}</Text>}
          </View>
        ))}
      </View>
      <Text style={line}>Tiến độ: {done}/{total} ({Math.round((done / total) * 100)}%)</Text>
    </View>
  );
}