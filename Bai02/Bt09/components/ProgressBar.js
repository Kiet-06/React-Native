import React, { useEffect, useRef } from 'react';
import { Animated, Text, View, StyleSheet } from 'react-native';

const INK = '#1B2F7A';
const HAND = 'PatrickHand_400Regular';

export default function ProgressBar({ current, total, color }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: current, duration: 450, useNativeDriver: true }).start();
  }, [current]);

  return (
    <View style={styles.row}>
      <Text style={styles.count}>{current}/{total}</Text>
      <View style={styles.cells}>
        {Array.from({ length: total }, (_, i) => (
          <View key={i} style={styles.cell}>
            <Animated.View
              style={[
                StyleSheet.absoluteFill,
                {
                  backgroundColor: color,
                  opacity: anim.interpolate({ inputRange: [i, i + 1], outputRange: [0, 1], extrapolate: 'clamp' }),
                },
              ]}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  count: { fontFamily: HAND, fontSize: 30, color: INK, width: 74 },
  cells: { flex: 1, flexDirection: 'row' },
  cell: { flex: 1, height: 18, marginHorizontal: 2, backgroundColor: '#fff', borderWidth: 1.5, borderColor: INK, borderRadius: 3, overflow: 'hidden' },
});