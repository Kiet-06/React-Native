
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Header from '../components/Header';
import StatsCard from '../components/StatsCard';
import CategoryList from '../components/CategoryList';
import NoteCard from '../components/NoteCard';

export default function HomeScreen({
  notes,
  category,
  setCategory,
  onAdd,
  onEdit,
  onDelete,
}) {
  const filtered = category === 'Tất cả'
    ? notes
    : notes.filter(n => n.category === category);

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={filtered}
      keyExtractor={item => item.id}
      ListHeaderComponent={
        <View>
          <Header />
          <StatsCard notes={notes} />
          <CategoryList
            selected={category}
            onSelect={setCategory}
          />

          <View style={styles.section}>
            <Text style={styles.heading}>GHI CHÚ GẦN ĐÂY</Text>
            <TouchableOpacity style={styles.add} onPress={onAdd}>
              <Ionicons name="add" size={19} color="#101820" />
              <Text style={styles.addText}>Tạo mới</Text>
            </TouchableOpacity>
          </View>
        </View>
      }
      renderItem={({ item }) => (
        <NoteCard
          note={item}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
      ListEmptyComponent={
        <Text style={styles.empty}>Chưa có ghi chú trong danh mục này.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101820',
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  heading: {
    color: '#F5F0E8',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  add: {
    backgroundColor: '#E9A66B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9,
  },
  addText: {
    color: '#101820',
    fontSize: 11,
    fontWeight: 'bold',
  },
  empty: {
    color: '#91A0AD',
    textAlign: 'center',
    marginTop: 35,
  },
});
