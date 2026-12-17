import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import ServiceImage from './ServiceImage';
import { formatPrice } from '../data/services';

// Props: service (object dịch vụ), onPress (hàm khi nhấn)
export default function ServiceCard({ service, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={onPress}
    >
      <ServiceImage
        emoji={service.emoji}
        bg={service.bg}
        circle={service.circle}
        emojiSize={40}
        style={styles.image}
      />
      <View style={styles.info}>
        <Text style={styles.name}>{service.name}</Text>
        <Text style={styles.meta}>⏱ {service.duration}</Text>
        <Text style={styles.price}>{formatPrice(service.price)}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  pressed: { opacity: 0.7 },
  image: { width: 90, height: 90, borderRadius: 12 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 17, fontWeight: 'bold', color: '#111827' },
  meta: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  price: { fontSize: 16, fontWeight: 'bold', color: '#0F766E', marginTop: 4 },
  arrow: { fontSize: 28, color: '#9CA3AF', marginHorizontal: 6 },
});