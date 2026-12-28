# Bai 03 - Bt07: Ung dung nhat ky hanh trinh GPS (GPSApp)

**Sinh viên:** Nguyễn Anh Kiệt
**Bài 3:** Sử dụng các API (Application Programming Interface)

## 1. Link ứng dụng Expo (GPSApp)
https://snack.expo.dev/@kiet06/gpsapp

## 2. Mô tả ứng dụng
GPSApp là nhật ký hành trình GPS. Ứng dụng xin quyền vị trí, hiển thị tọa độ hiện tại cùng độ chính xác và thời gian ghi nhận, cho phép bắt đầu và kết thúc hành trình, theo dõi sự thay đổi vị trí khi ứng dụng đang hoạt động, tính tổng quãng đường, vẽ đường đi, lưu lịch sử trên thiết bị và sao chép thông tin hành trình để chia sẻ. Khi người dùng từ chối quyền vị trí, ứng dụng hiện thông báo và màn hình hướng dẫn cấp quyền.

## 3. Đối chiếu yêu cầu

| Yêu cầu | API, cách thực hiện | File |
|---|---|---|
| Yêu cầu quyền vị trí | `Location.requestForegroundPermissionsAsync` | `usePermission.js` |
| Hiển thị tọa độ, độ chính xác, thời gian | `getCurrentPositionAsync`, `coords.accuracy`, `timestamp` | `useTracker.js`, `CoordinateCard.js` |
| Bắt đầu và kết thúc hành trình | `start()` và `stop()` | `useTracker.js`, `TripControls.js` |
| Theo dõi thay đổi vị trí khi đang hoạt động | `Location.watchPositionAsync` và `AppState` | `useTracker.js` |
| Tính tổng quãng đường | Công thức Haversine | `geo.js` |
| Lưu lịch sử trên thiết bị | `AsyncStorage` | `tripStorage.js` |
| Sao chép thông tin để chia sẻ | `expo-clipboard` | `App.js`, `geo.js` |
| Xử lý từ chối quyền | `Alert` và màn hình `PermissionGate` | `dialog.js`, `PermissionGate.js` |

## 4. Cấu trúc dự án
```
Bt07/
├── App.js
├── theme.js
├── utils/
│   ├── geo.js
│   └── dialog.js
├── storage/
│   └── tripStorage.js
├── hooks/
│   ├── usePermission.js
│   └── useTracker.js
├── components/
│   ├── PermissionGate.js
│   ├── CoordinateCard.js
│   ├── RouteMap.js
│   ├── TripControls.js
│   ├── TripHistory.js
│   └── SimPad.js
├── images/
└── Readme.md
```

## 5. Ý tưởng thiết kế
Giao diện theo phong cách bản đồ địa hình phượt: nền giấy xanh rêu nhạt, đường đồng mức, lưới tọa độ nét đứt và la bàn. Đường đi được vẽ bằng `react-native-svg` từ các tọa độ thu được, điểm xuất phát màu xanh lá, điểm hiện tại màu cam. Màu nhãn độ chính xác đổi theo chất lượng GPS, nút bắt đầu màu xanh và nút kết thúc màu đỏ.

## 6. Các đoạn code chính

### 6.1 Yêu cầu quyền vị trí (hooks/usePermission.js)
```js
const r = await Location.getForegroundPermissionsAsync();
if (r.granted) apply(r);
else if (r.status === 'undetermined' && r.canAskAgain !== false) {
  await request(); // hiện hộp thoại xin quyền của hệ thống
} else apply(r, probe.message);
```
```js
const request = async () => {
  const r = await Location.requestForegroundPermissionsAsync();
  ...
};
```
Khi mở ứng dụng lần đầu, nếu chưa có quyền thì hiện hộp thoại xin quyền. Khi người dùng quay lại ứng dụng, quyền được kiểm tra lại bằng `AppState`.

