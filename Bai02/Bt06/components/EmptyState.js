import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EmptyState() {
  return (
    <View style={styles.box}>
      <Text style={styles.icon}>🎉</Text>
      <Text style={styles.text}>Không có lịch học trong ngày này</Text>
      <Text style={styles.sub}>Hãy nghỉ ngơi hoặc ôn bài nhé!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', marginTop: 50 },
  icon: { fontSize: 56 },
  text: { fontSize: 17, fontWeight: '600', color: '#374151', marginTop: 12 },
  sub: { fontSize: 14, color: '#9CA3AF', marginTop: 4 },
});