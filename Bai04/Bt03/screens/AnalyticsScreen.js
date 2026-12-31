
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import StatCard from '../components/StatCard';
import theme from '../constants/theme';

export default function AnalyticsScreen({
  statistics,
}) {
  const classes = statistics?.classes || [];

  const highestAverage = classes.length
    ? Math.max(...classes.map((item) => Number(item.average_score || 0)))
    : 0;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.intro}>
        <Text style={styles.eyebrow}>REPORT / ANALYTICS</Text>
        <Text style={styles.heading}>Thống kê</Text>
        <Text style={styles.description}>
          Tổng hợp tình hình học tập của sinh viên.
        </Text>
      </View>

      <View style={styles.stats}>
        <StatCard
          title="Sinh viên"
          value={statistics?.totalStudents ?? 0}
          subtitle="Tổng số hồ sơ"
          icon="people-outline"
          color={theme.colors.secondary}
        />

        <StatCard
          title="Điểm trung bình"
          value={Number(statistics?.averageScore ?? 0).toFixed(2)}
          subtitle="Trên thang điểm 10"
          icon="trophy-outline"
          color={theme.colors.accent}
        />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Kết quả theo lớp</Text>
        <Text style={styles.sectionNote}>CLASS PERFORMANCE</Text>
      </View>

      {classes.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Chưa có dữ liệu thống kê.</Text>
        </View>
      ) : (
        classes.map((item, index) => {
          const average = Number(item.average_score || 0);
          const percentage = Math.max(0, Math.min(100, average * 10));

          return (
            <View key={item.id} style={styles.classCard}>
              <View style={styles.cardTop}>
                <View style={styles.rank}>
                  <Text style={styles.rankText}>
                    {String(index + 1).padStart(2, '0')}
                  </Text>
                </View>

                <View style={styles.classInfo}>
                  <Text style={styles.className}>{item.name}</Text>
                  <Text style={styles.studentCount}>
                    {item.student_count} sinh viên
                  </Text>
                </View>

                <View style={styles.averageBox}>
                  <Text style={styles.average}>
                    {average.toFixed(2)}
                  </Text>
                  <Text style={styles.averageLabel}>ĐIỂM TB</Text>
                </View>
              </View>

              <View style={styles.progressBackground}>
                <View
                  style={[
                    styles.progress,
                    { width: `${percentage}%` },
                  ]}
                />
              </View>

              <View style={styles.progressFooter}>
                <Text style={styles.progressLabel}>MỨC ĐIỂM TRUNG BÌNH</Text>
                <Text style={styles.progressValue}>
                  {percentage.toFixed(0)}%
                </Text>
              </View>

              {average === highestAverage && highestAverage > 0 && (
                <View style={styles.bestBadge}>
                  <Ionicons
                    name="trophy"
                    size={13}
                    color={theme.colors.accent}
                  />
                  <Text style={styles.bestText}>LỚP CÓ ĐIỂM TRUNG BÌNH CAO NHẤT</Text>
                </View>
              )}
            </View>
          );
        })
      )}

      <View style={styles.note}>
        <Ionicons
          name="information-circle-outline"
          size={18}
          color={theme.colors.secondary}
        />
        <Text style={styles.noteText}>
          Điểm trung bình được tính từ điểm của tất cả sinh viên trong từng lớp.
          Lớp chưa có sinh viên sẽ có điểm trung bình bằng 0.
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>STUDENTAPP ANALYTICS</Text>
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
  intro: {
    gap: 5,
  },
  eyebrow: {
    color: theme.colors.secondary,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.3,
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
  stats: {
    flexDirection: 'row',
    gap: 10,
  },
  sectionHeader: {
    gap: 5,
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
    letterSpacing: 1,
  },
  classCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 17,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rank: {
    width: 37,
    height: 37,
    borderRadius: 11,
    backgroundColor: theme.colors.lightTeal,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankText: {
    color: theme.colors.secondary,
    fontSize: 13,
    fontWeight: '900',
  },
  classInfo: {
    flex: 1,
    marginLeft: 10,
  },
  className: {
    color: theme.colors.primary,
    fontSize: 13,
    fontWeight: '900',
  },
  studentCount: {
    color: theme.colors.muted,
    fontSize: 10,
    marginTop: 4,
  },
  averageBox: {
    alignItems: 'flex-end',
  },
  average: {
    color: theme.colors.secondary,
    fontSize: 23,
    fontWeight: '900',
  },
  averageLabel: {
    color: theme.colors.muted,
    fontSize: 8,
    fontWeight: '900',
  },
  progressBackground: {
    height: 8,
    backgroundColor: theme.colors.background,
    borderRadius: 5,
    marginTop: 19,
    overflow: 'hidden',
  },
  progress: {
    height: 8,
    backgroundColor: theme.colors.secondary,
    borderRadius: 5,
  },
  progressFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 7,
  },
  progressLabel: {
    color: theme.colors.muted,
    fontSize: 8,
    fontWeight: '800',
  },
  progressValue: {
    color: theme.colors.secondary,
    fontSize: 10,
    fontWeight: '900',
  },
  bestBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: theme.colors.lightOrange,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 7,
    marginTop: 12,
  },
  bestText: {
    color: theme.colors.accent,
    fontSize: 8,
    fontWeight: '900',
  },
  empty: {
    padding: 25,
    borderRadius: 14,
    backgroundColor: theme.colors.surface,
  },
  emptyText: {
    color: theme.colors.muted,
    textAlign: 'center',
  },
  note: {
    backgroundColor: theme.colors.lightTeal,
    padding: 13,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
  },
  noteText: {
    color: theme.colors.secondary,
    fontSize: 11,
    lineHeight: 17,
    flex: 1,
  },
  footer: {
    alignItems: 'center',
    padding: 12,
  },
  footerText: {
    color: theme.colors.muted,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
});
