
import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

export default function ConfirmDialog({
  visible,
  title = 'Xác nhận xóa',
  message = 'Bạn có chắc chắn muốn thực hiện thao tác này?',
  onCancel,
  onConfirm,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <View style={styles.icon}>
            <Ionicons name="warning-outline" size={28} color={theme.colors.danger} />
          </View>

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.buttons}>
            <TouchableOpacity style={styles.cancel} onPress={onCancel}>
              <Text style={styles.cancelText}>Hủy bỏ</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.confirm} onPress={onConfirm}>
              <Text style={styles.confirmText}>Xóa ngay</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 25, 30, 0.58)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },
  dialog: {
    width: '100%',
    maxWidth: 390,
    backgroundColor: theme.colors.surface,
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
  },
  icon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#F9E9E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    color: theme.colors.primary,
    marginTop: 16,
  },
  message: {
    color: theme.colors.muted,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 9,
  },
  buttons: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginTop: 23,
  },
  cancel: {
    flex: 1,
    padding: 13,
    borderRadius: 11,
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  cancelText: {
    fontWeight: '800',
    color: theme.colors.primary,
  },
  confirm: {
    flex: 1,
    padding: 13,
    borderRadius: 11,
    alignItems: 'center',
    backgroundColor: theme.colors.danger,
  },
  confirmText: {
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
