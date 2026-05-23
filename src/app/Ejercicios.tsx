import React from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';

export default function Ejercicios() {

  const router = useRouter();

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
          🏋️ Biblioteca de Ejercicios
        </Text>

        {/* PECHO */}

        <Text style={styles.categoryTitle}>
          🔴 Pecho
        </Text>

        <View style={styles.redCard}>

          <Text style={styles.exercise}>
            Press de banca
          </Text>

          <Text style={styles.description}>
            Fortalece pecho, hombros y tríceps.
          </Text>

        </View>

        <View style={styles.redCard}>

          <Text style={styles.exercise}>
            Flexiones
          </Text>

          <Text style={styles.description}>
            Mejora fuerza del pecho y resistencia.
          </Text>

        </View>

        {/* ESPALDA */}

        <Text style={styles.categoryTitle}>
          🔵 Espalda
        </Text>

        <View style={styles.blueCard}>

          <Text style={styles.exercise}>
            Dominadas
          </Text>

          <Text style={styles.description}>
            Trabaja espalda y bíceps.
          </Text>

        </View>

        <View style={styles.blueCard}>

          <Text style={styles.exercise}>
            Remo con barra
          </Text>

          <Text style={styles.description}>
            Desarrolla grosor y fuerza en espalda.
          </Text>

        </View>

        {/* PIERNA */}

        <Text style={styles.categoryTitle}>
          🟢 Pierna
        </Text>

        <View style={styles.greenCard}>

          <Text style={styles.exercise}>
            Sentadilla
          </Text>

          <Text style={styles.description}>
            Mejora fuerza y estabilidad de piernas.
          </Text>

        </View>

        <View style={styles.greenCard}>

          <Text style={styles.exercise}>
            Peso muerto
          </Text>

          <Text style={styles.description}>
            Fortalece piernas y zona lumbar.
          </Text>

        </View>

        {/* HOMBRO */}

        <Text style={styles.categoryTitle}>
          🟣 Hombro
        </Text>

        <View style={styles.purpleCard}>

          <Text style={styles.exercise}>
            Press militar
          </Text>

          <Text style={styles.description}>
            Fortalece hombros y tríceps.
          </Text>

        </View>

        {/* CARDIO */}

        <Text style={styles.categoryTitle}>
          🟠 Cardio
        </Text>

        <View style={styles.orangeCard}>

          <Text style={styles.exercise}>
            Burpees
          </Text>

          <Text style={styles.description}>
            Ejercicio explosivo para resistencia.
          </Text>

        </View>

        <View style={styles.orangeCard}>

          <Text style={styles.exercise}>
            Jumping Jacks
          </Text>

          <Text style={styles.description}>
            Mejora condición física y coordinación.
          </Text>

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
    color: '#7CFF8A',
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  categoryTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 15,
  },

  redCard: {
    backgroundColor: '#40161d',
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
  },

  blueCard: {
    backgroundColor: '#162540',
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
  },

  greenCard: {
    backgroundColor: '#16381f',
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
  },

  purpleCard: {
    backgroundColor: '#32204a',
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
  },

  orangeCard: {
    backgroundColor: '#4a2d16',
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
  },

  exercise: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  description: {
    color: '#ddd',
    fontSize: 16,
    lineHeight: 22,
  },

});