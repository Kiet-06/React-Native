import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ServiceCard from '../components/ServiceCard';
import { SERVICES } from '../data/services';

export default function HomeScreen({ navigation }) {
  // Banner + tiêu đề, đặt ở đầu danh sách
  const renderHeader = () => (
    <View>
      <View style={styles.banner}>
        <View style={styles.bannerCircle} />
        <View style={styles.bannerText}>
          <Text style={styles.bannerTitle}>Thư giãn trọn vẹn</Text>
          <Text style={styles.bannerSub}>Đặt lịch spa chỉ trong 1 phút</Text>
        </View>
        <Text style={styles.bannerEmoji}>🌸</Text>
      </View>
      <Text style={styles.sectionTitle}>Dịch vụ spa nổi bật</Text>
    </View>
  );

  return (
    <FlatList
      style={styles.container}
      data={SERVICES}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={renderHeader}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <ServiceCard
          service={item}
          // Truyền tham số service sang màn hình chi tiết
          onPress={() => navigation.navigate('ServiceDetail', { service: item })}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  list: { padding: 16 },
  banner: {
    height: 170,
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: '#0F766E',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    overflow: 'hidden',
  },
  bannerCircle: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#14B8A6',
    opacity: 0.4,
    right: -60,
    top: -60,
  },
  bannerText: { flex: 1 },
  bannerTitle: { color: '#FFFFFF', fontSize: 26, fontWeight: 'bold' },
  bannerSub: { color: '#CCFBF1', fontSize: 15, marginTop: 6 },
  bannerEmoji: { fontSize: 72 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827', marginBottom: 12 },
});