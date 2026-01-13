import React, { useState } from 'react';
import { View, ScrollView, Button, Alert, StyleSheet } from 'react-native';
import MovieCard from '../components/MovieCard';
import MovieForm from '../components/MovieForm';

export default function MovieDetailScreen({ route, navigation, deleteMovie, updateMovie }) {
  const { movie } = route.params;
  const [editing, setEditing] = useState(false);

  const handleDelete = () => {
    Alert.alert('Supprimer', 'Êtes-vous sûr ?', [
      { text: 'Non' },
      { text: 'Oui', onPress: () => { deleteMovie(movie.id); navigation.goBack(); } },
    ]);
  };

  if (editing) {
    return (
      <ScrollView style={styles.container}>
        <MovieForm
          initialMovie={movie}
          onSave={(updatedMovie) => {
            updateMovie(movie.id, updatedMovie);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <MovieCard movie={movie} />
      <View style={styles.buttons}>
        <Button title="Modifier" onPress={() => setEditing(true)} />
      </View>
      <View style={styles.buttons}>
        <Button title="Supprimer" onPress={handleDelete} color="red" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  buttons: {
    margin: 10,
  },
});
