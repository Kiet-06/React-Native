import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ScreenInfo from './components/ScreenInfo';
import ProductCard from './components/ProductCard';
import { products } from './data/products';
import { colors } from './theme';

const PADDING = 16;
const GAP = 14;

// Dưới 600: 1 cột | 600 đến 899: 2 cột | từ 900 trở lên: 3 cột
function getColumns(width) {
  if (width >= 900) return 3;
  if (width >= 600) return 2;
  return 1;
}

export default function App() {
  // Tự render lại mỗi khi kích thước cửa sổ thay đổi
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const columns = getColumns(width);
  const cardWidth = (width - PADDING * 2 - GAP * (columns - 1)) / columns;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" />
        <FlatList
          key={columns}
          data={products}
          numColumns={columns}
          keyExtractor={(item) => item.id}
          columnWrapperStyle={columns > 1 ? { gap: GAP } : undefined}
          contentContainerStyle={{ padding: PADDING, gap: GAP }}
          ListHeaderComponent={
            <View>
              <Text style={styles.title}>Cà Phê Rang Xay</Text>
              <Text style={styles.subtitle}>6 hương vị tuyển chọn</Text>
              <ScreenInfo
                width={width}
                height={height}
                isLandscape={isLandscape}
                columns={columns}
              />
            </View>
          }
          renderItem={({ item, index }) => (
            <ProductCard item={item} index={index} width={cardWidth} />
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  title: { fontSize: 30, fontWeight: '800', color: colors.ink, marginTop: 6 },
  subtitle: { fontSize: 14, color: colors.muted, marginBottom: 14, marginTop: 2 },
});