# Bai 04 - Bt01: Ung dung cai dat ca nhan (SettingsApp)

**Sinh viên:** Nguyễn Anh Kiệt
**Bài 4:** Cơ sở dữ liệu và lưu trữ trên thiết bị di động

## 1. Link ứng dụng Expo (SettingsApp)
https://snack.expo.dev/@kiet06/settingsapp

## 2. Mô tả ứng dụng
SettingsApp là ứng dụng cài đặt cá nhân (My Settings). Người dùng nhập họ tên, email, chọn ngôn ngữ, cỡ chữ, chuyển giao diện sáng hoặc tối và bật, tắt các tùy chọn thông báo bằng Switch. Toàn bộ cấu hình được lưu bằng AsyncStorage, tự khôi phục khi mở lại ứng dụng và có chức năng khôi phục cài đặt mặc định kèm hộp thoại xác nhận.

## 3. Đối chiếu yêu cầu

| Yêu cầu | Cách thực hiện | File |
|---|---|---|
| Giao diện họ tên, email, ngôn ngữ, cỡ chữ | `ProfileCard`, `LanguageCard`, `AppearanceCard` | `components/` |
| Chuyển giao diện sáng, tối | Hai bảng màu `lightColors`, `darkColors` | `theme.js`, `AppearanceCard.js` |
| Bật, tắt thông báo bằng Switch | Component `Switch` của React Native | `NotificationCard.js` |
| Lưu toàn bộ cấu hình bằng AsyncStorage | `AsyncStorage.setItem` | `settingsStorage.js`, `SettingsContext.js` |
| Tự khôi phục khi mở lại | `AsyncStorage.getItem` trong `useEffect` | `SettingsContext.js` |
| Khôi phục cài đặt mặc định | Hàm `reset` | `SettingsContext.js`, `ResetCard.js` |
| Hộp thoại xác nhận trước khi đặt lại | `Alert` | `dialog.js`, `ResetCard.js` |

## 4. Cấu trúc dự án
```
Bt01/
├── App.js
├── theme.js
├── i18n/
│   └── strings.js
├── storage/
│   └── settingsStorage.js
├── utils/
│   └── dialog.js
├── context/
│   └── SettingsContext.js
├── components/
│   ├── Module.js
│   ├── Segmented.js
│   ├── ProfileCard.js
│   ├── AppearanceCard.js
│   ├── LanguageCard.js
│   ├── NotificationCard.js
│   └── ResetCard.js
├── images/
└── Readme.md
```

## 5. Ý tưởng thiết kế
Giao diện theo kiểu bảng điều khiển thiết bị: nền màu be như vỏ máy, mỗi nhóm cài đặt là một "module" có 4 con ốc ở góc và đèn LED nhỏ, nút chọn màu cam. Có hai bảng màu riêng cho chế độ sáng và tối. Cỡ chữ và ngôn ngữ thay đổi trên toàn bộ ứng dụng.

## 6. Các đoạn code chính

### 6.1 Cấu hình mặc định và lưu bằng AsyncStorage (storage/settingsStorage.js)
```js
export const DEFAULTS = {
  name: '', email: '',
  language: 'vi', theme: 'light', fontSize: 'medium',
  notifications: { push: true, sound: true, vibrate: false, email: false },
};

export async function saveSettings(settings) {
  await AsyncStorage.setItem(KEY, JSON.stringify(settings));
}
```
AsyncStorage chỉ lưu chuỗi nên cấu hình được chuyển sang JSON khi lưu.

### 6.2 Tự động khôi phục cấu hình khi mở lại (context/SettingsContext.js)
```js
useEffect(() => {
  (async () => {
    const { settings: saved, found } = await loadSettings();
    setSettings(saved);
    setRestored(found);
    setReady(true);
  })();
}, []);
```
```js
return {
  found: true,
  settings: {
    ...DEFAULTS, ...saved,
    notifications: { ...DEFAULTS.notifications, ...(saved.notifications || {}) },
  },
};
```
Dữ liệu đã lưu được trộn với giá trị mặc định nên khi thêm tùy chọn mới ứng dụng vẫn chạy đúng. Màn hình chờ đến khi đọc xong (`ready`) để không bị nháy sai giao diện.

### 6.3 Tự động lưu khi thay đổi (context/SettingsContext.js)
```js
useEffect(() => {
  if (!ready) return undefined;
  if (skipFirstSave.current) { skipFirstSave.current = false; return undefined; }
  const id = setTimeout(async () => {
    await saveSettings(settings);
    setSavedAt(new Date());
  }, 300);
  return () => clearTimeout(id);
}, [settings, ready]);
```
Mỗi lần cấu hình đổi, ứng dụng đợi 0,3 giây rồi lưu, tránh ghi liên tục khi người dùng gõ chữ. Đầu trang hiện giờ lưu gần nhất.

### 6.4 Chuyển giao diện sáng, tối (theme.js, context/SettingsContext.js)
```js
colors: settings.theme === 'dark' ? darkColors : lightColors,
```
Mọi component lấy màu từ `useSettings()` nên đổi `theme` là cả ứng dụng đổi màu.

### 6.5 Đổi cỡ chữ toàn ứng dụng (theme.js, context/SettingsContext.js)
```js
export const FONT_SCALES = { small: 0.9, medium: 1, large: 1.15, xlarge: 1.3 };
...
fs: (size) => Math.round(size * scale),
```
Mọi kích thước chữ đều đi qua hàm `fs()` nên khi chọn cỡ chữ lớn, toàn bộ chữ trong ứng dụng to theo. Ô "Xem trước" cho thấy kết quả ngay.

