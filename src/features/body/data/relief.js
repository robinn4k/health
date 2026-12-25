// «Aliviar»: qué hacer en casa con una zona tensa o cargada. Son cuidados
// generales, sacados de las guías enlazadas; no diagnostican ni sustituyen a un
// profesional. La zona lumbar no tiene ejercicios a propósito.
//
// steps:     { title, text }, en orden
// stretches: ids de stretches.js
// seekHelp:  cuándo dejar de probar en casa

const NHS_STRAINS = { label: 'NHS, tirones y esguinces', url: 'https://www.nhs.uk/conditions/sprains-and-strains/' };
const NHS_NECK = { label: 'NHS, dolor de cuello', url: 'https://www.nhs.uk/conditions/neck-pain/' };
const ROLLER = { label: 'Revisión de estudios sobre el rodillo', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10893730/' };

const heat = { title: 'Calor', text: 'Pon algo caliente envuelto en un paño, de 15 a 20 minutos.' };
const ball = (where) => ({
  title: 'Masaje con pelota',
  text: `${where} Muévete despacio 1 o 2 minutos, con una presión que puedas aguantar respirando tranquilo. Nunca sobre el hueso.`,
});
const roller = (where) => ({
  title: 'Masaje con rodillo',
  text: `${where} Rueda despacio 1 o 2 minutos, sin pasar por encima de la articulación.`,
});

export const RELIEF = [
  {
    id: 'mandibula', name: 'Mandíbula', detail: 'Bruxismo: apretar o rechinar los dientes', muscles: [],
    intro: 'Esto puede aliviar la tensión y el dolor, pero no cura el bruxismo ni protege los dientes.',
    steps: [
      { title: 'Suelta la mandíbula', text: 'Labios juntos, dientes separados y la lengua apoyada en el paladar. Los dientes solo deberían tocarse al comer. Compruébalo varias veces al día: un aviso en el móvil ayuda.' },
      { title: 'Calor o frío', text: 'Lo que más te alivie, envuelto en un paño: calor, de 15 a 20 minutos, dos veces al día; frío, 5 minutos.' },
      { title: 'Masaje en la mejilla', text: 'Aprieta un momento los dientes y busca el músculo que se abulta, cerca del ángulo de la mandíbula. Suelta y masajéalo con las yemas, en círculos suaves, 1 o 2 minutos por lado.' },
      { title: 'Masaje en la sien', text: 'Igual, con círculos lentos, 1 minuto por lado.' },
      { title: 'Abre con la lengua en el paladar', text: 'Sin despegar la lengua, abre y cierra despacio y en línea recta, alrededor de 1 minuto. Para si duele o se traba.' },
      { title: 'Antes de dormir', text: 'Un rato tranquilo y una hora fija para acostarte. Evita dormir boca abajo y reduce la cafeína, el alcohol y el tabaco.' },
      { title: 'Evita forzarla', text: 'Nada de chicle, uñas ni bolígrafos, ni de bostezar muy abierto. Si te duele, come blando y en trozos pequeños.' },
      { title: 'En el entreno', text: 'Fíjate en si aprietas los dientes al hacer fuerza. Suelta la mandíbula y echa el aire al empujar.' },
    ],
    stretches: ['estirar-cuello'],
    seekHelp: [
      'Pide cita con tu dentista si rechinas de noche, si te duele la mandíbula, la cara o el oído, o si tienes dientes gastados, rotos o sensibles. Puede hacerte una férula, que los protege.',
      'Pide cita médica pronto si se te traba la boca, no puedes abrirla bien o comer, tienes dolores de cabeza fuertes y frecuentes, dolor al tocarte la sien o cambios en la vista.',
      'Llama al 112 si el dolor de mandíbula viene con opresión en el pecho, falta de aire o sudor frío.',
    ],
    evidence: 'En los estudios, los ejercicios y el masaje bajan algo el dolor, aunque la certeza es baja. El masaje funcionó mejor junto con la férula.',
    sources: [
      { label: 'NHS, bruxismo', url: 'https://www.nhs.uk/conditions/teeth-grinding/' },
      { label: 'NHS, dolor de mandíbula', url: 'https://www.nhs.uk/conditions/temporomandibular-disorder-tmd/' },
      { label: 'NHS Borders, ejercicios', url: 'https://www.rightdecisions.scot.nhs.uk/patient-information-leaflets/primary-community-services/physiotherapy/temporomandibular-joint-tmj-pain-a-guide-for-patients/' },
      { label: 'Revisión sobre ejercicios', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10382173/' },
      { label: 'Estudio sobre masaje y férula', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4691579/' },
    ],
  },
  {
    id: 'cuello', name: 'Cuello y trapecio', detail: 'Hombros cargados o cuello rígido', muscles: ['trapecio'],
    steps: [
      heat,
      { title: 'Mueve el cuello', text: 'Gira la cabeza despacio a un lado y al otro, y luego inclínala, alrededor de 1 minuto. Llega solo hasta donde no duela.' },
      { title: 'Masaje con la mano', text: 'Con la mano contraria, amasa la parte de arriba del hombro 1 o 2 minutos. No aprietes por delante del cuello.' },
      { title: 'Cambia de postura', text: 'Levántate a menudo si pasas horas sentado y evita dormir boca abajo.' },
    ],
    stretches: ['estirar-cuello', 'estirar-espalda-media'],
    seekHelp: [
      'Pide cita si no mejora en unas semanas, o si notas hormigueo, un brazo frío o que pierdes fuerza.',
      'Ve a urgencias si empezó tras un golpe o accidente fuerte, o si tienes fiebre y no puedes doblar el cuello.',
    ],
    sources: [NHS_NECK],
  },
  {
    id: 'hombro-pecho', name: 'Pecho y hombro', detail: 'Hombros hacia delante o pecho cargado', muscles: ['pecho', 'hombro-anterior'],
    steps: [heat, ball('De pie, frente a una pared, pon una pelota de tenis entre el pecho y la pared, por debajo de la clavícula.')],
    stretches: ['estirar-hombro-y-pecho', 'estirar-pecho-abrir-brazos', 'estirar-hombro-cruzado'],
    seekHelp: [
      'Llama al 112 si notas opresión en el pecho, falta de aire, sudor frío o dolor que baja por el brazo.',
      'Pide cita si no puedes levantar el brazo o si el hombro te despierta por la noche.',
    ],
    sources: [ROLLER],
  },
  {
    id: 'espalda-alta', name: 'Espalda alta', detail: 'Tensión entre los omóplatos y en los costados', muscles: ['espalda-media', 'dorsal'],
    steps: [heat, ball('De espaldas a una pared, pon una pelota de tenis entre el omóplato y la columna.')],
    stretches: ['estirar-espalda-media', 'estirar-dorsal', 'estirar-dorsal-tumbado'],
    seekHelp: [
      'Pide cita si dura más de unas semanas, empeora por la noche, tienes fiebre o has perdido peso sin querer.',
      'Llama al 112 si viene con dolor en el pecho o falta de aire.',
    ],
    sources: [{ label: 'NHS, dolor de espalda', url: 'https://www.nhs.uk/conditions/back-pain/' }, ROLLER],
  },
  {
    id: 'antebrazo', name: 'Antebrazo', detail: 'Agarre cargado tras tirar o hacer curl', muscles: ['antebrazo'],
    steps: [heat, ball('Apoya el antebrazo en una mesa, con una pelota de tenis debajo.')],
    stretches: ['estirar-antebrazo'],
    seekHelp: ['Pide cita si se te duermen los dedos, pierdes fuerza en la mano o te duele el codo durante semanas.'],
    sources: [NHS_STRAINS, ROLLER],
  },
  {
    id: 'gluteo', name: 'Glúteo y cadera', detail: 'Glúteo cargado o cadera rígida', muscles: ['gluteo'],
    steps: [heat, ball('Sentado en el suelo, con las manos detrás, pon una pelota de tenis debajo de un glúteo.')],
    stretches: ['estirar-gluteo', 'estirar-cadera-zancada', 'estirar-cadera-rana'],
    seekHelp: ['Pide cita si el dolor baja por la pierna, o si notas hormigueo o que pierdes fuerza.'],
    sources: [NHS_STRAINS, ROLLER],
  },
  {
    id: 'cuadriceps', name: 'Cuádriceps', detail: 'Parte de delante del muslo', muscles: ['cuadriceps'],
    steps: [heat, roller('Boca abajo, apoyado en los antebrazos, pon el rodillo debajo de los muslos.')],
    stretches: ['estirar-cuadriceps', 'estirar-cuadriceps-banda'],
    seekHelp: ['Pide cita si la rodilla se hincha, se bloquea o falla.'],
    sources: [NHS_STRAINS, ROLLER],
  },
  {
    id: 'femoral', name: 'Femoral', detail: 'Parte de atrás del muslo', muscles: ['femoral'],
    steps: [heat, roller('Sentado en el suelo, con las manos detrás, pon el rodillo debajo de los muslos.')],
    stretches: ['estirar-femoral', 'estirar-femoral-pelota'],
    seekHelp: ['Pide cita si fue un pinchazo de golpe, hay un moratón o el dolor baja desde la espalda.'],
    sources: [NHS_STRAINS, ROLLER],
  },
  {
    id: 'gemelo', name: 'Gemelo', detail: 'Pantorrilla cargada o con calambres', muscles: ['gemelo'],
    warning: 'Si una pantorrilla está hinchada, caliente o de otro color, no la masajees: puede ser un trombo. Ve a urgencias.',
    steps: [heat, roller('Sentado en el suelo, pon el rodillo debajo de la pantorrilla.')],
    stretches: ['estirar-gemelo', 'estirar-gemelo-banda'],
    seekHelp: [
      'Llama al 112 si además te falta el aire o te duele el pecho.',
      'Pide cita si fue un pinchazo de golpe o no puedes ponerte de puntillas.',
    ],
    sources: [{ label: 'NHS, trombosis', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/' }, NHS_STRAINS, ROLLER],
  },
  {
    id: 'lumbar', name: 'Zona lumbar', detail: 'Parte baja de la espalda', muscles: ['lumbar'],
    intro: 'Aquí la app no propone ejercicios ni masajes: cuáles te convienen debe decirlo tu fisio.',
    steps: [
      { title: 'Sigue en movimiento', text: 'Camina y haz tu día normal dentro de lo que puedas. Estar en la cama no ayuda.' },
      { title: 'Calor o frío', text: 'Lo que más te alivie, envuelto en un paño, hasta 20 minutos.' },
    ],
    stretches: [],
    seekHelp: [
      'Ve a urgencias si notas hormigueo o debilidad en las dos piernas, se te duerme la zona del sillín o cambia tu forma de orinar o defecar.',
      'Pide cita si no mejora en unas semanas, empeora por la noche, tienes fiebre o el dolor baja por la pierna.',
    ],
    sources: [{ label: 'NHS, dolor de espalda', url: 'https://www.nhs.uk/conditions/back-pain/' }],
  },
];

export const FRESH_INJURY = 'Si ha sido un tirón, un golpe o está hinchado, los primeros 2 o 3 días no le des calor ni masaje: frío envuelto en un paño, hasta 20 minutos, y descanso.';
