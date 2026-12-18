# Bài tập 1: Ứng dụng xác nhận thao tác – AllertApp

**Sinh viên:** Nguyễn Anh Kiệt
**Bài 3:** Sử dụng các API (Application Programming Interface)

## 1. Link ứng dụng Expo

https://snack.expo.dev/@kiet06/allertapp

## 2. Mô tả ứng dụng

Ứng dụng có tiêu đề **Ứng dụng xác nhận thao tác** và ba nút:
- **Lưu thông tin:** hiển thị thông báo thành công.
- **Xóa dữ liệu:** hiển thị hộp thoại xác nhận với hai lựa chọn **Đồng ý** và **Hủy bỏ**.
- **Thoát:** hiển thị hộp thoại xác nhận kết thúc phiên làm việc.

Kết quả lựa chọn của người dùng được hiển thị trên giao diện, gồm thao tác vừa thực hiện và kết quả.

Trên điện thoại ứng dụng dùng API `Alert` của React Native. Trên web, `Alert` không hiển thị nên ứng dụng dùng hộp thoại `ConfirmDialog` (viết bằng `Modal`) có cùng nội dung.

**Phong cách thiết kế:** nền giấy kem, tiêu đề chữ serif, nút có viền đen và bóng cứng, nhấn vào sẽ lún xuống.

## 3. Cấu trúc thư mục

```
Bt01/
├── components/
│   ├── Header.js
│   ├── ActionButton.js
│   ├── ResultText.js
│   └── ConfirmDialog.js
├── images/
│   ├── 1.giaodien.png
│   ├── 2.luu.png
│   ├── 3.xoa.png
│   ├── 4.thoat.png
│   └── 5.ketqua.png
├── App.js
├── app.json
├── package.json
└── Readme.md
```

## 4. Các dòng code chính

### 4.1. Xử lý ba nút trong App.js

```js
const [action, setAction] = useState('');
const [choice, setChoice] = useState('');
const [dialog, setDialog] = useState(null);

// Ghi lại thao tác và kết quả để hiển thị trên giao diện
const record = (actionName, choiceName) => {
  setAction(actionName);
  setChoice(choiceName);
};

// Điện thoại: dùng Alert. Web: dùng ConfirmDialog cùng nội dung
const showDialog = (title, message, buttons) => {
  if (Platform.OS === 'web') {
    setDialog({ title, message, buttons });
  } else {
    Alert.alert(title, message, buttons, { cancelable: false });
  }
};

// Nút Lưu thông tin: thông báo thành công
const handleSave = () => {
  record('Lưu thông tin', 'Thành công');
  showDialog('Thành công', 'Lưu thông tin thành công!', [{ text: 'OK' }]);
};

// Nút Xóa dữ liệu: hộp thoại với hai lựa chọn Đồng ý và Hủy bỏ
const handleDelete = () => {
  showDialog('Xác nhận xóa', 'Bạn có chắc chắn muốn xóa dữ liệu không?', [
    { text: 'Hủy bỏ', style: 'cancel', onPress: () => record('Xóa dữ liệu', 'Hủy bỏ') },
    { text: 'Đồng ý', style: 'destructive', onPress: () => record('Xóa dữ liệu', 'Đồng ý') },
  ]);
};

// Nút Thoát: hộp thoại xác nhận kết thúc phiên làm việc
const handleExit = () => {
  record('Thoát', 'Đã kết thúc phiên làm việc');
  showDialog('Kết thúc phiên làm việc', 'Phiên làm việc của bạn đã được kết thúc.', [
    { text: 'Đóng' },
  ]);
};
```

### 4.2. Component Header

```js
export default function Header({ title }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.rule} />
    </View>
  );
}
```

### 4.3. Component ActionButton

```js
export default function ActionButton({ label, color, textColor = '#FFFFFF', onPress }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.shadow} />
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.button, { backgroundColor: color }, pressed && styles.buttonPressed]}
      >
        <Text style={[styles.text, { color: textColor }]}>{label}</Text>
      </Pressable>
    </View>
  );
}
```

### 4.4. Component ResultText

```js
export default function ResultText({ action, choice }) {
  return (
    <View style={styles.box}>
      <Text style={styles.label}>Kết quả lựa chọn:</Text>
      {action ? (
        <>
          <Text style={styles.line}>Thao tác: {action}</Text>
          <Text style={styles.line}>Kết quả: {choice}</Text>
        </>
      ) : (
        <Text style={styles.empty}>Chưa có thao tác nào</Text>
      )}
    </View>
  );
}
```

### 4.5. Component ConfirmDialog

```js
export default function ConfirmDialog({ dialog, onClose }) {
  if (!dialog) return null;
  return (
    <Modal transparent animationType="fade" visible onRequestClose={() => {}}>
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>{dialog.title}</Text>
          <Text style={styles.message}>{dialog.message}</Text>
          <View style={styles.row}>
            {dialog.buttons.map((btn) => (
              <Pressable
                key={btn.text}
                style={styles.btn}
                onPress={() => {
                  onClose();
                  if (btn.onPress) btn.onPress();
                }}
              >
                <Text style={styles.btnText}>{btn.text}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}
```

## 5. Hình ảnh giao diện

### 5.1. Giao diện ban đầu
![Giao diện ban đầu](images/1.giaodien.jpg)

### 5.2. Thông báo thành công khi nhấn Lưu thông tin
![Lưu thông tin](images/2.luu.jpg)

### 5.3. Hộp thoại xác nhận khi nhấn Xóa dữ liệu
![Xóa dữ liệu](images/3.xoa.jpg)

### 5.4. Hộp thoại xác nhận kết thúc phiên làm việc khi nhấn Thoát
![Thoát](images/5.thoat.jpg)

### 5.5. Kết quả lựa chọn hiển thị trên giao diện
![Kết quả](images/4.ketquaxoa.jpg)

## 6. Thay đổi giao diện khi sử dụng

| Bước | Thao tác | Kết quả |
|------|----------|---------|
| 1 | Mở ứng dụng | Hiển thị tiêu đề, ba nút và ô kết quả "Chưa có thao tác nào" |
| 2 | Nhấn "Lưu thông tin" | Hiện hộp thoại thành công, ô kết quả ghi "Lưu thông tin – Thành công" |
| 3 | Nhấn "Xóa dữ liệu" | Hiện hộp thoại xác nhận với **Hủy bỏ** và **Đồng ý** |
| 4 | Chọn "Đồng ý" hoặc "Hủy bỏ" | Ô kết quả hiển thị lựa chọn tương ứng |
| 5 | Nhấn "Thoát" | Hiện hộp thoại xác nhận kết thúc phiên làm việc, ô kết quả ghi "Đã kết thúc phiên làm việc" |
