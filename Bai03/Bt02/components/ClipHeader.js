import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ClipHeader({ title }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.clip}>
        <View style={styles.slot} />
      </View>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  clip: {
    width: 120,
    height: 34,
    backgroundColor: '#C9A24B',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slot: { width: 44, height: 8, borderRadius: 4, backgroundColor: '#2A3038' },
  title: {
    marginTop: 20,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: 0.3,
    color: '#F4EFE6',
    textAlign: 'center',
  },
});