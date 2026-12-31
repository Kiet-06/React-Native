
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.category}>
          <Text style={styles.categoryText}>{note.category}</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onEdit(note)}>
            <Ionicons name="create-outline" size={20} color="#E9A66B" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => onDelete(note.id)}>
            <Ionicons name="trash-outline" size={20} color="#E47777" />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.title}>{note.title}</Text>

      <Text style={styles.content} numberOfLines={3}>
        {note.content}
      </Text>

      <View style={styles.bottom}>
        <Ionicons name="time-outline" size={13} color="#91A0AD" />
        <Text style={styles.date}>{note.updatedAt}</Text>
        <Text style={styles.id}>{note.id}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1B2835',
    padding: 18,
    borderRadius: 17,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#30404D',
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },
  category: {
    backgroundColor: '#30404D',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    color: '#E9A66B',
    fontSize: 11,
  },
  actions: {
    flexDirection: 'row',
    gap: 18,
  },
  title: {
    color: '#F5F0E8',
    fontWeight: 'bold',
    fontSize: 17,
    marginBottom: 8,
  },
  content: {
    color: '#AEBAC5',
    fontSize: 13,
    lineHeight: 21,
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    gap: 6,
  },
  date: {
    color: '#91A0AD',
    fontSize: 10,
  },
  id: {
    color: '#91A0AD',
    fontSize: 10,
    marginLeft: 'auto',
  },
});
