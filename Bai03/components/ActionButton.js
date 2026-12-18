import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

const MONO = Platform.select({ ios: 'Courier New', android: 'monospace', default: 'monospace' });
const INK = '#1F1B16';

export default function ActionButton({ label, color, textColor = '#FFFFFF', onPress }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.shadow} />
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: color },
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={[styles.text, { color: textColor }]}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 18 },
  shadow: {
    position: 'absolute',
    top: 5,
    left: 5,
    right: -5,
    bottom: -5,
    backgroundColor: INK,
  },
  button: {
    borderWidth: 2,
    borderColor: INK,
    paddingVertical: 15,
    alignItems: 'center',
  },
  buttonPressed: {
    transform: [{ translateX: 5 }, { translateY: 5 }],
  },
  text: {
    fontFamily: MONO,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});