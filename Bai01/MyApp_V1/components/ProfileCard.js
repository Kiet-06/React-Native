import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

export default function ProfileCard() {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Ionicons name="person" size={55} color="#FFFFFF" />
      </View>

      <Text style={styles.name}>Nguyễn Anh Kiệt</Text>
      <Text style={styles.job}>Sinh viên Công nghệ thông tin</Text>

      <View style={styles.line} />

      <Text style={styles.description}>
        Xin chào! Tôi là sinh viên ngành Công nghệ thông tin.
        Tôi yêu thích lập trình, thiết kế giao diện và phát triển
        các ứng dụng di động.
      </Text>

      <View style={styles.infoRow}>
        <Ionicons name="school-outline" size={20} color={theme.colors.secondary} />
        <Text style={styles.info}>Chuyên ngành: Công nghệ thông tin</Text>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="code-slash-outline" size={20} color={theme.colors.secondary} />
        <Text style={styles.info}>Định hướng: Mobile Developer</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    padding: 22,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  avatar: {
    width: 105,
    height: 105,
    borderRadius: 55,
    backgroundColor: theme.colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  name: {
    fontSize: 23,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  job: {
    fontSize: 14,
    color: theme.colors.secondary,
    marginTop: 5,
  },
  line: {
    width: '100%',
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 18,
  },
  description: {
    color: theme.colors.textLight,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 18,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  info: {
    fontSize: 13,
    color: theme.colors.text,
    marginLeft: 10,
    flexShrink: 1,
  },
});