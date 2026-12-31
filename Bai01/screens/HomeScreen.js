import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import Header from '../components/Header';
import ProfileCard from '../components/ProfileCard';
import theme from '../constants/theme';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Header
        title="My Portfolio"
        subtitle="Chào mừng đến với trang cá nhân!"
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Giới thiệu bản thân</Text>

        <ProfileCard />

        <Text style={styles.sectionTitle}>Mục tiêu của tôi</Text>

        <View style={styles.goalCard}>
          <Text style={styles.goalTitle}>
            <Text>🚀 </Text>
            Trở thành lập trình viên chuyên nghiệp
          </Text>

          <Text style={styles.goalDescription}>
            Không ngừng học hỏi kiến thức mới, rèn luyện kỹ năng
            lập trình và xây dựng những ứng dụng hữu ích.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Lĩnh vực quan tâm</Text>

        <View style={styles.interestContainer}>
          <View style={styles.interestItem}>
            <Text style={styles.interestIcon}>💻</Text>
            <Text style={styles.interestText}>Lập trình</Text>
          </View>

          <View style={styles.interestItem}>
            <Text style={styles.interestIcon}>📱</Text>
            <Text style={styles.interestText}>Ứng dụng Mobile</Text>
          </View>

          <View style={styles.interestItem}>
            <Text style={styles.interestIcon}>🎨</Text>
            <Text style={styles.interestText}>Thiết kế UI</Text>
          </View>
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
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 15,
    marginTop: 5,
  },
  goalCard: {
    backgroundColor: '#E0F2FE',
    padding: 18,
    borderRadius: 15,
    marginBottom: 22,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#075985',
    marginBottom: 9,
  },
  goalDescription: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 22,
  },
  interestContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  interestItem: {
    width: '31%',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    alignItems: 'center',
    paddingVertical: 17,
    marginBottom: 10,
  },
  interestIcon: {
    fontSize: 25,
    marginBottom: 8,
  },
  interestText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.text,
    textAlign: 'center',
  },
});