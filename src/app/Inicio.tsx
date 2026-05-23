import React, { useContext } from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';

import { WorkoutContext } from '../context/WorkoutContext';

export default function Inicio() {

  const router = useRouter();

  const { workouts } = useContext(WorkoutContext);

  const lastWorkout =
    workouts.length > 0 ? workouts[0] : null;

  return (

    <ScrollView style={styles.container}>

      <View style={styles.content}>

        <Text style={styles.logo}>
          💪 FitTrackAI
        </Text>

        <Text style={styles.subtitle}>
         BIENVENIDO: ¿Qué entrenaremos hoy?
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/Entrenar' as any)}
        >
          <Text style={styles.buttonText}>
            🔥 Entrenamiento rápido
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/Descanso' as any)}
        >
          <Text style={styles.buttonText}>
            ⏱️ Temporizador de descanso
          </Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>
          Último entrenamiento
        </Text>

        {lastWorkout ? (

          <View style={styles.lastCard}>

            <Text style={styles.lastExercise}>
              {lastWorkout.exercise}
            </Text>

            <Text style={styles.lastInfo}>
              {lastWorkout.series}x{lastWorkout.reps}
              {' • '}
              {lastWorkout.weight}kg
            </Text>

            <Text style={styles.lastDate}>
              {lastWorkout.date}
            </Text>

          </View>

        ) : (

          <View style={styles.lastCard}>
            <Text style={styles.empty}>
              No hay entrenamientos aún
            </Text>
          </View>

        )}

        <Text style={styles.sectionTitle}>
          Rutinas recomendadas
        </Text>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push('/Rutinas' as any)}
        >
          <Text style={styles.cardTitle}>
            Principiante
          </Text>

          <Text style={styles.cardText}>
            3 ejercicios • 30 min
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push('/Rutinas' as any)}
        >
          <Text style={styles.cardTitle}>
            Fuerza
          </Text>

          <Text style={styles.cardText}>
            5 ejercicios • 45 min
          </Text>
        </TouchableOpacity>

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

  logo: {
    color: '#7CFF8A',
    fontSize: 40,
    fontWeight: 'bold',
    marginTop: 40,
  },

  subtitle: {
    color: '#aaa',
    fontSize: 22,
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#ff5c7a',
    padding: 22,
    borderRadius: 18,
    marginBottom: 18,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },

  sectionTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 20,
  },

  lastCard: {
    backgroundColor: '#1c1c1c',
    padding: 25,
    borderRadius: 20,
    marginBottom: 25,
  },

  lastExercise: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },

  lastInfo: {
    color: '#ff8fa3',
    marginTop: 10,
    fontSize: 18,
  },

  lastDate: {
    color: '#888',
    marginTop: 8,
  },

  empty: {
    color: '#888',
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#1c1c1c',
    padding: 25,
    borderRadius: 20,
    marginBottom: 18,
  },

  cardTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },

  cardText: {
    color: '#7CFF8A',
    marginTop: 10,
    fontSize: 18,
  },

});
