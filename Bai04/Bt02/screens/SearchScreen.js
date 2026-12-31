
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import NoteCard from '../components/NoteCard';

export default function SearchScreen({ notes, onEdit, onDelete }) {
  const [keyword, setKeyword] = useState('');

  const results = notes.filter(note =>
    note.title.toLowerCase().includes(keyword.toLowerCase()) ||
    note.content.toLowerCase().includes(keyword.toLowerCase()) ||
    note.category.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tìm kiếm</Text>
      <Text style={styles.subtitle}>Tìm lại những ý tưởng của bạn.</Text>

      <View style={styles.search}>
        <Ionicons name="search-outline" size={20} color="#91A0AD" />
        <TextInput
          style={styles.input}
          placeholder="Nhập nội dung cần tìm..."
          placeholderTextColor="#71808D"
          value={keyword}
          onChangeText={setKeyword}
        />
      </View>

      <Text style={styles.result}>
        {results.length} kết quả tìm thấy
      </Text>

      <FlatList
        data={results}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Không tìm thấy ghi chú.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101820',
    padding: 20,
  },
  title: {
    color: '#F5F0E8',
    fontSize: 29,
    fontWeight: 'bold',
    marginTop: 10,
  },
  subtitle: {
    color: '#91A0AD',
    marginTop: 7,
    marginBottom: 25,
  },
  search: {
    backgroundColor: '#1B2835',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  input: {
    color: '#F5F0E8',
    padding: 15,
    flex: 1,
  },
  result: {
    color: '#E9A66B',
    fontSize: 12,
    marginBottom: 15,
  },
  empty: {
    color: '#91A0AD',
    textAlign: 'center',
    marginTop: 30,
  },
});
