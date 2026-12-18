import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

export function AboutScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.h1}>🌏 TravellingApp</Text>
      <Text style={styles.p}>Ứng dụng khám phá các địa điểm du lịch nổi bật của Việt Nam, xây dựng bằng React Native và Expo.</Text>
      <Text style={styles.p}>Phiên bản 1.0.0  </Text>
    </View>
  );
}

export function SettingsScreen() {
  const [notify, setNotify] = useState(true);
  const [dark, setDark] = useState(false);
  return (
    <View style={styles.page}>
      <View style={styles.row}><Text style={styles.label}>Nhận thông báo</Text><Switch value={notify} onValueChange={setNotify} /></View>
      <View style={styles.row}><Text style={styles.label}>Chế độ tối</Text><Switch value={dark} onValueChange={setDark} /></View>
    </View>
  );
}

export function ContactScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.h1}>📞 Liên hệ</Text>
      <Text style={styles.p}>Email: nguyenanhkiet130406@gmail.com</Text>
      <Text style={styles.p}>Điện thoại: 0123 456 789</Text>
      <Text style={styles.p}>Địa chỉ: Việt Nam</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 20, backgroundColor: '#F1F5F9' },
  h1: { fontSize: 24, fontWeight: '800', marginBottom: 12 },
  p: { fontSize: 15, color: '#334155', lineHeight: 24, marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12 },
  label: { fontSize: 16, fontWeight: '600' },
});