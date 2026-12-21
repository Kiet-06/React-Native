# Bai 03 - Bt04: Ung dung ho so ca nhan (ProfileApp)

**Sinh viên:** Nguyễn Anh Kiệt
**Bài 3:** Sử dụng các API (Application Programming Interface)

## 1. Link ứng dụng Expo (ProfileApp)
https://snack.expo.dev/@kiet06/profileapp

## 2. Mô tả ứng dụng
ProfileApp cho phép nhập hồ sơ gồm mã sinh viên, họ tên, lớp, email và sở thích. Dữ liệu được kiểm tra bắt buộc trước khi lưu, lưu bằng AsyncStorage, tự đọc lại khi mở ứng dụng, có thể cập nhật hoặc xóa (có hộp thoại xác nhận trước khi xóa).

## 3. Đối chiếu yêu cầu

| Yêu cầu | Cách thực hiện | File |
|---|---|---|
| Form nhập 5 trường | Component `Field` và `ProfileForm` | `Field.js`, `ProfileForm.js` |
| Kiểm tra dữ liệu bắt buộc | Hàm `validate` và thông báo tổng `formError` | `ProfileForm.js` |
| Lưu bằng AsyncStorage | `setItem` | `storage/profileStorage.js` |
| Tự đọc khi mở lại | `useEffect` gọi `loadProfile` | `App.js` |
| Cập nhật hồ sơ | Nút Sửa mở lại form có dữ liệu cũ | `ProfileCard.js`, `App.js` |
| Xóa hồ sơ | `removeItem` | `profileStorage.js`, `App.js` |
| Hộp thoại xác nhận xóa | `Modal` tự viết | `ConfirmModal.js` |

## 4. Cấu trúc dự án
```
Bt04/
├── App.js
├── theme.js
├── storage/
│   └── profileStorage.js
├── components/
│   ├── Field.js
│   ├── ProfileForm.js
│   ├── ProfileCard.js
│   └── ConfirmModal.js
├── images/
└── Readme.md
```

## 5. Ý tưởng thiết kế
Giao diện theo kiểu thẻ sinh viên: nền xanh lục đậm, khe dây đeo, dải màu vàng chéo, ảnh đại diện lấy chữ cái đầu của tên, mã vạch trang trí sinh ra từ mã sinh viên, sở thích hiển thị thành các thẻ nhỏ. Ô nhập chỉ có gạch chân, đổi màu khi focus hoặc khi lỗi.

## 6. Các đoạn code chính

### 6.1 Lưu, đọc, xóa bằng AsyncStorage (storage/profileStorage.js)
```js
const KEY = '@profile_app_v1';

export async function loadProfile() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}
export async function saveProfile(profile) {
  await AsyncStorage.setItem(KEY, JSON.stringify(profile));
}
export async function removeProfile() {
  await AsyncStorage.removeItem(KEY);
}
```
AsyncStorage chỉ lưu chuỗi nên hồ sơ được chuyển thành JSON khi lưu và chuyển ngược lại khi đọc.

### 6.2 Tự đọc hồ sơ khi mở ứng dụng (App.js)
```js
useEffect(() => {
  (async () => {
    const saved = await loadProfile();
    setProfile(saved);
    setLoading(false);
  })();
}, []);
```
Mảng phụ thuộc rỗng `[]` làm hàm chỉ chạy một lần khi ứng dụng mở.

### 6.3 Kiểm tra dữ liệu bắt buộc (components/ProfileForm.js)
```js
function validate(v) {
  const e = {};
  if (!v.studentId.trim()) e.studentId = 'Vui lòng nhập mã sinh viên';
  if (!v.fullName.trim()) e.fullName = 'Vui lòng nhập họ và tên';
  if (!v.className.trim()) e.className = 'Vui lòng nhập lớp';
  if (!v.email.trim()) e.email = 'Vui lòng nhập email';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = 'Email chưa đúng định dạng';
  if (!v.hobbies.trim()) e.hobbies = 'Vui lòng nhập ít nhất một sở thích';
  return e;
}
```
```js
const handleSave = () => {
  const e = validate(values);
  setErrors(e);
  const count = Object.keys(e).length;
  if (count > 0) {
    setFormError(`Còn ${count} mục chưa hợp lệ, vui lòng kiểm tra lại`);
    return;
  }
  setFormError('');
  onSubmit({ ... });
};
```
Nếu có lỗi, ứng dụng hiện thông báo tổng `formError` kèm lỗi dưới từng ô và không lưu dữ liệu.

