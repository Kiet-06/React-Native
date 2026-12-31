
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

export default function AssetExample() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Ionicons name="school" size={25} color="#FFFFFF" />
      </View>
      <View>
        <Text style={styles.name}>STUDENT</Text>
        <Text style={styles.sub}>MANAGEMENT SYSTEM</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: theme.colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    color: theme.colors.primary,
    fontWeight: '900',
    fontSize: 16,
    letterSpacing: 1.5,
  },
  sub: {
    color: theme.colors.muted,
    fontSize: 9,
    letterSpacing: 1.2,
    marginTop: 3,
  },
});
