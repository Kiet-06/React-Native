# Bài tập 6 - Ứng dụng quản lý thời khóa biểu cá nhân (ScheduleApp)

**Sinh viên:** Nguyễn Anh Kiệt  
**Lớp:** CĐ-CNTT18B  
**Bài 2:** Xây dựng giao diện ứng dụng với React Native

## 1. Link ứng dụng Expo

- Tên bài nộp: **ScheduleApp**
- Link: https://snack.expo.dev/@kiet06/scheduleapp

## 2. Chức năng

- Header hiển thị tên ứng dụng và tên sinh viên.
- Hiển thị 7 ngày trong tuần (T2 → CN) theo hàng ngang.
- Hiển thị 10 lịch học, mỗi lịch gồm: tên môn, phòng học, giờ học, giảng viên.
- Mỗi môn học có một màu riêng để phân biệt (tím: Lập trình trên các thiết bị di động, cam: Phát triển ứng dụng web hướng máy chủ).
- Nhấn chọn ngày thì danh sách lịch học thay đổi tương ứng.
- Ngày không có lịch (Thứ 6, Chủ nhật) hiển thị thông báo "Không có lịch học trong ngày này".
- Dữ liệu lấy theo thời khóa biểu tuần 18 (21/12 - 27/12/2026) của lớp CĐ-CNTT18B.

## 3. Cấu trúc project

```
ScheduleApp/
├── App.js                   # Màn hình chính, quản lý state ngày được chọn
└── components/
    ├── Header.js            # Tên ứng dụng + tên sinh viên
    ├── WeekBar.js           # 7 ngày trong tuần theo hàng ngang
    ├── LessonCard.js        # Thẻ hiển thị một lịch học
    └── EmptyState.js        # Thông báo khi không có lịch học
```

## 4. Các component và hình ảnh giao diện

### 4.1. Component Header

Hiển thị tên ứng dụng và tên sinh viên, nhận dữ liệu qua props.

```jsx
export default function Header({ appName, studentName }) {
  return (
    <View style={styles.header}>
      <Text style={styles.appName}>📅 {appName}</Text>
      <Text style={styles.studentName}>Sinh viên: {studentName}</Text>
    </View>
  );
}
```

![Header](images/1-thu2.jpg)

### 4.2. Component WeekBar

Hiển thị 7 ngày theo hàng ngang (`flexDirection: 'row'`). Ngày được chọn đổi sang nền xanh đậm. Khi nhấn, gọi hàm `onSelect` để đổi ngày.

```jsx
export default function WeekBar({ days, selected, onSelect }) {
  return (
    <View style={styles.row}>
      {days.map((day) => {
        const active = day.index === selected;
        return (
          <TouchableOpacity
            key={day.index}
            style={[styles.item, active && styles.itemActive]}
            onPress={() => onSelect(day.index)}
          >
            <Text style={[styles.label, active && styles.textActive]}>{day.label}</Text>
            <Text style={[styles.date, active && styles.textActive]}>{day.date}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
```

Sự thay đổi giao diện khi chọn các ngày khác nhau:

| Chọn Thứ 2 | Chọn Thứ 3 | Chọn Thứ 4 | Chọn Thứ 5 |
|---|---|---|---|
| ![Thứ 2](images/1-thu2.jpg) | ![Thứ 3](images/2-thu3.jpg) | ![Thứ 4](images/3-thu4.jpg) | ![Thứ 5](images/4-thu5.jpg) |

### 4.3. Component LessonCard

Hiển thị một lịch học gồm tên môn, giờ học, phòng học, giảng viên. Màu (`color`) truyền qua props để phân biệt các môn: dùng cho viền trái, vòng tròn giờ và tên môn.

```jsx
export default function LessonCard({ subject, room, time, teacher, color }) {
  const startTime = time.split(' - ')[0];
  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <View style={[styles.badge, { backgroundColor: color }]}>
        <Text style={styles.badgeText}>{startTime}</Text>
      </View>
      <View style={styles.body}>
        <Text style={[styles.subject, { color }]}>{subject}</Text>
        <Text style={styles.info}>🕒 Giờ học: {time}</Text>
        <Text style={styles.info}>🏫 Phòng: {room}</Text>
        <Text style={styles.info}>👨‍🏫 Giảng viên: {teacher}</Text>
      </View>
    </View>
  );
}
```

Môn màu tím (Thứ 2) và môn màu cam (Thứ 7):

| Lập trình trên các thiết bị di động (màu tím) | Phát triển ứng dụng web (màu cam) |
|---|---|
| ![Thẻ màu tím](images/1-thu2.jpg) | ![Thẻ màu cam](images/6-thu7.jpg) |

### 4.4. Component EmptyState

Hiển thị khi ngày được chọn không có lịch học.

```jsx
export default function EmptyState() {
  return (
    <View style={styles.box}>
      <Text style={styles.icon}>🎉</Text>
      <Text style={styles.text}>Không có lịch học trong ngày này</Text>
      <Text style={styles.sub}>Hãy nghỉ ngơi hoặc ôn bài nhé!</Text>
    </View>
  );
}
```

| Thứ 6 (không có lịch) | Chủ nhật (không có lịch) |
|---|---|
| ![Thứ 6](images/5-thu6.jpg) | ![Chủ nhật](images/7-chunhat.jpg) |

### 4.5. App.js - xử lý chọn ngày và đổi danh sách

State `selected` lưu ngày đang chọn. Khi `selected` thay đổi, `lessons` lấy từ `SCHEDULE[selected]` nên danh sách đổi theo. Nếu mảng rỗng thì `FlatList` hiển thị `EmptyState` qua `ListEmptyComponent`.

```jsx
const [selected, setSelected] = useState(getTodayIndex());
const lessons = SCHEDULE[selected] || [];

<WeekBar days={weekDays} selected={selected} onSelect={setSelected} />

<FlatList
  data={lessons}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <LessonCard {...item} />}
  ListEmptyComponent={<EmptyState />}
/>
```

## 5. Tổng hợp hình ảnh các ngày trong tuần

| Thứ | Hình ảnh | Nội dung |
|---|---|---|
| Thứ 2 | ![T2](images/1-thu2.jpg) | Lập trình trên các thiết bị di động (sáng, chiều) |
| Thứ 3 | ![T3](images/2-thu3.jpg) | Lập trình trên các thiết bị di động (sáng, chiều) |
| Thứ 4 | ![T4](images/3-thu4.jpg) | Lập trình trên các thiết bị di động (sáng, chiều) |
| Thứ 5 | ![T5](images/4-thu5.jpg) | Lập trình trên các thiết bị di động (sáng, chiều) |
| Thứ 6 | ![T6](images/5-thu6.jpg) | Không có lịch học |
| Thứ 7 | ![T7](images/6-thu7.jpg) | Phát triển ứng dụng web hướng máy chủ (sáng, chiều) |
| Chủ nhật | ![CN](images/7-chunhat.jpg) | Không có lịch học |
