
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import theme from '../constants/theme';

function DetailRow({ icon, label, value }) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIcon}>
        <Ionicons name={icon} size={19} color={theme.colors.secondary} />
      </View>

      <View style={styles.detailInfo}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value || 'Chưa cập nhật'}</Text>
      </View>
    </View>
  );
}

export default function StudentDetailScreen({
  student,
  onBack,
  onEdit,
  onDelete,
}) {
  if (!student) {
    return (
      <View style={styles.empty}>
        <Ionicons
          name="person-outline"
          size={45}
          color={theme.colors.muted}
        />
        <Text style={styles.emptyText}>Không tìm thấy sinh viên.</Text>

        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backText}>Quay lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const score = Number(student.score || 0);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Ionicons
          name="arrow-back"
          size={18}
          color={theme.colors.primary}
        />
        <Text style={styles.backText}>Quay lại danh sách</Text>
      </TouchableOpacity>

      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {student.fullname?.trim().charAt(0).toUpperCase() || '?'}
          </Text>
        </View>

        <Text style={styles.eyebrow}>STUDENT PROFILE</Text>

        <Text style={styles.name}>{student.fullname}</Text>

        <View style={styles.codeBadge}>
          <Ionicons name="id-card-outline" size={14} color={theme.colors.secondary} />
          <Text style={styles.code}>{student.code}</Text>
        </View>

        <View style={styles.scoreBox}>
          <Text style={styles.scoreLabel}>ĐIỂM HỌC TẬP</Text>
          <Text style={styles.score}>{score.toFixed(1)}</Text>
          <Text style={styles.scoreSub}>THANG ĐIỂM 10</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Thông tin cá nhân</Text>

        <DetailRow
          icon="person-outline"
          label="Họ và tên"
          value={student.fullname}
        />

        <DetailRow
          icon="mail-outline"
          label="Email"
          value={student.email}
        />

        <DetailRow
          icon="call-outline"
          label="Số điện thoại"
          value={student.phone}
        />

        <DetailRow
          icon="school-outline"
          label="Lớp học"
          value={student.class_name}
        />

        <DetailRow
          icon="barcode-outline"
          label="Mã sinh viên"
          value={student.code}
        />
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => onEdit?.(student)}
        >
          <Ionicons name="create-outline" size={19} color="#FFFFFF" />
          <Text style={styles.editText}>Chỉnh sửa hồ sơ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete?.(student)}
        >
          <Ionicons name="trash-outline" size={19} color={theme.colors.danger} />
          <Text style={styles.deleteText}>Xóa sinh viên</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>STUDENTAPP · STUDENT RECORD</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 35,
    gap: 17,
  },
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  backText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '800',
  },
  profile: {
    backgroundColor: theme.colors.primary,
    borderRadius: 22,
    padding: 25,
    alignItems: 'center',
  },
  avatar: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: theme.colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
  },
  eyebrow: {
    color: '#A9C9C3',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 7,
  },
  codeBadge: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
  code: {
    color: theme.colors.secondary,
    fontSize: 11,
    fontWeight: '900',
  },
  scoreBox: {
    width: '100%',
    marginTop: 23,
    padding: 17,
    backgroundColor: '#263942',
    borderRadius: 15,
    alignItems: 'center',
  },
  scoreLabel: {
    color: '#A9C9C3',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.3,
  },
  score: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '900',
    marginVertical: 5,
  },
  scoreSub: {
    color: '#A9C9C3',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  section: {
    backgroundColor: theme.colors.surface,
    borderRadius: 17,
    padding: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sectionTitle: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  detailIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: theme.colors.lightTeal,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailInfo: {
    flex: 1,
    marginLeft: 11,
  },
  detailLabel: {
    color: theme.colors.muted,
    fontSize: 10,
  },
  detailValue: {
    color: theme.colors.primary,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 4,
  },
  actions: {
    gap: 10,
  },
  editButton: {
    backgroundColor: theme.colors.primary,
    height: 49,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  editText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
  deleteButton: {
    backgroundColor: '#F9E9E9',
    height: 47,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  deleteText: {
    color: theme.colors.danger,
    fontWeight: '800',
    fontSize: 13,
  },
  empty: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  emptyText: {
    color: theme.colors.muted,
    marginTop: 12,
    fontWeight: '700',
  },
  footer: {
    alignItems: 'center',
    padding: 12,
  },
  footerText: {
    color: theme.colors.muted,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
