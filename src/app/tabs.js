import NutritionTab from '../features/nutrition/NutritionTab';
import WorkoutTab from '../features/workout/WorkoutTab';

// Para añadir una pestaña basta con añadirla aquí. Cada pantalla recibe
// { daily, workout, notes }.
export const tabs = [
  { id: 'nutrition', label: 'NUTRICIÓN', icon: '🍽️', Screen: NutritionTab },
  { id: 'workout', label: 'ENTRENO', icon: '🏋️', Screen: WorkoutTab },
];
