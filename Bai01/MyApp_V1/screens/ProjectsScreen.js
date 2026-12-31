import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import Header from '../components/Header';
import ProjectCard from '../components/ProjectCard';
import theme from '../constants/theme';

const projects = [
  {
    title: 'Personal Portfolio',
    description:
      'Ứng dụng giới thiệu bản thân, thông tin cá nhân, kỹ năng và các dự án đã thực hiện.',
    technologies: ['React Native', 'JavaScript', 'Expo'],
    icon: 'person-outline',
  },
  {
    title: 'Student Manager',
    description:
      'Ứng dụng quản lý sinh viên với chức năng thêm, sửa, xóa và xem danh sách sinh viên.',
    technologies: ['React Native', 'SQLite'],
    icon: 'people-outline',
  },
  {
    title: 'Todo Application',
    description:
      'Ứng dụng quản lý công việc hằng ngày, hỗ trợ theo dõi và đánh dấu công việc hoàn thành.',
    technologies: ['React Native', 'JavaScript'],
    icon: 'checkbox-outline',
  },
];

export default function ProjectsScreen() {
  return (
    <View style={styles.container}>
      <Header
        title="My Projects"
        subtitle="Các dự án và sản phẩm thực hành"
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Dự án của tôi</Text>

        <Text style={styles.description}>
          Một số ý tưởng và sản phẩm thực hành trong quá trình
          học tập và phát triển kỹ năng.
        </Text>

        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
            icon={project.icon}
          />
        ))}

        <View style={styles.footerCard}>
          <Text style={styles.footerTitle}>
            Tiếp tục phát triển
          </Text>

          <Text style={styles.footerText}>
            Tôi sẽ tiếp tục xây dựng thêm nhiều dự án để tích lũy
            kinh nghiệm và hoàn thiện kỹ năng lập trình.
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
  footerCard: {
    backgroundColor: '#DBEAFE',
    padding: 18,
    borderRadius: 15,
    marginTop: 5,
  },
  footerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginBottom: 8,
  },
  footerText: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 22,
  },
});