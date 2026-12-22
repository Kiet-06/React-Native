import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import NoteItem from './components/NoteItem';
import NoteEditor from './components/NoteEditor';
import {
  loadNotes,
  saveNotes,
  loadDraft,
  clearDraft,
} from './storage/noteStorage';
import { confirmDelete, normalize, uid } from './utils/helpers';
import { colors } from './theme';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [editor, setEditor] = useState(null); // { initial, isEditing, restored }
  const [toast, setToast] = useState('');
  const timer = useRef(null);

  // Mở ứng dụng: đọc ghi chú đã lưu và khôi phục nội dung đang soạn dở
  useEffect(() => {
    (async () => {
      const saved = await loadNotes();
      setNotes(saved);

      const draft = await loadDraft();
      if (draft) {
        const isEditing =
          !!draft.editingId && saved.some((n) => n.id === draft.editingId);
        setEditor({
          initial: { ...draft, id: isEditing ? draft.editingId : undefined },
          isEditing,
          restored: true,
        });
      }
      setLoading(false);
    })();
    return () => clearTimeout(timer.current);
  }, []);

  const showToast = (text) => {
    setToast(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2000);
  };

  const persist = async (next) => {
    setNotes(next);
    await saveNotes(next);
  };

  const handleSave = async (data) => {
    const now = new Date().toISOString();
    let next;
    if (editor.isEditing) {
      next = notes.map((n) =>
        n.id === editor.initial.id ? { ...n, ...data, updatedAt: now } : n
      );
      showToast('Đã cập nhật ghi chú');
    } else {
      next = [
        { id: uid(), ...data, important: false, createdAt: now, updatedAt: now },
        ...notes,
      ];
      showToast('Đã thêm ghi chú');
    }
    await persist(next);
    await clearDraft();
    setEditor(null);
  };

  const handleCancel = async () => {
    Keyboard.dismiss();
    await clearDraft();
    setEditor(null);
  };

  const handleDelete = async (note, fromEditor = false) => {
    const ok = await confirmDelete(
      'Xóa ghi chú?',
      `"${note.title || 'Không có tiêu đề'}" sẽ bị xóa vĩnh viễn.`
    );
    if (!ok) return;
    await persist(notes.filter((n) => n.id !== note.id));
    if (fromEditor) {
      await clearDraft();
      setEditor(null);
    }
    showToast('Đã xóa ghi chú');
  };

  const toggleImportant = async (note) => {
    const next = notes.map((n) =>
      n.id === note.id ? { ...n, important: !n.important } : n
    );
    await persist(next);
    showToast(note.important ? 'Đã bỏ đánh dấu quan trọng' : 'Đã đánh dấu quan trọng ★');
  };

  const copyNote = async (note) => {
    try {
      const text = note.title ? `${note.title}\n\n${note.content}` : note.content;
      await Clipboard.setStringAsync(text);
      showToast('Đã sao chép ghi chú');
    } catch (e) {
      showToast('Không sao chép được');
    }
  };

  // Tìm kiếm và phân loại
  const visible = useMemo(() => {
    const q = normalize(query.trim());
    return notes
      .filter((n) => {
        if (filter === 'star' && !n.important) return false;
        if (filter !== 'all' && filter !== 'star' && n.category !== filter) return false;
        if (q && !normalize(`${n.title} ${n.content}`).includes(q)) return false;
        return true;
      })
      .sort(
        (a, b) =>
          Number(b.important) - Number(a.important) ||
          new Date(b.updatedAt) - new Date(a.updatedAt)
      );
  }, [notes, query, filter]);

  const counts = useMemo(() => {
    const c = { all: notes.length, star: 0, work: 0, study: 0, personal: 0, idea: 0 };
    notes.forEach((n) => {
      if (n.important) c.star += 1;
      c[n.category] = (c[n.category] || 0) + 1;
    });
    return c;
  }, [notes]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" />

        {loading ? (
          <ActivityIndicator size="large" color={colors.ink} style={{ marginTop: 80 }} />
        ) : editor ? (
          <NoteEditor
            key={editor.initial?.id || 'new'}
            initial={editor.initial}
            isEditing={editor.isEditing}
            restored={editor.restored}
            onSave={handleSave}
            onCancel={handleCancel}
            onDelete={() => handleDelete(editor.initial, true)}
            onToast={showToast}
          />
        ) : (
          <View style={styles.page}>
            <FlatList
              data={visible}
              keyExtractor={(n) => n.id}
              keyboardShouldPersistTaps="handled"
              onScrollBeginDrag={Keyboard.dismiss}
              contentContainerStyle={styles.list}
              ListHeaderComponent={
                <View style={{ marginBottom: 10 }}>
                  <Text style={styles.kicker}>OFFLINE NOTE APP</Text>
                  <Text style={styles.title}>Sổ ghi chú</Text>
                  <Text style={styles.sub}>
                    {notes.length} ghi chú · lưu ngay trên thiết bị
                  </Text>
                  <View style={{ marginTop: 14 }}>
                    <SearchBar value={query} onChange={setQuery} />
                  </View>
                  <View style={{ marginTop: 10 }}>
                    <FilterBar value={filter} onChange={setFilter} counts={counts} />
                  </View>
                  <Text style={styles.hint}>
                    ← Vuốt trái để xóa · Vuốt phải để đánh dấu quan trọng →
                  </Text>
                </View>
              }
              ListEmptyComponent={
                <View style={styles.empty}>
                  <Text style={styles.emptyIcon}>📝</Text>
                  <Text style={styles.emptyTitle}>
                    {notes.length === 0 ? 'Chưa có ghi chú nào' : 'Không tìm thấy ghi chú'}
                  </Text>
                  <Text style={styles.emptyText}>
                    {notes.length === 0
                      ? 'Bấm nút + để viết ghi chú đầu tiên.'
                      : 'Thử đổi từ khóa hoặc bộ lọc khác.'}
                  </Text>
                </View>
              }
              renderItem={({ item }) => (
                <NoteItem
                  note={item}
                  onPress={(n) =>
                    setEditor({ initial: n, isEditing: true, restored: false })
                  }
                  onDelete={(n) => handleDelete(n)}
                  onToggleImportant={toggleImportant}
                  onCopy={copyNote}
                />
              )}
            />

            <Pressable
              style={styles.fab}
              onPress={() =>
                setEditor({ initial: null, isEditing: false, restored: false })
              }
            >
              <Text style={styles.fabText}>+</Text>
            </Pressable>
          </View>
        )}

        {toast ? (
          <View style={styles.toast} pointerEvents="none">
            <Text style={styles.toastText}>{toast}</Text>
          </View>
        ) : null}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  page: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
  list: { padding: 18, paddingBottom: 110 },
  kicker: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 4,
    color: colors.muted,
    marginTop: 6,
  },
  title: { fontSize: 34, fontWeight: '800', color: colors.ink },
  sub: { fontSize: 14, color: colors.muted, marginTop: 2 },
  hint: { fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: 14 },
  empty: { alignItems: 'center', paddingVertical: 50 },
  emptyIcon: { fontSize: 44 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: colors.ink, marginTop: 10 },
  emptyText: { fontSize: 14, color: colors.muted, marginTop: 4 },
  fab: {
    position: 'absolute',
    right: 22,
    bottom: 26,
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
  fabText: { color: colors.gold, fontSize: 34, fontWeight: '700', marginTop: -3 },
  toast: {
    position: 'absolute',
    bottom: 100,
    alignSelf: 'center',
    backgroundColor: colors.ink,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  toastText: { color: colors.white, fontWeight: '700', fontSize: 14 },
});