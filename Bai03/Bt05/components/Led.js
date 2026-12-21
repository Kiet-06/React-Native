import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, View, StyleSheet } from 'react-native';

// Đèn LED nhấp nháy nhẹ để thể hiện trạng thái đang giám sát
export default function Led({ color, size = 14, pulse = true }) {
  const scale = useRef(new Animated.Value(1)).current;
  const fade = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    if (!pulse) return undefined;
    const native = Platform.OS !== 'web';
    const loop = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(scale, { toValue: 2.2, duration: 1100, easing: Easing.out(Easing.ease), useNativeDriver: native }),
          Animated.timing(scale, { toValue: 1, duration: 0, useNativeDriver: native }),
        ]),
        Animated.sequence([
          Animated.timing(fade, { toValue: 0, duration: 1100, useNativeDriver: native }),
          Animated.timing(fade, { toValue: 0.5, duration: 0, useNativeDriver: native }),
        ]),
      ])
    );
    loop.start();
    // Dừng animation khi unmount
    return () => loop.stop();
  }, [pulse]);

  return (
    <View style={{ width: size * 2.4, height: size * 2.4, alignItems: 'center', justifyContent: 'center' }}>
      {pulse ? (
        <Animated.View
          style={[
            StyleSheet.absoluteFillObject,
            {
              margin: size * 0.7,
              borderRadius: size,
              backgroundColor: color,
              opacity: fade,
              transform: [{ scale }],
            },
          ]}
        />
      ) : null}
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        }}
      />
    </View>
  );
}