### 6.4 Lưu hoặc cập nhật (App.js)
```js
const handleSubmit = async (data) => {
  const isUpdate = !!profile;
  await saveProfile(data);
  setProfile(data);
  setEditing(false);
  showBanner(isUpdate ? 'Đã cập nhật hồ sơ' : 'Đã lưu hồ sơ');
};
```

### 6.5 Xóa hồ sơ sau khi xác nhận (App.js)
```js
<ConfirmModal
  visible={confirmVisible}
  title="Xóa hồ sơ?"
  onConfirm={handleDelete}
  onCancel={() => setConfirmVisible(false)}
/>
```
Bấm nút Xóa chỉ mở hộp thoại. Hồ sơ chỉ bị xóa khi chọn "Đồng ý xóa".

### 6.6 Các Component
- `Field`: ô nhập có nhãn, gạch chân đổi màu theo trạng thái focus và lỗi.
- `ProfileForm`: form 5 trường, gợi ý sở thích bấm để thêm hoặc bỏ, dùng cho cả tạo mới và cập nhật.
- `ProfileCard`: thẻ sinh viên hiển thị hồ sơ, gồm `Barcode` và các nút Sửa, Xóa.
- `ConfirmModal`: hộp thoại xác nhận dùng lại được cho nhiều trường hợp.

## 7. Hình ảnh sự thay đổi giao diện

### 7.1 Kiểm tra dữ liệu bắt buộc trước khi lưu

| Form trống ban đầu | Bỏ trống rồi bấm lưu: báo lỗi cả 5 ô |
|---|---|
| ![Form trống](images/1.formtrong.jpg) | ![Báo lỗi bỏ trống](images/2.baoloibotrong.jpg) |

Khi bỏ trống, ứng dụng không gọi `saveProfile`, hiện khung đỏ "Còn 5 mục chưa hợp lệ" và chữ đỏ dưới từng ô.

![Báo lỗi một phần](images/3.baoloimotphan.jpg)

Khi chỉ một số ô sai (ví dụ email sai định dạng), chỉ các ô đó báo đỏ.

### 7.2 Nhập đủ thông tin và lưu hồ sơ

| Form đã nhập đầy đủ | Sau khi lưu: thẻ hồ sơ và thông báo "Đã lưu hồ sơ" |
|---|---|
| ![Nhập đủ](images/4.nhapdaydu.jpg) | ![Lưu thành công](images/5.luuthanhcong.jpg) |

### 7.3 Cập nhật hồ sơ

| Bấm "Sửa hồ sơ": form có sẵn dữ liệu cũ | Sau khi "Lưu thay đổi" |
|---|---|
| ![Form cập nhật](images/6.formcapnhat.jpg) | ![Cập nhật thành công](images/7.capnhatthanhcong.jpg) |

### 7.4 Xóa hồ sơ có xác nhận

| Bấm "Xóa": hộp thoại xác nhận | Chọn "Đồng ý xóa": quay về form trống |
|---|---|
| ![Hộp thoại xóa](images/8.hopthoaixoa.jpg) | ![Sau khi xóa](images/9.saukhixoa.jpg) |

### 7.5 Tự đọc hồ sơ khi mở lại ứng dụng

![Mở lại vẫn còn hồ sơ](images/10.molaivancon.jpg)

Sau khi đóng và mở lại ứng dụng, `useEffect` gọi `loadProfile` nên hồ sơ đã lưu hiện ngay mà không cần nhập lại.

## 8. Kết luận
Ứng dụng đáp ứng đầy đủ yêu cầu: form nhập thông tin, kiểm tra bắt buộc, lưu bằng AsyncStorage, tự đọc khi mở lại, cập nhật, xóa và xác nhận trước khi xóa.
