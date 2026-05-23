import React, {
  useContext,
  useState,
} from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';

import { WorkoutContext } from '../context/WorkoutContext';

export default function Progreso() {

  const router = useRouter();

  const { workouts } =
    useContext(WorkoutContext);

  const [peso, setPeso] =
    useState('');

  const [cintura, setCintura] =
    useState('');

  const [savedPeso, setSavedPeso] =
    useState('');

  const [
    savedCintura,
    setSavedCintura,
  ] = useState('');

  // TOTAL ENTRENAMIENTOS

  const totalEntrenamientos =
    workouts.length;

  // TOTAL KG

  const totalKg = workouts.reduce(
    (acc: number, item: any) =>
      acc +
      Number(item.weight || 0) *
      Number(item.series || 0) *
      Number(item.reps || 0),
    0
  );

  // RACHA

  const racha =
    totalEntrenamientos > 7
      ? 7
      : totalEntrenamientos;

  // RECORD

  const maxWeight =
    workouts.length > 0
      ? Math.max(
          ...workouts.map((w: any) =>
            Number(w.weight || 0)
          )
        )
      : 0;

  // GUARDAR PROGRESO

  const saveProgress = () => {

    setSavedPeso(peso);

    setSavedCintura(cintura);

    setPeso('');

    setCintura('');
  };

  return (

    <ScrollView style={styles.container}>

      <View style={styles.content}>

        {/* BOTON REGRESAR */}

        <TouchableOpacity
          onPress={() => router.back()}
        >
          <Text style={styles.back}>
            ← Regresar
          </Text>
        </TouchableOpacity>

        {/* TITULO */}

        <Text style={styles.title}>
          🔥 Progreso
        </Text>

        {/* RACHA */}

        <View style={styles.card}>

          <Text style={styles.number}>
            {racha}
          </Text>

          <Text style={styles.label}>
            Días de racha
          </Text>

        </View>

        {/* KG */}

        <View style={styles.card}>

          <Text style={styles.number}>
            {totalKg}
          </Text>

          <Text style={styles.label}>
            Kg levantados
          </Text>

        </View>

        {/* ENTRENAMIENTOS */}

        <View style={styles.card}>

          <Text style={styles.number}>
            {totalEntrenamientos}
          </Text>

          <Text style={styles.label}>
            Entrenamientos
          </Text>

        </View>

        {/* GRAFICA */}

        <Text style={styles.section}>
          Evolución de progreso
        </Text>

        <View style={styles.graphContainer}>

          {/* S1 */}

          <View style={styles.graphColumn}>

            <View
              style={[
                styles.graphBar,
                {
                  height:
                    totalEntrenamientos >= 1
                      ? 60
                      : 25,
                },
              ]}
            />

            <Text style={styles.graphLabel}>
              S1
            </Text>

          </View>

          {/* S2 */}

          <View style={styles.graphColumn}>

            <View
              style={[
                styles.graphBar,
                {
                  height:
                    totalEntrenamientos >= 2
                      ? 90
                      : 25,
                },
              ]}
            />

            <Text style={styles.graphLabel}>
              S2
            </Text>

          </View>

          {/* S3 */}

          <View style={styles.graphColumn}>

            <View
              style={[
                styles.graphBar,
                {
                  height:
                    totalEntrenamientos >= 3
                      ? 120
                      : 25,
                },
              ]}
            />

            <Text style={styles.graphLabel}>
              S3
            </Text>

          </View>

          {/* S4 */}

          <View style={styles.graphColumn}>

            <View
              style={[
                styles.graphBar,
                {
                  height:
                    totalEntrenamientos >= 4
                      ? 150
                      : 25,
                },
              ]}
            />

            <Text style={styles.graphLabel}>
              S4
            </Text>

          </View>

          {/* S5 */}

          <View style={styles.graphColumn}>

            <View
              style={[
                styles.graphBar,
                {
                  height:
                    totalEntrenamientos >= 5
                      ? 180
                      : 25,
                },
              ]}
            />

            <Text style={styles.graphLabel}>
              S5
            </Text>

          </View>

        </View>

        {/* RECORD */}

        <Text style={styles.section}>
          🏆 Record personal
        </Text>

        <View style={styles.recordCard}>

          <Text style={styles.recordText}>
            Máximo peso levantado
          </Text>

          <Text style={styles.recordWeight}>
            {maxWeight} kg
          </Text>

        </View>

        {/* REGISTRAR */}

        <Text style={styles.section}>
          Registrar progreso
        </Text>

        <TextInput
          placeholder="Peso actual (kg)"
          placeholderTextColor="#888"
          value={peso}
          onChangeText={setPeso}
          style={styles.input}
        />

        <TextInput
          placeholder="Medida cintura (cm)"
          placeholderTextColor="#888"
          value={cintura}
          onChangeText={setCintura}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={saveProgress}
        >
          <Text style={styles.buttonText}>
            Guardar progreso
          </Text>
        </TouchableOpacity>

        {/* DATOS GUARDADOS */}

        {(savedPeso || savedCintura) ? (

          <View style={styles.recordCard}>

            <Text style={styles.recordText}>
              Peso actual: {savedPeso} kg
            </Text>

            <Text style={styles.recordText}>
              Cintura: {savedCintura} cm
            </Text>

          </View>

        ) : null}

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
    fontSize: 38,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#1c1c1c',
    padding: 30,
    borderRadius: 20,
    marginBottom: 20,
    alignItems: 'center',
  },

  number: {
    color: '#ff8fa3',
    fontSize: 42,
    fontWeight: 'bold',
  },

  label: {
    color: 'white',
    fontSize: 20,
    marginTop: 10,
  },

  section: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 20,
  },

  graphContainer: {
    backgroundColor: '#1c1c1c',
    borderRadius: 20,
    padding: 20,
    height: 260,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    marginBottom: 20,
  },

  graphColumn: {
    alignItems: 'center',
  },

  graphBar: {
    width: 30,
    backgroundColor: '#ff5c7a',
    borderRadius: 10,
    marginBottom: 10,
  },

  graphLabel: {
    color: 'white',
    fontWeight: 'bold',
  },

  recordCard: {
    backgroundColor: '#1c1c1c',
    padding: 25,
    borderRadius: 20,
    marginBottom: 25,
    alignItems: 'center',
  },

  recordText: {
    color: 'white',
    fontSize: 18,
    marginBottom: 10,
  },

  recordWeight: {
    color: '#7CFF8A',
    fontSize: 36,
    fontWeight: 'bold',
    marginTop: 10,
  },

  input: {
    backgroundColor: '#1c1c1c',
    color: 'white',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    fontSize: 18,
  },

  button: {
    backgroundColor: '#ff5c7a',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

});