### 6.2 Xử lý trường hợp từ chối quyền (App.js, components/PermissionGate.js)
```js
useEffect(() => {
  if (perm.status === 'denied' && !notified.current) {
    notified.current = true;
    notify('Chưa có quyền vị trí', 'Bạn đã từ chối quyền truy cập vị trí ...');
  }
}, [perm.status]);
```
Khi bị từ chối, ứng dụng hiện hộp thoại `Alert` và thay giao diện bằng màn hình `PermissionGate` có viền đỏ, giải thích lý do cần quyền, khung "Chi tiết lỗi" và nút "Thử cấp quyền lại" hoặc "Mở Cài đặt".

### 6.3 Tọa độ, độ chính xác, thời gian ghi nhận (utils/geo.js)
```js
export function toPoint(loc) {
  return {
    lat: loc.coords.latitude,
    lng: loc.coords.longitude,
    accuracy: loc.coords.accuracy,
    time: loc.timestamp,
  };
}
```
`CoordinateCard` hiển thị vĩ độ, kinh độ (6 chữ số thập phân), độ chính xác `± N m` kèm nhãn Rất tốt, Tốt, Trung bình, Kém và thời gian ghi nhận.

### 6.4 Theo dõi sự thay đổi vị trí (hooks/useTracker.js)
```js
const sub = await Location.watchPositionAsync(
  { accuracy: Location.Accuracy.High, timeInterval: 2000, distanceInterval: 2 },
  onFix
);
```
Mỗi khi có vị trí mới, hàm `onFix` cập nhật tọa độ hiện tại. Nếu hành trình đang chạy thì điểm đó được thêm vào danh sách.

### 6.5 Tạm dừng khi xuống nền, tiếp tục khi quay lại (hooks/useTracker.js)
```js
const appSub = AppState.addEventListener('change', (next) => {
  if (next === 'background') {
    end();
    if (statusRef.current === 'tracking') setBgNote({ leftAt: Date.now(), backAt: null });
  } else if (next === 'active') {
    begin();
    setBgNote((old) => (old && !old.backAt ? { ...old, backAt: Date.now() } : old));
  }
});
return () => { alive = false; appSub.remove(); end(); };
```
Ứng dụng chỉ xin quyền khi đang dùng nên khi xuống nền sẽ dừng theo dõi và ghi lại thời điểm, khi quay lại sẽ tự theo dõi tiếp. Listener được hủy khi component bị gỡ.

### 6.6 Tính tổng quãng đường (utils/geo.js, hooks/useTracker.js)
```js
export function haversine(a, b) {
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const s = Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}
```
```js
if (d < MIN_SEGMENT) return;      // bỏ nhiễu nhỏ hơn 3 m
distanceRef.current += d;
```
Quãng đường là tổng khoảng cách Haversine giữa các điểm liên tiếp. Trên điện thoại, điểm có độ chính xác kém hơn 200 m và bước nhảy dưới 3 m bị bỏ qua để giảm nhiễu GPS.

### 6.7 Lưu lịch sử bằng AsyncStorage (storage/tripStorage.js, App.js)
```js
export async function saveTrips(trips) {
  await AsyncStorage.setItem(KEY, JSON.stringify(trips));
}
```
```js
const next = [trip, ...trips].slice(0, 50);
setTrips(next);
await saveTrips(next);
```
Hành trình mới nằm đầu danh sách, giữ tối đa 50 hành trình. Mỗi hành trình giảm xuống tối đa 200 điểm để lưu gọn. Khi mở lại ứng dụng, `loadTrips` đọc lịch sử về.

### 6.8 Sao chép thông tin hành trình để chia sẻ (App.js, utils/geo.js)
```js
await Clipboard.setStringAsync(buildShareText(trip));
```
Nội dung gồm tên hành trình, giờ bắt đầu, giờ kết thúc, thời gian, quãng đường, tốc độ trung bình, số điểm, tọa độ điểm đầu, điểm cuối và liên kết Google Maps.

