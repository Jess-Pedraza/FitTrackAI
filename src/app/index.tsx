import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Descanso from './Descanso';
import Ejercicios from './Ejercicios';
import Entrenar from './Entrenar';
import Historial from './Historial';
import Inicio from './Inicio';
import Progreso from './Progreso';
import Rutinas from './Rutinas';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          backgroundColor: '#111',
          borderTopColor: '#222',
          height: 60,
        },

        tabBarActiveTintColor: '#00ff99',
        tabBarInactiveTintColor: '#888',
      }}
    >
      <Tab.Screen name="Inicio" component={Inicio} />
      <Tab.Screen name="Entrenar" component={Entrenar} />
      <Tab.Screen name="Descanso" component={Descanso} />
      <Tab.Screen name="Rutinas" component={Rutinas} />
      <Tab.Screen name="Ejercicios" component={Ejercicios} />
      <Tab.Screen name="Historial" component={Historial} />
      <Tab.Screen name="Progreso" component={Progreso} />
    </Tab.Navigator>
  );
}