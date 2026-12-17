import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet } from 'react-native';
import DateSelector from '../components/DateSelector';
import TimeSlot from '../components/TimeSlot';
import { TIME_SLOTS, getNextDays } from '../data/services';

export default function BookingScreen({ route, navigation }) {
  const { service } = route.params;

  const days = useMemo(() => getNextDays(7), []);
  const [name, setName] = useState('');
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [error, setError] = useState('');

  const handleConfirm = () => {
    if (name.trim() === '') {
      setError('Vui lòng nhập tên khách hàng');
      return;
    }
    if (!selectedDay) {
      setError('Vui lòng chọn ngày');
      return;
    }
    if (!selectedTime) {
      setError('Vui lòng chọn giờ');
      return;
    }
    setError('');
    // Truyền toàn bộ thông tin đặt lịch sang màn hình xác nhận
    navigation.navigate('Confirmation', {
      service,
      customerName: name.trim(),
      day: selectedDay,
      time: selectedTime,
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.serviceName}>{service.name}</Text>

        <Text style={styles.heading}>Tên khách hàng</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập họ và tên"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.heading}>Chọn ngày</Text>
        <DateSelector
          days={days}
          selectedKey={selectedDay ? selectedDay.key : null}
          onSelect={setSelectedDay}
        />

        <Text style={styles.heading}>Chọn giờ</Text>
        <View style={styles.slotWrap}>
          {TIME_SLOTS.map((t) => (
            <TimeSlot
              key={t}
              time={t}
              selected={t === selectedTime}
              onPress={() => setSelectedTime(t)}
            />
          ))}
        </View>

        {error !== '' && <Text style={styles.error}>⚠ {error}</Text>}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          onPress={handleConfirm}
        >
          <Text style={styles.buttonText}>Xác nhận</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  content: { padding: 16 },
  serviceName: { fontSize: 22, fontWeight: 'bold', color: '#0F766E' },
  heading: { fontSize: 17, fontWeight: 'bold', color: '#111827', marginTop: 20, marginBottom: 8 },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  slotWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  error: { color: '#DC2626', fontSize: 15, marginTop: 8, fontWeight: '600' },
  footer: { padding: 16, backgroundColor: '#FFFFFF' },
  button: { backgroundColor: '#0F766E', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  pressed: { opacity: 0.8 },
  buttonText: { color: '#FFFFFF', fontSize: 17, fontWeight: 'bold' },
});