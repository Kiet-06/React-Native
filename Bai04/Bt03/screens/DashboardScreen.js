
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import StatCard from '../components/StatCard';
import ClassCard from '../components/ClassCard';
import StudentTable from '../components/StudentTable';
import theme from '../constants/theme';

export default function DashboardScreen({
  statistics,
  classes = [],
  students = [],
  onNavigate,
  onEditClass,
  onDeleteClass,
  onSelectStudent,
}) {
  const recentStudents = students.slice(0, 4);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.welcome}>
        <View style={styles.welcomeText}>
          <Text style={styles.eyebrow}>STUDENT MANAGEMENT / OVERVIEW</Text>
          <Text style={styles.heading}>Xin chào!</Text>
          <Text style={styles.description}>
            Chào mừng bạn đến với hệ thống quản lý sinh viên.
          </Text>
        </View>

        <View style={styles.welcomeIcon}>
          <Ionicons name="school" size={36} color="#FFFFFF" />
        </View>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Tổng quan dữ liệu</Text>
        <Text style={styles.sectionNote}>THỐNG KÊ HIỆN TẠI</Text>
      </View>

      <View style={styles.stats}>
        <StatCard
          title="Sinh viên"
          value={statistics?.totalStudents ?? 0}
          subtitle="Tổng số sinh viên"
          icon="people-outline"
          color={theme.colors.secondary}
        />

        <StatCard
          title="Lớp học"
          value={statistics?.totalClasses ?? 0}
          subtitle="Lớp đang quản lý"
          icon="school-outline"
          color={theme.colors.accent}
        />

        <StatCard
          title="Điểm trung bình"
          value={Number(statistics?.averageScore ?? 0).toFixed(2)}
          subtitle="Thang điểm 10"
          icon="trophy-outline"
          color="#8A75B7"
        />
      </View>

      <View style={styles.quickSection}>
        <Text style={styles.sectionTitle}>Truy cập nhanh</Text>

        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickCard}
            onPress={() => onNavigate?.('students')}
          >
            <View style={[styles.quickIcon, { backgroundColor: '#E4F0ED' }]}>
              <Ionicons name="people-outline" size={23} color="#3D817A" />
            </View>
            <Text style={styles.quickTitle}>Sinh viên</Text>
            <Text style={styles.quickSubtitle}>Quản lý hồ sơ</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickCard}
            onPress={() => onNavigate?.('classes')}
          >
            <View style={[styles.quickIcon, { backgroundColor: '#F9E9DF' }]}>
              <Ionicons name="school-outline" size={23} color="#E77B45" />
            </View>
            <Text style={styles.quickTitle}>Lớp học</Text>
            <Text style={styles.quickSubtitle}>Quản lý lớp</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickCard}
            onPress={() => onNavigate?.('analytics')}
          >
            <View style={[styles.quickIcon, { backgroundColor: '#ECE8F5' }]}>
              <Ionicons name="bar-chart-outline" size={23} color="#8A75B7" />
            </View>
            <Text style={styles.quickTitle}>Thống kê</Text>
            <Text style={styles.quickSubtitle}>Xem kết quả</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Danh sách lớp học</Text>

        <TouchableOpacity onPress={() => onNavigate?.('classes')}>
          <Text style={styles.viewAll}>Xem tất cả →</Text>
        </TouchableOpacity>
      </View>

      {classes.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Chưa có lớp học nào.</Text>
        </View>
      ) : (
        classes.slice(0, 3).map((item) => (
          <ClassCard
            key={item.id}
            item={item}
            onEdit={onEditClass}
            onDelete={onDeleteClass}
          />
        ))
      )}

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Sinh viên gần đây</Text>

        <TouchableOpacity onPress={() => onNavigate?.('students')}>
          <Text style={styles.viewAll}>Xem tất cả →</Text>
        </TouchableOpacity>
      </View>

      <StudentTable
        data={recentStudents}
        onSelect={onSelectStudent}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>STUDENTAPP · MANAGEMENT SYSTEM</Text>
        <Text style={styles.footerSub}>Hệ thống quản lý sinh viên</Text>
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
    gap: 19,
  },
  welcome: {
    backgroundColor: theme.colors.primary,
    borderRadius: 21,
    padding: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 145,
  },
  welcomeText: {
    flex: 1,
  },
  eyebrow: {
    color: '#A9C9C3',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.3,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
    marginTop: 11,
  },
  description: {
    color: '#C1CFD0',
    fontSize: 11,
    marginTop: 6,
    lineHeight: 17,
  },
  welcomeIcon: {
    width: 60,
    height: 60,
    borderRadius: 19,
    backgroundColor: theme.colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 3,
  },
  sectionTitle: {
    color: theme.colors.primary,
    fontSize: 17,
    fontWeight: '900',
  },
  sectionNote: {
    color: theme.colors.muted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  quickSection: {
    gap: 12,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 9,
  },
  quickCard: {
    flex: 1,
    minWidth: 0,
    padding: 12,
    borderRadius: 14,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  quickIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  quickTitle: {
    color: theme.colors.primary,
    fontWeight: '900',
    fontSize: 12,
  },
  quickSubtitle: {
    color: theme.colors.muted,
    fontSize: 9,
    marginTop: 4,
  },
  viewAll: {
    color: theme.colors.secondary,
    fontSize: 11,
    fontWeight: '800',
  },
  empty: {
    backgroundColor: theme.colors.surface,
    padding: 22,
    borderRadius: 14,
  },
  emptyText: {
    color: theme.colors.muted,
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 18,
    marginTop: 5,
  },
  footerText: {
    color: theme.colors.secondary,
    fontWeight: '900',
    fontSize: 9,
    letterSpacing: 1.2,
  },
  footerSub: {
    color: theme.colors.muted,
    fontSize: 10,
    marginTop: 5,
  },
});
