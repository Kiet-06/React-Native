# Bai 04 - Bt02: Ứng dụng quản lý ghi chú (NotebookApp)

**Sinh viên:** Nguyễn Anh Kiệt  
**Bài 4:** Cơ sở dữ liệu và lưu trữ trên thiết bị di động

## 1. Link ứng dụng Expo (NotebookApp)

[Điền link Expo Snack của NotebookApp tại đây]

## 2. Mô tả ứng dụng

NotebookApp là ứng dụng quản lý ghi chú cá nhân (My Notebook). Ứng dụng cho phép người dùng tạo mới, chỉnh sửa, xóa, tìm kiếm và phân loại ghi chú theo từng danh mục.

Mỗi ghi chú bao gồm mã ghi chú, tiêu đề, nội dung, danh mục và ngày cập nhật. Danh sách ghi chú được hiển thị bằng FlatList, hỗ trợ lọc theo danh mục và tìm kiếm theo tiêu đề, nội dung hoặc danh mục.

Ứng dụng có chức năng lưu dữ liệu, sao lưu và khôi phục ghi chú. Khi mở lại ứng dụng, dữ liệu đã lưu được tự động tải lên.

Giao diện được thiết kế theo phong cách Dark Academia kết hợp Minimalist, sử dụng nền xanh đen, thẻ ghi chú tối và điểm nhấn màu cam tạo cảm giác hiện đại, dễ sử dụng.

## 3. Đối chiếu yêu cầu

| Yêu cầu | Cách thực hiện | File |
|---|---|---|
| Hiển thị danh sách ghi chú | Sử dụng component `FlatList` | `HomeScreen.js` |
| Thêm ghi chú | Nhập tiêu đề, nội dung và chọn danh mục | `NoteModal.js`, `App.js` |
| Chỉnh sửa ghi chú | Cập nhật thông tin ghi chú đã chọn | `NoteCard.js`, `NoteModal.js`, `App.js` |
| Xóa ghi chú | Xóa ghi chú theo mã ID và có xác nhận | `NoteCard.js`, `App.js` |
| Tìm kiếm ghi chú | Tìm theo tiêu đề, nội dung và danh mục | `SearchScreen.js` |
| Phân loại ghi chú | Lọc ghi chú theo danh mục | `CategoryList.js`, `HomeScreen.js` |
| Đếm số lượng ghi chú | Thống kê tổng số ghi chú và danh mục | `StatsCard.js` |
| Lưu danh sách ghi chú | Chuyển dữ liệu sang JSON và lưu lại | `NoteStorage.js` |
| Tự động tải dữ liệu khi mở ứng dụng | Đọc dữ liệu đã lưu khi khởi động | `App.js`, `NoteStorage.js` |
| Sao lưu dữ liệu | Tạo bản sao lưu danh sách ghi chú | `SettingsScreen.js`, `NoteStorage.js` |
| Khôi phục dữ liệu | Đọc bản sao lưu và cập nhật danh sách | `SettingsScreen.js`, `NoteStorage.js` |
| Xử lý dữ liệu không hợp lệ | Kiểm tra cấu trúc dữ liệu trước khi sử dụng | `NoteStorage.js` |

## 4. Cấu trúc dự án

```text
Bt02/
├── App.js
├── notes.json
├── package.json
├── README.md
│
├── components/
│   ├── Header.js
│   ├── StatsCard.js
│   ├── CategoryList.js
│   ├── NoteCard.js
│   ├── NoteModal.js
│   └── BottomNavigation.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── SearchScreen.js
│   └── SettingsScreen.js
│
├── services/
│   └── NoteStorage.js
│
└── assets/
    └── screenshots/
        ├── 01. Trang-chu.jpg
        ├── 02. Danh-sach-ghi-chu.jpg
        ├── 03. Them-chinh-sua-ghi-chu.jpg
        ├── 04. Tim-kiem-ghi-chu.jpg
        └── 05. Xac-nhan-khoi-phuc.jpg
```

## 5. Ý tưởng thiết kế

