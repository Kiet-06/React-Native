import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

const SERIF = Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' });
const INK = '#1F1B16';

export default function Header({ title }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.rule} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 28 },
  title: {
    fontFamily: SERIF,
    fontSize: 34,
    fontWeight: 'bold',
    color: INK,
    lineHeight: 40,
  },
  rule: { height: 4, backgroundColor: INK, marginTop: 14 },
});