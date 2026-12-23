import { MORE_EXERCISES } from './moreExercises.js';

// Catálogo de ejercicios, aprobado por quien usa la app. Los que ya están en la rutina toman de ella el nombre y
// los músculos; el resto los lleva aquí.
//
// level:  3 muy recomendado · 2 bueno · 1 opcional. Es un criterio, no una medida:
//         cuánto trabaja el músculo, si es estable y si deja subir peso. `why` lo explica.
// study:  estudio de STUDIES que compara ese ejercicio con otro, si lo hay.
// back:   carga la espalda baja.
// hint:   aclaración que sale en Entreno.
// source: número en exercises-dataset, de donde sale la imagen; sin él, no hay imagen.

export const LEVEL_NAMES = { 3: 'Muy recomendado', 2: 'Bueno', 1: 'Opcional' };

export const EQUIPMENT = {
  mancuernas: 'Mancuernas', barra: 'Barra', polea: 'Polea', maquina: 'Máquina', corporal: 'Peso corporal',
};

export const GROUPS = {
  pecho: { name: 'Pecho', muscles: ['pecho'] },
  hombro: { name: 'Hombro', muscles: ['hombro-anterior', 'hombro-lateral', 'hombro-posterior'] },
  espalda: { name: 'Espalda', muscles: ['dorsal', 'espalda-media', 'trapecio', 'lumbar'] },
  brazo: { name: 'Brazo', muscles: ['biceps', 'triceps', 'antebrazo'] },
  pierna: { name: 'Pierna', muscles: ['cuadriceps', 'femoral', 'gluteo', 'gemelo'] },
  abdomen: { name: 'Abdomen', muscles: ['abdomen', 'oblicuos'] },
};

