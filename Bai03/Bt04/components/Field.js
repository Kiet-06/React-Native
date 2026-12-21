import { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function Field({ label, error, ...props }) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...props}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholderTextColor="#A9B1AE"
        style={[
          styles.input,
          focused && styles.inputFocus,
          error && styles.inputError,
        ]}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 18 },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    color: colors.muted,
  },
  input: {
    fontSize: 17,
    color: colors.ink,
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: colors.line,
  },
  inputFocus: { borderBottomColor: colors.teal },
  inputError: { borderBottomColor: colors.danger },
  error: { color: colors.danger, fontSize: 12, marginTop: 4, fontWeight: '600' },
});