Giao diện ứng dụng được thiết kế theo phong cách Dark Academia kết hợp Minimalist.

- **Màu nền:** Xanh đen `#101820`.
- **Màu thẻ:** Xanh đen sáng `#1B2835`.
- **Màu nhấn:** Cam nhạt `#E9A66B`.
- **Màu chữ chính:** Trắng kem `#F5F0E8`.
- **Màu chữ phụ:** Xám xanh `#91A0AD`.
- **Màu cảnh báo:** Đỏ nhạt `#E47777`.

Ứng dụng được chia thành ba màn hình chính:

- **Home:** Hiển thị tổng quan, danh mục và danh sách ghi chú.
- **Search:** Tìm kiếm nhanh các ghi chú.
- **Settings:** Quản lý sao lưu và khôi phục dữ liệu.

Các ghi chú được thiết kế dưới dạng Card, hiển thị tiêu đề, nội dung, danh mục, ngày cập nhật và các nút chỉnh sửa, xóa.

## 6. Các đoạn code chính

### 6.1. Cấu trúc dữ liệu ghi chú (App.js)

```js
const SAMPLE_NOTES = [
  {
    id: 'NOTE001',
    title: 'Kế hoạch học React Native',
    content: 'Hoàn thành bài tập quản lý ghi chú.',
    category: 'Học tập',
    updatedAt: '31/12/2026',
  },
];
```

Mỗi ghi chú được lưu dưới dạng một Object gồm 5 thuộc tính:

- `id`: Mã định danh ghi chú.
- `title`: Tiêu đề ghi chú.
- `content`: Nội dung ghi chú.
- `category`: Danh mục ghi chú.
- `updatedAt`: Ngày cập nhật gần nhất.

Ứng dụng có sẵn 10 ghi chú mẫu để kiểm tra chức năng hiển thị và quản lý dữ liệu.

### 6.2. Đọc và kiểm tra dữ liệu (services/NoteStorage.js)

```js
function validateNotes(data) {
  return (
    Array.isArray(data) &&
    data.every(note =>
      note &&
      typeof note.id === 'string' &&
      typeof note.title === 'string' &&
      typeof note.content === 'string' &&
      typeof note.category === 'string'
    )
  );
}

export async function loadNotes() {
  try {
    const raw = localStorage.getItem(NOTES_KEY);

    if (!raw) return [];

    const data = JSON.parse(raw);

    if (!validateNotes(data)) {
      throw new Error('Dữ liệu ghi chú không hợp lệ');
    }

    return data;
  } catch (error) {
    console.log('Lỗi đọc dữ liệu:', error);
    return [];
  }
}
```

Hàm `loadNotes()` đọc dữ liệu đã lưu và chuyển chuỗi JSON thành mảng Object. Hàm `validateNotes()` kiểm tra dữ liệu có đúng định dạng trước khi đưa vào ứng dụng.

Nếu chưa có dữ liệu hoặc dữ liệu không hợp lệ, ứng dụng xử lý lỗi và trả về danh sách rỗng.

### 6.3. Lưu dữ liệu ghi chú (services/NoteStorage.js)

```js
export async function saveNotes(notes) {
  if (!validateNotes(notes)) {
    throw new Error('Dữ liệu ghi chú không hợp lệ');
  }

  localStorage.setItem(
    NOTES_KEY,
    JSON.stringify(notes)
  );
}
```

Danh sách ghi chú được chuyển thành chuỗi JSON trước khi lưu. Khi có thay đổi dữ liệu, ứng dụng gọi hàm `saveNotes()` để cập nhật dữ liệu đã lưu.

### 6.4. Tự động tải dữ liệu khi mở ứng dụng (App.js)

```js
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
```

Khi ứng dụng khởi động, `useEffect()` gọi hàm `initialize()` để tải dữ liệu đã lưu.

Nếu chưa có ghi chú, ứng dụng khởi tạo 10 ghi chú mẫu. Nếu đã có dữ liệu, danh sách ghi chú được khôi phục từ bộ nhớ lưu trữ.