export const STUDIES = {
  inclinado: { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7449336', text: 'Press inclinado o plano, 8 semanas, 47 hombres sin experiencia (30 medidos): la parte alta del pecho creció más con el inclinado; en el resto no hubo diferencia.' },
  triceps: { url: 'https://pubmed.ncbi.nlm.nih.gov/35819335/', text: 'Tríceps en polea con el brazo arriba o abajo, 12 semanas, 21 personas: la cabeza larga creció un 28,5 % arriba y un 19,6 % abajo; las otras dos, un 14,6 % y un 10,5 %.' },
  femoral: { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7969179', text: 'Curl femoral sentado o tumbado, 12 semanas, 20 personas: el femoral creció un 14 % sentado y un 9 % tumbado.' },
  gemelo: { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10753835', text: 'Gemelos de pie o sentado, 12 semanas, 14 personas sin experiencia: el gemelo creció entre un 9 y un 12 % de pie y menos de un 2 % sentado; el sóleo, igual.' },
  gluteo: { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10593473/', text: 'Empuje de cadera o sentadilla con barra, 9 semanas, 34 personas sin experiencia: el glúteo creció parecido; el cuádriceps, más con la sentadilla.' },
  laterales: { url: 'https://www.frontiersin.org/articles/10.3389/fphys.2025.1611468/full', text: 'Elevación lateral con mancuernas o en polea, 8 semanas, 24 personas con experiencia: el hombro creció parecido.' },
  curl: { url: 'https://pubmed.ncbi.nlm.nih.gov/39809454/', text: 'Curl inclinado o predicador, 8 semanas, 63 mujeres jóvenes: el inclinado destacó en la parte alta del brazo y el predicador en la baja.' },
  cuadriceps: { url: 'https://iris.univr.it/retrieve/7b2c5c60-2a23-4838-8a39-cbb3fc5aa271/s00421-026-06391-7.pdf', text: 'Extensión de cuádriceps o sentadilla, 10 semanas, 24 personas: la extensión hizo crecer más el recto femoral y la sentadilla, el vasto lateral.' },
  maquinas: { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10426227/', text: 'Revisión de varios estudios: con máquinas y con peso libre el músculo crece parecido.' },
};

export const CATALOG = [
  // Pecho
  { id: 'press-plano-mancuernas', source: '0289', equipment: 'mancuernas', level: 3, why: 'Mucho recorrido y fácil de subir de peso.' },
  { id: 'press-inclinado-mancuernas', source: '0314', equipment: 'mancuernas', level: 3, why: 'Reparte más trabajo a la parte alta del pecho.', study: 'inclinado' },
  { id: 'press-pecho-maquina', name: 'Press de pecho en máquina', source: '0577', equipment: 'maquina', primary: ['pecho'], secondary: ['hombro-anterior', 'triceps'], level: 3, why: 'Muy estable: puedes llegar al fallo sin que nadie te ayude.', study: 'maquinas' },
  { id: 'butterfly', source: '0596', equipment: 'maquina', level: 3, why: 'Aísla el pecho y es seguro llegar al fallo.' },
  { id: 'press-banca-plano', name: 'Press de banca con barra', source: '0025', equipment: 'barra', primary: ['pecho'], secondary: ['hombro-anterior', 'triceps'], level: 2, why: 'Deja mover mucho peso, pero al fallo necesitas ayuda o topes.' },
  { id: 'press-inclinado-maquina', name: 'Press inclinado en máquina', source: '1299', equipment: 'maquina', primary: ['pecho'], secondary: ['hombro-anterior', 'triceps'], level: 3, why: 'Parte alta del pecho con mucha estabilidad.', study: 'inclinado' },
  { id: 'press-inclinado-multipower', name: 'Press inclinado en multipower', source: '0757', equipment: 'maquina', primary: ['pecho'], secondary: ['hombro-anterior', 'triceps'], level: 2, why: 'Como con barra, pero guiado y con topes.', study: 'inclinado' },
  { id: 'press-inclinado-barra', name: 'Press inclinado con barra', source: '0047', equipment: 'barra', primary: ['pecho'], secondary: ['hombro-anterior', 'triceps'], level: 2, why: 'Parte alta del pecho con carga alta; al fallo necesitas ayuda o topes.', study: 'inclinado' },
  { id: 'cruces-polea', name: 'Cruces en polea alta', source: '0227', equipment: 'polea', primary: ['pecho'], secondary: ['hombro-anterior'], level: 2, why: 'Tensión durante todo el recorrido, sin cansar el tríceps.' },
  { id: 'cruces-polea-baja', name: 'Cruces en polea baja', source: '0179', equipment: 'polea', primary: ['pecho'], secondary: ['hombro-anterior'], level: 2, why: 'De abajo arriba, para la parte alta del pecho.' },
  { id: 'aperturas-mancuernas', name: 'Aperturas con mancuernas', source: '0308', equipment: 'mancuernas', primary: ['pecho'], secondary: ['hombro-anterior'], level: 1, why: 'Arriba casi no hay tensión; en máquina o polea cunde más.' },
  { id: 'fondos-paralelas', source: '0251', equipment: 'corporal', level: 2, why: 'Pecho y tríceps a la vez; exige bastante al hombro.' },
  { id: 'flexiones', name: 'Flexiones', source: '0662', equipment: 'corporal', primary: ['pecho'], secondary: ['hombro-anterior', 'triceps'], level: 2, why: 'Sin material y en cualquier sitio; cuesta añadir peso.' },

  // Hombro
  { id: 'press-hombro-mancuernas', source: '0405', equipment: 'mancuernas', level: 3, why: 'Hombro completo, estable por ir sentado.' },
  { id: 'press-arnold-mancuernas', source: '2137', equipment: 'mancuernas', level: 2, why: 'Parecido al press normal, con menos peso por el giro.' },
  { id: 'press-hombro-maquina', name: 'Press de hombro en máquina', source: '0587', equipment: 'maquina', primary: ['hombro-anterior'], secondary: ['hombro-lateral', 'triceps'], level: 3, why: 'Muy estable y fácil de llevar al fallo.', study: 'maquinas' },
  { id: 'press-hombro-multipower', name: 'Press de hombro en multipower', source: '0765', equipment: 'maquina', primary: ['hombro-anterior'], secondary: ['hombro-lateral', 'triceps'], level: 2, why: 'Guiado y con topes; el recorrido es fijo.' },
  { id: 'press-hombro-barra', name: 'Press de hombro con barra sentado', source: '0091', equipment: 'barra', primary: ['hombro-anterior'], secondary: ['hombro-lateral', 'triceps'], level: 2, why: 'Permite cargar mucho; al fallo necesitas topes.' },
  { id: 'elevacion-frontal', source: '0310', equipment: 'mancuernas', level: 1, why: 'Los presses ya trabajan mucho el hombro anterior.' },
  { id: 'elevacion-frontal-polea', name: 'Elevación frontal en polea', source: '0162', equipment: 'polea', primary: ['hombro-anterior'], secondary: ['hombro-lateral'], level: 1, why: 'Los presses ya trabajan mucho el hombro anterior.' },
  { id: 'elevacion-lateral', source: '0334', equipment: 'mancuernas', level: 3, why: 'La forma más sencilla de aislar el hombro lateral.', study: 'laterales' },
  { id: 'elevacion-lateral-polea', name: 'Elevación lateral en polea a una mano', source: '0192', equipment: 'polea', primary: ['hombro-lateral'], secondary: ['trapecio'], level: 3, why: 'Tensión también abajo; crece igual que con mancuernas.', study: 'laterales' },
  { id: 'elevacion-lateral-maquina', name: 'Elevación lateral en máquina', source: '0584', equipment: 'maquina', primary: ['hombro-lateral'], secondary: ['trapecio'], level: 3, why: 'No se puede hacer trampa con el cuerpo.' },
  { id: 'elevacion-escapular', source: '0311', equipment: 'mancuernas', level: 2, why: 'Suele ser cómoda para el hombro.' },
  { id: 'pajaros-maquina', name: 'Aperturas inversas en máquina', source: '0602', equipment: 'maquina', primary: ['hombro-posterior'], secondary: ['espalda-media'], level: 3, why: 'Aísla el hombro posterior sin tener que sujetar el tronco.' },
  { id: 'aperturas-inversas-polea', source: '0225', equipment: 'polea', level: 3, why: 'Tensión durante todo el recorrido.' },
  { id: 'pajaros-banco-inclinado', source: '0326', equipment: 'mancuernas', level: 2, why: 'El banco sujeta el tronco y descansa la espalda.' },
  { id: 'remo-cuerda-hombro-posterior', name: 'Tirón de cuerda a la cara', source: '0203', equipment: 'polea', primary: ['hombro-posterior'], secondary: ['espalda-media', 'trapecio'], level: 2, why: 'Hombro posterior y espalda alta a la vez.' },

  // Dorsal
  { id: 'jalon-ancho', source: '0197', equipment: 'polea', level: 3, why: 'Dorsal con el peso justo para ti y muy estable.' },
  { id: 'jalon-normal', source: '0198', equipment: 'polea', level: 3, why: 'Dorsal con el peso justo para ti y muy estable.' },
  { id: 'jalon-estrecho', source: '2616', equipment: 'polea', level: 2, why: 'Muy parecido a los otros jalones: con uno o dos basta.' },
  { id: 'jalon-supino', name: 'Jalón con palmas hacia ti', source: '0245', equipment: 'polea', primary: ['dorsal'], secondary: ['biceps', 'espalda-media'], level: 2, why: 'Dorsal con más ayuda del bíceps.' },
  { id: 'jalon-neutro', name: 'Jalón con agarre neutro', source: '0818', equipment: 'polea', primary: ['dorsal'], secondary: ['biceps', 'espalda-media'], level: 3, why: 'Agarre cómodo para muñeca y hombro.' },
  { id: 'jalon-una-mano', name: 'Jalón a una mano', source: '3563', equipment: 'polea', primary: ['dorsal'], secondary: ['biceps'], level: 2, why: 'Iguala los dos lados, pero tarda el doble.' },
  { id: 'dominadas', source: '0652', equipment: 'corporal', level: 3, why: 'Mucha carga para el dorsal; puedes añadir lastre.' },
  { id: 'dominadas-supinas', name: 'Dominadas con palmas hacia ti', source: '1326', equipment: 'corporal', primary: ['dorsal'], secondary: ['biceps', 'espalda-media', 'antebrazo'], level: 3, why: 'Dorsal y bíceps en un solo ejercicio.' },
  { id: 'dominadas-neutras', name: 'Dominadas con agarre neutro', source: '0651', equipment: 'corporal', primary: ['dorsal'], secondary: ['biceps', 'espalda-media', 'antebrazo'], level: 3, why: 'Como las normales, con un agarre más cómodo.' },
  { id: 'dominadas-asistidas', name: 'Dominadas asistidas en máquina', hint: 'El peso es la ayuda de la máquina', source: '0017', equipment: 'maquina', primary: ['dorsal'], secondary: ['biceps', 'espalda-media'], level: 2, why: 'Para sumar series cuando ya no salen las libres.' },
  { id: 'pullover-polea', name: 'Pullover en polea', source: '0238', equipment: 'polea', primary: ['dorsal'], secondary: [], level: 2, why: 'Dorsal sin que el bíceps se canse antes.' },
  { id: 'pullover-maquina', name: 'Pullover en máquina', source: '2285', equipment: 'maquina', primary: ['dorsal'], secondary: [], level: 3, why: 'Dorsal aislado, estable y sin bíceps. Pocos gimnasios la tienen.' },

  // Espalda media
  { id: 'remo-maquina', source: '1350', equipment: 'maquina', level: 3, why: 'Estable y sin cargar la espalda baja.' },
  { id: 'remo-pecho-apoyado', name: 'Remo en banco inclinado', source: '0327', equipment: 'mancuernas', primary: ['espalda-media'], secondary: ['dorsal', 'biceps', 'hombro-posterior'], level: 3, why: 'El banco sujeta el tronco y descansa la espalda baja.' },
  { id: 'remo-t-apoyado', name: 'Remo en T con pecho apoyado', source: '1349', equipment: 'maquina', primary: ['espalda-media'], secondary: ['dorsal', 'biceps', 'hombro-posterior'], level: 3, why: 'Mucho peso con el pecho apoyado.' },
  { id: 'remo-polea-baja', name: 'Remo en polea baja', source: '0861', equipment: 'polea', primary: ['espalda-media'], secondary: ['dorsal', 'biceps', 'hombro-posterior'], level: 2, why: 'Buen recorrido; mantén el tronco quieto.' },
  { id: 'remo-mancuernas', name: 'Remo con mancuerna a una mano', source: '0292', equipment: 'mancuernas', primary: ['espalda-media'], secondary: ['dorsal', 'biceps', 'hombro-posterior'], level: 2, why: 'Apoyas una mano en el banco e igualas los dos lados.' },
  { id: 'remo-alto-maquina', name: 'Remo alto en máquina', source: '0581', equipment: 'maquina', primary: ['espalda-media', 'dorsal'], secondary: ['biceps', 'hombro-posterior'], level: 2, why: 'A medio camino entre un jalón y un remo.' },
  { id: 'remo-invertido', name: 'Remo invertido', source: '0499', equipment: 'corporal', primary: ['espalda-media'], secondary: ['dorsal', 'biceps', 'hombro-posterior'], level: 1, why: 'Útil sin máquinas; cuesta añadir peso.' },

  // Trapecio y lumbar
  { id: 'encogimientos-mancuernas', source: '0406', equipment: 'mancuernas', level: 3, why: 'Directo al trapecio y fácil de cargar.' },
  { id: 'encogimientos-polea', source: '0220', equipment: 'polea', level: 2, why: 'Tensión constante; el peso puede quedarse corto.' },
  { id: 'encogimientos-maquina', name: 'Encogimientos en máquina', source: '0604', equipment: 'maquina', primary: ['trapecio'], secondary: ['antebrazo'], level: 3, why: 'Mucho peso con agarre cómodo.' },
  { id: 'encogimientos-banco-inclinado', name: 'Encogimientos en banco inclinado', source: '0329', equipment: 'mancuernas', primary: ['trapecio'], secondary: ['antebrazo'], level: 2, why: 'La espalda va apoyada.' },
  { id: 'encogimientos-barra', name: 'Encogimientos con barra', source: '0095', equipment: 'barra', primary: ['trapecio'], secondary: ['antebrazo'], level: 1, why: 'Hay que levantar la barra del soporte; con mancuernas es más cómodo.', back: true },
  { id: 'extension-espalda', source: '0489', equipment: 'corporal', level: 3, why: 'El único de la lista que va directo a la zona lumbar.', back: true },

  // Bíceps
  { id: 'curl-inclinado', name: 'Curl en banco inclinado', source: '0318', equipment: 'mancuernas', primary: ['biceps'], secondary: ['antebrazo'], level: 3, why: 'Destaca en la parte alta del bíceps.', study: 'curl' },
  { id: 'curl-predicador-barra-z', name: 'Curl predicador con barra Z', source: '1627', equipment: 'barra', primary: ['biceps'], secondary: ['antebrazo'], level: 3, why: 'Destaca en la parte baja del bíceps, y el banco evita el balanceo.', study: 'curl' },
  { id: 'curl-predicador-maquina', name: 'Curl predicador en máquina', source: '0592', equipment: 'maquina', primary: ['biceps'], secondary: ['antebrazo'], level: 3, why: 'Igual que el predicador, más cómodo para bajar peso.' },
  { id: 'curl-biceps-barra', source: '0031', equipment: 'barra', level: 2, why: 'Permite cargar mucho; vigila el balanceo.' },
  { id: 'curl-barra-z', name: 'Curl con barra Z', source: '0447', equipment: 'barra', primary: ['biceps'], secondary: ['antebrazo'], level: 2, why: 'Como con barra recta, más cómodo para la muñeca.' },
  { id: 'curl-polea', name: 'Curl en polea', source: '0868', equipment: 'polea', primary: ['biceps'], secondary: ['antebrazo'], level: 2, why: 'Tensión constante y bajadas de peso rápidas.' },
  { id: 'curl-mancuernas-alterno', name: 'Curl alterno con mancuernas', source: '0285', equipment: 'mancuernas', primary: ['biceps'], secondary: ['antebrazo'], level: 2, why: 'Sencillo y siempre hay mancuernas.' },
  { id: 'curl-concentrado', name: 'Curl concentrado', source: '0297', equipment: 'mancuernas', primary: ['biceps'], secondary: ['antebrazo'], level: 1, why: 'Aísla bien, pero vas brazo a brazo con poco peso.' },
  { id: 'curl-martillo', source: '0313', equipment: 'mancuernas', level: 2, why: 'Bíceps y antebrazo a la vez.' },
  { id: 'curl-martillo-cruzado', source: '0298', equipment: 'mancuernas', level: 2, why: 'Casi igual que el martillo normal: con uno basta.' },

  // Tríceps
  { id: 'extension-triceps-cabeza', source: '0194', equipment: 'polea', level: 3, why: 'Con el brazo por encima de la cabeza crece más, sobre todo la cabeza larga.', study: 'triceps' },
  { id: 'triceps-cabeza-mancuerna', name: 'Tríceps por encima de la cabeza con mancuerna', source: '2188', equipment: 'mancuernas', primary: ['triceps'], secondary: [], level: 2, why: 'La misma posición del brazo que en polea, si están ocupadas.' },
  { id: 'extension-triceps-polea', source: '0241', equipment: 'polea', level: 2, why: 'Cómodo y estable, pero con el brazo abajo crece menos.', study: 'triceps' },
  { id: 'triceps-polea-cuerda', name: 'Tríceps en polea con cuerda', source: '0200', equipment: 'polea', primary: ['triceps'], secondary: [], level: 2, why: 'Muy parecido a la barra V: con uno basta.' },
  { id: 'extension-triceps-una-mano', source: '1723', equipment: 'polea', level: 1, why: 'Muy parecido a la polea a dos manos y tarda el doble.' },
  { id: 'press-frances-barra', name: 'Press francés con barra', source: '0060', equipment: 'barra', primary: ['triceps'], secondary: [], level: 2, why: 'Buen recorrido; si te molesta el codo, elige polea.' },
  { id: 'press-banca-cerrado', name: 'Press de banca con agarre cerrado', source: '0030', equipment: 'barra', primary: ['triceps'], secondary: ['pecho', 'hombro-anterior'], level: 2, why: 'Tríceps con mucho peso; al fallo necesitas ayuda o topes.' },
  { id: 'fondos-maquina', source: '1451', equipment: 'maquina', level: 3, why: 'Mucho peso y muy estable.' },
  { id: 'patada-triceps-polea', name: 'Patada de tríceps en polea', source: '0860', equipment: 'polea', primary: ['triceps'], secondary: [], level: 1, why: 'Se usa poco peso y cuesta mantener la postura.' },
  { id: 'flexiones-diamante', name: 'Flexiones diamante', source: '0283', equipment: 'corporal', primary: ['triceps'], secondary: ['pecho', 'hombro-anterior'], level: 1, why: 'Sin material; cuesta añadir peso.' },
  { id: 'fondos-banco', name: 'Fondos en banco', source: '0129', equipment: 'corporal', primary: ['triceps'], secondary: ['pecho', 'hombro-anterior'], level: 1, why: 'Fuerza bastante el hombro hacia atrás; hay opciones mejores.' },

  // Antebrazo
  { id: 'curl-muneca-barra', name: 'Curl de muñeca con barra', source: '0126', equipment: 'barra', primary: ['antebrazo'], secondary: [], level: 2, why: 'Directo a la parte interior del antebrazo.' },
  { id: 'extension-muneca-barra', name: 'Extensión de muñeca con barra', source: '0082', equipment: 'barra', primary: ['antebrazo'], secondary: [], level: 2, why: 'Directo a la parte exterior del antebrazo.' },
  { id: 'curl-inverso-barra', name: 'Curl con palmas hacia abajo', source: '0080', equipment: 'barra', primary: ['antebrazo'], secondary: ['biceps'], level: 2, why: 'Antebrazo y bíceps a la vez.' },
  { id: 'colgado-pasivo', source: '0472', equipment: 'corporal', level: 2, why: 'Agarre sin peso extra.' },
  { id: 'farmer-walk', name: 'Paseo con mancuernas', source: '2133', equipment: 'mancuernas', primary: ['antebrazo'], secondary: ['trapecio'], level: 2, why: 'Agarre y trapecio caminando.' },

  // Cuádriceps
  { id: 'sentadilla-hack', name: 'Sentadilla hack en máquina', source: '0743', equipment: 'maquina', primary: ['cuadriceps'], secondary: ['gluteo'], level: 3, why: 'Mucho recorrido con la espalda apoyada.' },
  { id: 'prensa-piernas', source: '0739', equipment: 'maquina', level: 3, why: 'Mucho peso con la espalda apoyada; no despegues la cadera.' },
  { id: 'extension-cuadriceps', name: 'Extensión de cuádriceps en máquina', source: '0585', equipment: 'maquina', primary: ['cuadriceps'], secondary: [], level: 3, why: 'Trabaja la parte del cuádriceps a la que la sentadilla llega menos.', study: 'cuadriceps' },
  { id: 'sentadilla-goblet', source: '1760', equipment: 'mancuernas', level: 2, why: 'Fácil de aprender y con el tronco recto; el peso acaba quedándose corto.' },
  { id: 'sentadilla-mancuernas', source: '0413', equipment: 'mancuernas', level: 2, why: 'No necesita rack; el agarre suele fallar antes que la pierna.', back: true },
  { id: 'sentadilla-barra', name: 'Sentadilla con barra', source: '0043', equipment: 'barra', primary: ['cuadriceps'], secondary: ['gluteo'], level: 2, why: 'El glúteo crece parecido a un empuje de cadera y la pierna más; carga la espalda.', study: 'gluteo', back: true },
  { id: 'sentadilla-frontal', name: 'Sentadilla frontal con barra', source: '0042', equipment: 'barra', primary: ['cuadriceps'], secondary: ['gluteo'], level: 1, why: 'Buena para el cuádriceps, difícil de sujetar.', back: true },
  { id: 'sentadilla-multipower', name: 'Sentadilla en multipower', source: '0770', equipment: 'maquina', primary: ['cuadriceps'], secondary: ['gluteo'], level: 2, why: 'Más estable que con barra libre y con topes.', back: true },
  { id: 'sentadilla-bulgara', name: 'Sentadilla búlgara', source: '0410', equipment: 'mancuernas', primary: ['cuadriceps', 'gluteo'], secondary: ['femoral'], level: 2, why: 'Mucho trabajo con poco peso; pide equilibrio.' },
  { id: 'zancada-atras-mancuernas', source: '0381', equipment: 'mancuernas', level: 2, why: 'Suele ser más cómoda para la rodilla que hacia delante.' },
  { id: 'subida-banco-mancuernas', source: '0431', equipment: 'mancuernas', level: 2, why: 'Sin máquinas; empuja solo con la pierna de arriba.' },
  { id: 'zancada-fija', name: 'Zancada en el sitio', source: '2368', equipment: 'corporal', primary: ['cuadriceps', 'gluteo'], secondary: ['femoral'], level: 1, why: 'Para aprender el gesto antes de coger peso.' },
  { id: 'sentadilla-sissy', name: 'Sentadilla sissy', source: '1489', equipment: 'corporal', primary: ['cuadriceps'], secondary: [], level: 1, why: 'Exige mucho a la rodilla.' },

  // Femoral
  { id: 'curl-femoral-sentado', name: 'Curl femoral sentado en máquina', source: '0599', equipment: 'maquina', primary: ['femoral'], secondary: ['gemelo'], level: 3, why: 'Sentado, el femoral trabaja estirado y crece más que tumbado.', study: 'femoral' },
  { id: 'curl-femoral-tumbado', name: 'Curl femoral tumbado en máquina', source: '0586', equipment: 'maquina', primary: ['femoral'], secondary: ['gemelo'], level: 2, why: 'Buena opción si la de sentado está ocupada.', study: 'femoral' },
  { id: 'curl-femoral-rodilla', name: 'Curl femoral a una pierna en máquina', source: '0582', equipment: 'maquina', primary: ['femoral'], secondary: ['gemelo'], level: 2, why: 'Una pierna cada vez, para igualarlas.' },

  // Glúteo
  { id: 'puente-pies-banco', source: '3523', equipment: 'corporal', level: 2, why: 'Glúteo y femoral sin máquinas.' },
  { id: 'puente-pies-banco-barra', name: 'Puente con pies en banco y barra', source: '3562', equipment: 'barra', primary: ['gluteo', 'femoral'], secondary: [], level: 2, why: 'El mismo puente cuando sin peso se queda corto.' },
  { id: 'puente-gluteo-barra', name: 'Puente de glúteo con barra', source: '1409', equipment: 'barra', primary: ['gluteo'], secondary: ['femoral'], level: 3, why: 'Mucho peso directo al glúteo.' },
  { id: 'puente-gluteo', name: 'Puente de glúteo en el suelo', source: '3013', equipment: 'corporal', primary: ['gluteo'], secondary: ['femoral'], level: 1, why: 'Para empezar o calentar.' },
  { id: 'puente-una-pierna', source: '3645', equipment: 'corporal', level: 2, why: 'Más difícil que a dos piernas y sin peso.' },
  { id: 'patada-gluteo-polea', name: 'Patada de glúteo en polea', source: '0228', equipment: 'polea', primary: ['gluteo'], secondary: ['femoral'], level: 2, why: 'Aísla el glúteo; hazla sin arquear la espalda.' },
  { id: 'abduccion-maquina', name: 'Abducción de cadera en máquina', source: '0597', equipment: 'maquina', primary: ['gluteo'], secondary: [], level: 2, why: 'Para la parte lateral del glúteo.' },

  // Gemelo
  { id: 'gemelos-de-pie', source: '0417', equipment: 'mancuernas', level: 3, why: 'De pie el gemelo crece mucho más que sentado.', study: 'gemelo' },
  { id: 'gemelos-maquina', name: 'Gemelos de pie en máquina', source: '0605', equipment: 'maquina', primary: ['gemelo'], secondary: [], level: 3, why: 'De pie y con mucho peso.', study: 'gemelo' },
  { id: 'gemelos-prensa', name: 'Gemelos en prensa', source: '0738', equipment: 'maquina', primary: ['gemelo'], secondary: [], level: 3, why: 'Rodilla casi estirada y espalda apoyada.' },
  { id: 'gemelos-una-pierna', name: 'Gemelos a una pierna con mancuerna', source: '0409', equipment: 'mancuernas', primary: ['gemelo'], secondary: [], level: 2, why: 'El doble de carga por pierna sin más peso.' },
  { id: 'gemelos-escalon', name: 'Gemelos en escalón', source: '1490', equipment: 'corporal', primary: ['gemelo'], secondary: [], level: 2, why: 'El escalón da más recorrido; se queda corto sin peso.' },
  { id: 'gemelos-sentado', name: 'Gemelos sentado en máquina', source: '0594', equipment: 'maquina', primary: ['gemelo'], secondary: [], level: 1, why: 'Sentado el gemelo crece bastante menos.', study: 'gemelo' },

  // Abdomen
  { id: 'crunch-polea', name: 'Crunch en polea de rodillas', source: '0175', equipment: 'polea', primary: ['abdomen'], secondary: ['oblicuos'], level: 3, why: 'Fácil de subir de peso poco a poco.' },
  { id: 'crunch-maquina', name: 'Crunch en máquina', source: '1452', equipment: 'maquina', primary: ['abdomen'], secondary: ['oblicuos'], level: 3, why: 'Guiado y fácil de cargar.' },
  { id: 'elevacion-piernas-colgado', name: 'Elevación de rodillas colgado', source: '0472', equipment: 'corporal', primary: ['abdomen'], secondary: ['oblicuos', 'antebrazo'], level: 2, why: 'Sube también la cadera, no solo las piernas.' },
  { id: 'rueda-abdominal', name: 'Rueda abdominal', source: '0857', equipment: 'corporal', primary: ['abdomen'], secondary: ['oblicuos', 'dorsal'], level: 2, why: 'Muy intensa; para si se te arquea la espalda.', back: true },
  { id: 'abdominales', source: '0274', equipment: 'corporal', level: 2, why: 'Sencillos y sin material.' },
  { id: 'crunch-inverso', name: 'Crunch inverso', source: '0872', equipment: 'corporal', primary: ['abdomen'], secondary: ['oblicuos'], level: 2, why: 'Sube la cadera del suelo, sin tirar del cuello.' },
  { id: 'dead-bug', source: '0276', equipment: 'corporal', level: 2, why: 'Enseña a mantener la espalda baja quieta.' },
  { id: 'plancha-frontal', source: '2135', equipment: 'corporal', level: 2, why: 'Aguantar sin mover la espalda; con disco cuando sea fácil.' },
  { id: 'plancha-lateral', source: '0705', equipment: 'corporal', level: 3, why: 'Oblicuos sin girar ni doblar la espalda.' },
  { id: 'press-pallof-polea', source: '0979', equipment: 'polea', level: 3, why: 'Oblicuos evitando el giro, y se sube de peso.' },
  { id: 'rodillas-colgado-lateral', name: 'Rodillas al lado colgado', source: '1761', equipment: 'corporal', primary: ['oblicuos'], secondary: ['abdomen', 'antebrazo'], level: 2, why: 'Oblicuos y abdomen a la vez.' },
  { id: 'crunch-oblicuo', name: 'Crunch oblicuo en el suelo', source: '0635', equipment: 'corporal', primary: ['oblicuos'], secondary: ['abdomen'], level: 1, why: 'Sin material; cuesta añadir peso.' },
  { id: 'inclinacion-lateral', name: 'Inclinación lateral con mancuerna', source: '0407', equipment: 'mancuernas', primary: ['oblicuos'], secondary: [], level: 1, why: 'Dobla la espalda de lado con peso.', back: true },

  ...MORE_EXERCISES,
];
