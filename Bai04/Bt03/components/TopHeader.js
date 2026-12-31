
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

export default function TopHeader({
  title = 'Dashboard',
  subtitle = 'Student management',
  onMenuPress,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <TouchableOpacity
          style={styles.menu}
          onPress={onMenuPress}
          activeOpacity={0.7}
        >
          <Ionicons name="menu-outline" size={25} color={theme.colors.primary} />
        </TouchableOpacity>

        <View style={styles.heading}>
          <Text style={styles.subtitle}>{subtitle.toUpperCase()}</Text>
          <Text style={styles.title}>{title}</Text>
        </View>
      </View>

      <View style={styles.status}>
        <View style={styles.dot} />
        <Text style={styles.statusText}>ONLINE</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 76,
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: theme.colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menu: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  heading: {
    flex: 1,
  },
  subtitle: {
    fontSize: 9,
    color: theme.colors.secondary,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  title: {
    fontSize: 21,
    fontWeight: '900',
    color: theme.colors.primary,
    marginTop: 3,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#E4F0ED',
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.success,
  },
  statusText: {
    fontSize: 9,
    fontWeight: '800',
    color: theme.colors.success,
  },
});
