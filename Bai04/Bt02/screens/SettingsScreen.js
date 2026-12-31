
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen({ onBackup, onRestore, notes }) {
  function confirmRestore() {
    Alert.alert(
      'Khôi phục dữ liệu',
      'Bạn muốn khôi phục từ bản sao lưu gần nhất?',
      [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Khôi phục', onPress: onRestore },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cài đặt</Text>
      <Text style={styles.subtitle}>Quản lý dữ liệu NotebookApp.</Text>

      <View style={styles.info}>
        <Ionicons name="document-text-outline" size={25} color="#E9A66B" />
        <View>
          <Text style={styles.infoTitle}>Dữ liệu ghi chú</Text>
          <Text style={styles.infoText}>{notes.length} ghi chú hiện có</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={onBackup}>
        <Ionicons name="cloud-upload-outline" size={22} color="#E9A66B" />
        <View style={styles.buttonText}>
          <Text style={styles.buttonTitle}>Sao lưu dữ liệu</Text>
          <Text style={styles.description}>Tạo bản sao lưu ghi chú hiện tại</Text>
        </View>
        <Ionicons name="chevron-forward" color="#91A0AD" size={20} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={confirmRestore}>
        <Ionicons name="cloud-download-outline" size={22} color="#E9A66B" />
        <View style={styles.buttonText}>
          <Text style={styles.buttonTitle}>Khôi phục dữ liệu</Text>
          <Text style={styles.description}>Khôi phục từ bản sao lưu</Text>
        </View>
        <Ionicons name="chevron-forward" color="#91A0AD" size={20} />
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerTitle}>NOTEBOOK APP</Text>
        <Text style={styles.footerText}>Personal notes management · Version 1.0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101820',
    padding: 20,
  },
  title: {
    color: '#F5F0E8',
    fontSize: 29,
    fontWeight: 'bold',
    marginTop: 10,
  },
  subtitle: {
    color: '#91A0AD',
    marginTop: 7,
    marginBottom: 25,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    backgroundColor: '#1B2835',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  infoTitle: {
    color: '#F5F0E8',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  infoText: {
    color: '#91A0AD',
    fontSize: 12,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1B2835',
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    gap: 13,
  },
  buttonText: {
    flex: 1,
  },
  buttonTitle: {
    color: '#F5F0E8',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  description: {
    color: '#91A0AD',
    fontSize: 11,
  },
  footer: {
    alignItems: 'center',
    marginTop: 60,
  },
  footerTitle: {
    color: '#E9A66B',
    letterSpacing: 3,
    fontWeight: 'bold',
  },
  footerText: {
    color: '#71808D',
    fontSize: 10,
    marginTop: 8,
  },
});
