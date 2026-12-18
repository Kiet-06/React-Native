# Bài tập 8 - Ứng dụng khám phá địa điểm du lịch (TravellingApp)

**Sinh viên:** Nguyễn Anh Kiệt  
**Lớp:** CĐ-CNTT18B  
**Bài 2:** Xây dựng giao diện ứng dụng với React Native

## 1. Link ứng dụng Expo

- Tên bài nộp: **TravellingApp**
- Link: https://snack.expo.dev/@kiet06/travellingapp

## 2. Mô tả ứng dụng

Ứng dụng khám phá địa điểm du lịch Việt Nam, gồm 3 màn hình chính (Trang chủ, Yêu thích, Cá nhân), 3 màn hình trong menu Drawer (Giới thiệu, Cài đặt, Liên hệ) và 1 màn hình chi tiết.

- Trang chủ có banner du lịch nổi bật, thanh danh mục để lọc và danh sách 8 địa điểm. Mỗi địa điểm hiển thị ảnh, tên, đánh giá, vị trí và giá.
- Nhấn biểu tượng tim trên thẻ địa điểm để thêm hoặc bỏ yêu thích. Màn hình Yêu thích cập nhật ngay.
- Nhấn một địa điểm để mở màn hình chi tiết bằng Stack Navigation, có nút quay lại.
- Màn hình Cá nhân hiển thị thông tin sinh viên và các chỉ số thống kê.
- Nhấn biểu tượng ☰ hoặc vuốt từ cạnh trái để mở Drawer với các mục Khám phá, Giới thiệu, Cài đặt, Liên hệ.

**Kỹ thuật sử dụng:** Tab Navigation, Drawer Navigation, Stack Navigation, FlatList, Flexbox, props, useState, Context API.

## 3. Cấu trúc project

```
TravellingApp/
├── App.js                        # Cấu hình Drawer, Stack, Tab Navigation
├── data/
│   └── destinations.js           # Danh sách địa điểm và danh mục
├── context/
│   └── FavoritesContext.js       # Lưu danh sách yêu thích dùng chung
├── components/
│   ├── TravelHeader.js           # Thanh tiêu đề
│   ├── DestinationCard.js        # Thẻ địa điểm
│   ├── CategoryList.js           # Danh sách danh mục
│   ├── FavoriteCard.js           # Thẻ địa điểm yêu thích
│   └── ProfileInfo.js            # Thông tin cá nhân
└── screens/
    ├── HomeScreen.js             # Trang chủ
    ├── FavoritesScreen.js        # Yêu thích
    ├── ProfileScreen.js          # Cá nhân
    ├── DetailScreen.js           # Chi tiết địa điểm
    └── InfoScreens.js            # Giới thiệu, Cài đặt, Liên hệ
```

## 4. Hệ thống điều hướng (App.js)

Ba kiểu điều hướng lồng nhau: Drawer bọc ngoài, bên trong là Stack, trong Stack có Tab.

```
Drawer (Khám phá | Giới thiệu | Cài đặt | Liên hệ)
└─ Khám phá = Stack
     ├─ MainTabs = Tab (Trang chủ | Yêu thích | Cá nhân)
     └─ Detail (Chi tiết địa điểm)
```

**Tab Navigation** gồm 3 tab ở cuối màn hình:

```jsx
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#0E7490',
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Trang chủ" component={HomeScreen} />
      <Tab.Screen name="Yêu thích" component={FavoritesScreen} />
      <Tab.Screen name="Cá nhân" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
```

**Stack Navigation** chứa các tab và màn hình chi tiết. Thanh tiêu đề của màn hình chi tiết có sẵn nút quay lại:

```jsx
const Stack = createNativeStackNavigator();

function ExploreStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết địa điểm' }} />
    </Stack.Navigator>
  );
}
```

**Drawer Navigation** là lớp ngoài cùng, chứa 4 mục:

```jsx
const Drawer = createDrawerNavigator();

<Drawer.Navigator
  screenOptions={{
    headerStyle: { backgroundColor: '#0E7490' },
    headerTintColor: '#fff',
    drawerActiveTintColor: '#0E7490',
  }}
>
  <Drawer.Screen name="Khám phá" component={ExploreStack} options={{ headerShown: false }} />
  <Drawer.Screen name="Giới thiệu" component={AboutScreen} />
  <Drawer.Screen name="Cài đặt" component={SettingsScreen} />
  <Drawer.Screen name="Liên hệ" component={ContactScreen} />
</Drawer.Navigator>
```

## 5. Các màn hình và component

### 5.1. HomeScreen (trang chủ có banner và danh sách địa điểm)

Dùng `FlatList` hiển thị danh sách địa điểm, phần banner và thanh danh mục đặt ở `ListHeaderComponent`. Khi nhấn một địa điểm, truyền tham số `id` sang màn hình chi tiết. Biến `category` lưu danh mục đang chọn để lọc danh sách.

