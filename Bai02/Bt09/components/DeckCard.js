import React, { useRef } from 'react';
import { Animated, Pressable, Text, View, StyleSheet } from 'react-native';

const C = {
  ink: '#1B2F7A',
  inkSoft: '#5A6BA8',
};
const F = {
  hand: 'PatrickHand_400Regular',
  ui: 'BeVietnamPro_400Regular',
  uiMed: 'BeVietnamPro_600SemiBold',
};

export default function DeckCard({ deck, onPress }) {
  const lift = useRef(new Animated.Value(0)).current;
  const to = (v) => Animated.spring(lift, { toValue: v, friction: 6, useNativeDriver: true }).start();
  const translateY = lift.interpolate({ inputRange: [0, 1], outputRange: [0, -8] });
  const rotate = lift.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-3deg'] });

  return (
    <Pressable onPress={onPress} onPressIn={() => to(1)} onPressOut={() => to(0)} style={styles.row}>
      <View style={styles.stack}>
        <View style={[styles.sheet, { transform: [{ rotate: '8deg' }] }]} />
        <View style={[styles.sheet, { transform: [{ rotate: '-5deg' }] }]} />
        <Animated.View style={[styles.sheet, { transform: [{ translateY }, { rotate }] }]}>
          <View style={[styles.band, { backgroundColor: deck.color }]} />
          <Text style={styles.word}>{deck.cards[0].en}</Text>
        </Animated.View>
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>{deck.title}</Text>
        <Text style={styles.count}>{deck.cards.length} từ vựng</Text>
        <View style={[styles.chip, { backgroundColor: deck.color }]}>
          <Text style={styles.chipText}>Học bộ này</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 26 },
  stack: { width: 124, height: 100 },
  sheet: {
    position: 'absolute', left: 4, top: 8, width: 108, height: 80,
    backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.ink, borderRadius: 6,
    overflow: 'hidden', alignItems: 'center', justifyContent: 'center',
  },
  band: { position: 'absolute', top: 0, left: 0, right: 0, height: 14 },
  word: { fontFamily: F.hand, fontSize: 26, color: C.ink, marginTop: 10 },
  info: { flex: 1, marginLeft: 16 },
  title: { fontFamily: F.hand, fontSize: 32, color: C.ink },
  count: { fontFamily: F.ui, fontSize: 14, color: C.inkSoft, marginTop: 2 },
  chip: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, marginTop: 10 },
  chipText: { fontFamily: F.uiMed, fontSize: 13, color: '#fff' },
});