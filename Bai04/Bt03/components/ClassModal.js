
import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

export default function ClassModal({
  visible,
  onClose,
  onSave,
  classItem = null,
}) {
  const [name, setName] = useState('');

  useEffect(() => {
    if (visible) {
      setName(classItem?.name || '');
    }
  }, [visible, classItem]);

  const handleSave = () => {
    if (!name.trim()) {
      return;
    }

    onSave(name.trim());
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.modal}>
          <View style={styles.header}>
            <View>
              <Text style={styles.eyebrow}>CLASS MANAGEMENT</Text>
              <Text style={styles.title}>
                {classItem ? 'Chỉnh sửa lớp' : 'Thêm lớp mới'}
              </Text>
            </View>

            <TouchableOpacity style={styles.close} onPress={onClose}>
              <Ionicons name="close" size={23} color={theme.colors.primary} />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>TÊN LỚP HỌC *</Text>

          <View style={styles.inputBox}>
            <Ionicons
              name="school-outline"
              size={19}
              color={theme.colors.secondary}
            />
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Ví dụ: Công nghệ thông tin K18"
              placeholderTextColor={theme.colors.muted}
              maxLength={100}
            />
          </View>

          <View style={styles.buttons}>
            <TouchableOpacity style={styles.cancel} onPress={onClose}>
              <Text style={styles.cancelText}>Hủy</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.save} onPress={handleSave}>
              <Ionicons name="checkmark" size={18} color="#FFFFFF" />
              <Text style={styles.saveText}>Lưu lớp học</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(15,25,30,0.55)',
    padding: 18,
  },
  modal: {
    width: '100%',
    maxWidth: 450,
    alignSelf: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 22,
    padding: 22,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  eyebrow: {
    fontSize: 9,
    color: theme.colors.secondary,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  title: {
    color: theme.colors.primary,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 5,
  },
  close: {
    backgroundColor: theme.colors.background,
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    color: theme.colors.muted,
    marginBottom: 9,
  },
  inputBox: {
    height: 51,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  input: {
    flex: 1,
    color: theme.colors.primary,
    fontSize: 13,
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 25,
  },
  cancel: {
    flex: 1,
    height: 47,
    backgroundColor: theme.colors.background,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: {
    color: theme.colors.primary,
    fontWeight: '800',
  },
  save: {
    flex: 1.5,
    height: 47,
    backgroundColor: theme.colors.primary,
    borderRadius: 11,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
});
