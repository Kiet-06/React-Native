import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import ServiceImage from '../components/ServiceImage';
import { formatPrice } from '../data/services';

export default function ServiceDetailScreen({ route, navigation }) {
  // Nhận tham số service từ HomeScreen
  const { service } = route.params;

  return (
    <View style={styles.container}>
      <ScrollView>
        <ServiceImage
          emoji={service.emoji}
          bg={service.bg}
          circle={service.circle}
          emojiSize={100}
          style={styles.image}
        />
        <View style={styles.content}>
          <Text style={styles.name}>{service.name}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.meta}>⏱ {service.duration}</Text>
            <Text style={styles.price}>{formatPrice(service.price)}</Text>
          </View>
          <Text style={styles.heading}>Mô tả dịch vụ</Text>
          <Text style={styles.desc}>{service.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          onPress={() => navigation.navigate('Booking', { service })}
        >
          <Text style={styles.buttonText}>Đặt lịch ngay</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  image: { width: '100%', height: 240 },
  content: { padding: 16 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#111827' },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  meta: { fontSize: 16, color: '#6B7280' },
  price: { fontSize: 20, fontWeight: 'bold', color: '#0F766E' },
  heading: { fontSize: 18, fontWeight: 'bold', marginTop: 20, color: '#111827' },
  desc: { fontSize: 16, color: '#4B5563', marginTop: 8, lineHeight: 24 },
  footer: { padding: 16, backgroundColor: '#FFFFFF' },
  button: { backgroundColor: '#0F766E', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  pressed: { opacity: 0.8 },
  buttonText: { color: '#FFFFFF', fontSize: 17, fontWeight: 'bold' },
});