```jsx
const [category, setCategory] = useState('Tất cả');
const data = category === 'Tất cả'
  ? DESTINATIONS
  : DESTINATIONS.filter((d) => d.category === category);

<FlatList
  data={data}
  keyExtractor={(i) => i.id}
  ListHeaderComponent={Header}
  renderItem={({ item }) => (
    <DestinationCard
      item={item}
      isFavorite={isFavorite(item.id)}
      onToggleFavorite={() => toggleFavorite(item.id)}
      onPress={() => navigation.navigate('Detail', { id: item.id })}
    />
  )}
/>
```

Hình ảnh trang chủ (banner, danh mục, danh sách địa điểm):

![Trang chủ](images/1.trangchu.jpg)

### 5.2. Component TravelHeader

Thanh tiêu đề màu xanh gồm nút ☰ mở Drawer, lời chào, tiêu đề và biểu tượng thông báo. Bố cục dùng Flexbox theo hàng ngang. Nhận dữ liệu qua props `title`, `subtitle` và sự kiện `onMenuPress`.

```jsx
export default function TravelHeader({ title, subtitle, onMenuPress }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
      <Pressable onPress={onMenuPress} style={styles.menuBtn}>
        <Ionicons name="menu" size={26} color="#fff" />
      </Pressable>
      <View style={styles.texts}>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
      <Ionicons name="notifications-outline" size={24} color="#fff" />
    </View>
  );
}
```

### 5.3. Component CategoryList

Danh mục cuộn ngang bằng `FlatList horizontal`. Danh mục đang chọn đổi sang nền xanh đậm.

```jsx
export default function CategoryList({ categories, selected, onSelect }) {
  return (
    <FlatList
      data={categories}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(c) => c}
      renderItem={({ item }) => {
        const active = item === selected;
        return (
          <Pressable onPress={() => onSelect(item)} style={[styles.chip, active && styles.chipActive]}>
            <Text style={[styles.text, active && styles.textActive]}>{item}</Text>
          </Pressable>
        );
      }}
    />
  );
}
```

### 5.4. Component DestinationCard

Hiển thị ảnh, tên, đánh giá, vị trí và giá của một địa điểm. Nút tim nằm đè lên ảnh bằng `position: 'absolute'`. Nếu ảnh tải lỗi, thẻ tự chuyển sang nền màu kèm biểu tượng thay thế.

```jsx
export default function DestinationCard({ item, isFavorite, onPress, onToggleFavorite }) {
  const [failed, setFailed] = useState(false);
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {failed ? (
        <View style={[styles.image, styles.fallback, { backgroundColor: item.color }]}>
          <Text style={{ fontSize: 56 }}>{item.emoji}</Text>
        </View>
      ) : (
        <Image source={{ uri: item.image }} style={styles.image} onError={() => setFailed(true)} />
      )}
      <Pressable style={styles.heart} onPress={onToggleFavorite}>
        <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={22}
          color={isFavorite ? '#EF4444' : '#334155'} />
      </Pressable>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>📍 {item.location}</Text>
        <Text style={styles.price}>Từ {item.price}</Text>
      </View>
    </Pressable>
  );
}
```

### 5.5. FavoritesScreen và component FavoriteCard

Danh sách yêu thích lấy từ `FavoritesContext`, dùng chung toàn ứng dụng nên nhấn tim ở trang chủ thì màn hình này tự cập nhật. Mỗi thẻ có nút thùng rác để bỏ yêu thích. Khi danh sách trống sẽ hiện thông báo bằng `ListEmptyComponent`.

```jsx
const { favoriteIds, toggleFavorite } = useFavorites();
const data = DESTINATIONS.filter((d) => favoriteIds.includes(d.id));

<FlatList
  data={data}
  keyExtractor={(i) => i.id}
  ListEmptyComponent={<Text style={styles.empty}>Chưa có địa điểm yêu thích 💔</Text>}
  renderItem={({ item }) => (
    <FavoriteCard
      item={item}
      onPress={() => navigation.navigate('Detail', { id: item.id })}
      onRemove={() => toggleFavorite(item.id)}
    />
  )}
/>
```

Component FavoriteCard bố cục theo hàng ngang: ảnh nhỏ, thông tin ở giữa (`flex: 1`), nút xóa bên phải:

```jsx
<Pressable style={styles.card} onPress={onPress}>
  <Image source={{ uri: item.image }} style={styles.image} />
  <View style={styles.info}>
    <Text style={styles.name}>{item.emoji} {item.name}</Text>
    <Text style={styles.location}>📍 {item.location}</Text>
    <Text style={styles.price}>{item.price}</Text>
  </View>
  <Pressable onPress={onRemove} style={styles.remove}>
    <Ionicons name="trash-outline" size={22} color="#EF4444" />
  </Pressable>
</Pressable>
```

Hình ảnh màn hình Yêu thích:

![Yêu thích](images/2.yeuthich.jpg)

### 5.6. ProfileScreen và component ProfileInfo

