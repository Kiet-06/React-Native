# Bài tập 10: Ứng dụng giỏ hàng mini với Redux

**Sinh viên:** Nguyễn Anh Kiệt
**Bài 2:** Xây dựng giao diện ứng dụng với React Native

## 1. Link ứng dụng Expo

https://snack.expo.dev/@kiet06/shoppingapp

## 2. Mô tả ứng dụng

ShoppingApp là ứng dụng mua sắm nhiều màn hình, dùng **Redux Toolkit** để quản lý giỏ hàng dùng chung giữa các màn hình.

Chức năng chính:
- Hiển thị danh sách ít nhất 8 sản phẩm.
- Xem chi tiết sản phẩm.
- Thêm sản phẩm vào giỏ hàng.
- Tăng, giảm số lượng và xóa sản phẩm khỏi giỏ.
- Tự động tính tổng số lượng và tổng tiền.
- Hiển thị số lượng sản phẩm trên biểu tượng giỏ hàng.
- Thanh toán giả lập, thông báo đặt hàng thành công.

## 3. Cấu trúc thư mục

```
Bt10/
├── components/        # ProductCard, CartItem, CartBadge, CartSummary
├── data/              # Dữ liệu sản phẩm
├── images/            # Ảnh minh họa giao diện
├── navigation/
│   └── AppNavigator.js
├── redux/
│   ├── cartSlice.js
│   └── store.js
├── screens/
│   ├── HomeScreen.js
│   ├── ProductDetail.js
│   ├── CartScreen.js
│   └── CheckoutScreen.js
├── App.js
├── app.json
├── index.js
├── package.json
└── Readme.md
```

## 4. Redux quản lý giỏ hàng

### 4.1. `redux/cartSlice.js`

```js
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart: (state, action) => {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) item.quantity += 1;
      else state.items.push({ ...action.payload, quantity: 1 });
    },
    increase: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) item.quantity += 1;
    },
    decrease: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, increase, decrease, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
```

### 4.2. `redux/store.js`

```js
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

export const store = configureStore({
  reducer: { cart: cartReducer },
});
```

### 4.3. `App.js` – bọc ứng dụng bằng Provider

```js
import { Provider } from 'react-redux';
import { store } from './redux/store';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}
```

## 5. Các component

### 5.1. ProductCard
Hiển thị ảnh, tên, giá của một sản phẩm; bấm vào để xem chi tiết, có nút thêm vào giỏ.

```js
// components/ProductCard.js
const ProductCard = ({ product, onPress, onAdd }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <Image source={product.image} style={styles.image} />
    <Text style={styles.name}>{product.name}</Text>
    <Text style={styles.price}>{product.price.toLocaleString('vi-VN')} đ</Text>
    <TouchableOpacity style={styles.btn} onPress={onAdd}>
      <Text style={styles.btnText}>Thêm vào giỏ</Text>
    </TouchableOpacity>
  </TouchableOpacity>
);
```

### 5.2. ProductDetail
Màn hình chi tiết: ảnh lớn, tên, giá, mô tả và nút thêm vào giỏ hàng (`screens/ProductDetail.js`).

```js
const dispatch = useDispatch();
// ...
<Button title="Thêm vào giỏ hàng" onPress={() => dispatch(addToCart(product))} />
```

### 5.3. CartItem
Hiển thị một sản phẩm trong giỏ, có nút tăng, giảm, xóa.

```js
// components/CartItem.js
const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  return (
    <View style={styles.row}>
      <Image source={item.image} style={styles.thumb} />
      <View style={{ flex: 1 }}>
        <Text>{item.name}</Text>
        <Text>{item.price.toLocaleString('vi-VN')} đ</Text>
      </View>
      <TouchableOpacity onPress={() => dispatch(decrease(item.id))}><Text>−</Text></TouchableOpacity>
      <Text>{item.quantity}</Text>
      <TouchableOpacity onPress={() => dispatch(increase(item.id))}><Text>+</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => dispatch(removeFromCart(item.id))}><Text>🗑</Text></TouchableOpacity>
    </View>
  );
};
```

### 5.4. CartBadge
Biểu tượng giỏ hàng kèm số lượng, tự cập nhật theo Redux.

```js
// components/CartBadge.js
const CartBadge = ({ onPress }) => {
  const count = useSelector(state =>
    state.cart.items.reduce((sum, i) => sum + i.quantity, 0)
  );
  return (
    <TouchableOpacity onPress={onPress}>
      <Text style={{ fontSize: 24 }}>🛒</Text>
      {count > 0 && (
        <View style={styles.badge}><Text style={styles.badgeText}>{count}</Text></View>
      )}
    </TouchableOpacity>
  );
};
```

### 5.5. CartSummary
Tính tổng số lượng và tổng tiền tự động.

```js
// components/CartSummary.js
const CartSummary = ({ onCheckout }) => {
  const items = useSelector(state => state.cart.items);
  const totalQty = items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = items.reduce((s, i) => s + i.price * i.quantity, 0);
  return (
    <View style={styles.box}>
      <Text>Tổng số lượng: {totalQty}</Text>
      <Text>Tổng tiền: {totalPrice.toLocaleString('vi-VN')} đ</Text>
      <Button title="Thanh toán" onPress={onCheckout} />
    </View>
  );
};
```

## 6. Điều hướng (`navigation/AppNavigator.js`)

```js
<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="ProductDetail" component={ProductDetail} />
    <Stack.Screen name="Cart" component={CartScreen} />
    <Stack.Screen name="Checkout" component={CheckoutScreen} />
  </Stack.Navigator>
</NavigationContainer>
```

## 7. Màn hình thanh toán giả lập

```js
// screens/CheckoutScreen.js
const handleOrder = () => {
  dispatch(clearCart());
  Alert.alert('Thành công', 'Đặt hàng thành công!');
  navigation.navigate('Home');
};
```

## 8. Hình ảnh giao diện

### 8.1. Trang chủ – danh sách sản phẩm
![Trang chủ](images/1.trangchu.jpg)

### 8.2. Giỏ hàng
![Giỏ hàng](images/2.giohang.jpg)

### 8.3. Thanh toán – đặt hàng thành công
![Đặt hàng](images/3.dathang.jpg)

## 9. Sự thay đổi giao diện khi sử dụng

| Bước | Thao tác | Kết quả |
|------|----------|---------|
| 1 | Mở ứng dụng | Hiển thị danh sách sản phẩm, biểu tượng giỏ hàng chưa có số |
| 2 | Bấm "Thêm vào giỏ" | CartBadge tăng số lượng |
| 3 | Bấm vào sản phẩm | Mở màn hình chi tiết |
| 4 | Vào giỏ hàng, bấm + / − | Số lượng, tổng tiền cập nhật ngay |
| 5 | Bấm xóa | Sản phẩm biến mất khỏi giỏ, tổng được tính lại |
| 6 | Bấm "Thanh toán" | Hiện thông báo đặt hàng thành công, giỏ hàng được làm trống |
