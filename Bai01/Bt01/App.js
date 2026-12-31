
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

// BƯỚC 1: TẠO COMPONENT HEADER
const Header = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>HEADER</Text>
      <Text style={styles.headerSubText}>
        Chào mừng đến với ứng dụng React Native
      </Text>
    </View>
  );
};

// BƯỚC 2: TẠO COMPONENT MAIN
const Main = () => {
  return (
    <View style={styles.main}>
      <Text style={styles.mainTitle}>MAIN</Text>

      <Text style={styles.contentTitle}>
        Nội dung chính
      </Text>

      <Text style={styles.contentText}>
        Đây là phần nội dung chính của ứng dụng.
        Tôi đang thực hành xây dựng giao diện bằng
        React Native và tìm hiểu cách tạo các Component.
      </Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Bài 1: Làm quen React Native
        </Text>
      </View>
    </View>
  );
};

// BƯỚC 3: TẠO COMPONENT FOOTER
const Footer = () => {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>FOOTER</Text>
      <Text style={styles.footerSubText}>
        © 2026 - Bai01_TH01
      </Text>
    </View>
  );
};

// BƯỚC 4: TẠO COMPONENT HOME
// Kết hợp Header, Main và Footer
const Home = () => {
  return (
    <View style={styles.container}>
      <Header />
      <Main />
      <Footer />
    </View>
  );
};

// BƯỚC 5: EXPORT COMPONENT APP
export default function App() {
  return <Home />;
}

// BƯỚC 6: ĐỊNH NGHĨA STYLE
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  header: {
    backgroundColor: '#1E3A8A',
    padding: 25,
    alignItems: 'center',
  },

  headerText: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },

  headerSubText: {
    color: '#DBEAFE',
    fontSize: 14,
    marginTop: 8,
  },

  main: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 25,
  },

  contentTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
  },

  contentText: {
    fontSize: 16,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 25,
  },

  infoBox: {
    backgroundColor: '#DBEAFE',
    padding: 18,
    borderRadius: 12,
    marginTop: 25,
    width: '100%',
    alignItems: 'center',
  },

  infoText: {
    color: '#1E40AF',
    fontWeight: 'bold',
    fontSize: 15,
  },

  footer: {
    backgroundColor: '#1E3A8A',
    padding: 20,
    alignItems: 'center',
  },

  footerText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  footerSubText: {
    color: '#BFDBFE',
    fontSize: 13,
    marginTop: 6,
  },
});
