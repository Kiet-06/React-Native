import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme';

// Mã vạch trang trí: độ dày mỗi vạch sinh ra từ ký tự của mã sinh viên
function Barcode({ code }) {
  const text = (code + '8425319').slice(0, 22);
  return (
    <View style={styles.barcode}>
      {text.split('').map((ch, i) => (
        <View
          key={i}
          style={{
            width: (ch.charCodeAt(0) % 4) + 1.5,
            height: 34,
            marginRight: 2,
            backgroundColor: colors.cream,
            opacity: i % 2 === 0 ? 1 : 0.55,
          }}
        />
      ))}
    </View>
  );
}

function initialsOf(name) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0][0] || '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export default function ProfileCard({ profile, onEdit, onDelete }) {
  const hobbies = profile.hobbies.split(',').map((s) => s.trim()).filter(Boolean);
  const date = new Date(profile.updatedAt).toLocaleDateString('vi-VN');

  return (
    <View>
      <View style={styles.card}>
        <View style={styles.slot} />
        <View style={styles.stripe} />

        <Text style={styles.kicker}>THẺ HỒ SƠ SINH VIÊN</Text>

        <View style={styles.head}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initialsOf(profile.fullName)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{profile.fullName}</Text>
            <Text style={styles.id}>{profile.studentId}</Text>
          </View>
        </View>

        <View style={styles.dash} />

        <Row label="LỚP" value={profile.className} />
        <Row label="EMAIL" value={profile.email} />

        <Text style={[styles.rowLabel, { marginTop: 14 }]}>SỞ THÍCH</Text>
        <View style={styles.tags}>
          {hobbies.map((h) => (
            <View key={h} style={styles.tag}>
              <Text style={styles.tagText}>{h}</Text>
            </View>
          ))}
        </View>

        <View style={styles.dash} />
        <Barcode code={profile.studentId} />
        <Text style={styles.updated}>Cập nhật lần cuối: {date}</Text>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.btnEdit} onPress={onEdit}>
          <Text style={styles.btnEditText}>✎  Sửa hồ sơ</Text>
        </Pressable>
        <Pressable style={styles.btnDelete} onPress={onDelete}>
          <Text style={styles.btnDeleteText}>Xóa</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.teal,
    borderRadius: 24,
    padding: 22,
    paddingTop: 44,
    overflow: 'hidden',
  },
  slot: {
    position: 'absolute',
    top: 14,
    alignSelf: 'center',
    width: 64,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.bg,
  },
  stripe: {
    position: 'absolute',
    right: -40,
    top: 60,
    width: 160,
    height: 18,
    backgroundColor: colors.amber,
    transform: [{ rotate: '35deg' }],
    opacity: 0.9,
  },
  kicker: {
    color: colors.amber,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 16,
  },
  head: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    borderWidth: 3,
    borderColor: colors.tealSoft,
  },
  avatarText: { fontSize: 24, fontWeight: '800', color: colors.teal },
  name: { fontSize: 22, fontWeight: '800', color: colors.white },
  id: {
    fontSize: 14,
    color: colors.amber,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 3,
  },
  dash: {
    marginVertical: 16,
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    borderTopColor: colors.tealSoft,
  },
  row: { marginBottom: 10 },
  rowLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: '#8FB0AD',
  },
  rowValue: { fontSize: 16, color: colors.cream, fontWeight: '600', marginTop: 2 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  tag: {
    backgroundColor: colors.tealSoft,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  tagText: { color: colors.cream, fontSize: 13, fontWeight: '600' },
  barcode: { flexDirection: 'row', alignItems: 'flex-end', overflow: 'hidden' },
  updated: { color: '#8FB0AD', fontSize: 12, marginTop: 10 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 16 },
  btnEdit: {
    flex: 1,
    backgroundColor: colors.amber,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnEditText: { fontSize: 16, fontWeight: '800', color: colors.teal },
  btnDelete: {
    paddingVertical: 14,
    paddingHorizontal: 26,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.danger,
    alignItems: 'center',
  },
  btnDeleteText: { fontSize: 16, fontWeight: '800', color: colors.danger },
});