import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

export default function ProjectCard({
  title,
  description,
  technologies,
  icon,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.iconBox}>
        <Ionicons
          name={icon || 'folder-open-outline'}
          size={27}
          color="#FFFFFF"
        />
      </View>

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.description}>{description}</Text>

      <View style={styles.techContainer}>
        {technologies.map((tech, index) => (
          <View key={`${tech}-${index}`} style={styles.techTag}>
            <Text style={styles.techText}>{tech}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    padding: 18,
    borderRadius: 16,
    marginBottom: 15,
    elevation: 3,
  },
  iconBox: {
    width: 50,
    height: 50,
    backgroundColor: theme.colors.secondary,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  description: {
    fontSize: 14,
    color: theme.colors.textLight,
    lineHeight: 21,
    marginTop: 8,
  },
  techContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 14,
  },
  techTag: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 7,
    marginBottom: 7,
  },
  techText: {
    fontSize: 12,
    color: '#1D4ED8',
    fontWeight: '600',
  },
});