
import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  Alert,
  Platform,
} from 'react-native';

import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import SettingsScreen from './screens/SettingsScreen';
import BottomNavigation from './components/BottomNavigation';
import NoteModal from './components/NoteModal';

import {
  loadNotes,
  saveNotes,
  backupNotes,
  restoreNotes,
} from './services/NoteStorage';

const SAMPLE_NOTES = [
  {
    id: 'NOTE001',
    title: 'Kế hoạch học React Native',
    content: 'Hoàn thành bài tập quản lý ghi chú, tìm hiểu FlatList và cách lưu dữ liệu bằng Expo File System.',
    category: 'Học tập',
    updatedAt: '31/12/2026',
  },
  {
    id: 'NOTE002',
    title: 'Ý tưởng thiết kế ứng dụng',
    content: 'Sử dụng giao diện Dark Academia, màu nền tối kết hợp màu cam nhạt.',
    category: 'Ý tưởng',
    updatedAt: '31/12/2026',
  },
  {
    id: 'NOTE003',
    title: 'Danh sách công việc',
    content: 'Hoàn thành giao diện, kiểm tra chức năng thêm sửa xóa và sao lưu.',
    category: 'Công việc',
    updatedAt: '30/12/2026',
  },
  {
    id: 'NOTE004',
    title: 'Mục tiêu cá nhân',
    content: 'Cải thiện kỹ năng lập trình và hoàn thành các bài tập đúng hạn.',
    category: 'Cá nhân',
    updatedAt: '30/12/2026',
  },
  {
    id: 'NOTE005',
    title: 'Ôn tập JavaScript',
    content: 'Ôn lại array, object, map, filter, async await và promise.',
    category: 'Học tập',
    updatedAt: '29/12/2026',
  },
  {
    id: 'NOTE006',
    title: 'Dự án cuối kỳ',
    content: 'Chuẩn bị nội dung thuyết trình và hoàn thiện chức năng ứng dụng.',
    category: 'Công việc',
    updatedAt: '29/12/2026',
  },
  {
    id: 'NOTE007',
    title: 'Ý tưởng giao diện mới',
    content: 'Thử nghiệm các kiểu card, icon và hiệu ứng chuyển màn hình.',
    category: 'Ý tưởng',
    updatedAt: '28/12/2026',
  },
  {
    id: 'NOTE008',
    title: 'Lịch học tuần này',
    content: 'Sắp xếp thời gian học lập trình, làm bài tập và ôn thi.',
    category: 'Cá nhân',
    updatedAt: '28/12/2026',
  },
  {
    id: 'NOTE009',
    title: 'Tìm hiểu FlatList',
    content: 'FlatList hỗ trợ hiển thị danh sách dữ liệu lớn hiệu quả.',
    category: 'Học tập',
    updatedAt: '27/12/2026',
  },
  {
    id: 'NOTE010',
    title: 'Hoàn thiện NotebookApp',
    content: 'Kiểm tra toàn bộ chức năng trước khi nộp bài.',
    category: 'Công việc',
    updatedAt: '27/12/2026',
  },
];

export default function App() {
  const [notes, setNotes] = useState([]);
  const [activeTab, setActiveTab] = useState('Home');
  const [category, setCategory] = useState('Tất cả');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initialize();
  }, []);

  async function initialize() {
    try {
      const data = await loadNotes();

      if (data.length === 0) {
        await saveNotes(SAMPLE_NOTES);
        setNotes(SAMPLE_NOTES);
      } else {
        setNotes(data);
      }
    } catch (error) {
      showMessage('Lỗi', 'Không thể tải dữ liệu ghi chú.');
    } finally {
      setReady(true);
    }
  }

  function showMessage(title, message) {
    if (Platform.OS === 'web') {
      window.alert(`${title}\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  }

  async function updateStorage(data) {
    setNotes(data);

    try {
      await saveNotes(data);
    } catch (error) {
      showMessage('Lỗi', 'Không thể lưu dữ liệu.');
    }
  }

  function openAdd() {
    setEditingNote(null);
    setModalVisible(true);
  }

  function openEdit(note) {
    setEditingNote(note);
    setModalVisible(true);
  }

  async function handleSave(form) {
    const now = new Date().toLocaleDateString('vi-VN');

    let updated;

    if (editingNote) {
      updated = notes.map(note =>
        note.id === editingNote.id
          ? { ...note, ...form, updatedAt: now }
          : note
      );
    } else {
      const newNote = {
        id: `NOTE${Date.now()}`,
        ...form,
        updatedAt: now,
      };

      updated = [newNote, ...notes];
    }

    await updateStorage(updated);
    setModalVisible(false);
    setEditingNote(null);
  }

  function handleDelete(id) {
    const performDelete = async () => {
      await updateStorage(notes.filter(note => note.id !== id));
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Bạn có chắc muốn xóa ghi chú này?')) {
        performDelete();
      }
    } else {
      Alert.alert(
        'Xóa ghi chú',
        'Bạn có chắc muốn xóa ghi chú này?',
        [
          { text: 'Hủy', style: 'cancel' },
          { text: 'Xóa', style: 'destructive', onPress: performDelete },
        ]
      );
    }
  }

  async function handleBackup() {
    try {
      await backupNotes(notes);
      showMessage('Thành công', 'Đã sao lưu dữ liệu ghi chú.');
    } catch (error) {
      showMessage('Lỗi', 'Không thể sao lưu dữ liệu.');
    }
  }

  async function handleRestore() {
    try {
      const restored = await restoreNotes();
      setNotes(restored);
      showMessage('Thành công', 'Đã khôi phục dữ liệu.');
    } catch (error) {
      showMessage('Lỗi', error.message || 'Không thể khôi phục dữ liệu.');
    }
  }

  if (!ready) {
    return <View style={{ flex: 1, backgroundColor: '#101820' }} />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#101820' }}>
      <StatusBar barStyle="light-content" backgroundColor="#101820" />

      <View style={{ flex: 1 }}>
        {activeTab === 'Home' && (
          <HomeScreen
            notes={notes}
            category={category}
            setCategory={setCategory}
            onAdd={openAdd}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        )}

        {activeTab === 'Search' && (
          <SearchScreen
            notes={notes}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        )}

        {activeTab === 'Settings' && (
          <SettingsScreen
            notes={notes}
            onBackup={handleBackup}
            onRestore={handleRestore}
          />
        )}
      </View>

      <BottomNavigation
        active={activeTab}
        onChange={setActiveTab}
      />

      <NoteModal
        visible={modalVisible}
        note={editingNote}
        onClose={() => setModalVisible(false)}
        onSave={handleSave}
      />
    </View>
  );
}
