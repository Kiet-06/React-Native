import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';

import Header from './components/Header';
import WeekBar from './components/WeekBar';
import LessonCard from './components/LessonCard';
import EmptyState from './components/EmptyState';

const APP_NAME = 'ScheduleApp';
const STUDENT_NAME = 'Nguyễn Anh Kiệt';

// ===== DỮ LIỆU LỊCH HỌC (TKB tuần 18, lớp CĐ-CNTT18B) =====
const ROOM = 'P.TH Ứng dụng PM 2 - Tầng 2 (Khu B)';
const TEACHER = 'Trần Ngọc Minh';
const SANG = '07:00 - 11:15'; // tiết 1-4
const CHIEU = '13:00 - 17:15'; // tiết 7-10

// Môn 1: màu tím
const mobileDay = (d) => [
  { id: `${d}-s`, subject: 'Lập trình trên các thiết bị di động', room: ROOM, time: SANG, teacher: TEACHER, color: '#4F46E5' },
  { id: `${d}-c`, subject: 'Lập trình trên các thiết bị di động', room: ROOM, time: CHIEU, teacher: TEACHER, color: '#4F46E5' },
];

// Môn 2: màu cam
const webDay = (d) => [
  { id: `${d}-s`, subject: 'Phát triển ứng dụng web hướng máy chủ (NodeJS, Express và MongoDB)', room: ROOM, time: SANG, teacher: TEACHER, color: '#D97706' },
  { id: `${d}-c`, subject: 'Phát triển ứng dụng web hướng máy chủ (NodeJS, Express và MongoDB)', room: ROOM, time: CHIEU, teacher: TEACHER, color: '#D97706' },
];

// Khóa: 0 = Thứ 2, 1 = Thứ 3, ..., 6 = Chủ nhật
const SCHEDULE = {
  0: mobileDay('t2'),
  1: mobileDay('t3'),
  2: mobileDay('t4'),
  3: mobileDay('t5'),
  4: [], // Thứ 6: không có lịch
  5: webDay('t7'),
  6: [], // Chủ nhật: không có lịch
};

const DAY_LABELS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

// getDay() của JS: 0 = Chủ nhật, nên đổi lại để 0 = Thứ 2
const getTodayIndex = () => (new Date().getDay() + 6) % 7;

// Tạo 7 ngày của tuần hiện tại, bắt đầu từ Thứ 2
const getWeekDays = () => {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - getTodayIndex());

  return DAY_LABELS.map((label, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return { index: i, label, date: d.getDate(), month: d.getMonth() + 1 };
  });
};

export default function App() {
  const weekDays = useMemo(() => getWeekDays(), []);
  const [selected, setSelected] = useState(getTodayIndex());

  const lessons = SCHEDULE[selected] || [];
  const day = weekDays[selected];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />

      <Header appName={APP_NAME} studentName={STUDENT_NAME} />

      <WeekBar days={weekDays} selected={selected} onSelect={setSelected} />

      <Text style={styles.title}>
        Lịch học {day.label} - {day.date}/{day.month}
      </Text>

      <FlatList
        data={lessons}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <LessonCard {...item} />}
        ListEmptyComponent={<EmptyState />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 16,
    marginHorizontal: 16,
  },
  list: { padding: 16, flexGrow: 1 },
});