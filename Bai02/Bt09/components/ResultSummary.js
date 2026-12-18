import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, ScrollView, Text, View, StyleSheet } from 'react-native';

const C = {
  ink: '#1B2F7A',
  inkSoft: '#5A6BA8',
  red: '#D62F2F',
  hl: '#FFE14D',
};
const F = {
  hand: 'PatrickHand_400Regular',
  ui: 'BeVietnamPro_400Regular',
  uiMed: 'BeVietnamPro_600SemiBold',
  uiBold: 'BeVietnamPro_700Bold',
};

export default function ResultSummary({ total, known, onRetryAll, onReviewWeak, onExit }) {
  const weak = total - known;
  const percent = Math.round((known / total) * 100);
  const stars = Math.round(percent / 20);
  const remark =
    percent >= 90 ? 'Rất tốt! Em đã thuộc bài.'
    : percent >= 60 ? 'Khá. Ôn lại các từ còn quên nhé.'
    : 'Cần cố gắng. Học lại bộ này từ đầu.';

  const slam = useRef(new Animated.Value(0)).current;
  const note = useRef(new Animated.Value(0)).current;
  const starAnims = useRef(Array.from({ length: 5 }, () => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(slam, { toValue: 1, friction: 5, tension: 80, useNativeDriver: true }),
      Animated.timing(note, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
    Animated.stagger(
      180,
      starAnims.map((a, i) =>
        i < stars ? Animated.spring(a, { toValue: 1, friction: 4, useNativeDriver: true }) : Animated.delay(0)
      )
    ).start();
  }, []);

  const scale = slam.interpolate({ inputRange: [0, 1], outputRange: [2.6, 1] });
  const opacity = slam.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, 1, 1] });
  const rotate = slam.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-6deg'] });

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Bài làm hôm nay</Text>

      <Animated.View style={[styles.scoreWrap, { opacity, transform: [{ scale }, { rotate }] }]}>
        <View style={styles.ring1} />
        <View style={styles.ring2} />
        <Text style={styles.score}>{known}/{total}</Text>
      </Animated.View>

      <View style={styles.starsRow}>
        {starAnims.map((a, i) => (
          <Animated.Text
            key={i}
            style={[styles.star, { opacity: i < stars ? 1 : 0.25, transform: [{ scale: i < stars ? a : 1 }] }]}
          >
            ★
          </Animated.Text>
        ))}
      </View>

      <Animated.View style={{ opacity: note, marginTop: 8, alignItems: 'center' }}>
        <Text style={styles.remarkLabel}>Lời phê</Text>
        <Text style={styles.remark}>{remark}</Text>
        <Text style={styles.detail}>Đã nhớ {known} từ, cần ôn {weak} từ</Text>
      </Animated.View>

      <View style={styles.buttons}>
        {weak > 0 && (
          <Pressable style={[styles.btn, { backgroundColor: C.red, borderColor: C.red }]} onPress={onReviewWeak}>
            <Text style={styles.btnText}>Ôn lại {weak} từ chưa nhớ</Text>
          </Pressable>
        )}
        <Pressable style={[styles.btn, { backgroundColor: C.ink, borderColor: C.ink }]} onPress={onRetryAll}>
          <Text style={styles.btnText}>Học lại cả bộ</Text>
        </Pressable>
        <Pressable style={[styles.btn, { backgroundColor: '#fff', borderColor: C.ink }]} onPress={onExit}>
          <Text style={[styles.btnText, { color: C.ink }]}>Chọn bộ khác</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingHorizontal: 24, paddingBottom: 40 },
  heading: { fontFamily: F.hand, fontSize: 34, color: C.ink, marginTop: 8 },
  scoreWrap: { width: 170, height: 130, alignItems: 'center', justifyContent: 'center', marginVertical: 22 },
  ring1: { position: 'absolute', width: 170, height: 124, borderRadius: 70, borderWidth: 3, borderColor: C.red, transform: [{ rotate: '4deg' }] },
  ring2: { position: 'absolute', width: 160, height: 118, borderRadius: 65, borderWidth: 2, borderColor: C.red, opacity: 0.7, transform: [{ rotate: '-5deg' }] },
  score: { fontFamily: F.hand, fontSize: 64, color: C.red },
  starsRow: { flexDirection: 'row' },
  star: { fontSize: 38, color: C.hl, marginHorizontal: 3, textShadowColor: C.ink, textShadowRadius: 1, textShadowOffset: { width: 0, height: 0 } },
  remarkLabel: { fontFamily: F.uiMed, fontSize: 13, color: C.inkSoft },
  remark: { fontFamily: F.hand, fontSize: 28, color: C.red, textAlign: 'center', marginTop: 2 },
  detail: { fontFamily: F.ui, fontSize: 14, color: C.ink, marginTop: 6 },
  buttons: { width: '100%', marginTop: 26 },
  btn: { paddingVertical: 15, borderRadius: 8, alignItems: 'center', borderWidth: 2, marginBottom: 10 },
  btnText: { fontFamily: F.uiBold, fontSize: 16, color: '#fff' },
});