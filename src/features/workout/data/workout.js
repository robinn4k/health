// La rutina.
//
// `id` es fijo y único: el historial y las notas se guardan con él. No lo cambies
// ni lo reutilices, aunque el ejercicio salga de la rutina.
//
// weights: pesos de una serie, en kg. Más de uno = serie con bajada de peso.
//          Un texto vacío es un peso que aún no se conoce.
// kind:    'added' el número es lastre añadido al peso corporal ('0' = sin lastre)
//          'timed' se aguanta un tiempo, sin peso (ver `time`)
// step:    cuánto cambia el peso con − y +
// media:   hay imagen en public/ejercicios/<id>.gif y .jpg
export const workoutDays = [
  {
    id: 'push',
    name: 'Push',
    subtitle: 'Pecho, hombro y tríceps',
    exercises: [
      { id: 'press-inclinado-mancuernas', name: 'Press inclinado con mancuernas', target: 'Pecho superior, hombro y tríceps', sets: 2, weights: ['24', '14'], step: 2, media: true },
      { id: 'press-plano-mancuernas', name: 'Press plano con mancuernas', target: 'Pecho y tríceps', sets: 2, weights: ['24', '14'], step: 2, media: true },
      {
        id: 'press-hombro-mancuernas', name: 'Press de hombro sentado', target: 'Hombro y tríceps', sets: 2, weights: ['20', '14'], step: 2, media: true,
        alternative: { id: 'press-arnold-mancuernas', name: 'Press Arnold con mancuernas', target: 'Hombro y tríceps', sets: 2, weights: ['20', '14'], step: 2, media: true },
      },
      { id: 'elevacion-escapular', name: 'Elevación en plano escapular', target: 'Hombro', hint: 'Tronco algo inclinado', sets: 2, weights: ['10', '6'], step: 2 },
      { id: 'elevacion-frontal', name: 'Elevación frontal con mancuernas', target: 'Hombro anterior', sets: 2, weights: ['10', '6'], step: 2, media: true },
      { id: 'elevacion-lateral', name: 'Elevación lateral', target: 'Hombro lateral', sets: 2, weights: ['6', '4'], step: 2, media: true },
      { id: 'butterfly', name: 'Aperturas en máquina', target: 'Pecho', hint: 'Pec Deck', sets: 2, weights: ['86', '66', '46'], step: 2, media: true },
      { id: 'fondos-maquina', name: 'Fondos sentado en máquina', target: 'Tríceps y pecho', sets: 2, weights: ['64', '44', '24'], step: 2, media: true },
      { id: 'fondos-paralelas', name: 'Fondos en paralelas', target: 'Pecho y tríceps', sets: 2, weights: ['0'], kind: 'added', step: 2.5, media: true },
      { id: 'extension-triceps-polea', name: 'Tríceps en polea con barra V', target: 'Tríceps', sets: 2, weights: ['27', '20', '13'], step: 1, media: true },
      { id: 'extension-triceps-una-mano', name: 'Tríceps en polea a una mano', target: 'Tríceps', hint: 'Sin agarre', sets: 2, weights: ['6.8', '4.5'], step: 1, media: true },
      { id: 'extension-triceps-cabeza', name: 'Tríceps por encima de la cabeza', target: 'Tríceps', hint: 'En polea', sets: 2, weights: ['13', '8'], step: 1, media: true },
    ],
  },
  {
    id: 'pull',
    name: 'Pull',
    subtitle: 'Espalda, bíceps y agarre',
    exercises: [
      { id: 'jalon-ancho', name: 'Jalón al pecho, agarre ancho', target: 'Dorsal y bíceps', sets: 2, weights: ['68', '48', '28'], step: 2, media: true },
      { id: 'jalon-normal', name: 'Jalón al pecho, agarre normal', target: 'Dorsal y bíceps', sets: 2, weights: ['68', '48', '28'], step: 2, media: true },
      { id: 'jalon-estrecho', name: 'Jalón al pecho, agarre muy estrecho', target: 'Dorsal y bíceps', sets: 2, weights: ['68', '48', '28'], step: 2, media: true },
      { id: 'extension-espalda', name: 'Extensión de espalda', target: 'Lumbar y glúteo', hint: 'En banco', sets: 2, weights: ['15', '0'], kind: 'added', step: 2.5, media: true },
      { id: 'remo-maquina', name: 'Remo sentado en máquina', target: 'Espalda media y bíceps', sets: 2, weights: ['56', '36'], step: 2, media: true },
      { id: 'dominadas', name: 'Dominadas', target: 'Dorsal y bíceps', sets: 2, weights: ['0'], kind: 'added', step: 2.5, media: true },
      { id: 'curl-biceps-barra', name: 'Curl de bíceps con barra', target: 'Bíceps', hint: 'Primero barra y la bajada con mancuernas', sets: 2, weights: ['25', '7'], step: 1, media: true },
      { id: 'curl-martillo', name: 'Curl martillo', target: 'Bíceps y antebrazo', sets: 2, weights: ['14', '8'], step: 2, media: true },
      { id: 'curl-martillo-cruzado', name: 'Curl martillo cruzado', target: 'Bíceps y antebrazo', sets: 2, weights: ['14', '8'], step: 2, media: true },
      { id: 'colgado-pasivo', name: 'Colgado pasivo en barra', target: 'Agarre y antebrazo', sets: 2, weights: [], kind: 'timed', time: '30-45 s' },
    ],
  },
  {
    id: 'pierna',
    name: 'Pierna',
    subtitle: 'Pierna y abdomen, cualquier día',
    exercises: [
      { id: 'gemelos-de-pie', name: 'Gemelos de pie', target: 'Gemelo', hint: 'Con mancuernas', sets: 2, weights: [''], step: 2, media: true },
      { id: 'abdominales', name: 'Abdominales', target: 'Abdomen', sets: 2, weights: ['0'], kind: 'added', step: 2.5, media: true },
      { id: 'prensa-piernas', name: 'Prensa de piernas', target: 'Cuádriceps y glúteo', hint: 'Opcional, si está libre', sets: 2, weights: [''], step: 5, media: true },
    ],
  },
];
