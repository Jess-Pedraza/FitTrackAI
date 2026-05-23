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

export default function Historial() {

  const router = useRouter();

  const { workouts } = useContext(WorkoutContext);

  return (

    <ScrollView style={styles.container}>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>
          ← Regresar
        </Text>
      </TouchableOpacity>

      <Text style={styles.title}>
        📈 Historial
      </Text>

      {workouts.length === 0 ? (

        <Text style={styles.empty}>
          No hay entrenamientos aún
        </Text>

      ) : (

        workouts.map((item: any, index: number) => (

          <View style={styles.card} key={index}>

            <Text style={styles.exercise}>
              {item.exercise}
            </Text>

            <Text style={styles.info}>
              {item.series}x{item.reps} • {item.weight}kg
            </Text>

            <Text style={styles.date}>
              {item.date}
            </Text>

          </View>

        ))
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0d0d0d',
    padding: 20,
  },

  back: {
    color: '#7CFF8A',
    fontSize: 18,
    marginBottom: 20,
    fontWeight: 'bold',
  },

  title: {
    color: '#00ff99',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },

  empty: {
    color: '#999',
    textAlign: 'center',
    marginTop: 50,
  },

  card: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },

  exercise: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  info: {
    color: '#ff4d6d',
    marginTop: 5,
  },

  date: {
    color: '#999',
    marginTop: 5,
  },

});
