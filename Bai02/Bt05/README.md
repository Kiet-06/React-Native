# AnimateApp - Sổ tay học tập
**Sinh viên:** Nguyễn Anh Kiệt

**Link Expo:** https://snack.expo.dev/@kiet06/animateapp

## 1. Màn hình ban đầu (ProgressCard và ActionButton)
```jsx
<ProgressCard done={done} total={TOTAL} />
<ActionButton label={label} onPress={press} />
```
![Ban đầu](images/1.bandau.jpg)

## 2. Nhấn Bắt đầu: AnimatedMessage trượt xuống
```jsx
const translateY = show.interpolate({ inputRange: [0, 1], outputRange: [-80, 0] });
```
![Bắt đầu](images/2.batdau.jpg)

## 3. Xong 1 phiên: con dấu phóng to rồi đóng xuống
```jsx
const scale = press.interpolate({ inputRange: [0, 1], outputRange: [3, 1] });
```
![Đang học](images/3.danghoc.jpg)

## 4. Hoàn thành mục tiêu
```jsx
const message = finished ? 'Hoàn thành mục tiêu! Giỏi lắm 🏆' : 'Tập trung nhé, bạn làm được!';
```
![Hoàn thành](images/4.hoanthanh.jpg)

## ActionButton: nút lún xuống khi nhấn
```jsx
<Pressable onPress={onPress} onPressIn={() => go(6)} onPressOut={() => go(0)}>
```
