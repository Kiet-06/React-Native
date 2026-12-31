
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import SearchBar from '../components/SearchBar';
import StudentTable from '../components/StudentTable';
import theme from '../constants/theme';

export default function StudentsScreen({
  students = [],
  classes = [],
  onAdd,
  onEdit,
  onDelete,
  onSelect,
}) {
  const [search, setSearch] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [sort, setSort] = useState('name');

  const filteredStudents = useMemo(() => {
    let result = students.filter((student) => {
      const keyword = search.trim().toLowerCase();

      const matchesSearch =
        !keyword ||
        student.code.toLowerCase().includes(keyword) ||
        student.fullname.toLowerCase().includes(keyword);

      const matchesClass =
        selectedClass === 'all' ||
        Number(student.class_id) === Number(selectedClass);

      return matchesSearch && matchesClass;
    });

    result = [...result];

    if (sort === 'score') {
      result.sort((a, b) => Number(b.score) - Number(a.score));
    } else if (sort === 'scoreAsc') {
      result.sort((a, b) => Number(a.score) - Number(b.score));
    } else {
      result.sort((a, b) =>
        a.fullname.localeCompare(b.fullname, 'vi')
      );
    }

    return result;
  }, [students, search, selectedClass, sort]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.intro}>
        <View style={styles.introLeft}>
          <Text style={styles.eyebrow}>DATABASE / STUDENTS</Text>
          <Text style={styles.heading}>Sinh viên</Text>
          <Text style={styles.description}>
            Quản lý hồ sơ và kết quả học tập.
          </Text>
        </View>

        <View style={styles.countBox}>
          <Text style={styles.count}>{students.length}</Text>
          <Text style={styles.countLabel}>HỒ SƠ</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={onAdd}>
        <Ionicons name="add-circle-outline" size={21} color="#FFFFFF" />
        <Text style={styles.addText}>Thêm sinh viên mới</Text>
      </TouchableOpacity>

      <View style={styles.searchSection}>
        <Text style={styles.label}>TÌM KIẾM SINH VIÊN</Text>
        <SearchBar value={search} onChangeText={setSearch} />
      </View>

      <View style={styles.filterSection}>
        <Text style={styles.label}>LỌC THEO LỚP HỌC</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
        >
          <TouchableOpacity
            style={[
              styles.filterChip,
              selectedClass === 'all' && styles.filterActive,
            ]}
            onPress={() => setSelectedClass('all')}
          >
            <Text
              style={[
                styles.filterText,
                selectedClass === 'all' && styles.filterTextActive,
              ]}
            >
              Tất cả
            </Text>
          </TouchableOpacity>

          {classes.map((item) => {
            const active = Number(selectedClass) === Number(item.id);

            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.filterChip,
                  active && styles.filterActive,
                ]}
                onPress={() => setSelectedClass(String(item.id))}
              >
                <Text
                  style={[
                    styles.filterText,
                    active && styles.filterTextActive,
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <View style={styles.sortSection}>
        <Text style={styles.label}>SẮP XẾP DANH SÁCH</Text>

        <View style={styles.sortButtons}>
          <TouchableOpacity
            style={[styles.sortButton, sort === 'name' && styles.sortActive]}
            onPress={() => setSort('name')}
          >
            <Ionicons
              name="text-outline"
              size={16}
              color={sort === 'name' ? '#FFFFFF' : theme.colors.muted}
            />
            <Text style={[styles.sortText, sort === 'name' && styles.sortTextActive]}>
              Họ tên
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.sortButton, sort === 'score' && styles.sortActive]}
            onPress={() => setSort('score')}
          >
            <Ionicons
              name="arrow-up-outline"
              size={16}
              color={sort === 'score' ? '#FFFFFF' : theme.colors.muted}
            />
            <Text style={[styles.sortText, sort === 'score' && styles.sortTextActive]}>
              Điểm cao
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.sortButton, sort === 'scoreAsc' && styles.sortActive]}
            onPress={() => setSort('scoreAsc')}
          >
            <Ionicons
              name="arrow-down-outline"
              size={16}
              color={sort === 'scoreAsc' ? '#FFFFFF' : theme.colors.muted}
            />
            <Text style={[styles.sortText, sort === 'scoreAsc' && styles.sortTextActive]}>
              Điểm thấp
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.resultHeader}>
        <Text style={styles.resultTitle}>Danh sách hồ sơ</Text>
        <Text style={styles.resultCount}>
          {filteredStudents.length} kết quả
        </Text>
      </View>

      <StudentTable
        data={filteredStudents}
        onEdit={onEdit}
        onDelete={onDelete}
        onSelect={onSelect}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>END OF STUDENT RECORDS</Text>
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
    padding: 19,
    paddingBottom: 35,
    gap: 18,
  },
  intro: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  introLeft: {
    flex: 1,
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
    marginTop: 5,
  },
  description: {
    color: theme.colors.muted,
    fontSize: 11,
    marginTop: 5,
  },
  countBox: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 13,
    alignItems: 'center',
  },
  count: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
  },
  countLabel: {
    color: '#A9C9C3',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },
  addButton: {
    backgroundColor: theme.colors.primary,
    height: 49,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  addText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
  searchSection: {
    gap: 9,
  },
  filterSection: {
    gap: 10,
  },
  label: {
    color: theme.colors.muted,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.1,
  },
  filterList: {
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  filterActive: {
    backgroundColor: theme.colors.secondary,
    borderColor: theme.colors.secondary,
  },
  filterText: {
    color: theme.colors.muted,
    fontSize: 11,
    fontWeight: '700',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  sortSection: {
    gap: 9,
  },
  sortButtons: {
    flexDirection: 'row',
    gap: 7,
  },
  sortButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sortActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  sortText: {
    color: theme.colors.muted,
    fontSize: 10,
    fontWeight: '800',
  },
  sortTextActive: {
    color: '#FFFFFF',
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  resultTitle: {
    color: theme.colors.primary,
    fontSize: 17,
    fontWeight: '900',
  },
  resultCount: {
    color: theme.colors.secondary,
    fontSize: 11,
    fontWeight: '800',
  },
  footer: {
    alignItems: 'center',
    padding: 12,
  },
  footerText: {
    color: theme.colors.muted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
