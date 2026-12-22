import { Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme';

export default function SearchBar({ value, onChange }) {
  return (
    <View style={styles.box}>
      <Text style={styles.icon}>⌕</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder="Tìm theo tiêu đề hoặc nội dung..."
        placeholderTextColor="#B3AB98"
        returnKeyType="search"
        onSubmitEditing={Keyboard.dismiss}
        style={styles.input}
      />
      {value ? (
        <Pressable onPress={() => onChange('')} hitSlop={10}>
          <Text style={styles.clear}>✕</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.paper,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingHorizontal: 14,
  },
  icon: { fontSize: 22, color: colors.muted, marginRight: 8 },
  input: { flex: 1, paddingVertical: 12, fontSize: 15, color: colors.ink },
  clear: { fontSize: 16, color: colors.muted, paddingLeft: 8 },
});