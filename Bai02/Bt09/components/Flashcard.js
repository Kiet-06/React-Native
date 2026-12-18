import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, Text, View, StyleSheet } from 'react-native';

const C = {
  ink: '#1B2F7A',
  inkSoft: '#5A6BA8',
  red: '#D62F2F',
  hl: '#FFE14D',
  line: '#B9CCE6',
};
const F = {
  hand: 'PatrickHand_400Regular',
  ui: 'BeVietnamPro_400Regular',
  uiMed: 'BeVietnamPro_600SemiBold',
};

function Rules() {
  return (
    <>
      <View style={styles.redLine} />
      {Array.from({ length: 8 }, (_, i) => (
        <View key={i} style={[styles.rule, { top: 76 + i * 30 }]} />
      ))}
    </>
  );
}

export default function Flashcard({ card, color }) {
  const flip = useRef(new Animated.Value(0)).current;
  const appear = useRef(new Animated.Value(0)).current;
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    flip.setValue(0);
    setFlipped(false);
    appear.setValue(0);
    Animated.spring(appear, { toValue: 1, friction: 7, useNativeDriver: true }).start();
  }, [card.id]);

  const handleFlip = () => {
    Animated.timing(flip, { toValue: flipped ? 0 : 1, duration: 550, useNativeDriver: true }).start();
    setFlipped(!flipped);
  };

  const frontRotate = flip.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backRotate = flip.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });
  const slideX = appear.interpolate({ inputRange: [0, 1], outputRange: [50, 0] });
  const tilt = appear.interpolate({ inputRange: [0, 1], outputRange: ['4deg', '0deg'] });

  return (
    <Animated.View style={{ opacity: appear, transform: [{ translateX: slideX }, { rotate: tilt }] }}>
      <Pressable onPress={handleFlip} style={styles.container}>
        <Animated.View style={[styles.face, { transform: [{ perspective: 1000 }, { rotateY: frontRotate }] }]}>
          <Rules />
          <View style={[styles.tag, { backgroundColor: color }]}>
            <Text style={styles.tagText}>Tiếng Anh</Text>
          </View>
          <Text style={styles.enWord}>{card.en}</Text>
          <Text style={styles.hint}>Chạm vào thẻ để xem nghĩa</Text>
        </Animated.View>

        <Animated.View style={[styles.face, { transform: [{ perspective: 1000 }, { rotateY: backRotate }] }]}>
          <Rules />
          <View style={[styles.tag, { backgroundColor: C.ink }]}>
            <Text style={styles.tagText}>Tiếng Việt</Text>
          </View>
          <View style={styles.hlWrap}>
            <View style={styles.hlBar} />
            <Text style={styles.viWord}>{card.vi}</Text>
          </View>
          <Text style={styles.hint}>Chạm lần nữa để lật lại</Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { height: 320 },
  face: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: '#fff', borderWidth: 2, borderColor: C.ink, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
    backfaceVisibility: 'hidden', elevation: 5,
    shadowColor: C.ink, shadowOpacity: 0.2, shadowRadius: 8, shadowOffset: { width: 3, height: 5 },
  },
  redLine: { position: 'absolute', top: 54, left: 0, right: 0, height: 2, backgroundColor: C.red, opacity: 0.7 },
  rule: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: C.line },
  tag: { position: 'absolute', top: 14, left: 14, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 4 },
  tagText: { fontFamily: F.uiMed, fontSize: 12, color: '#fff' },
  enWord: { fontFamily: F.hand, fontSize: 60, color: C.ink, textAlign: 'center', paddingHorizontal: 16 },
  hlWrap: { justifyContent: 'center', paddingHorizontal: 8 },
  hlBar: { position: 'absolute', left: 0, right: 0, bottom: 4, height: '55%', backgroundColor: C.hl, borderRadius: 3, transform: [{ rotate: '-1.5deg' }] },
  viWord: { fontFamily: F.hand, fontSize: 50, color: C.ink, textAlign: 'center', paddingHorizontal: 8 },
  hint: { position: 'absolute', bottom: 14, fontFamily: F.ui, fontSize: 12, color: C.inkSoft },
});