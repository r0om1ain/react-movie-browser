import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MovieCard({ movie }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{movie.title}</Text>
      <Text>📅 Année: {movie.year}</Text>
      <Text>⭐ Note: {movie.rating}/10</Text>
      <Text>🎥 Réalisateur: {movie.director}</Text>
      <Text>📝 {movie.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    backgroundColor: '#fff',
    margin: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
