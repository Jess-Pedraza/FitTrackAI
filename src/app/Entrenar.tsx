import React, {
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';

import { WorkoutContext } from '../context/WorkoutContext';

export default function Entrenar() {

  const router = useRouter();

  const {
    addWorkout,
    selectedRoutine,
    setSelectedRoutine,
  } = useContext(WorkoutContext);

  const [exercise, setExercise] = useState('');
  const [series, setSeries] = useState('');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');

  useEffect(() => {

    if (selectedRoutine) {

      setExercise(selectedRoutine.exercise);
      setSeries(selectedRoutine.series);
      setReps(selectedRoutine.reps);
      setWeight(selectedRoutine.weight);

    }

  }, [selectedRoutine]);

  const saveWorkout = () => {

    if (
      !exercise ||
      !series ||
      !reps ||
      !weight
    ) {

      Alert.alert(
        'Completa todos los campos'
      );

      return;
    }

    const newWorkout = {

      exercise,
      series,
      reps,
      weight,
      date: new Date().toLocaleDateString(),

    };

    addWorkout(newWorkout);

    Alert.alert(
      'Entrenamiento guardado'
    );

    setExercise('');
    setSeries('');
    setReps('');
    setWeight('');

    // LIMPIAR RUTINA

    setSelectedRoutine(null);
  };

  return (

    <ScrollView style={styles.container}>

      <View style={styles.content}>

        <TouchableOpacity
          onPress={() => router.back()}
        >
          <Text style={styles.back}>
            ← Regresar
          </Text>
        </TouchableOpacity>

        <Text style={styles.title}>
          🏋️ Entrenar
        </Text>

        {selectedRoutine && (

          <View style={styles.routineCard}>

            <Text style={styles.routineTitle}>
              Rutina seleccionada:
            </Text>

            <Text style={styles.routineName}>
              {selectedRoutine.name}
            </Text>

            <View style={styles.routineExercises}>

              {selectedRoutine.exercises?.map(
                (
                  item: string,
                  index: number
                ) => (

                  <Text
                    key={index}
                    style={
                      styles.routineExercise
                    }
                  >
                    • {item}
                  </Text>

                )
              )}

            </View>

          </View>

        )}

        <View style={styles.card}>

          <TextInput
            placeholder="Ejercicio"
            placeholderTextColor="#999"
            style={styles.input}
            value={exercise}
            onChangeText={setExercise}
          />

          <TextInput
            placeholder="Series"
            placeholderTextColor="#999"
            style={styles.input}
            value={series}
            onChangeText={setSeries}
            keyboardType="numeric"
          />

          <TextInput
            placeholder="Repeticiones"
            placeholderTextColor="#999"
            style={styles.input}
            value={reps}
            onChangeText={setReps}
            keyboardType="numeric"
          />

          <TextInput
            placeholder="Peso (kg)"
            placeholderTextColor="#999"
            style={styles.input}
            value={weight}
            onChangeText={setWeight}
            keyboardType="numeric"
          />

          <TouchableOpacity
            style={styles.button}
            onPress={saveWorkout}
          >
            <Text style={styles.buttonText}>
              Guardar Entrenamiento
            </Text>
          </TouchableOpacity>

        </View>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0d0d0d',
  },

  content: {
    padding: 20,
    paddingBottom: 120,
  },

  back: {
    color: '#7CFF8A',
    fontSize: 18,
    marginTop: 40,
    marginBottom: 20,
    fontWeight: 'bold',
  },

  title: {
    color: '#00ff99',
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
  },

  routineCard: {
    backgroundColor: '#1c1c1c',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  routineTitle: {
    color: '#aaa',
    fontSize: 16,
  },

  routineName: {
    color: '#7CFF8A',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
  },

  routineExercises: {
    marginTop: 15,
  },

  routineExercise: {
    color: '#ccc',
    fontSize: 16,
    marginBottom: 6,
  },

  card: {
    backgroundColor: '#1a1a1a',
    padding: 25,
    borderRadius: 20,
  },

  input: {
    backgroundColor: '#2a2a2a',
    color: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#ff4d6d',
    padding: 18,
    borderRadius: 15,
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
  },

});