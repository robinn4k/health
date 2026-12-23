// Formato en que se guarda la rutina cuando se ha cambiado:
//   { days: [{ id, name, exercises: [Item] }], isStarter? }
//   Item = { id, sets, weights, since?, alternative?: { id, sets, weights, since? } }
// El nombre, la imagen y lo demás salen del catálogo por el id.
// `isStarter`: la de alguien que empezó sin los pesos de la rutina original.
// `since`: fecha del último entreno que había al cambiar los pesos (ver routine.js).

const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);

const isItem = (item) => isObject(item)
  && typeof item.id === 'string'
  && Number.isInteger(item.sets) && item.sets >= 1 && item.sets <= 5
  && Array.isArray(item.weights) && item.weights.length <= 4 && item.weights.every(w => typeof w === 'string')
  && (item.since === undefined || typeof item.since === 'number');

export const isRoutine = (routine) => isObject(routine)
  && Array.isArray(routine.days)
  && routine.days.every(day => isObject(day)
    && typeof day.id === 'string'
    && typeof day.name === 'string'
    && Array.isArray(day.exercises)
    && day.exercises.every(item => isItem(item) && (item.alternative === undefined || isItem(item.alternative))));
