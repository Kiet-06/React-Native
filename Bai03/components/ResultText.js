import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

const MONO = Platform.select({ ios: 'Courier New', android: 'monospace', default: 'monospace' });
const INK = '#1F1B16';

export default function ResultText({ action, choice }) {
  return (
    <View style={styles.box}>
      <Text style={styles.label}>Kết quả lựa chọn:</Text>
      {action ? (
        <>
          <Text style={styles.line}>Thao tác: {action}</Text>
          <Text style={styles.line}>Kết quả: {choice}</Text>
        </>
      ) : (
        <Text style={styles.empty}>Chưa có thao tác nào</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: 8,
    padding: 18,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: INK,
    backgroundColor: '#FFFDF7',
  },
  label: { fontFamily: MONO, fontSize: 13, color: '#6B645A', marginBottom: 10 },
  line: { fontFamily: MONO, fontSize: 16, color: INK, marginBottom: 4 },
  empty: { fontFamily: MONO, fontSize: 14, color: '#8A8377' },
});