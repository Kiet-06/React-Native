import React from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

const MONO = Platform.select({ ios: 'Courier New', android: 'monospace', default: 'monospace' });
const SERIF = Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' });
const INK = '#1F1B16';

export default function ConfirmDialog({ dialog, onClose }) {
  if (!dialog) return null;

  return (
    <Modal transparent animationType="fade" visible onRequestClose={() => {}}>
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>{dialog.title}</Text>
          <Text style={styles.message}>{dialog.message}</Text>

          <View style={styles.row}>
            {dialog.buttons.map((btn) => (
              <Pressable
                key={btn.text}
                style={({ pressed }) => [
                  styles.btn,
                  btn.style === 'destructive' && styles.btnDanger,
                  pressed && styles.btnPressed,
                ]}
                onPress={() => {
                  onClose();
                  if (btn.onPress) btn.onPress();
                }}
              >
                <Text
                  style={[styles.btnText, btn.style === 'destructive' && styles.btnTextLight]}
                >
                  {btn.text}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(31,27,22,0.55)',
    justifyContent: 'center',
    padding: 28,
  },
  box: {
    backgroundColor: '#FFFDF7',
    borderWidth: 2,
    borderColor: INK,
    padding: 20,
  },
  title: {
    fontFamily: SERIF,
    fontSize: 22,
    fontWeight: 'bold',
    color: INK,
    marginBottom: 8,
  },
  message: {
    fontFamily: MONO,
    fontSize: 14,
    lineHeight: 20,
    color: INK,
    marginBottom: 20,
  },
  row: { flexDirection: 'row', justifyContent: 'flex-end' },
  btn: {
    borderWidth: 2,
    borderColor: INK,
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginLeft: 10,
    backgroundColor: '#F3EEE2',
  },
  btnDanger: { backgroundColor: '#D9472B' },
  btnPressed: { opacity: 0.7 },
  btnText: { fontFamily: MONO, fontSize: 14, fontWeight: 'bold', color: INK },
  btnTextLight: { color: '#FFFFFF' },
});