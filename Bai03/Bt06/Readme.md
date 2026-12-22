# Bai 03 - Bt06: Ung dung quan ly ghi chu Offline (OfflineNoteApp)

**Sinh viên:** Nguyễn Anh Kiệt
**Bài 3:** Sử dụng các API (Application Programming Interface)

## 1. Link ứng dụng Expo (OfflineNoteApp)
https://snack.expo.dev/@kiet06/offlinenoteapp

## 2. Mô tả ứng dụng
OfflineNoteApp là ứng dụng ghi chú hoạt động hoàn toàn ngoại tuyến. Người dùng thêm, sửa, xóa, tìm kiếm và phân loại ghi chú. Nội dung đang soạn được tự lưu khi ứng dụng xuống background và khôi phục khi mở lại. Có sao chép và dán Clipboard, vuốt trái để xóa, vuốt phải để đánh dấu quan trọng, hộp thoại xác nhận trước khi xóa. Dữ liệu lưu bằng AsyncStorage nên không mất khi đóng ứng dụng.

## 3. Đối chiếu yêu cầu

| Yêu cầu | API, cách thực hiện | File |
|---|---|---|
| Thêm, sửa, xóa, tìm kiếm, phân loại | State và bộ lọc `useMemo` | `App.js`, `NoteEditor.js`, `SearchBar.js`, `FilterBar.js` |
| Tự lưu nội dung đang soạn khi xuống background | `AppState` | `NoteEditor.js` |
| Khôi phục nội dung đang soạn khi mở lại | `AsyncStorage` (`loadDraft`) | `App.js`, `noteStorage.js` |
| Sao chép và dán Clipboard | `expo-clipboard` | `NoteEditor.js`, `App.js` |
| Vuốt trái xóa, vuốt phải quan trọng | `PanResponder` | `NoteItem.js` |
| Hộp thoại xác nhận trước khi xóa | `Alert` | `helpers.js` |
| Dữ liệu không mất khi đóng ứng dụng | `AsyncStorage` | `noteStorage.js` |
| Điều khiển bàn phím | `Keyboard` | `NoteEditor.js`, `SearchBar.js`, `App.js` |

## 4. Cấu trúc dự án
```
Bt06/
├── App.js
├── theme.js
├── utils/
│   └── helpers.js
├── storage/
│   └── noteStorage.js
├── components/
│   ├── SearchBar.js
│   ├── FilterBar.js
│   ├── NoteItem.js
│   └── NoteEditor.js
├── images/
└── Readme.md
```

## 5. Ý tưởng thiết kế
Giao diện theo kiểu sổ tay giấy: nền giấy kem, lề đỏ như vở kẻ ô, miếng băng dính vàng ở góc mỗi ghi chú, gáy màu theo từng loại ghi chú, ngôi sao vàng và viền vàng cho ghi chú quan trọng. Khi vuốt, nền vàng hoặc đỏ hiện dần ra phía sau thẻ.

## 6. Các đoạn code chính

### 6.1 Lưu và đọc ghi chú bằng AsyncStorage (storage/noteStorage.js)
```js
const NOTES_KEY = '@offline_notes_v1';

export async function loadNotes() {
  const raw = await AsyncStorage.getItem(NOTES_KEY);
  return raw ? JSON.parse(raw) : [];
}
export async function saveNotes(notes) {
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}
```
Mỗi lần thêm, sửa, xóa hoặc đánh dấu, ứng dụng gọi `saveNotes` nên dữ liệu không mất khi đóng ứng dụng.

### 6.2 Tự lưu bản nháp khi xuống background (components/NoteEditor.js)
```js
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
```
`latest` là `useRef` luôn giữ nội dung mới nhất, nên listener không bị lỗi dữ liệu cũ. Listener được hủy khi màn soạn đóng.

### 6.3 Khôi phục nội dung khi mở lại (App.js)
```js
useEffect(() => {
  (async () => {
    const saved = await loadNotes();
    setNotes(saved);
    const draft = await loadDraft();
    if (draft) {
      setEditor({ initial: draft, isEditing: ..., restored: true });
    }
    setLoading(false);
  })();
}, []);
```
Khi mở ứng dụng, nếu còn bản nháp thì màn soạn tự mở với nội dung cũ và hiện dòng "Đã khôi phục nội dung đang soạn dở". Bản nháp bị xóa sau khi lưu hoặc hủy.

### 6.4 Vuốt trái xóa, vuốt phải đánh dấu quan trọng (components/NoteItem.js)
```js
const pan = useMemo(() => PanResponder.create({
  onMoveShouldSetPanResponder: (_, g) =>
    Math.abs(g.dx) > 12 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
  onPanResponderMove: (_, g) => x.setValue(Math.max(-140, Math.min(140, g.dx))),
  onPanResponderRelease: (_, g) => {
    if (g.dx <= -THRESHOLD) latest.current.onDelete(latest.current.note);
    else if (g.dx >= THRESHOLD) latest.current.onToggleImportant(latest.current.note);
    springBack();
  },
}), []);
```
Chỉ nhận cử chỉ vuốt ngang để không chặn việc cuộn dọc. Vuốt quá 90px thì kích hoạt hành động, sau đó thẻ nảy về vị trí cũ bằng `Animated.spring`.

