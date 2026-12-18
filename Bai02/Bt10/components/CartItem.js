
import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove
}) {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.price}>
          {item.price.toLocaleString('vi-VN')} đ
        </Text>

        <View style={styles.quantity}>
          <TouchableOpacity onPress={onDecrease}>
            <Ionicons
              name="remove-circle-outline"
              size={25}
              color="#171A19"
            />
          </TouchableOpacity>

          <Text style={styles.number}>
            {item.quantity}
          </Text>

          <TouchableOpacity onPress={onIncrease}>
            <Ionicons
              name="add-circle-outline"
              size={25}
              color="#171A19"
            />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        onPress={onRemove}
        style={styles.deleteButton}
      >
        <Ionicons
          name="trash-outline"
          size={21}
          color="#D95B4B"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 12,
    marginBottom: 12,
    borderRadius: 15,
    alignItems: 'center'
  },

  image: {
    width: 82,
    height: 82,
    borderRadius: 11,
    backgroundColor: '#EAE7DF'
  },

  info: {
    flex: 1,
    marginLeft: 12
  },

  name: {
    fontSize: 14,
    fontWeight: '900',
    color: '#171A19'
  },

  price: {
    color: '#85847B',
    fontWeight: '700',
    marginVertical: 7,
    fontSize: 13
  },

  quantity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13
  },

  number: {
    fontSize: 15,
    fontWeight: '900',
    color: '#171A19'
  },

  deleteButton: {
    padding: 6
  }
});
