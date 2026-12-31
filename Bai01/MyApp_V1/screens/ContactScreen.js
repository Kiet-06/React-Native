import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Linking,
  Pressable,
} from 'react-native';

import Header from '../components/Header';
import theme from '../constants/theme';

const contacts = [
  {
    title: 'Email',
    value: 'your-email@example.com',
    icon: 'mail-outline',
    color: '#2563EB',
    url: 'mailto:your-email@example.com',
  },
  {
    title: 'GitHub',
    value: 'github.com/yourusername',
    icon: 'logo-github',
    color: '#334155',
    url: 'https://github.com/Kiet-06',
  },
  {
    title: 'Facebook',
    value: 'facebook.com/yourusername',
    icon: 'logo-facebook',
    color: '#1877F2',
    url: 'https://www.facebook.com/',
  },
];

export default function ContactScreen() {
  const openLink = async (url) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.log('Không thể mở liên kết:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Header
        title="Contact Me"
        subtitle="Kết nối và liên hệ với tôi"
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.introCard}>
          <Text style={styles.introIcon}>✉️</Text>

          <Text style={styles.introTitle}>
            Hãy liên hệ với tôi!
          </Text>

          <Text style={styles.introText}>
            Nếu bạn muốn trao đổi về công nghệ, lập trình hoặc
            hợp tác trong các dự án, hãy kết nối với tôi qua
            những thông tin bên dưới.
          </Text>
        </View>

        <Text style={styles.heading}>Thông tin liên hệ</Text>

        {contacts.map((item, index) => (
          <Pressable
            key={index}
            style={styles.contactCard}
            onPress={() => openLink(item.url)}
          >
            <View
              style={[
                styles.iconBox,
                { backgroundColor: item.color },
              ]}
            >
              <Text style={styles.iconText}>
                {item.icon === 'logo-github' ? 'GH' :
                 item.icon === 'logo-facebook' ? 'f' : '✉'}
              </Text>
            </View>

            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>
                {item.title}
              </Text>

              <Text style={styles.contactValue}>
                {item.value}
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </Pressable>
        ))}

        <View style={styles.thankCard}>
          <Text style={styles.thankTitle}>
            Cảm ơn bạn đã ghé thăm!
          </Text>

          <Text style={styles.thankText}>
            Chúc bạn có một ngày học tập và làm việc hiệu quả.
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
  introCard: {
    backgroundColor: theme.colors.primary,
    padding: 23,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 25,
  },
  introIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  introTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  introText: {
    fontSize: 14,
    color: '#CBD5E1',
    textAlign: 'center',
    lineHeight: 22,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 15,
  },
  contactCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2,
  },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  contactInfo: {
    flex: 1,
    marginLeft: 13,
  },
  contactTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  contactValue: {
    fontSize: 12,
    color: theme.colors.textLight,
    marginTop: 5,
  },
  arrow: {
    fontSize: 25,
    color: theme.colors.muted,
  },
  thankCard: {
    backgroundColor: '#DCFCE7',
    padding: 18,
    borderRadius: 15,
    marginTop: 15,
    alignItems: 'center',
  },
  thankTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#166534',
  },
  thankText: {
    fontSize: 13,
    color: '#166534',
    textAlign: 'center',
    marginTop: 8,
  },
});