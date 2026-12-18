import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import TravelHeader from '../components/TravelHeader';
import ProfileInfo from '../components/ProfileInfo';
import { useFavorites } from '../context/FavoritesContext';

export default function ProfileScreen({ navigation }) {
  const { favoriteIds } = useFavorites();
  return (
    <View style={styles.container}>
      <TravelHeader
        title="Thông tin cá nhân"
        subtitle="Tài khoản của bạn"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />
      <ScrollView>
        <ProfileInfo
          name="Nguyễn Anh Kiệt"
          role="Sinh viên"
          email="nguyenanhkiet130406@gmail.com"
          stats={[
            { label: 'Yêu thích', value: favoriteIds.length },
            { label: 'Chuyến đi', value: 5 },
            { label: 'Đánh giá', value: 12 },
          ]}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#F1F5F9' } });