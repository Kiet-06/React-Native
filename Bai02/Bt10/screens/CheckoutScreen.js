
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

import {
  useDispatch,
  useSelector
} from 'react-redux';

import { clearCart } from '../redux/cartSlice';
import { Ionicons } from '@expo/vector-icons';

export default function CheckoutScreen({ navigation }) {
  const dispatch = useDispatch();

  const items = useSelector(
    state => state.cart.items
  );

  const totalQuantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert(
        'Thông báo',
        'Giỏ hàng của bạn đang trống!'
      );
      return;
    }

    Alert.alert(
      'Đặt hàng thành công!',
      'Cảm ơn bạn đã mua sắm tại OBJECT. Chúc bạn có trải nghiệm tuyệt vời!',
      [
        {
          text: 'Hoàn tất',
          onPress: () => {
            dispatch(clearCart());

            navigation.reset({
              index: 0,
              routes: [{ name: 'Home' }]
            });
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <Ionicons
          name="bag-check-outline"
          size={55}
          color="#171A19"
        />
      </View>

      <Text style={styles.title}>
        XÁC NHẬN ĐƠN HÀNG
      </Text>

      <Text style={styles.description}>
        Vui lòng kiểm tra thông tin đơn hàng
        trước khi xác nhận.
      </Text>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>
          Thông tin đơn hàng
        </Text>

        <View style={styles.row}>
          <Text style={styles.label}>
            Tổng số lượng
          </Text>

          <Text style={styles.value}>
            {totalQuantity} sản phẩm
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>
            Số loại sản phẩm
          </Text>

          <Text style={styles.value}>
            {items.length} loại
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.totalLabel}>
            Tổng thanh toán
          </Text>

          <Text style={styles.total}>
            {totalPrice.toLocaleString('vi-VN')} đ
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleCheckout}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          XÁC NHẬN ĐẶT HÀNG
        </Text>

        <Ionicons
          name="arrow-forward"
          size={20}
          color="#171A19"
        />
      </TouchableOpacity>

      <Text style={styles.note}>
        THANH TOÁN GIẢ LẬP
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2EFE7',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22
  },

  iconBox: {
    width: 105,
    height: 105,
    borderRadius: 55,
    backgroundColor: '#D8FF54',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25
  },

  title: {
    fontSize: 22,
    fontWeight: '900',
    color: '#171A19',
    textAlign: 'center'
  },

  description: {
    color: '#85847B',
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 12
  },

  summary: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginVertical: 25
  },

  summaryTitle: {
    fontSize: 17,
    fontWeight: '900',
    color: '#171A19',
    marginBottom: 18
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 9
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
    marginVertical: 12
  },

  totalLabel: {
    color: '#171A19',
    fontWeight: '800'
  },

  total: {
    color: '#171A19',
    fontSize: 16,
    fontWeight: '900'
  },

  button: {
    backgroundColor: '#D8FF54',
    padding: 18,
    width: '100%',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row'
  },

  buttonText: {
    color: '#171A19',
    fontWeight: '900',
    fontSize: 12
  },

  note: {
    color: '#85847B',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 20
  }
});
