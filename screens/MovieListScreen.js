import React from 'react';
import { View, FlatList, Button, StyleSheet } from 'react-native';
import MovieItem from '../components/MovieItem';

export default function MovieListScreen({ navigation, movies }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={movies}
        renderItem={({ item }) => (
          <MovieItem
            movie={item}
            onPress={() => navigation.navigate('MovieDetail', { movie: item })}
          />
        )}
        keyExtractor={item => item.id}
      />
      <View style={styles.buttonContainer}>
        <Button
          title="Ajouter un film"
          onPress={() => navigation.navigate('AddMovie')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  buttonContainer: {
    padding: 10,
  },
});
