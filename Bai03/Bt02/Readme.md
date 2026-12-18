# Bài tập 2: Ứng dụng sao chép văn bản – ClipboardApp

**Sinh viên:** Nguyễn Anh Kiệt
**Bài 3:** Sử dụng các API (Application Programming Interface)

## 1. Link ứng dụng Expo

https://snack.expo.dev/@kiet06/clipboardapp

## 2. Mô tả ứng dụng

Ứng dụng cho phép nhập văn bản và thao tác với Clipboard:
- Ô nhập nội dung văn bản, hiển thị **số ký tự** của nội dung đang nhập.
- Nút **Sao chép:** sao chép nội dung vào Clipboard, sau đó tự động ẩn bàn phím.
- Nút **Dán:** đọc nội dung từ Clipboard và hiển thị trong khung dán. Khi chạy trên web trong Snack, trình duyệt chặn đọc Clipboard hệ thống nên ứng dụng dùng nội dung vừa sao chép làm phương án dự phòng.
- Nút **Xóa:** xóa nội dung đang nhập và nội dung đã dán.
- Kiểm tra trường hợp chưa nhập nội dung: hiển thị thông báo lỗi.

API sử dụng: `expo-clipboard` (`setStringAsync`, `getStringAsync`) và `Keyboard.dismiss()` của React Native.

**Phong cách thiết kế:** mô phỏng chiếc bảng kẹp giấy. Nền than chì có kẹp kim loại, tờ giấy có lề đỏ để nhập chữ, ba nút dạng phím bấm sẽ lún xuống khi nhấn.

## 3. Cấu trúc thư mục

```
Bt02/
├── components/
│   ├── ClipHeader.js
│   ├── NoteInput.js
│   ├── KeyButton.js
│   ├── StatusMessage.js
│   └── PasteBox.js
├── images/
│   ├── 1.giaodien.png
│   ├── 2.saochep.png
│   ├── 3.dan.png
│   └── 4.loi.png
├── App.js
├── app.json
├── package.json
└── Readme.md
```

## 4. Các dòng code chính

### 4.1. Xử lý ba nút trong App.js

```js
const lastCopied = useRef(''); // bản sao lưu trong ứng dụng

// Nút Sao chép: kiểm tra rỗng, sao chép, rồi ẩn bàn phím
const handleCopy = async () => {
  if (text.trim() === '') {
    setStatus({ type: 'error', message: 'Bạn chưa nhập nội dung để sao chép.' });
    return;
  }
  lastCopied.current = text;
  try {
    await Clipboard.setStringAsync(text);
    Keyboard.dismiss();
    setStatus({ type: 'success', message: `Đã sao chép ${text.length} ký tự vào Clipboard.` });
  } catch (e) {
    Keyboard.dismiss();
    setStatus({ type: 'info', message: 'Trình duyệt chặn Clipboard hệ thống. Nội dung được lưu tạm trong ứng dụng, nhấn Dán để xem.' });
  }
};

// Nút Dán: đọc Clipboard, nếu bị chặn thì dùng nội dung vừa sao chép
const handlePaste = async () => {
  let content = '';
  try {
    content = await Clipboard.getStringAsync();
  } catch (e) {
    if (lastCopied.current) {
      setPasted(lastCopied.current);
      setStatus({ type: 'info', message: 'Trình duyệt chặn đọc Clipboard hệ thống, đã dán nội dung vừa sao chép trong ứng dụng.' });
    } else {
      setStatus({ type: 'error', message: 'Chưa có nội dung để dán. Hãy nhấn Sao chép trước, hoặc nhấn Ctrl + V trong khung dán.' });
      if (pasteRef.current) pasteRef.current.focus();
    }
    return;
  }
  if (!content || content.trim() === '') {
    setStatus({ type: 'error', message: 'Clipboard đang trống, chưa có gì để dán.' });
    return;
  }
  setPasted(content);
  setStatus({ type: 'success', message: 'Đã dán nội dung từ Clipboard.' });
};

// Nút Xóa: kiểm tra rỗng, xóa nội dung nhập và nội dung đã dán
const handleClear = () => {
  if (text === '' && pasted === '') {
    setStatus({ type: 'error', message: 'Không có nội dung để xóa.' });
    return;
  }
  setText('');
  setPasted('');
  setStatus({ type: 'info', message: 'Đã xóa nội dung.' });
};
```

### 4.2. Component ClipHeader

```js
export default function ClipHeader({ title }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.clip}>
        <View style={styles.slot} />
      </View>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}
```

### 4.3. Component NoteInput (ô nhập và số ký tự)

```js
export default function NoteInput({ value, onChangeText }) {
  return (
    <View style={styles.sheet}>
      <View style={styles.margin} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder="Nhập nội dung văn bản..."
        multiline
        textAlignVertical="top"
      />
      <View style={styles.footer}>
        <Text style={styles.count}>Số ký tự: {value.length}</Text>
      </View>
    </View>
  );
}
```

### 4.4. Component KeyButton

```js
export default function KeyButton({ label, color, edge, textColor, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.key,
        { backgroundColor: color, borderBottomColor: edge },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}
```

### 4.5. Component StatusMessage

```js
export default function StatusMessage({ type, message }) {
  const c = PALETTE[type] || PALETTE.info;
  return (
    <View style={[styles.box, { backgroundColor: c.bg }]}>
      <View style={[styles.bar, { backgroundColor: c.bar }]} />
      <Text style={[styles.text, { color: c.text }]}>{message}</Text>
    </View>
  );
}
```

### 4.6. Component PasteBox (khung dán)

```js
export default function PasteBox({ content, onChangeText, inputRef }) {
  return (
    <View style={styles.box}>
      <Text style={styles.label}>Nội dung đã dán từ Clipboard</Text>
      <TextInput
        ref={inputRef}
        style={styles.input}
        value={content}
        onChangeText={onChangeText}
        placeholder="Nhấn nút Dán hoặc dán trực tiếp vào đây"
        multiline
        textAlignVertical="top"
      />
      <Text style={styles.count}>Số ký tự: {content.length}</Text>
    </View>
  );
}
```

## 5. Hình ảnh giao diện

### 5.1. Giao diện ban đầu
![Giao diện ban đầu](images/1.giaodien.jpg)

### 5.2. Nhập nội dung, hiển thị số ký tự và sao chép thành công
![Sao chép](images/2.saochep.jpg)

### 5.3. Dán nội dung từ Clipboard vào khung dán
![Dán](images/3.dan.jpg)

### 5.4. Thông báo khi chưa nhập nội dung
![Báo lỗi](images/4.xoa.jpg)

## 6. Thay đổi giao diện khi sử dụng

| Bước | Thao tác | Kết quả |
|------|----------|---------|
| 1 | Mở ứng dụng | Hiển thị ô nhập, ba nút, "Số ký tự: 0" |
| 2 | Gõ nội dung | Số ký tự tăng theo từng ký tự |
| 3 | Nhấn "Sao chép" | Bàn phím ẩn, hiện thông báo thành công màu xanh |
| 4 | Nhấn "Dán" | Nội dung từ Clipboard hiển thị trong khung dán, kèm số ký tự |
| 5 | Nhấn "Sao chép" khi ô nhập trống | Hiện thông báo lỗi màu đỏ |
| 6 | Nhấn "Xóa" | Ô nhập và khung dán được làm trống |
