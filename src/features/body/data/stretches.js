// Catálogo de estiramientos.
//
// id:      también es el nombre de la imagen en public/ejercicios/. No se cambia.
// muscles: los que estira; el primero manda al agrupar.
// first:   músculos para los que es la primera opción, la que sale en «Mis series».
// hold:    solo si no vale el tiempo general, HOLD.
//
// Lumbar, abdomen y bíceps no tienen ninguno a propósito: la app lo dice en vez
// de proponer algo dudoso.

export const HOLD = 'Unos 30 segundos por lado, sin rebotes ni dolor.';

export const HOLD_STUDY = {
  text: 'Acuerdo de 20 especialistas de varios países: para ganar flexibilidad, de 30 a 120 segundos por músculo. Justo antes de hacer fuerza, mejor no pasar de 60.',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12305623/',
};

export const STRETCH_LIST = [
  {
    id: 'estirar-hombro-y-pecho', name: 'Pecho y hombro con palo', material: 'Palo o toalla',
    muscles: ['pecho', 'hombro-anterior'], first: ['pecho', 'hombro-anterior'],
    steps: ['Coge un palo o una toalla con las manos muy separadas.', 'Con los brazos estirados, súbelo despacio por encima de la cabeza hasta notar el estiramiento.'],
  },
  {
    id: 'estirar-pecho-abrir-brazos', name: 'Abrir los brazos', material: 'Sin material',
    muscles: ['pecho', 'hombro-anterior'], hold: 'Unos 30 segundos, abriendo y cerrando despacio.',
    steps: ['De pie, estira los brazos al frente, a la altura de los hombros.', 'Ábrelos despacio hasta notar el pecho y vuelve.', 'No arquees la espalda para llegar más lejos.'],
  },
  {
    id: 'estirar-pecho-pelota', name: 'Pecho con pelota grande', material: 'Pelota grande',
    muscles: ['pecho', 'hombro-anterior'],
    steps: ['A cuatro patas, apoya un antebrazo en la pelota, a tu lado.', 'Baja el pecho despacio hacia el suelo hasta notar el estiramiento.'],
  },
  {
    id: 'estirar-hombro-cruzado', name: 'Brazo cruzado', material: 'Sin material',
    muscles: ['hombro-posterior', 'hombro-lateral'], first: ['hombro-posterior', 'hombro-lateral'],
    steps: ['Cruza un brazo por delante del pecho.', 'Acércalo con la otra mano, sin subir el hombro.'],
  },
  {
    id: 'estirar-triceps', name: 'Codo por detrás de la cabeza', material: 'Sin material',
    muscles: ['triceps'], first: ['triceps'],
    steps: ['Lleva una mano a la espalda por encima del hombro.', 'Con la otra mano, empuja el codo hacia atrás.'],
  },
  {
    id: 'estirar-antebrazo', name: 'Muñeca con el brazo estirado', material: 'Sin material',
    muscles: ['antebrazo'], first: ['antebrazo'],
    steps: ['Estira un brazo al frente.', 'Con la otra mano, tira de los dedos hacia ti.'],
  },
  {
    id: 'estirar-cuello', name: 'Cuello de lado', material: 'Sin material',
    muscles: ['trapecio'], first: ['trapecio'],
    steps: ['Siéntate o ponte de pie, con los hombros abajo.', 'Inclina la cabeza hacia un lado, como para acercar la oreja al hombro. No tires de ella.'],
  },
  {
    id: 'estirar-dorsal', name: 'Dorsal de rodillas', material: 'Sin material',
    muscles: ['dorsal'], first: ['dorsal'],
    steps: ['A cuatro patas, adelanta una mano.', 'Lleva la cadera hacia atrás hasta notar el costado.'],
  },
  {
    id: 'estirar-dorsal-banco', name: 'Dorsal y pecho en un banco', material: 'Banco',
    muscles: ['dorsal', 'pecho'],
    steps: ['Apoya las manos en el respaldo de un banco y da unos pasos atrás.', 'Con la espalda recta y las rodillas algo flexionadas, baja el pecho entre los brazos.'],
  },
  {
    id: 'estirar-dorsal-pelota', name: 'Dorsal con pelota grande', material: 'Pelota grande',
    muscles: ['dorsal'],
    steps: ['De rodillas, apoya los antebrazos en la pelota.', 'Hazla rodar hacia delante, despacio, hasta notar los costados.'],
  },
  {
    id: 'estirar-dorsal-tumbado', name: 'Dorsal tumbado de lado', material: 'Sin material',
    muscles: ['dorsal'],
    steps: ['Túmbate de lado, con las rodillas algo flexionadas.', 'Lleva el brazo de arriba por encima de la cabeza, como para alcanzar algo lejos.'],
  },
  {
    id: 'estirar-espalda-media', name: 'Brazos al frente', material: 'Sin material',
    muscles: ['espalda-media'], first: ['espalda-media'],
    steps: ['Junta las manos y estira los brazos al frente.', 'Separa los omóplatos, como si te tiraran de las manos.'],
  },
  {
    id: 'estirar-costado', name: 'Costado de pie', material: 'Sin material',
    muscles: ['oblicuos', 'dorsal'], first: ['oblicuos'],
    steps: ['De pie, pon una mano en la cabeza.', 'Inclínate despacio hacia el lado contrario, sin girar el cuerpo.'],
  },
  {
    id: 'estirar-costado-pelota', name: 'Costado sobre pelota grande', material: 'Pelota grande',
    muscles: ['oblicuos', 'dorsal'],
    steps: ['Apóyate de lado sobre la pelota, con los pies firmes en el suelo.', 'Estira el brazo de arriba por encima de la cabeza y relaja el costado.'],
  },
  {
    id: 'estirar-gluteo', name: 'Glúteo en una silla', material: 'Silla o banco',
    muscles: ['gluteo'], first: ['gluteo'],
    steps: ['Siéntate con la espalda recta y apoya un tobillo sobre la otra rodilla.', 'Inclínate un poco hacia delante desde la cadera.'],
  },
  {
    id: 'estirar-cadera-rana', name: 'Rana: ingles y cadera', material: 'Sin material',
    muscles: ['gluteo'], hold: 'Unos 30 segundos, con un vaivén lento.',
    steps: ['Apoya los antebrazos y las rodillas, bien separadas, sobre algo blando.', 'Lleva la cadera hacia atrás despacio, con la espalda recta, y vuelve.'],
  },
  {
    id: 'estirar-cuadriceps', name: 'Cuádriceps de lado', material: 'Sin material',
    muscles: ['cuadriceps'], first: ['cuadriceps'],
    steps: ['Túmbate de lado y coge el pie de arriba.', 'Acerca el talón al glúteo, con las rodillas juntas.'],
  },
  {
    id: 'estirar-cuadriceps-banda', name: 'Cuádriceps boca abajo con banda', material: 'Banda o toalla',
    muscles: ['cuadriceps'],
    steps: ['Boca abajo, pasa una banda por un pie.', 'Tira de ella para acercar el talón al glúteo, sin levantar la cadera.'],
  },
  {
    id: 'estirar-cuadriceps-cuatro-patas', name: 'Cuádriceps a cuatro patas', material: 'Sin material',
    muscles: ['cuadriceps'],
    steps: ['A cuatro patas sobre algo blando, coge un pie con la mano del lado contrario.', 'Acerca el talón al glúteo, sin hundir la espalda.'],
  },
  {
    id: 'estirar-cadera-zancada', name: 'Cadera en zancada', material: 'Sin material',
    muscles: ['cuadriceps', 'gluteo'],
    steps: ['Da un paso largo y deja atrás la otra pierna, casi estirada.', 'Baja la cadera despacio, con el tronco recto, hasta notar la parte de delante de la cadera.', 'El disco de la imagen no hace falta.'],
  },
  {
    id: 'estirar-cadera-pelota', name: 'Cadera con pelota grande', material: 'Pelota grande',
    muscles: ['cuadriceps'],
    steps: ['Siéntate de lado en la pelota, con una pierna delante y la otra estirada atrás.', 'Con el tronco recto, deja caer la cadera hasta notar la parte de delante.'],
  },
  {
    id: 'estirar-femoral', name: 'Femoral boca arriba', material: 'Sin material',
    muscles: ['femoral'], first: ['femoral'],
    steps: ['Boca arriba, sujeta un muslo con las dos manos.', 'Estira la rodilla despacio hasta notar la parte de atrás.'],
  },
  {
    id: 'estirar-femoral-pelota', name: 'Femoral sentado', material: 'Pelota o silla',
    muscles: ['femoral', 'gemelo'],
    steps: ['Siéntate y estira una pierna al frente, con el talón en el suelo.', 'Inclínate un poco desde la cadera, con la espalda recta.'],
  },
  {
    id: 'estirar-gemelo', name: 'Gemelo contra la pared', material: 'Pared',
    muscles: ['gemelo'], first: ['gemelo'],
    steps: ['Pon las manos en la pared y deja una pierna atrás, estirada.', 'Acércate a la pared sin levantar ese talón.'],
  },
  {
    id: 'estirar-gemelo-punta', name: 'Gemelo con la punta en la pared', material: 'Pared',
    muscles: ['gemelo'],
    steps: ['Apoya la punta de un pie en la pared, con el talón en el suelo.', 'Con la rodilla estirada, acerca la cadera a la pared.'],
  },
  {
    id: 'estirar-gemelo-banda', name: 'Gemelo tumbado con banda', material: 'Banda o toalla',
    muscles: ['gemelo'],
    steps: ['Boca arriba, pasa una banda por la punta de un pie.', 'Con esa pierna estirada, tira de la punta hacia ti.'],
  },
].map(stretch => ({ ...stretch, media: true }));

// { [músculo]: su primera opción }
export const STRETCHES = Object.fromEntries(
  STRETCH_LIST.flatMap(stretch => (stretch.first ?? []).map(muscle => [muscle, stretch]))
);
