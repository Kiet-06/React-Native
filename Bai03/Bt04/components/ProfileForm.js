import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Field from './Field';
import { colors } from '../theme';

const SUGGESTIONS = [
  'Đọc sách',
  'Bóng đá',
  'Âm nhạc',
  'Lập trình',
  'Du lịch',
  'Nấu ăn',
  'Chơi game',
  'Xem phim',
];

const EMPTY = { studentId: '', fullName: '', className: '', email: '', hobbies: '' };

// Kiểm tra dữ liệu bắt buộc, trả về object chứa các lỗi
function validate(v) {
  const e = {};
  if (!v.studentId.trim()) e.studentId = 'Vui lòng nhập mã sinh viên';
  if (!v.fullName.trim()) e.fullName = 'Vui lòng nhập họ và tên';
  if (!v.className.trim()) e.className = 'Vui lòng nhập lớp';
  if (!v.email.trim()) e.email = 'Vui lòng nhập email';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = 'Email chưa đúng định dạng';
  if (!v.hobbies.trim()) e.hobbies = 'Vui lòng nhập ít nhất một sở thích';
  return e;
}

const toList = (text) =>
  text.split(',').map((s) => s.trim()).filter(Boolean);

export default function ProfileForm({ initial, isEditing, onSubmit, onCancel }) {
  const [values, setValues] = useState(initial || EMPTY);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  const setField = (key) => (text) => {
    setValues({ ...values, [key]: text });
    if (errors[key]) setErrors({ ...errors, [key]: undefined });
  };

  // Bấm gợi ý: thêm vào nếu chưa có, bỏ ra nếu đã có
  const toggleHobby = (h) => {
    const list = toList(values.hobbies);
    const next = list.includes(h) ? list.filter((x) => x !== h) : [...list, h];
    setField('hobbies')(next.join(', '));
  };

  const handleSave = () => {
    const e = validate(values);
    setErrors(e);
    const count = Object.keys(e).length;
    if (count > 0) {
      setFormError(`Còn ${count} mục chưa hợp lệ, vui lòng kiểm tra lại`);
      return;
    }
    setFormError('');
    onSubmit({
      studentId: values.studentId.trim(),
      fullName: values.fullName.trim(),
      className: values.className.trim(),
      email: values.email.trim(),
      hobbies: toList(values.hobbies).join(', '),
      updatedAt: new Date().toISOString(),
    });
  };

  const activeList = toList(values.hobbies);

  return (
    <View style={styles.sheet}>
      <View style={styles.sheetHead}>
        <View style={styles.dot} />
        <Text style={styles.sheetTitle}>
          {isEditing ? 'CẬP NHẬT HỒ SƠ' : 'TẠO HỒ SƠ MỚI'}
        </Text>
      </View>

      <Field
        label="MÃ SINH VIÊN *"
        value={values.studentId}
        onChangeText={setField('studentId')}
        error={errors.studentId}
        placeholder="VD: 2251120001"
        autoCapitalize="characters"
      />
      <Field
        label="HỌ VÀ TÊN *"
        value={values.fullName}
        onChangeText={setField('fullName')}
        error={errors.fullName}
        placeholder="VD: Nguyễn Anh Kiệt"
      />
      <Field
        label="LỚP *"
        value={values.className}
        onChangeText={setField('className')}
        error={errors.className}
        placeholder="VD: CNTT K22"
        autoCapitalize="characters"
      />
      <Field
        label="EMAIL *"
        value={values.email}
        onChangeText={setField('email')}
        error={errors.email}
        placeholder="ten@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Field
        label="SỞ THÍCH (CÁCH NHAU BẰNG DẤU PHẨY) *"
        value={values.hobbies}
        onChangeText={setField('hobbies')}
        error={errors.hobbies}
        placeholder="VD: Đọc sách, Lập trình"
      />

      <View style={styles.chips}>
        {SUGGESTIONS.map((h) => {
          const on = activeList.includes(h);
          return (
            <Pressable
              key={h}
              onPress={() => toggleHobby(h)}
              style={[styles.chip, on && styles.chipOn]}
            >
              <Text style={[styles.chipText, on && styles.chipTextOn]}>
                {on ? '✓ ' : '+ '}
                {h}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {formError ? (
        <View style={styles.errBox}>
          <Text style={styles.errText}>⚠  {formError}</Text>
        </View>
      ) : null}

      <View style={styles.actions}>
        {isEditing ? (
          <Pressable style={styles.btnGhost} onPress={onCancel}>
            <Text style={styles.btnGhostText}>Hủy</Text>
          </Pressable>
        ) : null}
        <Pressable style={styles.btnMain} onPress={handleSave}>
          <Text style={styles.btnMainText}>
            {isEditing ? 'Lưu thay đổi' : 'Lưu hồ sơ'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: colors.cream,
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: colors.line,
  },
  sheetHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 22 },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.amber,
    marginRight: 8,
  },
  sheetTitle: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 3,
    color: colors.teal,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: -4 },
  chip: {
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipOn: { backgroundColor: colors.teal, borderColor: colors.teal },
  chipText: { fontSize: 13, color: colors.muted, fontWeight: '600' },
  chipTextOn: { color: colors.white },
  errBox: {
    backgroundColor: '#FBE4DE',
    borderRadius: 12,
    padding: 12,
    marginTop: 20,
    marginBottom: -8,
  },
  errText: { color: colors.danger, fontWeight: '700', fontSize: 14 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 26 },
  btnMain: {
    flex: 1,
    backgroundColor: colors.amber,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnMainText: { fontSize: 16, fontWeight: '800', color: colors.teal },
  btnGhost: {
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.line,
    alignItems: 'center',
  },
  btnGhostText: { fontSize: 16, fontWeight: '700', color: colors.muted },
});