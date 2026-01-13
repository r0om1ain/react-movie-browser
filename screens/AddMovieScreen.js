import React from 'react';
import { View, StyleSheet } from 'react-native';
import MovieForm from '../components/MovieForm';

export default function AddMovieScreen({ navigation, addMovie }) {
  return (
    <View style={styles.container}>
      <MovieForm
        onSave={(movie) => {
          addMovie(movie);
          navigation.goBack();
        }}
        onCancel={() => navigation.goBack()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
});
