
import React from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import {
  useDispatch,
  useSelector
} from 'react-redux';

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from '../redux/cartSlice';

import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';

import { Ionicons } from '@expo/vector-icons';

export default function CartScreen({ navigation }) {
  const dispatch = useDispatch();

  const items = useSelector(
    state => state.cart.items
  );

  const totalQuantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <View style={styles.container}>

      {items.length === 0 ? (

        // GIỎ HÀNG TRỐNG
        <View style={styles.empty}>

          <View style={styles.emptyIcon}>
            <Ionicons
              name="bag-outline"
              size={55}
              color="#171A19"
            />
          </View>

          <Text style={styles.emptyTitle}>
            YOUR BAG IS EMPTY
          </Text>

          <Text style={styles.emptyDescription}>
            Có vẻ như bạn chưa chọn sản phẩm nào.
            Hãy khám phá bộ sưu tập của chúng tôi!
          </Text>

          <TouchableOpacity
            style={styles.continueButton}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.continueText}>
              EXPLORE COLLECTION
            </Text>

            <Ionicons
              name="arrow-forward"
              size={18}
              color="#171A19"
            />
          </TouchableOpacity>

        </View>

      ) : (

        // GIỎ HÀNG CÓ SẢN PHẨM
        <>
          <FlatList
            data={items}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.list}

            ListHeaderComponent={
              <View style={styles.heading}>
                <Text style={styles.headingTitle}>
                  Your selection.
                </Text>

                <Text style={styles.headingSubtitle}>
                  {totalQuantity} ITEMS SELECTED
                </Text>
              </View>
            }

            renderItem={({ item }) => (
              <CartItem
                item={item}

                onIncrease={() =>
                  dispatch(increaseQuantity(item.id))
                }

                onDecrease={() =>
                  dispatch(decreaseQuantity(item.id))
                }

                onRemove={() =>
                  dispatch(removeFromCart(item.id))
                }
              />
            )}

            ListFooterComponent={
              <CartSummary />
            }
          />

          {/* NÚT THANH TOÁN */}
          <View style={styles.bottom}>
            <TouchableOpacity
              style={styles.checkout}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('Checkout')
              }
            >
              <Text style={styles.buttonText}>
                PROCEED TO CHECKOUT
              </Text>

              <Ionicons
                name="arrow-forward"
                size={20}
                color="#171A19"
              />
            </TouchableOpacity>

            <Text style={styles.bottomNote}>
              A BETTER WAY TO SHOP.
            </Text>
          </View>
        </>
      )}

    </View>
  );
}

const styles = StyleSheet.create({

  // GIAO DIỆN CHÍNH
  container: {
    flex: 1,
    backgroundColor: '#F2EFE7'
  },

  list: {
    padding: 15,
    paddingBottom: 20
  },

  // TIÊU ĐỀ GIỎ HÀNG
  heading: {
    marginBottom: 20,
    marginTop: 8
  },

  headingTitle: {
    fontSize: 29,
    fontWeight: '900',
    color: '#171A19',
    letterSpacing: -1
  },

  headingSubtitle: {
    color: '#85847B',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 6
  },

  // GIỎ HÀNG TRỐNG
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30
  },

  emptyIcon: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#D8FF54',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25
  },

  emptyTitle: {
    color: '#171A19',
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: 1
  },

  emptyDescription: {
    color: '#85847B',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 25
  },

  continueButton: {
    backgroundColor: '#D8FF54',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 22,
    borderRadius: 12,
    gap: 12
  },

  continueText: {
    color: '#171A19',
    fontWeight: '900',
    fontSize: 11,
    letterSpacing: 1
  },

  // KHU VỰC THANH TOÁN
  bottom: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 18,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22
  },

  checkout: {
    backgroundColor: '#D8FF54',
    padding: 18,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    borderRadius: 12
  },

  buttonText: {
    color: '#171A19',
    fontWeight: '900',
    fontSize: 12,
    letterSpacing: 1
  },

  bottomNote: {
    color: '#99978D',
    fontSize: 9,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 2,
    marginTop: 12
  }

});
