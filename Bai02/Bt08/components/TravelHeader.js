import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function TravelHeader({ title, subtitle, onMenuPress }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
      <Pressable onPress={onMenuPress} style={styles.menuBtn}>
        <Ionicons name="menu" size={26} color="#fff" />
      </Pressable>
      <View style={styles.texts}>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
      <Ionicons name="notifications-outline" size={24} color="#fff" />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0E7490', paddingHorizontal: 16, paddingBottom: 14 },
  menuBtn: { marginRight: 12 },
  texts: { flex: 1 },
  subtitle: { color: '#A5F3FC', fontSize: 13 },
  title: { color: '#fff', fontSize: 20, fontWeight: '700' },
});