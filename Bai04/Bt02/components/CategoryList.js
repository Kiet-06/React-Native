
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const categories = [
  'Tất cả',
  'Công việc',
  'Học tập',
  'Cá nhân',
  'Ý tưởng',
];

export default function CategoryList({ selected, onSelect }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>DANH MỤC</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map(category => (
          <TouchableOpacity
            key={category}
            onPress={() => onSelect(category)}
            style={[
              styles.button,
              selected === category && styles.active,
            ]}
          >
            <Text
              style={[
                styles.text,
                selected === category && styles.activeText,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 22,
  },
  heading: {
    color: '#91A0AD',
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: 13,
  },
  button: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    backgroundColor: '#1B2835',
    borderRadius: 20,
    marginRight: 9,
  },
  active: {
    backgroundColor: '#E9A66B',
  },
  text: {
    color: '#91A0AD',
    fontSize: 12,
  },
  activeText: {
    color: '#101820',
    fontWeight: 'bold',
  },
});
