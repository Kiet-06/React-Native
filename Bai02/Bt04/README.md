# MultiScreenApp - Du lịch Việt Nam

**Sinh viên:** Nguyễn Anh Kiệt

**Link Expo:** https://snack.expo.dev/@kiet06/-multiscreenapp

## Điều hướng
Dùng Stack Navigation (xem chi tiết, quay lại) và Tab Navigation (Trang chủ, Danh sách, Cá nhân).

## 1. HomeScreen
Ô tìm kiếm và các ô điểm đến tự co giãn vừa màn hình.
```jsx
<View style={row}>{PLACES.slice(1, 3).map(tile)}</View>
```
![Trang chủ](images/1.trangchu.jpg)

## 2. ListScreen và component Ticket
```jsx
<Ticket place={item} onPress={() => navigation.navigate('Chi tiết', { id: item.id })} />
```
![Danh sách](images/2.danhsach.jpg)

## 3. Cá nhân
Hiện các chuyến đi đã lưu.
```jsx
PLACES.filter((p) => saved.includes(p.id))
```
![Cá nhân](images/3.canhan.jpg)

## 4. Tìm kiếm
Danh sách thay đổi theo chữ đang gõ.
```jsx
data={PLACES.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))}
```
![Tìm kiếm](images/4.timkiem.jpg)

## 5. DetailScreen
Xem chi tiết, lưu chuyến đi và quay lại.
```jsx
button('‹ Quay lại', '#1c1917', () => navigation.goBack())
```
![Chi tiết](images/5.luuchuyendi.jpg)