### 6.9 Hộp thoại xác nhận (utils/dialog.js)
```js
Alert.alert(title, message, [
  { text: 'Hủy', style: 'cancel', onPress: () => resolve(false) },
  { text: confirmText, style: 'destructive', onPress: () => resolve(true) },
]);
```
Dùng `Alert.alert` trên điện thoại. Trên Web của Snack dùng `window.confirm` và `window.alert` vì `Alert` không hiển thị trên Web. Hộp thoại được dùng khi kết thúc hành trình, xóa hành trình và thông báo từ chối quyền.

### 6.10 Giả lập di chuyển khi thử trên Web (hooks/useTracker.js, components/SimPad.js)
```js
const simulateMove = (north, east) => {
  const base = currentRef.current || { lat: 12.2388, lng: 109.1967 };
  const lat = base.lat + north / 111320;
  const lng = base.lng + east / (111320 * Math.cos((base.lat * Math.PI) / 180));
  onFix({ coords: { latitude: lat, longitude: lng, accuracy: 10 }, timestamp: Date.now() });
};
```
Máy tính không có GPS nên khi thử trên Web, ứng dụng có bảng giả lập di chuyển 50 m theo bốn hướng (chỉ hiện trên Web). Trên điện thoại bảng này không hiện và ứng dụng dùng GPS thật qua `Location.watchPositionAsync`.

### 6.11 Các Component
- `PermissionGate`: màn hình xin quyền và hướng dẫn khi bị từ chối.
- `CoordinateCard`: tọa độ, độ chính xác, thời gian ghi nhận, trạng thái theo dõi, nút làm mới vị trí.
- `RouteMap`: vẽ đường đi bằng SVG, có đường đồng mức, lưới và la bàn.
- `TripControls`: nút bắt đầu, kết thúc và số liệu quãng đường, thời gian, số điểm, tốc độ.
- `TripHistory`: danh sách hành trình đã lưu, mỗi mục có bản đồ thu nhỏ, nút sao chép và xóa.
- `SimPad`: bảng giả lập di chuyển, chỉ hiện trên Web.

## 7. Hình ảnh sự thay đổi giao diện

### 7.1 Màn hình chính: tọa độ hiện tại và bản đồ
![Tọa độ hiện tại](images/1.toadohientai.jpg)

Thẻ "Vị trí hiện tại" hiển thị vĩ độ, kinh độ, độ chính xác và thời gian ghi nhận. Bản đồ địa hình còn trống, khối "Hành trình" có nút xanh "Bắt đầu hành trình".

### 7.2 Đang ghi hành trình
![Đang ghi hành trình](images/2.dangghihanhtrinh.jpg)

Sau khi bấm "Bắt đầu hành trình", nút chuyển sang màu đỏ "Kết thúc hành trình", trạng thái đổi thành "Đang ghi" và bản đồ hiện điểm xuất phát màu xanh. Mỗi vị trí mới được thêm vào đường đi và cộng vào quãng đường.

### 7.3 Sau khi kết thúc hành trình
![Sau khi kết thúc](images/3.saukhiketthuc.jpg)

Sau khi kết thúc, nút trở lại màu xanh "Bắt đầu hành trình" để ghi hành trình mới. Hành trình vừa kết thúc được lưu vào lịch sử trên thiết bị.

## 8. Kết luận
Ứng dụng đáp ứng đầy đủ yêu cầu: xin quyền vị trí, hiển thị tọa độ, độ chính xác và thời gian ghi nhận, bắt đầu và kết thúc hành trình, theo dõi vị trí khi đang hoạt động, tính tổng quãng đường, lưu lịch sử bằng AsyncStorage, sao chép thông tin để chia sẻ và xử lý khi người dùng từ chối quyền. Các API đã dùng: expo-location, AsyncStorage, AppState, Clipboard, Alert.
