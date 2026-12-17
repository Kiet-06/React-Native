import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import BookingSummary from '../components/BookingSummary';

export default function ConfirmationScreen({ route, navigation }) {
  const { service, customerName, day, time } = route.params;
  const [done, setDone] = useState(false); // đã hoàn tất đặt lịch chưa

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {done ? (
          <View style={styles.successBox}>
            <Text style={styles.successIcon}>✅</Text>
            <Text style={styles.successText}>Đặt lịch thành công!</Text>
            <Text style={styles.successSub}>Cảm ơn {customerName}, hẹn gặp bạn đúng giờ.</Text>
          </View>
        ) : (
          <Text style={styles.note}>Vui lòng kiểm tra lại thông tin trước khi hoàn tất.</Text>
        )}

        <BookingSummary
          service={service}
          customerName={customerName}
          dateText={`${day.dayLabel}, ${day.full}`}
          time={time}
        />
      </ScrollView>

      <View style={styles.footer}>
        {done ? (
          <Pressable
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
            onPress={() => navigation.popToTop()}
          >
            <Text style={styles.buttonText}>Về trang chủ</Text>
          </Pressable>
        ) : (
          <>
            <Pressable
              style={({ pressed }) => [styles.buttonOutline, pressed && styles.pressed]}
              onPress={() => navigation.goBack()} // quay lại để đổi lịch hẹn
            >
              <Text style={styles.buttonOutlineText}>Thay đổi lịch hẹn</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [styles.button, pressed && styles.pressed]}
              onPress={() => setDone(true)}
            >
              <Text style={styles.buttonText}>Hoàn tất đặt lịch</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  content: { padding: 16 },
  note: { fontSize: 15, color: '#6B7280', marginBottom: 12 },
  successBox: {
    backgroundColor: '#ECFDF5',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  successIcon: { fontSize: 44 },
  successText: { fontSize: 20, fontWeight: 'bold', color: '#047857', marginTop: 8 },
  successSub: { fontSize: 15, color: '#065F46', marginTop: 4, textAlign: 'center' },
  footer: { padding: 16, backgroundColor: '#FFFFFF' },
  button: { backgroundColor: '#0F766E', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  buttonOutline: {
    borderWidth: 1.5,
    borderColor: '#0F766E',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  pressed: { opacity: 0.8 },
  buttonText: { color: '#FFFFFF', fontSize: 17, fontWeight: 'bold' },
  buttonOutlineText: { color: '#0F766E', fontSize: 17, fontWeight: 'bold' },
});