### 6.5 Hộp thoại xác nhận trước khi xóa (utils/helpers.js)
```js
export function confirmDelete(title, message) {
  return new Promise((resolve) => {
    if (Platform.OS === 'web') { resolve(window.confirm(`${title}\n${message}`)); return; }
    Alert.alert(title, message, [
      { text: 'Hủy', style: 'cancel', onPress: () => resolve(false) },
      { text: 'Xóa', style: 'destructive', onPress: () => resolve(true) },
    ]);
  });
}
```
Điện thoại dùng `Alert.alert`. Bản Web của Snack không hiển thị `Alert`, nên dùng `window.confirm` để vẫn có hộp thoại xác nhận. Ghi chú chỉ bị xóa khi người dùng chọn "Xóa".

### 6.6 Sao chép và dán Clipboard (components/NoteEditor.js)
```js
const paste = async () => {
  const text = await Clipboard.getStringAsync();
  setContent((prev) => (prev ? prev + '\n' + text : text));
};
const copy = async () => {
  await Clipboard.setStringAsync(content.trim() || title.trim());
};
```

### 6.7 Điều khiển bàn phím (components/NoteEditor.js)
```js
const show = Keyboard.addListener('keyboardDidShow', () => setKbVisible(true));
const hide = Keyboard.addListener('keyboardDidHide', () => setKbVisible(false));
return () => { show.remove(); hide.remove(); };
```
Khi bàn phím mở, hiện nút "Ẩn bàn phím" gọi `Keyboard.dismiss()`. Bàn phím cũng tự đóng khi lưu ghi chú và khi cuộn danh sách.

### 6.8 Tìm kiếm không phân biệt dấu và phân loại (App.js, utils/helpers.js)
```js
export function normalize(s = '') {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
}
```
```js
const visible = useMemo(() => {
  const q = normalize(query.trim());
  return notes.filter((n) => {
    if (filter === 'star' && !n.important) return false;
    if (filter !== 'all' && filter !== 'star' && n.category !== filter) return false;
    if (q && !normalize(`${n.title} ${n.content}`).includes(q)) return false;
    return true;
  });
}, [notes, query, filter]);
```

### 6.9 Các Component
- `SearchBar`: ô tìm kiếm có nút xóa nhanh.
- `FilterBar`: thẻ lọc Tất cả, Quan trọng và 4 loại, kèm số lượng.
- `NoteItem`: thẻ ghi chú có vuốt trái, vuốt phải và nút sao chép.
- `NoteEditor`: màn thêm hoặc sửa, có tự lưu nháp, Dán, Sao chép, xử lý bàn phím.

## 7. Hình ảnh sự thay đổi giao diện

### 7.1 Màn hình chính

| Chưa có ghi chú nào | Danh sách đã có ghi chú |
|---|---|
| ![Danh sách trống](images/1.danhsachtrong.jpg) | ![Danh sách](images/2.danhsach.jpg) |

Khi chưa có ghi chú, ứng dụng hiện thông báo hướng dẫn bấm nút + để thêm. Khi đã có ghi chú, mỗi ghi chú hiển thị thành một thẻ có gáy màu theo loại, nhãn phân loại, thời gian cập nhật và nút Sao chép. Phía trên danh sách có ô tìm kiếm và các thẻ lọc theo loại.

### 7.2 Vuốt để thao tác

| Vuốt phải: đánh dấu quan trọng | Vuốt trái: xóa |
|---|---|
| ![Vuốt phải](images/3.vuotphai.jpg) | ![Vuốt trái](images/4.vuottrai.jpg) |

Vuốt phải hiện nền vàng "Quan trọng", vuốt trái hiện nền đỏ "Xóa". Khi vuốt trái quá ngưỡng, ứng dụng hiện hộp thoại xác nhận trước khi xóa.

### 7.3 Sửa ghi chú
![Sửa ghi chú](images/5.suaghichu.jpg)

Bấm vào một ghi chú để mở màn "Sửa ghi chú" với dữ liệu cũ, có chọn loại ghi chú, nút Dán, Sao chép và nút "Xóa ghi chú này" ở cuối.

## 8. Kết luận
Ứng dụng đáp ứng đầy đủ yêu cầu: thêm, sửa, xóa, tìm kiếm, phân loại ghi chú, tự lưu và khôi phục nội dung đang soạn, sao chép và dán Clipboard, vuốt trái xóa và vuốt phải đánh dấu quan trọng, xác nhận trước khi xóa, dữ liệu lưu bền vững bằng AsyncStorage. Các API đã dùng: AsyncStorage, AppState, Clipboard, Keyboard, PanResponder, Alert.