### 6.6 Đổi ngôn ngữ (i18n/strings.js, context/SettingsContext.js)
```js
t: (key) => (STRINGS[settings.language] || STRINGS.vi)[key] || key,
```
Hai bộ chuỗi `vi` và `en`. Chọn English thì mọi nhãn đổi sang tiếng Anh.

### 6.7 Kiểm tra email (components/ProfileCard.js)
```js
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const onChangeEmail = (text) => {
  setEmail(text);
  const trimmed = text.trim();
  if (trimmed === '' || EMAIL_RE.test(trimmed)) {
    setError('');
    update({ email: trimmed });
  } else {
    setError(t('emailInvalid'));
  }
};
```
Email chỉ được lưu khi để trống hoặc đúng định dạng, sai thì báo lỗi đỏ và không lưu.

### 6.8 Bật, tắt thông báo bằng Switch (components/NotificationCard.js)
```js
<Switch
  value={value}
  onValueChange={onChange}
  disabled={disabled}
  trackColor={{ false: c.line, true: c.accent }}
  thumbColor="#FFFFFF"
/>
```
Có 4 tùy chọn: thông báo đẩy, âm thanh, rung, email tóm tắt. Khi tắt thông báo đẩy, ba tùy chọn còn lại bị làm mờ và khóa (`disabled={!n.push}`).

### 6.9 Khôi phục cài đặt mặc định có xác nhận (components/ResetCard.js, context/SettingsContext.js)
```js
const handleReset = async () => {
  const ok = await confirmAction(t('resetTitle'), t('resetMessage'), t('resetConfirm'), t('cancel'));
  if (!ok) return;
  await reset();
  onDone(t('resetDone'));
};
```
```js
const reset = async () => {
  setSettings(DEFAULTS);
  await saveSettings(DEFAULTS);
  setSavedAt(new Date());
  setRestored(false);
};
```
Hộp thoại xác nhận hiện trước khi đặt lại. Chỉ khi người dùng chọn "Đặt lại" thì cấu hình mới về mặc định và được lưu.

### 6.10 Hộp thoại xác nhận (utils/dialog.js)
```js
Alert.alert(title, message, [
  { text: cancelText, style: 'cancel', onPress: () => resolve(false) },
  { text: confirmText, style: 'destructive', onPress: () => resolve(true) },
]);
```
Dùng `Alert.alert` trên điện thoại. Trên Web của Snack dùng `window.confirm` vì `Alert` không hiển thị trên Web.

### 6.11 Các Component
- `Module`: khung nhóm cài đặt có ốc vít và đèn LED.
- `Segmented`: thanh chọn một trong nhiều, dùng cho chế độ màu, cỡ chữ, ngôn ngữ.
- `ProfileCard`: họ tên, email, ảnh đại diện lấy chữ cái đầu.
- `AppearanceCard`: chế độ sáng, tối, cỡ chữ và ô xem trước.
- `LanguageCard`: chọn ngôn ngữ.
- `NotificationCard`: các công tắc Switch.
- `ResetCard`: nút khôi phục mặc định.

## 7. Hình ảnh sự thay đổi giao diện

### 7.1 Giao diện sáng và giao diện tối

| Giao diện sáng (mặc định) | Giao diện tối |
|---|---|
| ![Giao diện sáng](images/1.giaodiensang.jpg) | ![Giao diện tối](images/3.giaodientoi.jpg) |

Khi chọn chế độ Tối, toàn bộ ứng dụng đổi sang bảng màu tối: nền đen, thẻ xám đậm, nút chọn màu cam sáng hơn.

### 7.2 Thay đổi ngôn ngữ sang English
![Ngôn ngữ English](images/4.tienganh.jpg)

Khi chọn English, toàn bộ nhãn trong ứng dụng đổi sang tiếng Anh (tiêu đề "My Settings" và các module), đồng thời thông tin họ tên, email đã nhập vẫn được giữ.

### 7.3 Tùy chọn thông báo bằng Switch

| Giao diện sáng | Giao diện tối (English), có công tắc tắt |
|---|---|
| ![Thông báo sáng](images/2.thongbaosang.jpg) | ![Thông báo tối](images/5.thongbaotoi.jpg) |

Module thông báo có 4 công tắc: thông báo đẩy, âm thanh, rung, email tóm tắt. Bên dưới là nút "Khôi phục cài đặt mặc định".

### 7.4 Khôi phục cài đặt mặc định

| Hộp thoại xác nhận trước khi đặt lại | Sau khi đặt lại |
|---|---|
| ![Xác nhận đặt lại](images/6.xacnhandatlai.jpg) | ![Sau khi đặt lại](images/7.saudatlai.jpg) |

Hộp thoại xác nhận hiện ra trước khi đặt lại. Chỉ khi chọn đồng ý, toàn bộ cấu hình (giao diện, ngôn ngữ, cỡ chữ, thông báo) quay về giá trị mặc định và hiện thông báo "Đã khôi phục cài đặt mặc định".

## 8. Kết luận
Ứng dụng đáp ứng đầy đủ yêu cầu: giao diện cài đặt họ tên, email, ngôn ngữ, cỡ chữ, chuyển giao diện sáng và tối, bật, tắt thông báo bằng Switch, lưu cấu hình bằng AsyncStorage, tự khôi phục khi mở lại, khôi phục cài đặt mặc định và hộp thoại xác nhận trước khi đặt lại. Thư viện sử dụng: @react-native-async-storage/async-storage.
