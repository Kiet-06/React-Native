import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LessonCard({ subject, room, time, teacher, color }) {
  const startTime = time.split(' - ')[0];

  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <View style={[styles.badge, { backgroundColor: color }]}>
        <Text style={styles.badgeText}>{startTime}</Text>
      </View>

      <View style={styles.body}>
        <Text style={[styles.subject, { color }]}>{subject}</Text>
        <Text style={styles.info}>🕒 Giờ học: {time}</Text>
        <Text style={styles.info}>🏫 Phòng: {room}</Text>
        <Text style={styles.info}>👨‍🏫 Giảng viên: {teacher}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderLeftWidth: 6,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  badge: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  badgeText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
  body: { flex: 1 },
  subject: { fontSize: 17, fontWeight: 'bold', marginBottom: 4 },
  info: { fontSize: 14, color: '#4B5563', marginTop: 2 },
});