import React from 'react';
import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';

const MONO = Platform.select({ ios: 'Courier New', android: 'monospace', default: 'monospace' });

export default function PasteBox({ content, onChangeText, inputRef }) {
  return (
    <View style={styles.box}>
      <Text style={styles.label}>Nội dung đã dán từ Clipboard</Text>
      <TextInput
        ref={inputRef}
        style={styles.input}
        value={content}
        onChangeText={onChangeText}
        placeholder="Nhấn nút Dán hoặc dán trực tiếp vào đây"
        placeholderTextColor="#7C8796"
        multiline
        textAlignVertical="top"
      />
      <Text style={styles.count}>Số ký tự: {content.length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: 14,
    padding: 14,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#5C6675',
    borderRadius: 10,
  },
  label: { fontSize: 12, letterSpacing: 1, color: '#9AA5B4', marginBottom: 8 },
  input: {
    minHeight: 70,
    padding: 0,
    fontSize: 16,
    lineHeight: 23,
    color: '#F4EFE6',
    ...Platform.select({ web: { outlineStyle: 'none' }, default: {} }),
  },
  count: { fontFamily: MONO, fontSize: 12, color: '#C9A24B', marginTop: 10 },
});