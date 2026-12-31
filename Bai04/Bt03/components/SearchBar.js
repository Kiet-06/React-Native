
import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Tìm mã sinh viên hoặc họ tên...',
}) {
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={21} color={theme.colors.secondary} />

      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.muted}
        autoCapitalize="none"
        returnKeyType="search"
      />

      {!!value && (
        <TouchableOpacity onPress={() => onChangeText('')}>
          <Ionicons name="close-circle" size={20} color={theme.colors.muted} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 51,
    backgroundColor: theme.colors.surface,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    color: theme.colors.primary,
    fontSize: 13,
    paddingVertical: 10,
  },
});
