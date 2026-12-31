
import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  keyboardType = 'default',
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputBox}>
        <Ionicons name={icon} size={18} color={theme.colors.secondary} />
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.muted}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />
      </View>
    </View>
  );
}

export default function StudentModal({
  visible,
  onClose,
  onSave,
  student = null,
  classes = [],
}) {
  const [code, setCode] = useState('');
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [score, setScore] = useState('');
  const [classId, setClassId] = useState(null);

  useEffect(() => {
    if (visible) {
      setCode(student?.code || '');
      setFullname(student?.fullname || '');
      setEmail(student?.email || '');
      setPhone(student?.phone || '');
      setScore(
        student?.score !== undefined && student?.score !== null
          ? String(student.score)
          : ''
      );

      setClassId(
        student?.class_id
          ? Number(student.class_id)
          : classes.length
            ? Number(classes[0].id)
            : null
      );
    }
  }, [visible, student, classes]);

  const handleSave = () => {
    if (!code.trim()) {
      onSave({ error: 'Vui lòng nhập mã sinh viên.' });
      return;
    }

    if (!fullname.trim()) {
      onSave({ error: 'Vui lòng nhập họ tên sinh viên.' });
      return;
    }

    if (!classId) {
      onSave({ error: 'Vui lòng tạo lớp học trước.' });
      return;
    }

    if (score.trim() === '') {
      onSave({ error: 'Vui lòng nhập điểm sinh viên.' });
      return;
    }

    const numericScore = Number(score);

    if (!Number.isFinite(numericScore) || numericScore < 0 || numericScore > 10) {
      onSave({ error: 'Điểm phải từ 0 đến 10.' });
      return;
    }

    onSave({
      code,
      fullname,
      email,
      phone,
      score: numericScore,
      class_id: classId,
    });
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
              <Text style={styles.eyebrow}>STUDENT RECORD</Text>
              <Text style={styles.title}>
                {student ? 'Chỉnh sửa sinh viên' : 'Thêm sinh viên'}
              </Text>
            </View>

            <TouchableOpacity style={styles.close} onPress={onClose}>
              <Ionicons name="close" size={23} color={theme.colors.primary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <FormField
              label="MÃ SINH VIÊN *"
              value={code}
              onChangeText={setCode}
              placeholder="Ví dụ: SV021"
              icon="id-card-outline"
            />

            <FormField
              label="HỌ VÀ TÊN *"
              value={fullname}
              onChangeText={setFullname}
              placeholder="Nhập họ tên sinh viên"
              icon="person-outline"
            />

            <FormField
              label="EMAIL"
              value={email}
              onChangeText={setEmail}
              placeholder="student@gmail.com"
              icon="mail-outline"
              keyboardType="email-address"
            />

            <FormField
              label="SỐ ĐIỆN THOẠI"
              value={phone}
              onChangeText={setPhone}
              placeholder="Nhập số điện thoại"
              icon="call-outline"
              keyboardType="phone-pad"
            />

            <FormField
              label="ĐIỂM SỐ (0 - 10) *"
              value={score}
              onChangeText={setScore}
              placeholder="Ví dụ: 8.5"
              icon="star-outline"
              keyboardType="decimal-pad"
            />

            <Text style={styles.label}>LỚP HỌC *</Text>

            <View style={styles.classList}>
              {classes.map((item) => {
                const active = Number(classId) === Number(item.id);

                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.classOption,
                      active && styles.classActive,
                    ]}
                    onPress={() => setClassId(Number(item.id))}
                  >
                    <Ionicons
                      name={active ? 'radio-button-on' : 'radio-button-off'}
                      size={17}
                      color={active ? '#FFFFFF' : theme.colors.muted}
                    />

                    <Text
                      style={[
                        styles.classText,
                        active && styles.classTextActive,
                      ]}
                    >
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.buttons}>
              <TouchableOpacity style={styles.cancel} onPress={onClose}>
                <Text style={styles.cancelText}>Hủy</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.save} onPress={handleSave}>
                <Ionicons name="checkmark" size={18} color="#FFFFFF" />
                <Text style={styles.saveText}>Lưu sinh viên</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15,25,30,0.58)',
    justifyContent: 'center',
    padding: 14,
  },
  modal: {
    width: '100%',
    maxWidth: 480,
    maxHeight: '94%',
    alignSelf: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 22,
    padding: 21,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 19,
  },
  eyebrow: {
    color: theme.colors.secondary,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  title: {
    color: theme.colors.primary,
    fontSize: 21,
    fontWeight: '900',
    marginTop: 5,
  },
  close: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: {
    marginBottom: 13,
  },
  label: {
    fontSize: 10,
    color: theme.colors.muted,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 8,
  },
  inputBox: {
    height: 47,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 11,
    backgroundColor: theme.colors.background,
  },
  input: {
    flex: 1,
    fontSize: 13,
    color: theme.colors.primary,
  },
  classList: {
    gap: 8,
    marginTop: 3,
  },
  classOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    padding: 12,
    borderRadius: 10,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  classActive: {
    backgroundColor: theme.colors.secondary,
    borderColor: theme.colors.secondary,
  },
  classText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  classTextActive: {
    color: '#FFFFFF',
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
    marginBottom: 5,
  },
  cancel: {
    flex: 1,
    height: 47,
    borderRadius: 11,
    backgroundColor: theme.colors.background,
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
    borderRadius: 11,
    backgroundColor: theme.colors.primary,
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