Màn hình thông tin cá nhân gồm avatar tròn, họ tên, vai trò, email và 3 chỉ số thống kê chia đều bằng `flex: 1`. Số lượng yêu thích lấy từ `FavoritesContext`.

```jsx
<ProfileInfo
  name="Nguyễn Anh Kiệt"
  role="Sinh viên"
  email="kiet@example.com"
  stats={[
    { label: 'Yêu thích', value: favoriteIds.length },
    { label: 'Chuyến đi', value: 5 },
    { label: 'Đánh giá', value: 12 },
  ]}
/>
```

```jsx
export default function ProfileInfo({ name, role, email, stats }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{name.split(' ').pop()[0]}</Text>
      </View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.role}>{role}</Text>
      <Text style={styles.email}>{email}</Text>
      <View style={styles.statsRow}>
        {stats.map((s) => (
          <View key={s.label} style={styles.stat}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
```

Hình ảnh màn hình Cá nhân:

![Cá nhân](images/3.canhan.jpg)

### 5.7. Menu Drawer (mục lục)

Menu trượt từ cạnh trái gồm 4 mục: Khám phá, Giới thiệu, Cài đặt, Liên hệ. Mở bằng cách nhấn biểu tượng ☰ trên `TravelHeader`, lệnh mở menu nằm ở props `onMenuPress`:

```jsx
<TravelHeader
  title="Khám phá du lịch"
  subtitle="Xin chào, Kiệt 👋"
  onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
/>
```

Hình ảnh menu Drawer:

![Mục lục](images/4.mucluc.jpg)

### 5.8. Màn hình Giới thiệu

Giới thiệu tên ứng dụng, mục đích, phiên bản và tác giả.

```jsx
export function AboutScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.h1}>🌏 TravellingApp</Text>
      <Text style={styles.p}>Ứng dụng khám phá các địa điểm du lịch nổi bật của Việt Nam...</Text>
      <Text style={styles.p}>Phiên bản 1.0.0 · Tác giả: Nguyễn Anh Kiệt</Text>
    </View>
  );
}
```

Hình ảnh màn hình Giới thiệu:

![Giới thiệu](images/5.gioithieu.jpg)

### 5.9. Màn hình Cài đặt

Dùng `Switch` và `useState` để bật tắt thông báo, chế độ tối.

```jsx
export function SettingsScreen() {
  const [notify, setNotify] = useState(true);
  const [dark, setDark] = useState(false);
  return (
    <View style={styles.page}>
      <View style={styles.row}>
        <Text style={styles.label}>Nhận thông báo</Text>
        <Switch value={notify} onValueChange={setNotify} />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Chế độ tối</Text>
        <Switch value={dark} onValueChange={setDark} />
      </View>
    </View>
  );
}
```

Hình ảnh màn hình Cài đặt:

![Cài đặt](images/6.caidat.jpg)

### 5.10. Màn hình Liên hệ

Hiển thị email, số điện thoại và địa chỉ.

```jsx
export function ContactScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.h1}>📞 Liên hệ</Text>
      <Text style={styles.p}>Email: kiet@example.com</Text>
      <Text style={styles.p}>Điện thoại: 0123 456 789</Text>
      <Text style={styles.p}>Địa chỉ: Việt Nam</Text>
    </View>
  );
}
```

Hình ảnh màn hình Liên hệ:

![Liên hệ](images/7.lienhe.jpg)

### 5.11. DetailScreen (chi tiết địa điểm)

Nhận tham số `id` từ trang chủ hoặc màn hình Yêu thích qua `route.params`, tìm địa điểm tương ứng và hiển thị ảnh lớn, tên, vị trí, đánh giá, giá, mô tả. Nút ở cuối màn hình để thêm hoặc bỏ yêu thích.

```jsx
export default function DetailScreen({ route }) {
  const item = DESTINATIONS.find((d) => d.id === route.params.id);
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(item.id);
  ...
  <Pressable onPress={() => toggleFavorite(item.id)}>
    <Text>{fav ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}</Text>
  </Pressable>
}
```

## 6. Quy trình sử dụng và sự thay đổi giao diện

| Bước | Màn hình | Hình ảnh |
|---|---|---|
| 1 | Trang chủ: banner, danh mục và danh sách địa điểm | ![](images/1.trangchu.jpg) |
| 2 | Nhấn tim để lưu, mở tab Yêu thích để xem danh sách đã lưu | ![](images/2.yeuthich.jpg) |
| 3 | Mở tab Cá nhân để xem thông tin | ![](images/3.canhan.jpg) |
| 4 | Nhấn ☰ để mở menu Drawer | ![](images/4.mucluc.jpg) |
| 5 | Chọn "Giới thiệu" trong menu | ![](images/5.gioithieu.jpg) |
| 6 | Chọn "Cài đặt" trong menu | ![](images/6.caidat.png) |
| 7 | Chọn "Liên hệ" trong menu | ![](images/7.lienhe.png) |
