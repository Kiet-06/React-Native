import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProfileInfo({ name, role, email, stats }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{name.split(' ').pop()[0]}</Text>
      </View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.role}>{role}</Text>
      <Text style={styles.email}>{email}</Text>
      <View style={styles.statsRow}>
        {stats.map((s) => (
          <View key={s.label} style={styles.stat}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', backgroundColor: '#fff', borderRadius: 20, padding: 20, margin: 16, elevation: 3 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#0E7490', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 38, fontWeight: '800' },
  name: { fontSize: 20, fontWeight: '700', marginTop: 12 },
  role: { color: '#64748B', marginTop: 2 },
  email: { color: '#0E7490', marginTop: 2 },
  statsRow: { flexDirection: 'row', marginTop: 18, width: '100%' },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  statLabel: { color: '#64748B', fontSize: 12, marginTop: 2 },
});