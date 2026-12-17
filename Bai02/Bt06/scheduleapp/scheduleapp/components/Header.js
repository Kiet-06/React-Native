import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ appName, studentName }) {
  return (
    <View style={styles.header}>
      <Text style={styles.appName}>📅 {appName}</Text>
      <Text style={styles.studentName}>Sinh viên: {studentName}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  appName: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold' },
  studentName: { color: '#BFDBFE', fontSize: 14, marginTop: 4 },
});