### 6.5. Thêm và chỉnh sửa ghi chú (App.js)

```js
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
```

Ứng dụng sử dụng chung biểu mẫu `NoteModal` cho cả hai chức năng thêm và chỉnh sửa.

- Khi thêm mới, ứng dụng tạo mã ID mới và thêm ghi chú vào đầu danh sách.
- Khi chỉnh sửa, ứng dụng tìm ghi chú theo ID và cập nhật thông tin.
- Ngày cập nhật được thay đổi sau mỗi lần lưu.

### 6.6. Xóa ghi chú (App.js)

```js
function handleDelete(id) {
  const performDelete = async () => {
    await updateStorage(
      notes.filter(note => note.id !== id)
    );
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
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: performDelete,
        },
      ]
    );
  }
}
```

Chức năng xóa sử dụng `filter()` để loại bỏ ghi chú có ID trùng với ID được chọn.

Trước khi xóa, ứng dụng hiển thị hộp thoại xác nhận để tránh thao tác nhầm.

### 6.7. Tìm kiếm ghi chú (screens/SearchScreen.js)

```js
const results = notes.filter(note =>
  note.title.toLowerCase().includes(keyword.toLowerCase()) ||
  note.content.toLowerCase().includes(keyword.toLowerCase()) ||
  note.category.toLowerCase().includes(keyword.toLowerCase())
);
```

Người dùng có thể nhập từ khóa để tìm kiếm theo tiêu đề, nội dung hoặc danh mục.

Sử dụng `filter()` kết hợp `includes()` và `toLowerCase()` để tìm kiếm không phân biệt chữ hoa, chữ thường.

### 6.8. Phân loại ghi chú (components/CategoryList.js, screens/HomeScreen.js)

```js
const filtered = category === 'Tất cả'
  ? notes
  : notes.filter(n => n.category === category);
```

Ứng dụng hỗ trợ các danh mục:

- Tất cả.
- Công việc.
- Học tập.
- Cá nhân.
- Ý tưởng.

Khi người dùng chọn một danh mục, danh sách ghi chú sẽ được lọc và chỉ hiển thị các ghi chú thuộc danh mục đó.

### 6.9. Thống kê số lượng ghi chú (components/StatsCard.js)

```js
const total = notes.length;

const categories = [
  ...new Set(notes.map(n => n.category))
].length;
```

Sử dụng `length` để đếm tổng số ghi chú và `Set` để xác định số danh mục khác nhau.

Kết quả được hiển thị trên hai thẻ thống kê ở màn hình trang chủ.

### 6.10. Sao lưu dữ liệu (services/NoteStorage.js)

```js
export async function backupNotes(notes) {
  if (!validateNotes(notes)) {
    throw new Error('Dữ liệu sao lưu không hợp lệ');
  }

  localStorage.setItem(
    BACKUP_KEY,
    JSON.stringify(notes)
  );
}
```

Khi chọn chức năng sao lưu, toàn bộ danh sách ghi chú hiện tại được chuyển thành JSON và lưu vào vùng dữ liệu sao lưu riêng.

### 6.11. Khôi phục dữ liệu (services/NoteStorage.js)

```js
export async function restoreNotes() {
  const raw = localStorage.getItem(BACKUP_KEY);

  if (!raw) {
    throw new Error('Chưa có bản sao lưu');
  }

  const data = JSON.parse(raw);

  if (!validateNotes(data)) {
    throw new Error('File sao lưu không hợp lệ');
  }

  await saveNotes(data);

  return data;
}
```

Khi khôi phục, ứng dụng đọc bản sao lưu, kiểm tra định dạng dữ liệu rồi ghi lại vào vùng lưu trữ chính.

Nếu chưa có bản sao lưu hoặc dữ liệu không hợp lệ, ứng dụng sẽ thông báo lỗi.

### 6.12. Lưu trữ dữ liệu trên Web và thiết bị di động

Trong phiên bản chạy Web trên Expo Snack, ứng dụng sử dụng `localStorage` để lưu danh sách ghi chú và bản sao lưu.

