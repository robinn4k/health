// Un estiramiento por músculo, para cuando se tensa. `id` es también el nombre de
// la imagen en public/ejercicios/. Los músculos que faltan no tienen ninguno a
// propósito: la app lo dice en vez de proponer algo dudoso.

const chest = {
  id: 'estirar-hombro-y-pecho', name: 'Pecho y hombro con palo', media: true,
  text: 'Coge un palo o una toalla con las manos muy separadas. Con los brazos estirados, súbelo despacio por encima de la cabeza hasta notar el estiramiento.',
};
const shoulder = {
  id: 'estirar-hombro-cruzado', name: 'Brazo cruzado', media: true,
  text: 'Cruza un brazo por delante del pecho y acércalo con la otra mano, sin subir el hombro.',
};

export const STRETCHES = {
  pecho: chest,
  'hombro-anterior': chest,
  'hombro-lateral': shoulder,
  'hombro-posterior': shoulder,
  triceps: {
    id: 'estirar-triceps', name: 'Codo por detrás de la cabeza', media: true,
    text: 'Lleva una mano a la espalda por encima del hombro y empuja el codo hacia atrás con la otra.',
  },
  antebrazo: {
    id: 'estirar-antebrazo', name: 'Muñeca con el brazo estirado', media: true,
    text: 'Estira un brazo al frente y, con la otra mano, tira de los dedos hacia ti.',
  },
  trapecio: {
    id: 'estirar-cuello', name: 'Cuello de lado', media: true,
    text: 'Inclina la cabeza hacia un lado, como para acercar la oreja al hombro, con los hombros abajo.',
  },
  dorsal: {
    id: 'estirar-dorsal', name: 'Dorsal de rodillas', media: true,
    text: 'A cuatro patas, adelanta una mano y lleva la cadera hacia atrás hasta notar el costado.',
  },
  'espalda-media': {
    id: 'estirar-espalda-media', name: 'Brazos al frente', media: true,
    text: 'Junta las manos, estira los brazos al frente y separa los omóplatos.',
  },
  oblicuos: {
    id: 'estirar-costado', name: 'Costado de pie', media: true,
    text: 'De pie, con una mano en la cabeza, inclínate despacio hacia el lado contrario.',
  },
  gluteo: {
    id: 'estirar-gluteo', name: 'Glúteo en una silla', media: true,
    text: 'Con la espalda recta, apoya un tobillo sobre la otra rodilla e inclínate un poco hacia delante.',
  },
  cuadriceps: {
    id: 'estirar-cuadriceps', name: 'Cuádriceps de lado', media: true,
    text: 'Túmbate de lado, coge el pie de arriba y acerca el talón al glúteo, con las rodillas juntas.',
  },
  femoral: {
    id: 'estirar-femoral', name: 'Femoral boca arriba', media: true,
    text: 'Boca arriba, sujeta un muslo con las dos manos y estira la rodilla despacio.',
  },
  gemelo: {
    id: 'estirar-gemelo', name: 'Gemelo contra la pared', media: true,
    text: 'Con las manos en la pared, deja una pierna atrás, estirada, y sin levantar el talón.',
  },
};
