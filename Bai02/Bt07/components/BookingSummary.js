import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatPrice } from '../data/services';

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

// Props: service, customerName, dateText, time
export default function BookingSummary({ service, customerName, dateText, time }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Thông tin đặt lịch</Text>
      <Row label="Khách hàng" value={customerName} />
      <Row label="Dịch vụ" value={service.name} />
      <Row label="Ngày" value={dateText} />
      <Row label="Giờ" value={time} />
      <Row label="Thời lượng" value={service.duration} />
      <View style={styles.divider} />
      <Row label="Tổng tiền" value={formatPrice(service.price)} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  title: { fontSize: 18, fontWeight: 'bold', color: '#0F766E', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  label: { fontSize: 15, color: '#6B7280' },
  value: { fontSize: 15, fontWeight: '600', color: '#111827', flexShrink: 1, textAlign: 'right', marginLeft: 12 },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 8 },
});