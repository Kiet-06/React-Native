import { useEffect, useRef } from 'react';
import { Animated, Text } from 'react-native';

export default function AnimatedMessage({ text }) {
  const show = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(show, { toValue: 1, friction: 4, useNativeDriver: false }).start();
  }, []);
  const translateY = show.interpolate({ inputRange: [0, 1], outputRange: [-80, 0] });

  return (
    <Animated.View style={{ backgroundColor: '#fbcfe8', padding: 22, width: 240, alignSelf: 'center', opacity: show, transform: [{ translateY }, { rotate: '3deg' }] }}>
      <Text style={{ fontSize: 18, textAlign: 'center' }}>📌 {text}</Text>
    </Animated.View>
  );
}