# Bài tập 7 - Ứng dụng đặt lịch dịch vụ Spa (BookingApp)

**Sinh viên:** Nguyễn Anh Kiệt  
**Lớp:** CĐ-CNTT18B  
**Bài 2:** Xây dựng giao diện ứng dụng với React Native

## 1. Link ứng dụng Expo

- Tên bài nộp: **BookingApp**
- Link: https://snack.expo.dev/@kiet06/bookingapp

## 2. Mô tả ứng dụng

Ứng dụng đặt lịch dịch vụ spa giả lập, gồm 4 màn hình. Người dùng chọn dịch vụ, chọn ngày giờ, nhập tên khách hàng và xác nhận đặt lịch.

- Trang chủ có banner và danh sách 6 dịch vụ spa, mỗi dịch vụ hiển thị tên, hình ảnh, thời lượng và giá.
- Nhấn một dịch vụ để mở màn hình chi tiết.
- Màn hình đặt lịch cho nhập tên khách hàng, chọn ngày (7 ngày tới) và chọn giờ. Nếu thiếu thông tin sẽ báo lỗi.
- Nhấn "Xác nhận" để xem thông tin đặt lịch. Có thể quay lại "Thay đổi lịch hẹn" trước khi hoàn tất.
- Nhấn "Hoàn tất đặt lịch" để hiện thông báo thành công, sau đó về trang chủ.

**Kỹ thuật sử dụng:** Stack Navigation, truyền tham số giữa các màn hình (route.params), TextInput, Pressable, props, useState.

## 3. Cấu trúc project

```
BookingApp/
├── App.js                        # Cấu hình Stack Navigation
├── data/
│   └── services.js               # Dữ liệu dịch vụ, khung giờ, hàm tạo danh sách ngày
├── components/
│   ├── ServiceCard.js            # Thẻ dịch vụ
│   ├── ServiceImage.js           # Ảnh minh họa dịch vụ
│   ├── DateSelector.js           # Chọn ngày
│   ├── TimeSlot.js               # Nút chọn giờ
│   └── BookingSummary.js         # Tóm tắt thông tin đặt lịch
└── screens/
    ├── HomeScreen.js             # Trang chủ
    ├── ServiceDetailScreen.js    # Chi tiết dịch vụ
    ├── BookingScreen.js          # Đặt lịch
    └── ConfirmationScreen.js     # Xác nhận
```

## 4. Stack Navigation (App.js)

Khai báo 4 màn hình trong `Stack.Navigator`. Thanh tiêu đề có sẵn nút quay lại ở các màn hình sau trang chủ.

```jsx
const
