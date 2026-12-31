
import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

const categories = ['Công việc', 'Học tập', 'Cá nhân', 'Ý tưởng'];

export default function NoteModal({ visible, note, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Cá nhân');

  useEffect(() => {
    if (visible) {
      setTitle(note?.title || '');
      setContent(note?.content || '');
      setCategory(note?.category || 'Cá nhân');
    }
  }, [visible, note]);

  function handleSave() {
    if (!title.trim() || !content.trim()) return;

    onSave({
      title: title.trim(),
      content: content.trim(),
      category,
    });
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.heading}>
              {note ? 'Chỉnh sửa ghi chú' : 'Ghi chú mới'}
            </Text>

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView keyboardShouldPersistTaps="handled">
            <Text style={styles.label}>TIÊU ĐỀ</Text>
            <TextInput
              style={styles.input}
              placeholder="Nhập tiêu đề..."
              placeholderTextColor="#71808D"
              value={title}
              onChangeText={setTitle}
            />

            <Text style={styles.label}>NỘI DUNG</Text>
            <TextInput
              style={[styles.input, styles.content]}
              placeholder="Viết nội dung ghi chú..."
              placeholderTextColor="#71808D"
              multiline
              textAlignVertical="top"
              value={content}
              onChangeText={setContent}
            />

            <Text style={styles.label}>DANH MỤC</Text>

            <View style={styles.categories}>
              {categories.map(item => (
                <TouchableOpacity
                  key={item}
                  onPress={() => setCategory(item)}
                  style={[
                    styles.category,
                    category === item && styles.active,
                  ]}
                >
                  <Text style={[
                    styles.categoryText,
                    category === item && styles.activeText,
                  ]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.save} onPress={handleSave}>
              <Text style={styles.saveText}>LƯU GHI CHÚ</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: '#1B2835',
    borderRadius: 20,
    padding: 22,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  heading: {
    color: '#F5F0E8',
    fontSize: 21,
    fontWeight: 'bold',
  },
  close: {
    color: '#E9A66B',
    fontSize: 22,
  },
  label: {
    color: '#91A0AD',
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 9,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#101820',
    color: '#F5F0E8',
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
  },
  content: {
    height: 120,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  category: {
    backgroundColor: '#101820',
    padding: 10,
    borderRadius: 10,
  },
  active: {
    backgroundColor: '#E9A66B',
  },
  categoryText: {
    color: '#91A0AD',
    fontSize: 11,
  },
  activeText: {
    color: '#101820',
    fontWeight: 'bold',
  },
  save: {
    backgroundColor: '#E9A66B',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 10,
  },
  saveText: {
    color: '#101820',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
