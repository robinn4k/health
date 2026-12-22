// Qué músculos trabaja cada ejercicio. Tabla revisada y aprobada por quien usa la app.

export const MUSCLES = {
  pecho: 'Pecho',
  'hombro-anterior': 'Hombro anterior',
  'hombro-lateral': 'Hombro lateral',
  'hombro-posterior': 'Hombro posterior',
  triceps: 'Tríceps',
  biceps: 'Bíceps',
  antebrazo: 'Antebrazo',
  trapecio: 'Trapecio',
  dorsal: 'Dorsal',
  'espalda-media': 'Espalda media',
  lumbar: 'Lumbar',
  abdomen: 'Abdomen',
  oblicuos: 'Oblicuos',
  gluteo: 'Glúteo',
  cuadriceps: 'Cuádriceps',
  femoral: 'Femoral',
  gemelo: 'Gemelo',
};

// Por cada serie: 1 punto a los principales y 0,5 a los secundarios.
export const EXERCISE_MUSCLES = {
  'press-inclinado-mancuernas': { primary: ['pecho'], secondary: ['hombro-anterior', 'triceps'] },
  'press-plano-mancuernas': { primary: ['pecho'], secondary: ['hombro-anterior', 'triceps'] },
  'press-hombro-mancuernas': { primary: ['hombro-anterior'], secondary: ['hombro-lateral', 'triceps'] },
  'press-arnold-mancuernas': { primary: ['hombro-anterior'], secondary: ['hombro-lateral', 'triceps'] },
  'elevacion-escapular': { primary: ['hombro-lateral'], secondary: ['hombro-anterior', 'trapecio'] },
  'elevacion-frontal': { primary: ['hombro-anterior'], secondary: ['hombro-lateral'] },
  'elevacion-lateral': { primary: ['hombro-lateral'], secondary: ['trapecio'] },
  butterfly: { primary: ['pecho'], secondary: ['hombro-anterior'] },
  'fondos-maquina': { primary: ['triceps'], secondary: ['pecho', 'hombro-anterior'] },
  'fondos-paralelas': { primary: ['pecho', 'triceps'], secondary: ['hombro-anterior'] },
  'extension-triceps-polea': { primary: ['triceps'], secondary: [] },
  'extension-triceps-una-mano': { primary: ['triceps'], secondary: [] },
  'extension-triceps-cabeza': { primary: ['triceps'], secondary: [] },

  'jalon-ancho': { primary: ['dorsal'], secondary: ['biceps', 'espalda-media'] },
  'jalon-normal': { primary: ['dorsal'], secondary: ['biceps', 'espalda-media'] },
  'jalon-estrecho': { primary: ['dorsal'], secondary: ['biceps', 'espalda-media'] },
  'extension-espalda': { primary: ['lumbar'], secondary: ['gluteo', 'femoral'] },
  'remo-maquina': { primary: ['espalda-media'], secondary: ['dorsal', 'biceps', 'hombro-posterior'] },
  dominadas: { primary: ['dorsal'], secondary: ['biceps', 'espalda-media', 'antebrazo'] },
  'curl-biceps-barra': { primary: ['biceps'], secondary: ['antebrazo'] },
  'curl-martillo': { primary: ['biceps'], secondary: ['antebrazo'] },
  'curl-martillo-cruzado': { primary: ['biceps'], secondary: ['antebrazo'] },
  'colgado-pasivo': { primary: ['antebrazo'], secondary: ['dorsal'] },

  'gemelos-de-pie': { primary: ['gemelo'], secondary: [] },
  abdominales: { primary: ['abdomen'], secondary: ['oblicuos'] },
  'prensa-piernas': { primary: ['cuadriceps'], secondary: ['gluteo', 'femoral'] },
};
