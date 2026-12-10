# ProductApp - Góc Công Nghệ

**Sinh viên:** Nguyễn Anh Kiệt

**Link Expo:** https://snack.expo.dev/@kiet06/productapp?platform=web

## Component ProductCard
Nhận dữ liệu qua props: `name`, `image`, `price`, `description`, `color`, `grid`, `liked`, `onPress`, `onLike`, `onAdd`.

## 1. Dạng danh sách
```jsx
<FlatList data={shown} numColumns={grid ? 2 : 1} />
```
![Dạng lưới](images/1.dạng-danhsách.jpg)

## 2. Dạng lưới
```jsx
flexDirection: grid ? 'column' : 'row'
```
![Dạng danh sách](images/2.dạng-lưới.jpg)

## 3. Tìm kiếm
```jsx
const total = products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0);
```
![Giỏ hàng](images/3.timkiem.jpg)

## 4. Giỏ hàng
```jsx
.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
```
![Tìm kiếm](images/4.giohang.jpg)
