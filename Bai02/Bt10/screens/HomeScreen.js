
import React from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

import { useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';

import { addToCart } from '../redux/cartSlice';
import { products } from '../data/products';

import ProductCard from '../components/ProductCard';
import CartBadge from '../components/CartBadge';

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();

  const handleAdd = (product) => {
    dispatch(addToCart(product));

    Alert.alert(
      'Thêm thành công',
      `Đã thêm ${product.name} vào giỏ hàng!`
    );
  };

  const Header = () => (
    <View>
      {/* HEADER THƯƠNG HIỆU */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>
            OBJECT<Text style={styles.logoDot}>.</Text>
          </Text>

          <Text style={styles.logoSub}>
            CỬA HÀNG CÔNG NGHỆ TUYỂN CHỌN
          </Text>
        </View>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => navigation.navigate('Cart')}
        >
          <CartBadge />
        </TouchableOpacity>
      </View>

      {/* BANNER GIỚI THIỆU */}
      <View style={styles.hero}>
        <Text style={styles.heroLabel}>
          PHONG CÁCH SỐNG HIỆN ĐẠI
        </Text>

        <Text style={styles.heroTitle}>
          Công nghệ tốt.{"\n"}
          <Text style={styles.heroAccent}>
            Cuộc sống chất.
          </Text>
        </Text>

        <Text style={styles.heroDescription}>
          Khám phá những món đồ công nghệ
          được tuyển chọn dành riêng cho bạn.
        </Text>

        <View style={styles.heroBottom}>
          <Text style={styles.heroSmall}>
            BỘ SƯU TẬP / 2026
          </Text>

          <View style={styles.heroCircle}>
            <Ionicons
              name="arrow-down"
              size={20}
              color="#171A19"
            />
          </View>
        </View>

        <View style={styles.heroDecoration} />
      </View>

      {/* DANH MỤC SẢN PHẨM */}
      <View style={styles.section}>
        <View>
          <Text style={styles.sectionLabel}>
            DÀNH RIÊNG CHO BẠN
          </Text>

          <Text style={styles.sectionTitle}>
            Khám phá.
          </Text>
        </View>

        <Text style={styles.productCount}>
          {String(products.length).padStart(2, '0')} SẢN PHẨM
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        ListHeaderComponent={<Header />}
        showsVerticalScrollIndicator={false}

        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate('ProductDetail', {
                product: item
              })
            }
            onAdd={() => handleAdd(item)}
          />
        )}

        ListFooterComponent={
          <Text style={styles.footer}>
            — BẠN ĐÃ XEM HẾT BỘ SƯU TẬP —
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2EFE7'
  },

  list: {
    paddingHorizontal: 14,
    paddingBottom: 30
  },

  header: {
    height: 78,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  logo: {
    color: '#171A19',
    fontSize: 27,
    fontWeight: '900',
    letterSpacing: -1.5
  },

  logoDot: {
    color: '#92B51F'
  },

  logoSub: {
    color: '#85847B',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1.3
  },

  cartButton: {
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 14
  },

  hero: {
    backgroundColor: '#171A19',
    borderRadius: 23,
    padding: 22,
    minHeight: 245,
    overflow: 'hidden',
    marginTop: 8
  },

  heroLabel: {
    color: '#D8FF54',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '900',
    lineHeight: 42,
    marginTop: 19,
    letterSpacing: -1.2
  },

  heroAccent: {
    color: '#D8FF54'
  },

  heroDescription: {
    color: '#B7B9B0',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 12,
    maxWidth: '90%'
  },

  heroBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18
  },

  heroSmall: {
    color: '#999D91',
    fontSize: 9,
    letterSpacing: 1.5,
    fontWeight: '800'
  },

  heroCircle: {
    backgroundColor: '#D8FF54',
    height: 35,
    width: 35,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center'
  },

  heroDecoration: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: '#454B3E',
    right: -55,
    top: 35
  },

  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 27,
    marginBottom: 15
  },

  sectionLabel: {
    color: '#85847B',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5
  },

  sectionTitle: {
    color: '#171A19',
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: -1
  },

  productCount: {
    color: '#85847B',
    fontSize: 10,
    fontWeight: '800',
    marginBottom: 6
  },

  row: {
    justifyContent: 'space-between'
  },

  footer: {
    textAlign: 'center',
    color: '#929087',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginTop: 12,
    marginBottom: 20
  }
});
