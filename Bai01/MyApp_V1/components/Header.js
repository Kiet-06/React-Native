import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

export default function Header({ title, subtitle }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{title || 'My Portfolio'}</Text>
        <Text style={styles.subtitle}>
          {subtitle || 'Không gian cá nhân của tôi'}
        </Text>
      </View>

      <View style={styles.iconBox}>
        <Ionicons name="person-outline" size={25} color="#FFFFFF" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: theme.colors.primary,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: theme.colors.white,
  },
  subtitle: {
    fontSize: 13,
    color: '#CBD5E1',
    marginTop: 5,
  },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: theme.colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});