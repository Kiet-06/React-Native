
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import ClassCard from '../components/ClassCard';
import theme from '../constants/theme';

export default function ClassesScreen({
  classes = [],
  onAdd,
  onEdit,
  onDelete,
}) {
  const totalStudents = classes.reduce(
    (sum, item) => sum + Number(item.student_count || 0),
    0
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.intro}>
        <Text style={styles.eyebrow}>DATABASE / CLASSROOMS</Text>
        <Text style={styles.heading}>Lớp học</Text>
        <Text style={styles.description}>
          Quản lý danh sách lớp và kết quả học tập.
        </Text>
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <Ionicons name="school-outline" size={22} color={theme.colors.secondary} />
          <Text style={styles.summaryValue}>{classes.length}</Text>
          <Text style={styles.summaryLabel}>TỔNG SỐ LỚP</Text>
        </View>

        <View style={styles.summaryDivider} />

        <View style={styles.summaryItem}>
          <Ionicons name="people-outline" size={22} color={theme.colors.accent} />
          <Text style={styles.summaryValue}>{totalStudents}</Text>
          <Text style={styles.summaryLabel}>SINH VIÊN</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={onAdd}>
        <Ionicons name="add-circle-outline" size={21} color="#FFFFFF" />
        <Text style={styles.addText}>Tạo lớp học mới</Text>
      </TouchableOpacity>

      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Danh sách lớp</Text>
        <Text style={styles.listCount}>{classes.length} lớp</Text>
      </View>

      {classes.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons
            name="school-outline"
            size={40}
            color={theme.colors.muted}
          />
          <Text style={styles.emptyTitle}>Chưa có lớp học</Text>
          <Text style={styles.emptyText}>
            Hãy tạo lớp học đầu tiên để bắt đầu quản lý sinh viên.
          </Text>
        </View>
      ) : (
        classes.map((item) => (
          <ClassCard
            key={item.id}
            item={item}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      )}

      <View style={styles.note}>
        <Ionicons
          name="information-circle-outline"
          size={18}
          color={theme.colors.secondary}
        />
        <Text style={styles.noteText}>
          Xóa lớp sẽ đồng thời xóa các sinh viên thuộc lớp đó do thiết lập
          khóa ngoại ON DELETE CASCADE.
        </Text>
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
    gap: 18,
  },
  intro: {
    gap: 5,
  },
  eyebrow: {
    color: theme.colors.secondary,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.4,
  },
  heading: {
    color: theme.colors.primary,
    fontSize: 29,
    fontWeight: '900',
  },
  description: {
    color: theme.colors.muted,
    fontSize: 11,
  },
  summary: {
    backgroundColor: theme.colors.surface,
    borderRadius: 17,
    padding: 17,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
  },
  summaryValue: {
    color: theme.colors.primary,
    fontSize: 25,
    fontWeight: '900',
  },
  summaryLabel: {
    color: theme.colors.muted,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  summaryDivider: {
    width: 1,
    backgroundColor: theme.colors.border,
    marginHorizontal: 10,
  },
  addButton: {
    backgroundColor: theme.colors.primary,
    height: 49,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  addText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listTitle: {
    color: theme.colors.primary,
    fontSize: 17,
    fontWeight: '900',
  },
  listCount: {
    color: theme.colors.secondary,
    fontWeight: '800',
    fontSize: 11,
  },
  empty: {
    backgroundColor: theme.colors.surface,
    borderRadius: 17,
    padding: 30,
    alignItems: 'center',
  },
  emptyTitle: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: '900',
    marginTop: 12,
  },
  emptyText: {
    color: theme.colors.muted,
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 6,
  },
  note: {
    backgroundColor: theme.colors.lightTeal,
    borderRadius: 12,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
  },
  noteText: {
    flex: 1,
    color: theme.colors.secondary,
    fontSize: 11,
    lineHeight: 17,
  },
});
