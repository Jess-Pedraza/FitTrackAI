import { Stack } from 'expo-router';
import { WorkoutProvider } from '../context/WorkoutContext';

export default function Layout() {
  return (
    <WorkoutProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </WorkoutProvider>
  );
}