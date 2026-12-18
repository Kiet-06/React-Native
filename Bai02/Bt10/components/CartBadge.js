
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';

export default function CartBadge() {
  const items = useSelector(state => state.cart.items);

  const totalQuantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      <Ionicons
        name="bag-handle-outline"
        size={25}
        color="#171A19"
      />

      {totalQuantity > 0 && (
        <View style={styles.badge}>
          <Text style={styles.number}>
            {totalQuantity > 99 ? '99+' : totalQuantity}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center'
  },

  badge: {
    position: 'absolute',
    right: -9,
    top: -8,
    minWidth: 18,
    height: 18,
    borderRadius: 10,
    backgroundColor: '#D8FF54',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4
  },

  number: {
    color: '#171A19',
    fontSize: 10,
    fontWeight: '900'
  }
});
