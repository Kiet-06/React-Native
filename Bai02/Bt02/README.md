# LearningApp - Trang chủ ứng dụng học tập
**Sinh viên:** Nguyễn Anh Kiệt

**Link Expo:** https://snack.expo.dev/@kiet06/learningapp

## Component
- `Header`: lời chào, tiêu đề trang, chữ cái đầu của tên
- `StatCard`: ô thống kê, prop `big` làm ô rộng hơn
- `CourseCard`: môn học và thanh tiến độ
- `BottomMenu`: menu dưới, đếm thông báo chưa đọc

## 1. Trang chủ
```jsx
<StatCard big label="Tiến độ chung" value={`${average}%`} color="#b9a6ff" />
```
![Trang chủ](images/1.jpg)

## 2. Đánh dấu bài học
Chạm vào bài thì đổi ⭕ thành ✅, tiến độ thay đổi theo.
```jsx
<Pressable key={lesson} onPress={() => toggle(i)} style={box}>
```
![Bài học](images/2.jpg)

## 3. Tìm môn học
```jsx
courses.filter((c) => c.title.toLowerCase().includes(search.toLowerCase())).map(card)
```
![Tìm môn](images/3.jpg)

## 4. Thông báo
Đọc rồi thì mờ đi, số trên menu giảm.
```jsx
style={[box, { opacity: read.includes(i) ? 0.5 : 1 }]}
```
![Thông báo](images/4.jpg)

## 5. Cá nhân
Sửa tên thì lời chào ở `Header` đổi theo.
```jsx
onChangeText={(v) => setStudent({ ...student, [key]: v })}
```
![Cá nhân](images/5.jpg)
