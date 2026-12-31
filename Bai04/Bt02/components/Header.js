
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.subtitle}>PERSONAL WORKSPACE</Text>
        <Text style={styles.title}>My Notebook.</Text>
      </View>

      <View style={styles.icon}>
        <Ionicons name="book-outline" size={25} color="#E9A66B" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  subtitle: {
    color: '#91A0AD',
    fontSize: 10,
    letterSpacing: 3,
    marginBottom: 7,
  },
  title: {
    color: '#F5F0E8',
    fontSize: 30,
    fontWeight: 'bold',
  },
  icon: {
    backgroundColor: '#30404D',
    padding: 13,
    borderRadius: 15,
  },
});
