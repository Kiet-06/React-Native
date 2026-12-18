
import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function ProductCard({
  product,
  onPress,
  onAdd
}) {
  return (
    <View style={styles.card}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
      >
        <View style={styles.imageBox}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
          />

          {/* MÃ SẢN PHẨM */}
          <View style={styles.numberTag}>
            <Text style={styles.numberText}>
              #{product.id.padStart(2, '0')}
            </Text>
          </View>

          {/* ĐÃ XÓA ICON DẤU HỎI */}
        </View>

        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>

          <Text style={styles.price}>
            {product.price.toLocaleString('vi-VN')} đ
          </Text>
        </View>
      </TouchableOpacity>

      {/* NÚT THÊM GIỎ HÀNG */}
      <TouchableOpacity
        style={styles.addButton}
        activeOpacity={0.8}
        onPress={onAdd}
      >
        <Text style={styles.addText}>
          THÊM VÀO GIỎ
        </Text>

        <Ionicons
          name="add"
          size={20}
          color="#171A19"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 9,
    marginBottom: 16
  },

  imageBox: {
    position: 'relative',
    backgroundColor: '#EAE7DF',
    borderRadius: 13,
    overflow: 'hidden'
  },

  image: {
    width: '100%',
    height: 155,
    resizeMode: 'cover'
  },

  numberTag: {
    position: 'absolute',
    top: 9,
    left: 9,
    backgroundColor: '#F2EFE7',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20
  },

  numberText: {
    color: '#171A19',
    fontSize: 10,
    fontWeight: '800'
  },

  info: {
    paddingHorizontal: 5,
    paddingTop: 12,
    paddingBottom: 8
  },

  name: {
    color: '#171A19',
    fontSize: 14,
    fontWeight: '800',
    minHeight: 38,
    lineHeight: 19
  },

  price: {
    color: '#74756D',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 7
  },

  addButton: {
    backgroundColor: '#D8FF54',
    paddingHorizontal: 10,
    paddingVertical: 11,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  addText: {
    color: '#171A19',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5
  }
});
