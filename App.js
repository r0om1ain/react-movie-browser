import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MovieListScreen from './screens/MovieListScreen';
import MovieDetailScreen from './screens/MovieDetailScreen';
import AddMovieScreen from './screens/AddMovieScreen';

const Stack = createNativeStackNavigator();

const INITIAL_MOVIES = [
  {
    id: '1',
    title: '🎬 The Shawshank Redemption',
    year: 1994,
    rating: 9.3,
    director: 'Frank Darabont',
    description: "Un drame sur l'amitié et l'espoir en prison.",
  },
  {
    id: '2',
    title: '🌀 Inception',
    year: 2010,
    rating: 8.8,
    director: 'Christopher Nolan',
    description: "Un espion qui vole les secrets du subconscient.",
  },
  {
    id: '3',
    title: '🦇 The Dark Knight',
    year: 2008,
    rating: 9.0,
    director: 'Christopher Nolan',
    description: 'Batman affronte le Joker dans Gotham.',
  },
  {
    id: '4',
    title: '🏃 Forrest Gump',
    year: 1994,
    rating: 8.8,
    director: 'Robert Zemeckis',
    description: "La vie extraordinaire d'un homme simple.",
  },
  {
    id: '5',
    title: '🚀 Interstellar',
    year: 2014,
    rating: 8.6,
    director: 'Christopher Nolan',
    description: 'Des astronautes voyagent par un trou de ver.',
  },
];

export default function App() {
  const [movies, setMovies] = useState(INITIAL_MOVIES);

  const addMovie = (movie) => {
    setMovies([...movies, { ...movie, id: Date.now().toString() }]);
  };

  const deleteMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  const updateMovie = (id, updatedMovie) => {
    setMovies(movies.map((movie) => (movie.id === id ? { ...movie, ...updatedMovie } : movie)));
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#4a90e2',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="MovieList"
          options={{ title: '🎬 Films' }}
        >
          {(props) => <MovieListScreen {...props} movies={movies} />}
        </Stack.Screen>

        <Stack.Screen
          name="MovieDetail"
          options={{ title: 'Détails du film' }}
        >
          {(props) => <MovieDetailScreen {...props} deleteMovie={deleteMovie} updateMovie={updateMovie} movies={movies} />}
        </Stack.Screen>

        <Stack.Screen
          name="AddMovie"
          options={{ title: 'Ajouter un film' }}
        >
          {(props) => <AddMovieScreen {...props} addMovie={addMovie} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
