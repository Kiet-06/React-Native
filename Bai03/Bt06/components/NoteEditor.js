import { useEffect, useRef, useState } from 'react';
import {
  AppState,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { colors, CATEGORIES } from '../theme';
import { saveDraft } from '../storage/noteStorage';
import { formatTime } from '../utils/helpers';

export default function NoteEditor({
  initial,
  isEditing,
  restored,
  onSave,
  onCancel,
  onDelete,
  onToast,
}) {
  const [title, setTitle] = useState(initial?.title || '');
  const [content, setContent] = useState(initial?.content || '');
  const [category, setCategory] = useState(initial?.category || 'work');
  const [error, setError] = useState('');
  const [kbVisible, setKbVisible] = useState(false);
  const [autoSavedAt, setAutoSavedAt] = useState(
    restored && initial?.savedAt ? new Date(initial.savedAt) : null
  );

  // Giữ giá trị mới nhất cho listener AppState
  const latest = useRef({});
  latest.current = {
    title,
    content,
    category,
    editingId: isEditing && initial ? initial.id : null,
  };

  // Tự động lưu bản nháp khi ứng dụng xuống background
  useEffect(() => {
    const sub = AppState.addEventListener('change', (next) => {
      if (next !== 'background') return;
      const d = latest.current;
      if (!d.title.trim() && !d.content.trim()) return;
      const savedAt = new Date();
      saveDraft({ ...d, savedAt: savedAt.toISOString() });
      setAutoSavedAt(savedAt);
    });
    return () => sub.remove();
  }, []);

  // Theo dõi bàn phím để hiện nút "Ẩn bàn phím"
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setKbVisible(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKbVisible(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  const paste = async () => {
    try {
      const text = await Clipboard.getStringAsync();
      if (!text) {
        onToast('Clipboard đang trống');
        return;
      }
      setContent((prev) => (prev ? prev + '\n' + text : text));
      setError('');
      onToast('Đã dán từ Clipboard');
    } catch (e) {
      onToast('Không đọc được Clipboard');
    }
  };

  const copy = async () => {
    const text = content.trim() || title.trim();
    if (!text) {
      onToast('Chưa có nội dung để sao chép');
      return;
    }
    try {
      await Clipboard.setStringAsync(text);
      onToast('Đã sao chép nội dung');
    } catch (e) {
      onToast('Không sao chép được');
    }
  };

  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      setError('Hãy nhập tiêu đề hoặc nội dung');
      return;
    }
    Keyboard.dismiss();
    onSave({ title: title.trim(), content: content.trim(), category });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <View style={styles.topBar}>
            <Pressable onPress={onCancel} hitSlop={8}>
              <Text style={styles.cancel}>✕ Hủy</Text>
            </Pressable>
            <Text style={styles.heading}>
              {isEditing ? 'Sửa ghi chú' : 'Ghi chú mới'}
            </Text>
            <Pressable style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveText}>Lưu</Text>
            </Pressable>
          </View>

          {restored ? (
            <View style={styles.restored}>
              <Text style={styles.restoredText}>
                ↺ Đã khôi phục nội dung đang soạn dở
              </Text>
            </View>
          ) : null}

          <View style={styles.paper}>
            <View style={styles.marginLine} />

            <TextInput
              value={title}
              onChangeText={(t) => {
                setTitle(t);
                setError('');
              }}
              placeholder="Tiêu đề"
              placeholderTextColor="#B9B19D"
              style={styles.titleInput}
            />

            <View style={styles.cats}>
              {CATEGORIES.map((c) => {
                const on = category === c.key;
                return (
                  <Pressable
                    key={c.key}
                    onPress={() => setCategory(c.key)}
                    style={[
                      styles.cat,
                      { borderColor: c.color },
                      on && { backgroundColor: c.color },
                    ]}
                  >
                    <Text style={[styles.catText, { color: on ? colors.white : c.color }]}>
                      {c.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <TextInput
              value={content}
              onChangeText={(t) => {
                setContent(t);
                setError('');
              }}
              placeholder="Viết ghi chú của bạn ở đây..."
              placeholderTextColor="#B9B19D"
              multiline
              textAlignVertical="top"
              style={styles.contentInput}
            />
          </View>

          {error ? <Text style={styles.error}>⚠ {error}</Text> : null}

          <View style={styles.tools}>
            <Pressable style={styles.tool} onPress={paste}>
              <Text style={styles.toolText}>📋 Dán</Text>
            </Pressable>
            <Pressable style={styles.tool} onPress={copy}>
              <Text style={styles.toolText}>⧉ Sao chép</Text>
            </Pressable>
            {kbVisible ? (
              <Pressable style={styles.tool} onPress={Keyboard.dismiss}>
                <Text style={styles.toolText}>⌨ Ẩn bàn phím</Text>
              </Pressable>
            ) : null}
          </View>

          <Text style={styles.autosave}>
            {autoSavedAt
              ? `● Tự động lưu bản nháp lúc ${formatTime(autoSavedAt)}`
              : '○ Tự động lưu bản nháp khi ứng dụng xuống background'}
          </Text>

          {isEditing ? (
            <Pressable style={styles.delete} onPress={onDelete}>
              <Text style={styles.deleteText}>Xóa ghi chú này</Text>
            </Pressable>
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 18, alignItems: 'center' },
  container: { width: '100%', maxWidth: 560 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  cancel: { fontSize: 15, fontWeight: '700', color: colors.muted },
  heading: { fontSize: 17, fontWeight: '800', color: colors.ink },
  saveBtn: {
    backgroundColor: colors.ink,
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 9,
  },
  saveText: { color: colors.white, fontWeight: '800', fontSize: 15 },
  restored: {
    backgroundColor: '#E3F2EA',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
  },
  restoredText: { color: colors.ok, fontWeight: '700', fontSize: 13 },
  paper: {
    backgroundColor: colors.paper,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingVertical: 16,
    paddingLeft: 44,
    paddingRight: 16,
    overflow: 'hidden',
  },
  marginLine: {
    position: 'absolute',
    left: 30,
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: colors.margin,
  },
  titleInput: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.ink,
    paddingVertical: 6,
    borderBottomWidth: 1.5,
    borderBottomColor: colors.line,
  },
  cats: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 14 },
  cat: { borderWidth: 1.5, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6 },
  catText: { fontSize: 13, fontWeight: '700' },
  contentInput: {
    minHeight: 220,
    fontSize: 16,
    lineHeight: 28,
    color: colors.ink,
  },
  error: { color: colors.danger, fontWeight: '700', marginTop: 10 },
  tools: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  tool: {
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.paper,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  toolText: { fontSize: 14, fontWeight: '700', color: colors.ink },
  autosave: { fontSize: 12, color: colors.muted, marginTop: 14 },
  delete: {
    marginTop: 18,
    borderWidth: 2,
    borderColor: colors.danger,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  deleteText: { color: colors.danger, fontWeight: '800', fontSize: 15 },
});