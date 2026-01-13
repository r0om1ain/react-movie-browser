import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function MovieItem({ movie, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.item}>
      <Text style={styles.title}>{movie.title}</Text>
      <Text>⭐ {movie.rating}/10</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
});
