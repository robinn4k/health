import BodyTab from '../features/body/BodyTab';
import ProgressTab from '../features/progress/ProgressTab';
import RoutineTab from '../features/routine/RoutineTab';
import TodayTab from '../features/today/TodayTab';
import WorkoutTab from '../features/workout/WorkoutTab';
import { BodyIcon, TodayIcon, WorkoutIcon } from '../shared/ui/icons';

// Para añadir una pestaña basta con añadirla aquí. Cada pantalla recibe
// { daily, workout, routine, notes, settings, initialView, goTo }.
// `parent`: se abre desde esa pestaña y no sale en la barra de abajo. `isWide`:
// usa todo el ancho en el ordenador.
export const tabs = [
  { id: 'today', label: 'Hoy', Icon: TodayIcon, Screen: TodayTab },
  { id: 'workout', label: 'Entreno', Icon: WorkoutIcon, Screen: WorkoutTab },
  { id: 'body', label: 'Cuerpo', Icon: BodyIcon, Screen: BodyTab },
  { id: 'progress', parent: 'today', Screen: ProgressTab },
  { id: 'routine', parent: 'workout', isWide: true, Screen: RoutineTab },
];
