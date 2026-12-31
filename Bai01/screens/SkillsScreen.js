import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import Header from '../components/Header';
import SkillCard from '../components/SkillCard';
import theme from '../constants/theme';

const skills = [
  {
    name: 'HTML & CSS',
    level: 75,
    icon: 'logo-html5',
    color: '#E44D26',
  },
  {
    name: 'JavaScript',
    level: 65,
    icon: 'logo-javascript',
    color: '#D6A800',
  },
  {
    name: 'React Native',
    level: 60,
    icon: 'logo-react',
    color: '#0EA5E9',
  },
  {
    name: 'Python',
    level: 55,
    icon: 'logo-python',
    color: '#2563EB',
  },
  {
    name: 'Database',
    level: 50,
    icon: 'server-outline',
    color: '#16A34A',
  },
];

export default function SkillsScreen() {
  return (
    <View style={styles.container}>
      <Header
        title="My Skills"
        subtitle="Những kỹ năng công nghệ của tôi"
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Kỹ năng chuyên môn</Text>

        <Text style={styles.description}>
          Dưới đây là những kỹ năng tôi đang học tập và phát triển.
        </Text>

        {skills.map((skill, index) => (
          <SkillCard
            key={index}
            name={skill.name}
            level={skill.level}
            icon={skill.icon}
            color={skill.color}
          />
        ))}

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>💡 Mục tiêu học tập</Text>
          <Text style={styles.noteText}>
            Tiếp tục nâng cao kiến thức lập trình, thực hành dự án
            thực tế và cải thiện khả năng giải quyết vấn đề.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: 18,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: theme.colors.textLight,
    lineHeight: 21,
    marginBottom: 20,
  },
  noteCard: {
    backgroundColor: '#FEF3C7',
    padding: 18,
    borderRadius: 15,
    marginTop: 10,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#92400E',
    marginBottom: 8,
  },
  noteText: {
    fontSize: 14,
    color: '#78350F',
    lineHeight: 22,
  },
});