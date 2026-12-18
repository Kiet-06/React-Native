import React from 'react';
import { Text, View, FlatList, StyleSheet } from 'react-native';
import DeckCard from '../components/DeckCard';
import { DECKS } from '../data/decks';

const C = {
  ink: '#1B2F7A',
  inkSoft: '#5A6BA8',
  red: '#D62F2F',
};
const F = {
  hand: 'PatrickHand_400Regular',
  ui: 'BeVietnamPro_400Regular',
};

const THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

export default function DeckSelectScreen({ onSelect }) {
  const d = new Date();

  const header = (
    <View style={styles.header}>
      <Text style={styles.meta}>Họ và tên: Nguyễn Anh Kiệt</Text>
      <Text style={styles.meta}>Lớp: CĐ-CNTT18B</Text>
      <Text style={styles.date}>{THU[d.getDay()]}, ngày {d.getDate()} tháng {d.getMonth() + 1}</Text>
      <Text style={styles.title}>Hôm nay học bộ nào?</Text>
    </View>
  );

  return (
    <FlatList
      data={DECKS}
      keyExtractor={(x) => x.id}
      ListHeaderComponent={header}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => <DeckCard deck={item} onPress={() => onSelect(item)} />}
    />
  );
}

const styles = StyleSheet.create({
  list: { paddingLeft: 48, paddingRight: 20, paddingTop: 8, paddingBottom: 40 },
  header: { marginBottom: 26 },
  meta: { alignSelf: 'flex-start', fontFamily: F.ui, fontSize: 13, color: C.inkSoft, borderBottomWidth: 1, borderStyle: 'dotted', borderColor: C.inkSoft, marginBottom: 6 },
  date: { fontFamily: F.hand, fontSize: 20, color: C.red, marginTop: 10 },
  title: { fontFamily: F.hand, fontSize: 44, color: C.ink, lineHeight: 50 },
});