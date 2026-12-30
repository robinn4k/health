// Funciones puras de la rutina: leer la guardada y cambiarla.
//
// Sin cambios no se guarda nada y vale la de `workout/data/workout.js`. Al cambiar
// algo se guarda entera, en el formato corto de `shared/storage/routineFormat.js`.
import { workoutDays } from '../workout/data/workout.js';
import { GROUPS } from '../body/data/catalog.js';
import { MUSCLES } from '../body/data/muscles.js';
import { EXERCISES, getExercise } from '../body/exercises.js';

export const MAX_SETS = 5;
export const MAX_DAY_NAME = 12;
const DEFAULT_SETS = 2;

// Cuánto cambia el peso con − y +, según el material.
const STEPS = { mancuernas: 2, barra: 2.5, polea: 1, maquina: 2, corporal: 2.5 };

const joinNames = (names) => {
  const text = new Intl.ListFormat('es').format(names).toLowerCase();
  return text && text[0].toUpperCase() + text.slice(1);
};

const originals = new Map(
  workoutDays.flatMap(day => day.exercises).flatMap(e => (e.alternative ? [e, e.alternative] : [e])).map(e => [e.id, e])
);

// Lo fijo de un ejercicio en Entreno. Los de la rutina original traen lo suyo.
export function getBase(id) {
  if (originals.has(id)) return originals.get(id);
  const { name, hint, equipment, primary, secondary, media } = getExercise(id);
  const isBodyweight = equipment === 'corporal';
  return {
    id, name, hint, media,
    target: joinNames([...primary, ...secondary].map(m => MUSCLES[m])),
    sets: DEFAULT_SETS,
    weights: [isBodyweight ? '0' : ''],
    ...(isBodyweight && { kind: 'added' }),
    step: STEPS[equipment],
  };
}

const toItem = ({ id, sets, weights, alternative }) => ({
  id, sets, weights, ...(alternative && { alternative: toItem(alternative) }),
});

export const ORIGINAL = {
  days: workoutDays.map(({ id, name, exercises }) => ({ id, name, exercises: exercises.map(toItem) })),
};

// La misma rutina para quien empieza, sin los pesos de quien hizo la app.
// `isStarter` se guarda con ella: lo que se añada después tampoco los trae.
const withoutWeights = ({ alternative, ...item }) => ({
  ...item,
  weights: { timed: [], added: ['0'] }[getBase(item.id).kind] ?? [''],
  ...(alternative && { alternative: withoutWeights(alternative) }),
});

export const STARTER = {
  isStarter: true,
  days: ORIGINAL.days.map(day => ({ ...day, exercises: day.exercises.map(withoutWeights) })),
};

function newItem(routine, id) {
  const item = toItem({ ...getBase(id), alternative: undefined });
  return routine.isStarter ? withoutWeights(item) : item;
}

function resolveItem({ id, sets, weights, since }) {
  const { alternative: _, ...base } = getBase(id);
  // Un peso vacío es «aún no se sabe»; sin ninguno, la pantalla no tendría disco.
  const hasWeights = base.kind === 'timed' ? [] : weights.length > 0 ? weights : base.weights;
  return { ...base, sets, weights: hasWeights, since };
}

// La rutina guardada, con la misma forma que `workoutDays`. Lo que no conozca
// (un ejercicio de una versión más nueva) no se enseña, pero no se borra.
export function resolveRoutine(saved) {
  if (!saved) return workoutDays;
  return workoutDays.map(original => {
    const day = saved.days.find(d => d.id === original.id);
    if (!day) return original;
    const used = new Set();
    const isUsable = (item) => {
      if (!item || !getExercise(item.id) || used.has(item.id)) return false;
      used.add(item.id);
      return true;
    };
    const exercises = [];
    for (const item of day.exercises) {
      if (!isUsable(item)) continue;
      exercises.push({ ...resolveItem(item), ...(isUsable(item.alternative) && { alternative: resolveItem(item.alternative) }) });
    }
    return { id: day.id, name: day.name.trim() || original.name, subtitle: describeDay(original, exercises), exercises };
  });
}

// "Pecho, hombro y brazo": los tres grupos con más series.
function describeDay(original, exercises) {
  if (exercises.map(e => e.id).join() === original.exercises.map(e => e.id).join()) return original.subtitle;
  if (exercises.length === 0) return 'Sin ejercicios';
  const count = Object.values(GROUPS).map(({ name, muscles }) => ({
    name,
    sets: exercises.reduce((sum, e) => sum + (muscles.includes(getExercise(e.id).primary[0]) ? e.sets : 0), 0),
  }));
  return joinNames(count.filter(g => g.sets > 0).sort((a, b) => b.sets - a.sets).slice(0, 3).map(g => g.name));
}

