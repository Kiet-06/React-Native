
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const tabs = [
  { name: 'Home', icon: 'home-outline', label: 'Trang chủ' },
  { name: 'Search', icon: 'search-outline', label: 'Tìm kiếm' },
  { name: 'Settings', icon: 'settings-outline', label: 'Cài đặt' },
];

export default function BottomNavigation({ active, onChange }) {
  return (
    <View style={styles.container}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab.name}
          style={styles.item}
          onPress={() => onChange(tab.name)}
        >
          <Ionicons
            name={tab.icon}
            size={21}
            color={active === tab.name ? '#E9A66B' : '#71808D'}
          />
          <Text style={[
            styles.label,
            active === tab.name && styles.active,
          ]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#1B2835',
    borderTopWidth: 1,
    borderColor: '#30404D',
    paddingVertical: 13,
    justifyContent: 'space-around',
  },
  item: {
    alignItems: 'center',
    gap: 5,
  },
  label: {
    color: '#71808D',
    fontSize: 10,
  },
  active: {
    color: '#E9A66B',
  },
});
