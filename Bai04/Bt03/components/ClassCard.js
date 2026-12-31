
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

export default function ClassCard({
  item,
  onEdit,
  onDelete,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => onPress?.(item)}
    >
      <View style={styles.top}>
        <View style={styles.iconBox}>
          <Ionicons name="school-outline" size={25} color={theme.colors.secondary} />
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.action}
            onPress={() => onEdit?.(item)}
          >
            <Ionicons name="create-outline" size={19} color={theme.colors.secondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.action}
            onPress={() => onDelete?.(item)}
          >
            <Ionicons name="trash-outline" size={19} color={theme.colors.danger} />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.label}>CLASS / {String(item.id).padStart(2, '0')}</Text>
      <Text style={styles.name}>{item.name}</Text>

      <View style={styles.divider} />

      <View style={styles.bottom}>
        <View>
          <Text style={styles.small}>SINH VIÊN</Text>
          <Text style={styles.number}>{item.student_count ?? 0}</Text>
        </View>

        <View style={styles.average}>
          <Text style={styles.small}>ĐIỂM TB</Text>
          <Text style={styles.score}>
            {Number(item.average_score ?? 0).toFixed(2)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 13,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconBox: {
    backgroundColor: theme.colors.lightTeal,
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  action: {
    backgroundColor: theme.colors.background,
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: theme.colors.secondary,
    marginTop: 18,
  },
  name: {
    color: theme.colors.primary,
    fontSize: 19,
    fontWeight: '900',
    marginTop: 6,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 17,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  small: {
    color: theme.colors.muted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  number: {
    color: theme.colors.primary,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 5,
  },
  average: {
    alignItems: 'flex-end',
  },
  score: {
    color: theme.colors.secondary,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 5,
  },
});
