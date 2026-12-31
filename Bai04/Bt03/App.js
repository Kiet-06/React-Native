
import React, { useEffect, useState, useCallback } from 'react';

import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Alert,
  ActivityIndicator,
  Platform,
  useWindowDimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

// DATABASE
import { getDatabase, initializeDatabase } from './database/Database';
import { seedDatabase } from './database/SeedData';

// REPOSITORIES
import {
  getAllClasses,
  addClass,
  updateClass,
  deleteClass,
} from './database/ClassRepository';

import {
  getAllStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
  getStudentStatistics,
} from './database/StudentRepository';

// COMPONENTS
import TopHeader from './components/TopHeader';
import Sidebar from './components/Sidebar';
import ClassModal from './components/ClassModal';
import StudentModal from './components/StudentModal';
import ConfirmDialog from './components/ConfirmDialog';

// SCREENS
import DashboardScreen from './screens/DashboardScreen';
import StudentsScreen from './screens/StudentsScreen';
import ClassesScreen from './screens/ClassesScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';
import StudentDetailScreen from './screens/StudentDetailScreen';

import theme from './constants/theme';

const SCREEN_CONFIG = {
  dashboard: {
    title: 'Tổng quan',
    subtitle: 'Student management system',
  },
  students: {
    title: 'Sinh viên',
    subtitle: 'Quản lý hồ sơ sinh viên',
  },
  classes: {
    title: 'Lớp học',
    subtitle: 'Quản lý danh sách lớp',
  },
  analytics: {
    title: 'Thống kê',
    subtitle: 'Báo cáo kết quả học tập',
  },
  detail: {
    title: 'Chi tiết sinh viên',
    subtitle: 'Student profile',
  },
};

