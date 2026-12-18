
import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

import { useSelector } from 'react-redux';

export default function CartSummary() {
  const items = useSelector(state => state.cart.items);

  const totalQuantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Tổng kết đơn hàng
      </Text>

      <View style={styles.row}>
        <Text style={styles.label}>
          Tổng số lượng
        </Text>

        <Text style={styles.value}>
          {totalQuantity} sản phẩm
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.label}>
          Tổng thanh toán
        </Text>

        <Text style={styles.total}>
          {totalPrice.toLocaleString('vi-VN')} đ
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    marginVertical: 12
  },

  title: {
    fontSize: 19,
    fontWeight: '900',
    color: '#171A19',
    marginBottom: 18
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8
  },

  label: {
    color: '#85847B',
    fontSize: 13
  },

  value: {
    color: '#171A19',
    fontWeight: '800'
  },

  divider: {
    height: 1,
    backgroundColor: '#EAE7DF',
    marginVertical: 8
  },

  total: {
    color: '#171A19',
    fontSize: 17,
    fontWeight: '900'
  }
});
