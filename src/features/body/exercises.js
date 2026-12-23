// Funciones puras del catálogo: junta los datos de cada ejercicio y los filtra.
import { workoutDays } from '../workout/data/workout.js';
import { CATALOG, GROUPS } from './data/catalog.js';
import { EXERCISE_MUSCLES, MUSCLES } from './data/muscles.js';
import { STEPS } from './data/steps.js';

const inRoutine = {};
for (const day of workoutDays) {
  for (const exercise of day.exercises) {
    inRoutine[exercise.id] = { name: exercise.name, days: [day.name] };
    if (exercise.alternative) inRoutine[exercise.alternative.id] = { name: exercise.alternative.name, days: [day.name], isAlternative: true };
  }
}

export const EXERCISES = CATALOG.map(exercise => ({
  ...exercise,
  ...EXERCISE_MUSCLES[exercise.id],
  name: exercise.name ?? inRoutine[exercise.id].name,
  media: Boolean(exercise.source),
  steps: STEPS[exercise.id],
  routine: inRoutine[exercise.id],
}));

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

// Ejercicios por secciones, y en cada una de más a menos recomendado:
// [{ title, exercises }]. Con un solo músculo, al final van los que lo trabajan
// como secundario; con varios, cada ejercicio sale una vez, en su primer músculo.
export function findExercises({ area = '', equipment = '', query = '' }) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const matches = EXERCISES.filter(exercise => {
    if (equipment && exercise.equipment !== equipment) return false;
    const text = normalize([exercise.name, ...exercise.primary.map(id => MUSCLES[id])].join(' '));
    return words.every(word => text.includes(word));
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
