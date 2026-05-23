import React, { useEffect, useState } from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';

export default function Descanso() {

  const router = useRouter();

  const [seconds, setSeconds] = useState(30);
  const [active, setActive] = useState(false);
  const [customTime, setCustomTime] = useState('');

  useEffect(() => {

    let interval: any = null;

    if (active && seconds > 0) {

      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);

    }

    return () => clearInterval(interval);

  }, [active, seconds]);

  const formatTime = () => {

    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(mins).padStart(2, '0')}:${String(
      secs
    ).padStart(2, '0')}`;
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

        <Text style={styles.timer}>
          {formatTime()}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setActive(!active)}
        >
          <Text style={styles.buttonText}>
            {active ? 'Pausar' : 'Iniciar'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => {
            setActive(false);
            setSeconds(30);
            setCustomTime('');
          }}
        >
          <Text style={styles.buttonText}>
            Reiniciar
          </Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>
          Tiempos rápidos
        </Text>

        <View style={styles.quickContainer}>

          <TouchableOpacity
            style={styles.quickButton}
            onPress={() => setSeconds(30)}
          >
            <Text style={styles.quickText}>
              30s
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickButton}
            onPress={() => setSeconds(60)}
          >
            <Text style={styles.quickText}>
              60s
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickButton}
            onPress={() => setSeconds(90)}
          >
            <Text style={styles.quickText}>
              90s
            </Text>
          </TouchableOpacity>

        </View>

        <Text style={styles.sectionTitle}>
          Tiempo personalizado
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Segundos"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={customTime}
          onChangeText={(text) => {

            setCustomTime(text);

            if (text !== '') {
              setSeconds(Number(text));
            }

          }}
        />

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

  timer: {
    color: 'white',
    fontSize: 85,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 35,
  },

  button: {
    backgroundColor: '#ff5c7a',
    padding: 22,
    borderRadius: 18,
    marginBottom: 15,
    alignItems: 'center',
  },

  resetButton: {
    backgroundColor: '#4f5d75',
    padding: 22,
    borderRadius: 18,
    marginBottom: 30,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },

  sectionTitle: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 18,
    marginTop: 15,
  },

  quickContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },

  quickButton: {
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 15,
    width: '30%',
    alignItems: 'center',
  },

  quickText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },

  input: {
    backgroundColor: '#1c1c1c',
    color: 'white',
    padding: 18,
    borderRadius: 15,
    fontSize: 18,
  },

});
