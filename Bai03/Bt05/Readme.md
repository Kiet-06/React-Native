# Bai 03 - Bt05: Ung dung giam sat trang thai thiet bi (DeviceStateApp)

**Sinh viên:** Nguyễn Anh Kiệt
**Bài 3:** Sử dụng các API (Application Programming Interface)

## 1. Link ứng dụng Expo (DeviceStateApp)
https://snack.expo.dev/@kiet06/devicestateapp

## 2. Mô tả ứng dụng
DeviceStateApp giám sát trạng thái hoạt động của ứng dụng (active, inactive, background) và trạng thái kết nối mạng cùng loại kết nối. Giao diện đổi màu xanh khi có mạng và đỏ khi mất mạng. Ứng dụng ghi lại thời điểm chuyển sang background, quay lại foreground, thay đổi mạng và hiển thị 5 sự kiện gần nhất. Thông tin tự cập nhật qua listener, và listener được hủy khi Component bị unmount.

## 3. Đối chiếu yêu cầu

| Yêu cầu | Cách thực hiện | File |
|---|---|---|
| Trạng thái hoạt động của ứng dụng | `AppState.currentState` và listener `change` | `useDeviceState.js`, `AppStatePanel.js` |
| Trạng thái và loại kết nối mạng | `NetInfo.addEventListener` | `useDeviceState.js`, `NetworkPanel.js` |
| Xanh khi có mạng, đỏ khi mất mạng | Biến `connected` quyết định màu viền, LED, thanh sóng | `NetworkPanel.js` |
| Ghi thời điểm background và foreground | Hàm `pushEvent` kèm `new Date()` | `useDeviceState.js` |
| Lịch sử 5 sự kiện gần nhất | `.slice(0, 5)` | `useDeviceState.js`, `EventTimeline.js` |
| Tự cập nhật thông tin | Hai listener cập nhật state, bộ đếm `updateCount` | `useDeviceState.js`, `Monitor.js` |
| Hủy listener khi unmount | Hàm cleanup của `useEffect` | `useDeviceState.js`, `App.js` |

## 4. Cấu trúc dự án
```
Bt05/
├── App.js
├── theme.js
├── utils/
│   └── format.js
├── hooks/
│   └── useDeviceState.js
├── components/
│   ├── Led.js
│   ├── AppStatePanel.js
│   ├── NetworkPanel.js
│   ├── EventTimeline.js
│   └── Monitor.js
├── images/
└── Readme.md
```

## 5. Ý tưởng thiết kế
Giao diện theo phong cách phòng điều khiển giám sát: nền xanh đêm, đèn LED nhấp nháy, thanh sóng mạng 4 vạch, nhật ký sự kiện dạng đường thời gian có mốc màu theo loại sự kiện. Thẻ mạng đổi cả màu nền và viền theo trạng thái (xanh lục khi có mạng, đỏ khi mất mạng).

## 6. Các đoạn code chính

### 6.1 Lắng nghe trạng thái ứng dụng (hooks/useDeviceState.js)
```js
const appSub = AppState.addEventListener('change', (next) => {
  setAppState(next);
  touch();

  if (next === 'background') {
    wasBackground.current = true;
    pushEvent('background', 'Chuyển sang background', 'Ứng dụng chạy nền');
  } else if (next === 'active' && wasBackground.current) {
    wasBackground.current = false;
    pushEvent('foreground', 'Quay lại foreground', 'Ứng dụng hoạt động trở lại');
  }
});
```
Dùng `useRef` `wasBackground` để chỉ ghi "quay lại foreground" khi trước đó thật sự đã ở background.

### 6.2 Lắng nghe trạng thái mạng (hooks/useDeviceState.js)
```js
const unsubscribeNet = NetInfo.addEventListener((state) => {
  setNet({
    isConnected: state.isConnected,
    isInternetReachable: state.isInternetReachable,
    type: state.type,
    details: state.details,
  });
  touch();
  ...
});
```
`state.isConnected` cho biết có mạng hay không, `state.type` cho biết loại kết nối (wifi, cellular, ...).

### 6.3 Lưu 5 sự kiện gần nhất (hooks/useDeviceState.js)
```js
const pushEvent = (kind, title, detail) => {
  const item = { id, kind, title, detail, time: new Date() };
  setEvents((old) => [item, ...old].slice(0, MAX_EVENTS));
};
```
Sự kiện mới đặt lên đầu, `.slice(0, 5)` loại bỏ sự kiện cũ nhất khi vượt quá 5.

