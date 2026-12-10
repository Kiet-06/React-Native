# LearningApp - Trang chủ ứng dụng học tập

**Sinh viên:** Nguyễn Anh Kiệt

**Link Expo:** https://snack.expo.dev/@kiet06/learningapp

## Các component
| Component | Chức năng |
|---|---|
| `Header` | Lời chào, tiêu đề trang, chữ cái đầu của tên |
| `StatCard` | Ô thống kê, prop `big` làm ô rộng hơn |
| `CourseCard` | Tên môn, biểu tượng, thanh tiến độ |
| `BottomMenu` | Menu dưới, đếm thông báo chưa đọc |

## 1. Trang chủ
Hiển thị lời chào, thống kê và các môn đang học.
```jsx
<Header name={student.name} title={tab} subtitle={`Chào ${student.name}`} />
<StatCard big label="Tiến độ chung" value={`${average}%`} color="#b9a6ff" />
```
![Trang chủ](images/1.trangchu.jpg)

## 2. Môn học
Tìm môn theo tên. Chạm vào môn để xem bài học và đánh dấu đã học, tiến độ thay đổi theo.
```jsx
courses.filter((c) => c.title.toLowerCase().includes(search.toLowerCase())).map(card)
<Pressable key={lesson} onPress={() => toggle(i)} style={box}>
```
![Môn học](images/2.monhoc.jpg)

## 3. Thông báo
Thông báo đã đọc sẽ mờ đi, số trên menu giảm.
```jsx
style={[box, { opacity: read.includes(i) ? 0.5 : 1 }]}
```
![Thông báo](images/3.thongbao.jpg)

## 4. Cá nhân
Sửa họ tên thì lời chào ở `Header` đổi theo.
```jsx
onChangeText={(v) => setStudent({ ...student, [key]: v })}
```
![Cá nhân](images/4.canhan.jpg)