// Dónde está un ejercicio: { days: ['Push'], isAlternative } o null.
export function findInRoutine(days, id) {
  const main = days.filter(day => day.exercises.some(e => e.id === id));
  if (main.length > 0) return { days: main.map(d => d.name), isAlternative: false };
  const other = days.filter(day => day.exercises.some(e => e.alternative?.id === id));
  return other.length > 0 ? { days: other.map(d => d.name), isAlternative: true } : null;
}

export const isInDay = (day, id) => day.exercises.some(e => e.id === id || e.alternative?.id === id);

// Alternativas posibles: mismo músculo principal y que no estén ya ese día.
export function getAlternatives(day, exercise) {
  const [muscle] = getExercise(exercise.id).primary;
  return EXERCISES
    .filter(e => e.primary.includes(muscle) && (e.id === exercise.alternative?.id || !isInDay(day, e.id)))
    .sort((a, b) => b.level - a.level);
}

// ── Cambios. Todos reciben la rutina en formato corto y devuelven otra. ──

const editDay = (routine, dayId, edit) => ({
  ...routine, days: routine.days.map(day => (day.id === dayId ? edit(day) : day)),
});
const editItems = (routine, dayId, edit) => editDay(routine, dayId, day => ({ ...day, exercises: edit(day.exercises) }));

export const renameDay = (routine, dayId, name) => editDay(routine, dayId, day => ({ ...day, name }));

export const addExercise = (routine, dayId, id) => editItems(routine, dayId, items => (
  isInDay({ exercises: items }, id) ? items : [...items, newItem(routine, id)]
));

export const removeExercise = (routine, dayId, id) => editItems(routine, dayId, items => items.filter(item => item.id !== id));

// Cambia el sitio con el ejercicio `neighborId`.
export const swapPlaces = (routine, dayId, id, neighborId) => editItems(routine, dayId, items => {
  const a = items.findIndex(item => item.id === id);
  const b = items.findIndex(item => item.id === neighborId);
  return a === -1 || b === -1 ? items : items.with(a, items[b]).with(b, items[a]);
});

// Lleva un ejercicio a otro puesto (desde 0) del mismo día.
export const moveToPlace = (routine, dayId, id, place) => editItems(routine, dayId, items => {
  const item = items.find(e => e.id === id);
  return item ? items.filter(e => e !== item).toSpliced(place, 0, item) : items;
});

export const updateExercise = (routine, dayId, id, changes) => editItems(routine, dayId, items => (
  items.map(item => (item.id === id ? { ...item, ...changes } : item))
));

// null: sin alternativa. La nueva empieza con las mismas series.
export const setAlternative = (routine, dayId, id, alternativeId) => editItems(routine, dayId, items => items.map(item => {
  if (item.id !== id) return item;
  const { alternative: _, ...rest } = item;
  return alternativeId ? { ...rest, alternative: { ...newItem(routine, alternativeId), sets: item.sets } } : rest;
}));

// Cambia los ejercicios de un día por los de un plan (plans.js). Los que ya
// estaban, también como alternativa, conservan sus pesos.
export const applyPlan = (routine, dayId, plan) => editItems(routine, dayId, items => {
  const known = new Map(items.flatMap(item => (item.alternative ? [item, item.alternative] : [item])).map(item => [item.id, item]));
  const planned = new Set(plan.items.flatMap(({ id, alternative }) => [id, alternative]));
  return plan.items.map(({ id, sets, alternative }) => {
    const { alternative: current, ...item } = known.get(id) ?? newItem(routine, id);
    const other = alternative ? known.get(alternative) ?? newItem(routine, alternative) : !planned.has(current?.id) && current;
    if (!other) return { ...item, sets };
    const { alternative: _, ...rest } = other;
    return { ...item, sets, alternative: { ...rest, sets } };
  });
});

// ¿Tiene ya el día los ejercicios del plan, en cualquier orden y con otras series?
export const hasPlan = (day, plan) => (
  day.exercises.length === plan.items.length && plan.items.every(({ id }) => day.exercises.some(e => e.id === id))
);

export function moveToDay(routine, fromId, toId, id) {
  const item = routine.days.find(day => day.id === fromId)?.exercises.find(e => e.id === id);
  const target = routine.days.find(day => day.id === toId);
  if (!item || !target || isInDay(target, id)) return routine;
  // Si la alternativa ya estaba en el otro día, no puede repetirse allí.
  const { alternative, ...rest } = item;
  const moved = alternative && !isInDay(target, alternative.id) ? item : rest;
  return editItems(removeExercise(routine, fromId, id), toId, items => [...items, moved]);
}
