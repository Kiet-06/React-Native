import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';

const C = {
  ink: '#1B2F7A',
  red: '#D62F2F',
  hl: '#FFE14D',
};
const F = {
  uiMed: 'BeVietnamPro_600SemiBold',
  uiBold: 'BeVietnamPro_700Bold',
};

export default function StudyControls({ onPrev, onNext, onKnown, onReview, isFirst, isLast }) {
  return (
    <View>
      <View style={styles.row}>
        <Pressable style={[styles.answer, styles.review]} onPress={onReview}>
          <Text style={[styles.answerText, { color: C.red }]}>Cần ôn tập</Text>
        </Pressable>
        <Pressable style={[styles.answer, styles.known]} onPress={onKnown}>
          <Text style={[styles.answerText, { color: C.ink }]}>Đã nhớ</Text>
        </Pressable>
      </View>

      <View style={styles.navRow}>
        <Pressable onPress={onPrev} disabled={isFirst} style={[styles.nav, isFirst && { opacity: 0.35 }]}>
          <Text style={styles.navText}>‹ Quay lại</Text>
        </Pressable>
        <Pressable onPress={onNext} style={styles.nav}>
          <Text style={styles.navText}>{isLast ? 'Hoàn thành' : 'Tiếp theo ›'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  answer: { flex: 1, paddingVertical: 16, borderRadius: 8, alignItems: 'center', borderWidth: 2, marginHorizontal: 5 },
  review: { backgroundColor: '#fff', borderColor: C.red },
  known: { backgroundColor: C.hl, borderColor: C.ink },
  answerText: { fontFamily: F.uiBold, fontSize: 16 },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 18, paddingHorizontal: 8 },
  nav: { paddingVertical: 8 },
  navText: { fontFamily: F.uiMed, fontSize: 15, color: C.ink, textDecorationLine: 'underline' },
});