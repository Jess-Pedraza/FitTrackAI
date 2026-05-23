import React, { createContext, useState } from 'react';

export const WorkoutContext = createContext<any>(null);

export function WorkoutProvider({ children }: any) {

  const [workouts, setWorkouts] = useState<any[]>([]);

  const [selectedRoutine, setSelectedRoutine] = useState<any>(null);

  const addWorkout = (workout: any) => {
    setWorkouts((prev) => [workout, ...prev]);
  };

  return (
    <WorkoutContext.Provider
      value={{
        workouts,
        addWorkout,
        selectedRoutine,
        setSelectedRoutine,
      }}
    >
      {children}
    </WorkoutContext.Provider>
  );
}