### 6.4 Tự cập nhật thông tin (hooks/useDeviceState.js, components/Monitor.js)
```js
const touch = () => {
  setLastUpdate(new Date());
  setUpdateCount((c) => c + 1);
};
```
Mỗi lần listener nhận dữ liệu mới, `touch()` ghi lại giờ và tăng bộ đếm. `Monitor` hiển thị dòng "Đã nhận N lần cập nhật · lần cuối HH:mm:ss" nên người dùng thấy thông tin tự thay đổi mà không cần bấm nút.

### 6.5 Hủy listener khi unmount (hooks/useDeviceState.js)
```js
return () => {
  appSub.remove();
  unsubscribeNet();
  console.log('[DeviceStateApp] Đã hủy listener AppState và NetInfo');
  if (onCleanup) onCleanup(new Date());
};
```
Hàm trả về của `useEffect` chạy khi Component bị unmount, giúp không rò rỉ bộ nhớ hay cập nhật state của component đã biến mất. Hàm `onCleanup` báo thời điểm hủy về `App.js` để hiển thị lên giao diện.

### 6.6 Unmount bằng nút Tắt giám sát (App.js)
```js
{monitoring ? (
  <Monitor onCleanup={setCleanedAt} />
) : (
  <View style={styles.off}> ... Đã hủy 2 listener lúc {formatTime(cleanedAt)} ... </View>
)}
```
Khi `monitoring` là `false`, `<Monitor />` bị gỡ khỏi cây giao diện nên cleanup chạy và cả hai listener bị hủy.

### 6.7 Đổi màu xanh, đỏ theo kết nối (components/NetworkPanel.js)
```js
const connected = net.isConnected === true;
const color = checking ? colors.amber : connected ? colors.online : colors.offline;
const bg = checking ? colors.panel : connected ? colors.onlineBg : colors.offlineBg;
```
Màu `color` dùng cho viền, LED, tiêu đề và thanh sóng. Khi chưa biết trạng thái (`null`) thì hiện màu vàng "Đang kiểm tra".

### 6.8 Các Component
- `Led`: đèn LED nhấp nháy bằng `Animated.loop`, dừng animation khi unmount.
- `AppStatePanel`: hiển thị trạng thái ứng dụng với màu theo từng trạng thái.
- `NetworkPanel`: hiển thị kết nối mạng, loại kết nối, thanh sóng.
- `EventTimeline`: nhật ký 5 sự kiện, mỗi dòng là một `EventItem`.
- `Monitor`: gom 3 thẻ trên và gọi hook `useDeviceState`.

## 7. Hình ảnh sự thay đổi giao diện

### 7.1 Có kết nối mạng và mất kết nối mạng

| Có kết nối mạng: màu xanh | Mất kết nối mạng: màu đỏ |
|---|---|
| ![Có kết nối](images/1.cokethoixanh.jpg) | ![Mất kết nối](images/3.matketnoido.jpg) |

Khi có mạng, thẻ "Kết nối mạng" có viền, đèn LED và thanh sóng màu xanh. Khi mất mạng, thẻ chuyển sang màu đỏ, tiêu đề "MẤT KẾT NỐI MẠNG" và thanh sóng tắt.

### 7.2 Ghi nhận background và foreground
![Nhật ký background](images/2.nhatkybackground.jpg)

Mỗi lần ứng dụng chuyển sang background hoặc quay lại foreground, nhật ký thêm một dòng kèm giờ và ngày.

### 7.3 Lịch sử 5 sự kiện gần nhất
![Năm sự kiện gần nhất](images/3.matketnoido.jpg)

Nhật ký chỉ giữ tối đa 5 sự kiện, sự kiện cũ nhất bị loại khi có sự kiện mới. Dòng "Mất kết nối mạng" cũng được ghi vào nhật ký khi mạng bị ngắt.

### 7.4 Hủy listener khi Component bị unmount
![Tắt giám sát](images/4.tatgiamsat.jpg)

Khi bấm "Tắt giám sát", Component `Monitor` bị unmount. Nhãn đổi thành "0 listener (đã hủy)" và khung "Nhật ký hủy listener" hiện thời điểm hủy hai listener `appSub.remove()` và `unsubscribeNet()`.

## 8. Kết luận
Ứng dụng đáp ứng đầy đủ yêu cầu: hiển thị trạng thái ứng dụng, trạng thái và loại kết nối mạng với màu xanh, đỏ, ghi nhận background và foreground, lưu 5 sự kiện gần nhất, tự cập nhật thông tin và hủy listener khi Component bị unmount.