export default function App() {
  // Kích thước màn hình
  const { width } = useWindowDimensions();

  // Web rộng mới hiển thị Sidebar cố định
  const isWideWeb = Platform.OS === 'web' && width >= 900;

  // TRẠNG THÁI ỨNG DỤNG
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [loading, setLoading] = useState(true);

  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);

  const [statistics, setStatistics] = useState({
    totalStudents: 0,
    totalClasses: 0,
    averageScore: 0,
    classes: [],
  });

  const [selectedStudent, setSelectedStudent] = useState(null);

  // MODAL SINH VIÊN
  const [studentModalVisible, setStudentModalVisible] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  // MODAL LỚP HỌC
  const [classModalVisible, setClassModalVisible] = useState(false);
  const [editingClass, setEditingClass] = useState(null);

  // XÁC NHẬN XÓA
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [confirmTitle, setConfirmTitle] = useState('');
  const [confirmMessage, setConfirmMessage] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);

  // TẢI DỮ LIỆU
  const loadData = useCallback(async () => {
    try {
      const [
        classData,
        studentData,
        statisticsData,
      ] = await Promise.all([
        getAllClasses(),
        getAllStudents(),
        getStudentStatistics(),
      ]);

      setClasses(classData || []);
      setStudents(studentData || []);

      setStatistics({
        totalStudents: Number(statisticsData?.totalStudents || 0),
        totalClasses: Number(
          statisticsData?.totalClasses ?? classData?.length ?? 0
        ),
        averageScore: Number(statisticsData?.averageScore || 0),
        classes: statisticsData?.classes || classData || [],
      });

      // Cập nhật sinh viên đang xem chi tiết
      if (selectedStudent?.id) {
        const updatedStudent = await getStudentById(selectedStudent.id);
        setSelectedStudent(updatedStudent || null);
      }
    } catch (error) {
      console.error('Lỗi tải dữ liệu:', error);

      Alert.alert(
        'Lỗi dữ liệu',
        'Không thể tải dữ liệu từ cơ sở dữ liệu.'
      );
    }
  }, [selectedStudent?.id]);

  // KHỞI TẠO DATABASE
  useEffect(() => {
    let mounted = true;

    const setupApp = async () => {
      try {
        setLoading(true);

        await initializeDatabase();

        const db = await getDatabase();

        await seedDatabase(db);

        if (mounted) {
          await loadData();
        }
      } catch (error) {
        console.error('Lỗi khởi tạo database:', error);

        Alert.alert(
          'Không thể khởi động',
          'Có lỗi khi khởi tạo cơ sở dữ liệu: ' + error.message
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    setupApp();

    return () => {
      mounted = false;
    };
  }, []);

  // ĐIỀU HƯỚNG
  const navigateTo = (screen) => {
    setCurrentScreen(screen);
    setSidebarVisible(false);
  };

  const openStudentDetail = (student) => {
    setSelectedStudent(student);
    setCurrentScreen('detail');
    setSidebarVisible(false);
  };

  const goBackToStudents = () => {
    setCurrentScreen('students');
    setSelectedStudent(null);
  };

  // THÊM SINH VIÊN
  const handleAddStudent = () => {
    setEditingStudent(null);
    setStudentModalVisible(true);
  };

  // SỬA SINH VIÊN
  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setStudentModalVisible(true);
  };

  // LƯU SINH VIÊN
  const handleSaveStudent = async (data) => {
    try {
      if (data?.error) {
        Alert.alert('Thông tin chưa hợp lệ', data.error);
        return;
      }

      if (!data) {
        return;
      }

      if (editingStudent) {
        await updateStudent(editingStudent.id, data);

        Alert.alert(
          'Thành công',
          'Đã cập nhật thông tin sinh viên.'
        );
      } else {
        await addStudent(data);

        Alert.alert(
          'Thành công',
          'Đã thêm sinh viên mới.'
        );
      }

      setStudentModalVisible(false);
      setEditingStudent(null);

      await loadData();
    } catch (error) {
      console.error('Lỗi lưu sinh viên:', error);

      const message = String(error?.message || error);

      if (
        message.toLowerCase().includes('unique') ||
        message.toLowerCase().includes('constraint')
      ) {
        Alert.alert(
          'Mã sinh viên đã tồn tại',
          'Vui lòng nhập một mã sinh viên khác.'
        );
      } else {
        Alert.alert(
          'Không thể lưu',
          message || 'Đã xảy ra lỗi khi lưu thông tin sinh viên.'
        );
      }
    }
  };

  // XÓA SINH VIÊN
  const handleDeleteStudent = (student) => {
    setPendingDelete({
      type: 'student',
      item: student,
    });

    setConfirmTitle('Xóa sinh viên?');

    setConfirmMessage(
      `Bạn có chắc chắn muốn xóa sinh viên "${student.fullname}" không?`
    );

    setConfirmVisible(true);
  };

  // THÊM LỚP
  const handleAddClass = () => {
    setEditingClass(null);
    setClassModalVisible(true);
  };

  // SỬA LỚP
  const handleEditClass = (item) => {
    setEditingClass(item);
    setClassModalVisible(true);
  };

  // LƯU LỚP
  const handleSaveClass = async (name) => {
    try {
      if (!name || !name.trim()) {
        Alert.alert('Thiếu thông tin', 'Vui lòng nhập tên lớp.');
        return;
      }

      if (editingClass) {
        await updateClass(editingClass.id, name.trim());
      } else {
        await addClass(name.trim());
      }

      setClassModalVisible(false);
      setEditingClass(null);

      await loadData();

      Alert.alert(
        'Thành công',
        editingClass
          ? 'Đã cập nhật lớp học.'
          : 'Đã thêm lớp học mới.'
      );
    } catch (error) {
      console.error('Lỗi lưu lớp:', error);

      Alert.alert(
        'Không thể lưu lớp',
        error?.message || 'Tên lớp có thể đã tồn tại hoặc dữ liệu không hợp lệ.'
      );
    }
  };

  // XÓA LỚP
  const handleDeleteClass = (item) => {
    setPendingDelete({
      type: 'class',
      item,
    });

    setConfirmTitle('Xóa lớp học?');

    setConfirmMessage(
      `Bạn có chắc chắn muốn xóa lớp "${item.name}" không?`
    );

    setConfirmVisible(true);
  };

  // XÁC NHẬN XÓA
  const handleConfirmDelete = async () => {
    if (!pendingDelete) {
      return;
    }

    try {
      const { type, item } = pendingDelete;

      if (type === 'student') {
        await deleteStudent(item.id);

        if (selectedStudent?.id === item.id) {
          setSelectedStudent(null);
          setCurrentScreen('students');
        }

        Alert.alert('Thành công', 'Đã xóa sinh viên.');
      }

      if (type === 'class') {
        await deleteClass(item.id);

        Alert.alert('Thành công', 'Đã xóa lớp học.');
      }

      setConfirmVisible(false);
      setPendingDelete(null);

      await loadData();
    } catch (error) {
      console.error('Lỗi xóa dữ liệu:', error);

      setConfirmVisible(false);
      setPendingDelete(null);

      Alert.alert(
        'Lỗi',
        error?.message || 'Không thể xóa dữ liệu. Vui lòng thử lại.'
      );
    }
  };

  // ĐÓNG HỘP THOẠI XÓA
  const handleCancelDelete = () => {
    setConfirmVisible(false);
    setPendingDelete(null);
  };

  // TIÊU ĐỀ MÀN HÌNH
  const screenConfig =
    SCREEN_CONFIG[currentScreen] || SCREEN_CONFIG.dashboard;

  // HIỂN THỊ MÀN HÌNH
  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return (
          <DashboardScreen
            statistics={statistics}
            classes={classes}
            students={students}
            onNavigate={navigateTo}
            onEditClass={handleEditClass}
            onDeleteClass={handleDeleteClass}
            onSelectStudent={openStudentDetail}
          />
        );

      case 'students':
        return (
          <StudentsScreen
            students={students}
            classes={classes}
            onAdd={handleAddStudent}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
            onSelect={openStudentDetail}
          />
        );

      case 'classes':
        return (
          <ClassesScreen
            classes={classes}
            onAdd={handleAddClass}
            onEdit={handleEditClass}
            onDelete={handleDeleteClass}
          />
        );

      case 'analytics':
        return (
          <AnalyticsScreen
            statistics={statistics}
          />
        );

      case 'detail':
        return (
          <StudentDetailScreen
            student={selectedStudent}
            onBack={goBackToStudents}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
          />
        );

      default:
        return (
          <DashboardScreen
            statistics={statistics}
            classes={classes}
            students={students}
            onNavigate={navigateTo}
            onEditClass={handleEditClass}
            onDeleteClass={handleDeleteClass}
            onSelectStudent={openStudentDetail}
          />
        );
    }
  };

  // MÀN HÌNH LOADING
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar
          barStyle="light-content"
          backgroundColor={theme.colors.primary}
        />

        <View style={styles.loadingLogo}>
          <Ionicons
            name="school"
            size={38}
            color="#FFFFFF"
          />
        </View>

        <Text style={styles.loadingTitle}>
          STUDENTAPP
        </Text>

        <Text style={styles.loadingSubtitle}>
          STUDENT MANAGEMENT SYSTEM
        </Text>

        <ActivityIndicator
          size="large"
          color={theme.colors.secondary}
          style={{ marginTop: 25 }}
        />

        <Text style={styles.loadingText}>
          Đang khởi tạo dữ liệu...
        </Text>
      </View>
    );
  }

  // GIAO DIỆN CHÍNH
  return (
    <View style={styles.app}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.colors.primary}
      />

      {/* HEADER */}
      <TopHeader
        title={screenConfig.title}
        subtitle={screenConfig.subtitle}
        onMenuPress={() => setSidebarVisible(true)}
      />

      {/* SIDEBAR VÀ NỘI DUNG */}
      <View style={styles.body}>
        <Sidebar
          activeScreen={currentScreen}
          visible={sidebarVisible}
          showDesktop={isWideWeb}
          onNavigate={navigateTo}
          onClose={() => setSidebarVisible(false)}
        />

        <View style={styles.main}>
          {renderScreen()}
        </View>
      </View>

      {/* FORM SINH VIÊN */}
      <StudentModal
        visible={studentModalVisible}
        student={editingStudent}
        classes={classes}
        onClose={() => {
          setStudentModalVisible(false);
          setEditingStudent(null);
        }}
        onSave={handleSaveStudent}
      />

      {/* FORM LỚP HỌC */}
      <ClassModal
        visible={classModalVisible}
        classItem={editingClass}
        onClose={() => {
          setClassModalVisible(false);
          setEditingClass(null);
        }}
        onSave={handleSaveClass}
      />

      {/* XÁC NHẬN XÓA */}
      <ConfirmDialog
        visible={confirmVisible}
        title={confirmTitle}
        message={confirmMessage}
        onCancel={handleCancelDelete}
        onConfirm={handleConfirmDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    minHeight: 0,
    backgroundColor: theme.colors.background,
  },

  body: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
    overflow: 'hidden',
  },

  main: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: theme.colors.background,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  loadingLogo: {
    width: 78,
    height: 78,
    borderRadius: 24,
    backgroundColor: theme.colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  loadingTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 2,
  },

  loadingSubtitle: {
    color: '#A9C9C3',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 7,
  },

  loadingText: {
    color: '#C1CFD0',
    fontSize: 11,
    marginTop: 12,
  },
});
