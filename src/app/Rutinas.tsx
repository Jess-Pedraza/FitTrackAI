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

export default function Rutinas() {

  const router = useRouter();

  const { setSelectedRoutine } =
    useContext(WorkoutContext);

  const selectRoutine = (routine: any) => {

    setSelectedRoutine(routine);

    router.push('/Entrenar' as any);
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
          📋 Rutinas
        </Text>

        {/* PRINCIPIANTE */}

        <TouchableOpacity
          style={styles.card}
          onPress={() =>
            selectRoutine({
              name: 'Principiante',
              exercise: 'Sentadilla',
              series: '3',
              reps: '12',
              weight: '20',
              exercises: [
                'Sentadilla',
                'Flexiones',
                'Abdominales',
                'Plancha',
              ],
            })
          }
        >

          <Text style={styles.cardTitle}>
            Principiante
          </Text>

          <Text style={styles.cardText}>
            4 ejercicios • 30 min
          </Text>

          <Text style={styles.exercise}>
            • Sentadilla
          </Text>

          <Text style={styles.exercise}>
            • Flexiones
          </Text>

          <Text style={styles.exercise}>
            • Abdominales
          </Text>

          <Text style={styles.exercise}>
            • Plancha
          </Text>

        </TouchableOpacity>

        {/* FUERZA */}

        <TouchableOpacity
          style={styles.card}
          onPress={() =>
            selectRoutine({
              name: 'Fuerza',
              exercise: 'Press banca',
              series: '5',
              reps: '5',
              weight: '60',
              exercises: [
                'Press banca',
                'Peso muerto',
                'Dominadas',
                'Curl bíceps',
              ],
            })
          }
        >

          <Text style={styles.cardTitle}>
            Fuerza
          </Text>

          <Text style={styles.cardText}>
            4 ejercicios • 45 min
          </Text>

          <Text style={styles.exercise}>
            • Press banca
          </Text>

          <Text style={styles.exercise}>
            • Peso muerto
          </Text>

          <Text style={styles.exercise}>
            • Dominadas
          </Text>

          <Text style={styles.exercise}>
            • Curl bíceps
          </Text>

        </TouchableOpacity>

        {/* CARDIO */}

        <TouchableOpacity
          style={styles.card}
          onPress={() =>
            selectRoutine({
              name: 'Cardio',
              exercise: 'Burpees',
              series: '4',
              reps: '20',
              weight: '0',
              exercises: [
                'Burpees',
                'Jumping Jacks',
                'Mountain Climbers',
                'High Knees',
              ],
            })
          }
        >

          <Text style={styles.cardTitle}>
            Cardio
          </Text>

          <Text style={styles.cardText}>
            4 ejercicios • 25 min
          </Text>

          <Text style={styles.exercise}>
            • Burpees
          </Text>

          <Text style={styles.exercise}>
            • Jumping Jacks
          </Text>

          <Text style={styles.exercise}>
            • Mountain Climbers
          </Text>

          <Text style={styles.exercise}>
            • High Knees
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

  back: {
    color: '#7CFF8A',
    fontSize: 18,
    marginTop: 40,
    marginBottom: 20,
    fontWeight: 'bold',
  },

  title: {
    color: '#7CFF8A',
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#1c1c1c',
    padding: 25,
    borderRadius: 20,
    marginBottom: 20,
  },

  cardTitle: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
  },

  cardText: {
    color: '#7CFF8A',
    marginTop: 8,
    marginBottom: 15,
    fontSize: 17,
  },

  exercise: {
    color: '#ccc',
    fontSize: 16,
    marginBottom: 8,
  },

});

