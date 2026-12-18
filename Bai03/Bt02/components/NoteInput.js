import React from 'react';
import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';

const MONO = Platform.select({ ios: 'Courier New', android: 'monospace', default: 'monospace' });
const SERIF = Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' });

export default function NoteInput({ value, onChangeText }) {
  return (
    <View style={styles.sheet}>
      <View style={styles.margin} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder="Nhập nội dung văn bản..."
        placeholderTextColor="#A39B8B"
        multiline
        textAlignVertical="top"
      />
      <View style={styles.footer}>
        <Text style={styles.count}>Số ký tự: {value.length}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    marginTop: 22,
    backgroundColor: '#FBF8F1',
    borderRadius: 6,
  },
  margin: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 38,
    width: 2,
    backgroundColor: '#E7A3A3',
  },
  input: {
    minHeight: 140,
    padding: 14,
    paddingLeft: 52,
    fontFamily: SERIF,
    fontSize: 17,
    lineHeight: 26,
    color: '#2B2620',
    ...Platform.select({ web: { outlineStyle: 'none' }, default: {} }),
  },
  footer: {
    paddingHorizontal: 14,
    paddingBottom: 10,
    alignItems: 'flex-end',
  },
  count: { fontFamily: MONO, fontSize: 12, color: '#7A7365' },
});