
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

export default function StatCard({
  title,
  value,
  subtitle,
  icon = 'stats-chart-outline',
  color = theme.colors.secondary,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={[styles.iconBox, { backgroundColor: color + '20' }]}>
          <Ionicons name={icon} size={23} color={color} />
        </View>
        <View style={[styles.indicator, { backgroundColor: color }]} />
      </View>

      <Text style={styles.value}>{value ?? 0}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    padding: 17,
    flex: 1,
    minWidth: 135,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicator: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  value: {
    color: theme.colors.primary,
    fontSize: 29,
    fontWeight: '900',
    marginTop: 18,
  },
  title: {
    color: theme.colors.primary,
    fontWeight: '800',
    fontSize: 13,
    marginTop: 3,
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: 11,
    marginTop: 5,
  },
});
