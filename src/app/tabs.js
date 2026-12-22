import BodyTab from '../features/body/BodyTab';
import NutritionTab from '../features/nutrition/NutritionTab';
import TodayTab from '../features/today/TodayTab';
import WorkoutTab from '../features/workout/WorkoutTab';
import { BodyIcon, FoodIcon, TodayIcon, WorkoutIcon } from '../shared/ui/icons';

// Para añadir una pestaña basta con añadirla aquí. Cada pantalla recibe
// { daily, workout, notes, settings, goTo }.
export const tabs = [
  { id: 'today', label: 'Hoy', Icon: TodayIcon, Screen: TodayTab },
  { id: 'workout', label: 'Entreno', Icon: WorkoutIcon, Screen: WorkoutTab },
  { id: 'nutrition', label: 'Comida', Icon: FoodIcon, Screen: NutritionTab },
  { id: 'body', label: 'Cuerpo', Icon: BodyIcon, Screen: BodyTab },
];