```js
localStorage.setItem(
  NOTES_KEY,
  JSON.stringify(notes)
);

const raw = localStorage.getItem(NOTES_KEY);
```

`localStorage` giúp dữ liệu tiếp tục tồn tại khi tải lại trang hoặc mở lại ứng dụng trên cùng trình duyệt.

Lưu ý: Phiên bản Web hiện tại sử dụng `localStorage` thay cho thao tác file trực tiếp. Để đáp ứng phần lưu trữ bằng `expo-file-system` trên thiết bị Android/iOS, cần sử dụng phiên bản lưu file native khi chạy trên thiết bị.

### 6.13. Các Component chính

- `Header`: Hiển thị tiêu đề và biểu tượng NotebookApp.
- `StatsCard`: Thống kê tổng số ghi chú và số danh mục.
- `CategoryList`: Hiển thị danh mục và hỗ trợ lọc ghi chú.
- `NoteCard`: Hiển thị thông tin từng ghi chú, hỗ trợ chỉnh sửa và xóa.
- `NoteModal`: Biểu mẫu thêm mới và chỉnh sửa ghi chú.
- `BottomNavigation`: Thanh điều hướng giữa ba màn hình.
- `HomeScreen`: Màn hình chính hiển thị danh sách ghi chú.
- `SearchScreen`: Màn hình tìm kiếm ghi chú.
- `SettingsScreen`: Màn hình sao lưu và khôi phục dữ liệu.

## 7. Hình ảnh sự thay đổi giao diện

### 7.1. Giao diện trang chủ

![Trang chủ](assets/screenshots/01.Trangchu.jpg)

Trang chủ hiển thị tiêu đề NotebookApp, thống kê tổng số ghi chú, danh mục và danh sách ghi chú gần đây. Người dùng có thể tạo ghi chú mới ngay tại màn hình này.

### 7.2. Danh sách ghi chú

![Danh sách ghi chú](images/02.Danhsachghichu.jpg)

Các ghi chú được trình bày dưới dạng Card, bao gồm tiêu đề, nội dung, danh mục và ngày cập nhật. Mỗi Card có nút chỉnh sửa và xóa riêng.

### 7.3. Thêm và chỉnh sửa ghi chú

![Thêm và chỉnh sửa ghi chú](images/03.Themchinhsuaghichu.jpg)

Biểu mẫu cho phép nhập tiêu đề, nội dung và lựa chọn danh mục. Khi lưu, thông tin được cập nhật vào danh sách ghi chú.

### 7.4. Tìm kiếm ghi chú

![Tìm kiếm ghi chú](images/04.Timkiemghichu.jpg)

Màn hình tìm kiếm hỗ trợ tìm ghi chú theo tiêu đề, nội dung và danh mục. Kết quả được cập nhật dựa trên từ khóa người dùng nhập.

### 7.5. Xác nhận xóa dữ liệu

![Xác nhận khôi phục](images/05.Xacnhanxoa.jpg)

Ứng dụng hiển thị hộp thoại xác nhận trước khi thực hiện xóa dữ liệu. Người dùng có thể chọn hủy hoặc tiếp tục xóa từ bản sao lưu.

## 8. Kết luận

NotebookApp đã xây dựng các chức năng quản lý ghi chú cơ bản gồm: thêm, chỉnh sửa, xóa, tìm kiếm, phân loại và thống kê số lượng ghi chú.

Ứng dụng sử dụng FlatList để hiển thị danh sách, JSON để biểu diễn dữ liệu, có chức năng lưu trữ, sao lưu và khôi phục ghi chú. Giao diện được chia thành nhiều Component và Screen riêng biệt, giúp mã nguồn dễ quản lý, bảo trì và mở rộng.

Qua bài thực hành, em đã tìm hiểu cách quản lý trạng thái trong React Native, xử lý dữ liệu JSON, xây dựng giao diện danh sách và triển khai các chức năng lưu trữ dữ liệu trên ứng dụng di động.
