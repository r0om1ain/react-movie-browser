import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function MovieForm({ initialMovie, onSave, onCancel }) {
  const [title, setTitle] = useState(initialMovie?.title.toString() || '');
  const [year, setYear] = useState(initialMovie?.year?.toString() || '');
  const [rating, setRating] = useState(initialMovie?.rating?.toString() || '');
  const [director, setDirector] = useState(initialMovie?.director || '');
  const [description, setDescription] = useState(initialMovie?.description || '');
  const [inputValue, setInputValue] = useState('');

  const handleSave = () => {
    onSave({ title, year, rating, director, description });
  };

  const handleChange = (text) => {
    const numericValue = text.replace(/[^0-9.]/g, "");
    setInputValue(numericValue);
  };

  function handleTitleChange(txt) {
    setTitle(txt);
  }

  function handleYearChange(txt) {
    const onlyNumbers = txt.replace(/[^0-9]/g, "");
    setYear(onlyNumbers);
  }

  function handleRatingChange(txt) {
    const onlyNumbers = txt.replace(/[^0-9.]/g, "");
    const num = parseFloat(onlyNumbers);
    if (onlyNumbers === '' || (num >= 0 && num <= 10)) {
      setRating(onlyNumbers);
    }
  }

  function handleDirectorChange(txt) {
    setDirector(txt);
  }

  function handleDescriptionChange(txt) {
    setDescription(txt);
  }

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="🎬 Titre"
        value={title}
        onChangeText={handleTitleChange}
      />
      <TextInput
        style={styles.input}
        placeholder="📅 Année"
        value={year}
        onChangeText={handleYearChange}
      />
      <TextInput
        style={styles.input}
        placeholder="⭐ Note"
        value={rating}
        onChangeText={handleRatingChange}
      />
      <TextInput
        style={styles.input}
        placeholder="🎥 Réalisateur"
        value={director}
        onChangeText={handleDirectorChange}
      />
      <TextInput
        style={styles.input}
        placeholder="📝 Description"
        value={description}
        onChangeText={handleDescriptionChange}
        multiline
      />
      <View style={styles.buttons}>
        <Button title="Enregistrer" onPress={handleSave} />
      </View>
      <View style={styles.buttons}>
        <Button title="Annuler" onPress={onCancel} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginBottom: 10,
    fontSize: 14,
  },
  buttons: {
    marginBottom: 10,
  },
});
