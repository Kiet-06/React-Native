import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

export default function SkillCard({ name, level, icon, color }) {
  const progress = Math.max(0, Math.min(Number(level) || 0, 100));

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={[styles.iconBox, { backgroundColor: color || '#2563EB' }]}>
          <Ionicons name={icon || 'code-slash'} size={22} color="#FFFFFF" />
        </View>

        <View style={styles.info}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.level}>{progress}%</Text>
        </View>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progress,
            {
              width: `${progress}%`,
              backgroundColor: color || theme.colors.secondary,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    padding: 16,
    borderRadius: 15,
    marginBottom: 13,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  level: {
    fontSize: 13,
    fontWeight: 'bold',
    color: theme.colors.secondary,
  },
  progressBackground: {
    height: 7,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    marginTop: 15,
    overflow: 'hidden',
  },
  progress: {
    height: 7,
    borderRadius: 10,
  },
});