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
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#0F766E' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'BookingApp' }} />
        <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} options={{ title: 'Chi tiết dịch vụ' }} />
        <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Đặt lịch' }} />
        <Stack.Screen name="Confirmation" component={ConfirmationScreen} options={{ title: 'Xác nhận đặt lịch' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

## 5. Các màn hình và component

### 5.1. HomeScreen (trang chủ có banner và danh sách dịch vụ)

Dùng `FlatList` hiển thị danh sách dịch vụ, phần banner đặt ở `ListHeaderComponent`. Khi nhấn một dịch vụ, truyền tham số `service` sang màn hình chi tiết.

```jsx
<FlatList
  data={SERVICES}
  keyExtractor={(item) => item.id}
  ListHeaderComponent={renderHeader}
  renderItem={({ item }) => (
    <ServiceCard
      service={item}
      onPress={() => navigation.navigate('ServiceDetail', { service: item })}
    />
  )}
/>
```

Hình ảnh trang chủ (banner):

![Trang chủ](images/1-trangchu.jpg)

### 5.2. Component ServiceCard

Hiển thị tên, hình ảnh, thời lượng và giá của một dịch vụ. Dữ liệu nhận qua props `service`, sự kiện nhấn nhận qua props `onPress`, dùng `Pressable` để bắt thao tác nhấn.

```jsx
export default function ServiceCard({ service, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={onPress}
    >
      <ServiceImage
        emoji={service.emoji}
        bg={service.bg}
        circle={service.circle}
        emojiSize={40}
        style={styles.image}
      />
      <View style={styles.info}>
        <Text style={styles.name}>{service.name}</Text>
        <Text style={styles.meta}>⏱ {service.duration}</Text>
        <Text style={styles.price}>{formatPrice(service.price)}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}
```

Hình ảnh danh sách dịch vụ:

![Danh sách dịch vụ](images/2-danhsach.jpg)

### 5.3. Component ServiceImage

Vẽ ảnh minh họa cho từng dịch vụ: nền màu riêng, hình tròn trang trí và biểu tượng ở giữa. Màu và biểu tượng truyền qua props.

```jsx
export default function ServiceImage({ emoji, bg, circle, emojiSize = 40, style }) {
  return (
    <View style={[styles.box, { backgroundColor: bg }, style]}>
      <View style={[styles.circleBig, { backgroundColor: circle }]} />
      <View style={[styles.circleSmall, { backgroundColor: circle }]} />
      <Text style={{ fontSize: emojiSize }}>{emoji}</Text>
    </View>
  );
}
```

### 5.4. ServiceDetailScreen (chi tiết dịch vụ)

Nhận tham số `service` từ trang chủ qua `route.params`, hiển thị ảnh lớn, tên, thời lượng, giá, mô tả. Nút "Đặt lịch ngay" truyền tiếp `service` sang màn hình đặt lịch.

```jsx
export default function ServiceDetailScreen({ route, navigation }) {
  const { service } = route.params;
  ...
  <Pressable onPress={() => navigation.navigate('Booking', { service })}>
    <Text style={styles.buttonText}>Đặt lịch ngay</Text>
  </Pressable>
}
```

Hình ảnh màn hình chi tiết:

![Chi tiết dịch vụ](images/3-chitiet.jpg)

### 5.5. BookingScreen (đặt lịch)

Dùng `useState` lưu tên khách hàng, ngày đang chọn, giờ đang chọn và thông báo lỗi. Nhập tên bằng `TextInput`. Khi nhấn "Xác nhận" sẽ kiểm tra dữ liệu, nếu đủ thì chuyển sang màn hình xác nhận kèm tham số.

```jsx
const [name, setName] = useState('');
const [selectedDay, setSelectedDay] = useState(null);
const [selectedTime, setSelectedTime] = useState(null);
const [error, setError] = useState('');

const handleConfirm = () => {
  if (name.trim() === '') { setError('Vui lòng nhập tên khách hàng'); return; }
  if (!selectedDay) { setError('Vui lòng chọn ngày'); return; }
  if (!selectedTime) { setError('Vui lòng chọn giờ'); return; }
  setError('');
  navigation.navigate('Confirmation', {
    service,
    customerName: name.trim(),
    day: selectedDay,
    time: selectedTime,
  });
};
```

```jsx
<TextInput
  style={styles.input}
  placeholder="Nhập họ và tên"
  value={name}
  onChangeText={setName}
/>
```

### 5.6. Component DateSelector

Hiển thị 7 ngày liên tiếp theo hàng ngang (cuộn được). Ngày đang chọn đổi sang nền xanh đậm.

```jsx
export default function DateSelector({ days, selectedKey, onSelect }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {days.map((day) => {
        const active = day.key === selectedKey;
        return (
          <Pressable
            key={day.key}
            style={[styles.item, active && styles.itemActive]}
            onPress={() => onSelect(day)}
          >
            <Text style={[styles.label, active && styles.textActive]}>{day.dayLabel}</Text>
            <Text style={[styles.date, active && styles.textActive]}>{day.date}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
```

### 5.7. Component TimeSlot

Nút chọn một khung giờ. Khung giờ đang chọn đổi sang nền xanh đậm.

```jsx
export default function TimeSlot({ time, selected, onPress }) {
  return (
    <Pressable
      style={[styles.slot, selected && styles.slotActive]}
      onPress={onPress}
    >
      <Text style={[styles.text, selected && styles.textActive]}>{time}</Text>
    </Pressable>
  );
}
```

Hình ảnh màn hình đặt lịch (chọn ngày, chọn giờ, nhập tên):

![Đặt lịch](images/4-datlich.jpg)

### 5.8. ConfirmationScreen và component BookingSummary

Màn hình xác nhận nhận toàn bộ thông tin đặt lịch qua `route.params` và hiển thị bằng component `BookingSummary`. Có 2 nút:

- **Thay đổi lịch hẹn**: gọi `navigation.goBack()` để quay lại sửa, dữ liệu đã nhập vẫn còn.
- **Hoàn tất đặt lịch**: đổi state `done` thành `true` để hiện thông báo thành công.

```jsx
const [done, setDone] = useState(false);

<BookingSummary
  service={service}
  customerName={customerName}
  dateText={`${day.dayLabel}, ${day.full}`}
  time={time}
/>

<Pressable onPress={() => navigation.goBack()}>
  <Text>Thay đổi lịch hẹn</Text>
</Pressable>
<Pressable onPress={() => setDone(true)}>
  <Text>Hoàn tất đặt lịch</Text>
</Pressable>
```

Component BookingSummary hiển thị khách hàng, dịch vụ, ngày, giờ, thời lượng và tổng tiền:

```jsx
export default function BookingSummary({ service, customerName, dateText, time }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Thông tin đặt lịch</Text>
      <Row label="Khách hàng" value={customerName} />
      <Row label="Dịch vụ" value={service.name} />
      <Row label="Ngày" value={dateText} />
      <Row label="Giờ" value={time} />
      <Row label="Thời lượng" value={service.duration} />
      <View style={styles.divider} />
      <Row label="Tổng tiền" value={formatPrice(service.price)} />
    </View>
  );
}
```

Hình ảnh màn hình xác nhận:

![Xác nhận](images/5-xacnhan.jpg)

Hình ảnh sau khi hoàn tất đặt lịch:

![Thành công](images/6-thanhcong.jpg)

## 6. Quy trình đặt lịch và sự thay đổi giao diện

| Bước | Màn hình | Hình ảnh |
|---|---|---|
| 1 | Trang chủ: banner và danh sách dịch vụ | ![](images/1-trangchu.jpg) |
| 2 | Kéo xuống xem các dịch vụ khác | ![](images/2-danhsach.jpg) |
| 3 | Nhấn một dịch vụ: màn hình chi tiết | ![](images/3-chitiet.jpg) |
| 4 | Nhấn "Đặt lịch ngay": nhập tên, chọn ngày, chọn giờ | ![](images/4-datlich.jpg) |
| 5 | Nhấn "Xác nhận": xem thông tin đặt lịch | ![](images/5-xacnhan.jpg) |
| 6 | Nhấn "Hoàn tất đặt lịch": đặt lịch thành công | ![](images/6-thanhcong.jpg) |
