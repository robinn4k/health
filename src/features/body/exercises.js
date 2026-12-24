// Funciones puras del catálogo: junta los datos de cada ejercicio y los filtra.
import { workoutDays } from '../workout/data/workout.js';
import { ALIASES } from './data/aliases.js';
import { CATALOG, GROUPS } from './data/catalog.js';
import { EXERCISE_MUSCLES, MUSCLES } from './data/muscles.js';
import { STEPS } from './data/steps.js';

// Los de la rutina original toman de ella el nombre.
const routineNames = Object.fromEntries(
  workoutDays.flatMap(day => day.exercises).flatMap(e => (e.alternative ? [e, e.alternative] : [e])).map(e => [e.id, e.name])
);

export const EXERCISES = CATALOG.map(exercise => ({
  ...exercise,
  ...EXERCISE_MUSCLES[exercise.id],
  name: exercise.name ?? routineNames[exercise.id],
  media: Boolean(exercise.source),
  steps: exercise.steps ?? STEPS[exercise.id],
}));

const byId = new Map(EXERCISES.map(exercise => [exercise.id, exercise]));
export const getExercise = (id) => byId.get(id);

const GROUP_PREFIX = 'grupo:';
export const groupArea = (id) => `${GROUP_PREFIX}${id}`;

// Una zona es un músculo ('biceps'), un grupo ('grupo:brazo') o todo ('').
export function getAreaMuscles(area) {
  if (!area) return Object.values(GROUPS).flatMap(group => group.muscles);
  return area.startsWith(GROUP_PREFIX) ? GROUPS[area.slice(GROUP_PREFIX.length)].muscles : [area];
}

export function getAreaName(area) {
  return area.startsWith(GROUP_PREFIX) ? GROUPS[area.slice(GROUP_PREFIX.length)].name : MUSCLES[area];
}

const normalize = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const byLevel = (a, b) => b.level - a.level;

// Lo que mira el buscador: nombre, otros nombres y músculos principales.
const searchText = new Map(EXERCISES.map(({ id, name, primary }) => (
  [id, normalize([name, ...(ALIASES[id] ?? []), ...primary.map(m => MUSCLES[m])].join(' '))]
)));

// Ejercicios por secciones, y en cada una de más a menos recomendado:
// [{ title, exercises }]. Con un solo músculo, al final van los que lo trabajan
// como secundario; con varios, cada ejercicio sale una vez, en su primer músculo.
export function findExercises({ area = '', equipment = '', query = '' }) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const matches = EXERCISES.filter(exercise => {
    if (equipment && exercise.equipment !== equipment) return false;
    return words.every(word => searchText.get(exercise.id).includes(word));
  }).sort(byLevel);

  const muscles = getAreaMuscles(area);
  const sections = muscles.map(muscle => ({
    title: MUSCLES[muscle],
    exercises: matches.filter(({ primary }) => primary.find(id => muscles.includes(id)) === muscle),
  }));
  if (area === muscles[0]) {
    sections.push({ title: 'También lo trabajan', exercises: matches.filter(({ secondary }) => secondary.includes(area)) });
  }
  return sections.filter(section => section.exercises.length > 0);
}

// Colores del cuerpo para un ejercicio: el principal, el máximo; el que ayuda, uno suave.
export function getExerciseLevels({ primary, secondary }) {
  return {
    ...Object.fromEntries(secondary.map(id => [id, 1])),
    ...Object.fromEntries(primary.map(id => [id, 3])),
  };
}

const BACK_MUSCLES = ['hombro-posterior', 'triceps', 'trapecio', 'dorsal', 'espalda-media', 'lumbar', 'gluteo', 'femoral', 'gemelo'];

// ¿Se ve mejor por detrás?
export const isOnBack = (muscle) => BACK_MUSCLES.includes(muscle);
