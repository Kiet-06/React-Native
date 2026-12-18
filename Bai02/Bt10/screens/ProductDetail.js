
import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert
} from 'react-native';

import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { Ionicons } from '@expo/vector-icons';

export default function ProductDetail({ route }) {
  const { product } = route.params;

  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart(product));

    Alert.alert(
      'Thêm thành công',
      'Sản phẩm đã được thêm vào giỏ hàng!'
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.label}>
          SẢN PHẨM TUYỂN CHỌN
        </Text>

        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          {product.price.toLocaleString('vi-VN')} đ
        </Text>

        <View style={styles.divider} />

        <Text style={styles.heading}>
          Thông tin sản phẩm
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <View style={styles.note}>
          <Ionicons
            name="checkmark-circle"
            size={20}
            color="#729719"
          />

          <Text style={styles.noteText}>
            Sản phẩm được tuyển chọn dành cho bạn.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleAdd}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            THÊM VÀO GIỎ HÀNG
          </Text>

          <Ionicons
            name="arrow-forward"
            size={20}
            color="#171A19"
          />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2EFE7'
  },

  image: {
    width: '100%',
    height: 320,
    resizeMode: 'contain',
    backgroundColor: '#FFFFFF'
  },

  content: {
    padding: 20
  },

  label: {
    color: '#85847B',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2
  },

  name: {
    fontSize: 25,
    fontWeight: '900',
    color: '#171A19',
    marginTop: 12
  },

  price: {
    fontSize: 22,
    color: '#171A19',
    fontWeight: '900',
    marginVertical: 15
  },

  divider: {
    height: 1,
    backgroundColor: '#DCD8CD',
    marginVertical: 10
  },

  heading: {
    fontSize: 18,
    fontWeight: '900',
    color: '#171A19',
    marginBottom: 10
  },

  description: {
    fontSize: 14,
    lineHeight: 24,
    color: '#77756D'
  },

  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 20
  },

  noteText: {
    color: '#55564D',
    fontSize: 12
  },

  button: {
    backgroundColor: '#D8FF54',
    padding: 18,
    borderRadius: 12,
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  buttonText: {
    color: '#171A19',
    fontWeight: '900',
    fontSize: 12
  }
});
