# Bai 03 - Bt03: Ung dung nhan dien kich thuoc man hinh (ScreenApp)

**Sinh viên:** Nguyễn Anh Kiệt
**Bài 3:** Sử dụng các API (Application Programming Interface)

## 1. Link ứng dụng Expo (ScreenApp)
https://snack.expo.dev/@kiet06/screenapp

## 2. Mô tả ứng dụng
ScreenApp hiển thị chiều rộng, chiều cao của vùng hiển thị, cho biết giao diện đang ở chế độ ngang hay dọc, và trình bày sáu thẻ sản phẩm cà phê. Số cột tự thay đổi theo chiều rộng: 1 cột khi hẹp, 2 hoặc 3 cột khi rộng. Giao diện tự cập nhật khi xoay màn hình hoặc thay đổi kích thước cửa sổ.

## 3. Đối chiếu yêu cầu

| Yêu cầu | Cách thực hiện | File |
|---|---|---|
| Hiển thị chiều rộng, chiều cao | `useWindowDimensions()` | `App.js`, `ScreenInfo.js` |
| Xác định ngang hay dọc | `width > height` | `App.js`, `ScreenInfo.js` |
| Danh sách sáu thẻ sản phẩm | Mảng 6 phần tử, hiển thị bằng `FlatList` | `data/products.js`, `App.js` |
| 1 cột khi hẹp, 2 hoặc 3 cột khi rộng | Hàm `getColumns(width)` | `App.js` |
| Tự cập nhật khi đổi kích thước | `useWindowDimensions` và `key={columns}` | `App.js` |
| Mỗi thẻ là một Component riêng | `ProductCard` | `components/ProductCard.js` |

## 4. Cấu trúc dự án
```
Bt03/
├── App.js
├── theme.js
├── data/
│   └── products.js
├── components/
│   ├── ScreenInfo.js
│   └── ProductCard.js
├── images/
└── Readme.md
```

## 5. Ý tưởng thiết kế
Giao diện theo chủ đề cửa hàng cà phê rang xay với tông kem, nâu đậm và đỏ đất, không dùng kiểu thẻ trắng xanh mặc định.
- Khối thông số nền nâu đậm có biểu tượng điện thoại tự xoay theo hướng màn hình.
- Thẻ sản phẩm có vùng màu riêng cho từng loại, vòng tròn trang trí, huy hiệu và số thứ tự.
- Thanh độ rang chia 5 đoạn, nút chọn mua đổi trạng thái khi bấm.

## 6. Các đoạn code chính

### 6.1 Lấy kích thước và xác định hướng màn hình (App.js)
```js
const { width, height } = useWindowDimensions();
const isLandscape = width > height;
```
`useWindowDimensions` trả về chiều rộng, chiều cao hiện tại của vùng hiển thị và tự render lại khi người dùng xoay máy hoặc kéo giãn cửa sổ. Nếu chiều rộng lớn hơn chiều cao thì giao diện đang ở chế độ ngang, ngược lại là chế độ dọc.

### 6.2 Tính số cột theo chiều rộng (App.js)
```js
function getColumns(width) {
  if (width >= 900) return 3;
  if (width >= 600) return 2;
  return 1;
}
```
| Chiều rộng | Số cột |
|---|---|
| Dưới 600 | 1 cột |
| Từ 600 đến 899 | 2 cột |
| Từ 900 trở lên | 3 cột |

### 6.3 Tính chiều rộng mỗi thẻ (App.js)
```js
const cardWidth = (width - PADDING * 2 - GAP * (columns - 1)) / columns;
```
Chiều rộng thẻ bằng chiều rộng màn hình trừ lề hai bên và khoảng cách giữa các cột, rồi chia đều cho số cột.

### 6.4 Danh sách tự đổi cột (App.js)
```js
<FlatList
  key={columns}
  data={products}
  numColumns={columns}
  keyExtractor={(item) => item.id}
  columnWrapperStyle={columns > 1 ? { gap: GAP } : undefined}
  contentContainerStyle={{ padding: PADDING, gap: GAP }}
  ListHeaderComponent={<ScreenInfo ... />}
  renderItem={({ item, index }) => (
    <ProductCard item={item} index={index} width={cardWidth} />
  )}
/>
```
- `key={columns}`: bắt buộc đổi key để FlatList dựng lại khi số cột thay đổi, vì FlatList không cho đổi `numColumns` khi đang chạy.
- `columnWrapperStyle` chỉ dùng khi có từ 2 cột trở lên.

### 6.5 Component ScreenInfo (components/ScreenInfo.js)
Nhận các props `width`, `height`, `isLandscape`, `columns` và hiển thị khối thông số.
```js
<PhoneIcon isLandscape={isLandscape} />
...
<Stat label="CHIỀU RỘNG" value={Math.round(width)} unit="px" />
<Stat label="CHIỀU CAO" value={Math.round(height)} unit="px" />
<Stat label="SỐ CỘT" value={columns} />
```
Biểu tượng điện thoại đổi kích thước theo hướng màn hình:
```js
isLandscape ? { width: 40, height: 24 } : { width: 24, height: 40 }
```

### 6.6 Tách thẻ sản phẩm thành Component riêng (components/ProductCard.js)
```js
export default function ProductCard({ item, index, width }) {
  const [picked, setPicked] = useState(false);
  ...
}
```
- Props: `item` (dữ liệu sản phẩm), `index` (số thứ tự), `width` (chiều rộng thẻ).
- Mỗi thẻ có state riêng `picked`, nên bấm "Chọn mua" ở thẻ nào thì chỉ thẻ đó đổi sang "✓ Đã chọn".
- Một Component được dùng lại 6 lần trong `App.js`:
```js
<ProductCard item={item} index={index} width={cardWidth} />
```
- Trong thẻ còn có Component con `RoastBar` vẽ thanh độ rang:
```js
{[1, 2, 3, 4, 5].map((n) => (
  <View key={n} style={[styles.bar, n <= level && styles.barOn]} />
))}
```

### 6.7 Dữ liệu sản phẩm (data/products.js)
Mảng gồm 6 sản phẩm, mỗi sản phẩm có `id`, `name`, `origin`, `tag`, `roast`, `price`, `emoji`, `tint`, `note`.

## 7. Hình ảnh sự thay đổi giao diện

### 7.1 Chế độ dọc, 1 cột (hẹp)
![Dọc 1 cột](images/1.giaodien1cot.jpg)
Biểu tượng điện thoại đứng, nhãn "Chế độ dọc", số cột là 1.

### 7.2 Chế độ ngang
![Ngang](images/2.giaodienngang.jpg)
Biểu tượng điện thoại nằm ngang, nhãn "Chế độ ngang", chiều rộng lớn hơn chiều cao.

### 7.3 Vùng hiển thị vừa, 2 cột (rộng từ 600)
![2 cột](images/3.giaodien2cot.jpg)

### 7.4 Vùng hiển thị rộng, 3 cột (rộng từ 900)
![3 cột](images/4.giaodien3cot.jpg)

## 8. Kết luận
Ứng dụng đáp ứng đầy đủ yêu cầu: hiển thị kích thước vùng hiển thị, xác định ngang hoặc dọc, danh sách sáu thẻ sản phẩm, số cột thay đổi theo chiều rộng, tự cập nhật khi kích thước thay đổi và thẻ sản phẩm được tách thành Component riêng (`ProductCard`).
