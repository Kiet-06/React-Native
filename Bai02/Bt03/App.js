import { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, FlatList, Image, ScrollView } from 'react-native';
import ProductCard from './components/ProductCard';

const TYPES = [
  { slug: 'smartphones', label: 'Điện thoại', color: '#22d3ee' },
  { slug: 'laptops', label: 'Laptop', color: '#a78bfa' },
  { slug: 'mobile-accessories', label: 'Phụ kiện', color: '#4ade80' },
];
const money = (n) => n.toLocaleString('vi-VN') + ' đ';
const white = { color: '#fff' };

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('Đang tải sản phẩm...');
  const [type, setType] = useState('Tất cả');
  const [search, setSearch] = useState('');
  const [asc, setAsc] = useState(true);
  const [grid, setGrid] = useState(true);
  const [liked, setLiked] = useState([]);
  const [cart, setCart] = useState({});
  const [detail, setDetail] = useState(null);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    Promise.all(TYPES.map(async (t) => {
      const res = await fetch(`https://dummyjson.com/products/category/${t.slug}?limit=4`);
      const data = await res.json();
      return data.products.map((p) => ({
        id: p.id, name: p.title, image: p.thumbnail, type: t.label, color: t.color,
        price: Math.round(p.price * 25000),
        description: `${t.label} · ${p.rating}★ · còn ${p.stock} sản phẩm`,
      }));
    }))
      .then((lists) => { setProducts(lists.flat()); setStatus('Không tìm thấy sản phẩm'); })
      .catch(() => setStatus('Lỗi mạng, hãy tải lại app'));
  }, []);

  const change = (id, n) => setCart((c) => ({ ...c, [id]: Math.max((c[id] || 0) + n, 0) }));
  const like = (id) => setLiked(liked.includes(id) ? liked.filter((x) => x !== id) : [...liked, id]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0);
  const shown = products
    .filter((p) => type === 'Tất cả' || (type === '❤️' ? liked.includes(p.id) : p.type === type))
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (asc ? a.price - b.price : b.price - a.price));
  const home = () => { setDetail(null); setShowCart(false); };

  const button = (label, onPress, on) => (
    <Pressable key={label} onPress={onPress} style={{ paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10,
      backgroundColor: on ? '#22d3ee' : '#1c2842' }}>
      <Text style={{ color: on ? '#0b1120' : '#cbd5e1', fontWeight: 'bold' }}>{label}</Text>
    </Pressable>
  );
  const row = { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' };

  let body;
  if (detail) {
    body = (
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        {button('‹ Quay lại', home)}
        <Image source={{ uri: detail.image }} resizeMode="contain"
          style={{ height: 260, backgroundColor: detail.color + '1f', borderRadius: 20 }} />
        <Text style={[white, { fontSize: 24, fontWeight: 'bold' }]}>{detail.name}</Text>
        <Text style={{ color: '#8b9bb8' }}>{detail.description}</Text>
        <Text style={{ color: detail.color, fontSize: 24, fontWeight: 'bold' }}>{money(detail.price)}</Text>
        {button(`Thêm vào giỏ (${cart[detail.id] || 0})`, () => change(detail.id, 1), true)}
      </ScrollView>
    );
  } else if (showCart) {
    body = (
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        {button('‹ Quay lại', home)}
        {count === 0 && <Text style={white}>Giỏ hàng đang trống.</Text>}
        {products.filter((p) => cart[p.id] > 0).map((p) => (
          <View key={p.id} style={[row, { backgroundColor: '#111a2e', padding: 12, borderRadius: 12 }]}>
            <Text style={[white, { flex: 1 }]}>{p.name}</Text>
            {button('−', () => change(p.id, -1))}
            <Text style={white}>{cart[p.id]}</Text>
            {button('+', () => change(p.id, 1))}
          </View>
        ))}
        <Text style={{ color: '#22d3ee', fontSize: 22, fontWeight: 'bold' }}>Tổng: {money(total)}</Text>
      </ScrollView>
    );
  } else {
    body = (
      <>
        <View style={{ paddingHorizontal: 16, paddingBottom: 12, gap: 10 }}>
          <TextInput value={search} onChangeText={setSearch} placeholder="🔍 Tìm sản phẩm..." placeholderTextColor="#8b9bb8"
            style={[white, { backgroundColor: '#111a2e', padding: 12, borderRadius: 12 }]} />
          <View style={row}>
            {['Tất cả', ...TYPES.map((t) => t.label), '❤️'].map((t) => button(t, () => setType(t), type === t))}
          </View>
          <View style={row}>
            {button(asc ? 'Giá tăng ↑' : 'Giá giảm ↓', () => setAsc(!asc))}
            {button(grid ? '☰ Danh sách' : '▦ Lưới', () => setGrid(!grid))}
          </View>
        </View>
        <FlatList
          key={grid ? 'grid' : 'list'}
          data={shown}
          numColumns={grid ? 2 : 1}
          columnWrapperStyle={grid ? { gap: 12 } : undefined}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          keyExtractor={(p) => String(p.id)}
          ListEmptyComponent={<Text style={white}>{status}</Text>}
          renderItem={({ item }) => (
            <ProductCard {...item} price={money(item.price)} grid={grid} liked={liked.includes(item.id)}
              onPress={() => setDetail(item)} onLike={() => like(item.id)} onAdd={() => change(item.id, 1)} />
          )}
        />
      </>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#0b1120' }}>
      <View style={[row, { justifyContent: 'space-between', padding: 16, paddingTop: 44 }]}>
                <Text style={[white, { fontSize: 22, fontWeight: 'bold' }]}>Góc <Text style={{ color: '#22d3ee' }}>Công Nghệ</Text></Text>
        {button(`🛒 ${count}`, () => { setShowCart(true); setDetail(null); }, count > 0)}
      </View>
      {body}
    </View>
  );
}