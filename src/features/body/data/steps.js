// Cómo se hace cada ejercicio, en tres pasos (los de moreExercises.js llevan los suyos). Textos propios, escritos mirando la
// animación: los del dataset tenían fallos y pedían contar repeticiones.
export const STEPS = {
  'press-plano-mancuernas': [
    'Túmbate con los pies en el suelo y las mancuernas a los lados del pecho.',
    'Empuja hacia arriba hasta casi estirar los brazos.',
    'Baja despacio hasta notar que el pecho se estira.',
  ],
  'press-inclinado-mancuernas': [
    'Pon el banco a unos 30 grados y las mancuernas a la altura del pecho alto.',
    'Empuja hacia arriba sin separar la espalda del banco.',
    'Baja despacio, con los codos algo por debajo de los hombros.',
  ],
  'press-pecho-maquina': [
    'Ajusta el asiento para que las asas queden a media altura del pecho.',
    'Empuja al frente con los hombros atrás y pegados al respaldo.',
    'Vuelve despacio sin que las placas lleguen a apoyar.',
  ],
  'butterfly': [
    'Ajusta el asiento para que las manos queden a la altura del pecho.',
    'Junta los brazos delante, con los codos algo doblados.',
    'Abre despacio hasta notar que el pecho se estira.',
  ],
  'press-banca-plano': [
    'Túmbate con los ojos bajo la barra y agárrala algo más ancha que los hombros.',
    'Baja la barra controlada hasta tocar el pecho.',
    'Empuja hacia arriba. Pon los topes o pide ayuda si vas al fallo.',
  ],
  'press-inclinado-maquina': [
    'Ajusta el asiento para que las asas queden a la altura del pecho alto.',
    'Empuja hacia arriba y al frente sin subir los hombros.',
    'Vuelve despacio hasta notar que el pecho se estira.',
  ],
  'press-inclinado-multipower': [
    'Pon el banco a unos 30 grados, con la barra sobre el pecho alto.',
    'Coloca los topes, gira la barra para soltarla y bájala despacio.',
    'Empuja hacia arriba y vuelve a engancharla al terminar.',
  ],
  'press-inclinado-barra': [
    'Pon el banco a unos 30 grados y agarra la barra algo más ancha que los hombros.',
    'Bájala controlada hasta el pecho alto.',
    'Empuja hacia arriba. Pon los topes o pide ayuda si vas al fallo.',
  ],
  'cruces-polea': [
    'Pon las poleas arriba y da un paso al frente con los brazos abiertos.',
    'Junta las manos delante y abajo, con los codos algo doblados.',
    'Abre despacio hasta notar que el pecho se estira.',
  ],
  'cruces-polea-baja': [
    'Pon las poleas abajo y da un paso al frente con los brazos a los lados.',
    'Sube las manos hasta juntarlas a la altura del pecho.',
    'Baja despacio, con los codos siempre algo doblados.',
  ],
  'aperturas-mancuernas': [
    'Túmbate con las mancuernas sobre el pecho y las palmas enfrentadas.',
    'Abre los brazos en arco, con los codos algo doblados.',
    'Cierra por el mismo camino, como si abrazaras algo grande.',
  ],
  'fondos-paralelas': [
    'Sujétate en las barras con los brazos estirados y el tronco algo inclinado al frente.',
    'Baja doblando los codos hasta que los brazos queden casi horizontales.',
    'Empuja hacia arriba sin encoger los hombros.',
  ],
  'flexiones': [
    'Apoya las manos algo más anchas que los hombros, con el cuerpo recto.',
    'Baja hasta que el pecho casi toque el suelo.',
    'Empuja hacia arriba sin que se hunda la cadera.',
  ],
  'press-hombro-mancuernas': [
    'Siéntate con la espalda apoyada y las mancuernas a la altura de las orejas.',
    'Empuja hacia arriba hasta casi estirar los brazos.',
    'Baja despacio hasta la altura de los hombros.',
  ],
  'press-arnold-mancuernas': [
    'Siéntate con las mancuernas delante de los hombros y las palmas hacia ti.',
    'Sube girando las manos hasta que las palmas miren al frente.',
    'Baja haciendo el giro al revés.',
  ],
  'press-hombro-maquina': [
    'Ajusta el asiento para que las asas queden a la altura de los hombros.',
    'Empuja hacia arriba con la espalda apoyada.',
    'Baja despacio sin que el peso llegue a apoyar.',
  ],
  'press-hombro-multipower': [
    'Pon el respaldo casi recto, con la barra justo delante de la cara.',
    'Coloca los topes, suelta la barra y bájala hasta la barbilla.',
    'Empuja hacia arriba y engánchala al terminar.',
  ],
  'press-hombro-barra': [
    'Siéntate y sujeta la barra delante de los hombros.',
    'Empuja hacia arriba, apartando un poco la cabeza al pasar.',
    'Baja despacio hasta la barbilla, con los topes puestos.',
  ],
  'elevacion-frontal': [
    'De pie, con las mancuernas delante de los muslos.',
    'Sube los brazos al frente hasta la altura de los hombros.',
    'Baja despacio, sin balancear el tronco.',
  ],
  'elevacion-frontal-polea': [
    'Pon la polea abajo y ponte de espaldas, con la barra delante de los muslos.',
    'Sube los brazos al frente hasta la altura de los hombros.',
    'Baja despacio, sin balancear el tronco.',
  ],
  'elevacion-lateral': [
    'De pie, con las mancuernas a los lados y los codos algo doblados.',
    'Sube los brazos hacia los lados hasta la altura de los hombros.',
    'Baja despacio, sin coger impulso.',
  ],
  'elevacion-lateral-polea': [
    'Pon la polea abajo y agárrala con la mano más alejada.',
    'Sube el brazo hacia el lado hasta la altura del hombro.',
    'Baja despacio y repite con el otro brazo.',
  ],
  'elevacion-lateral-maquina': [
    'Ajusta el asiento para que las almohadillas queden junto a los codos.',
    'Sube los codos hacia los lados hasta la altura de los hombros.',
    'Baja despacio sin que las placas lleguen a apoyar.',
  ],
  'elevacion-escapular': [
    'De pie, con el tronco algo inclinado y las mancuernas a los lados.',
    'Sube los brazos algo por delante del cuerpo, en forma de V.',
    'Para a la altura de los hombros y baja despacio.',
  ],
  'pajaros-maquina': [
    'Siéntate mirando al respaldo, con las asas a la altura de los hombros.',
    'Abre los brazos hacia atrás, con los codos algo doblados.',
    'Vuelve despacio sin que las placas lleguen a apoyar.',
  ],
  'aperturas-inversas-polea': [
    'Pon las poleas arriba y agarra cada una con la mano contraria.',
    'Abre los brazos hacia atrás a la altura de los hombros.',
    'Vuelve despacio hasta cruzar las manos.',
  ],
  'pajaros-banco-inclinado': [
    'Apoya el pecho en el banco inclinado y deja colgar las mancuernas.',
    'Abre los brazos hacia los lados, con los codos algo doblados.',
    'Baja despacio, sin separar el pecho del banco.',
  ],
  'remo-cuerda-hombro-posterior': [
    'Pon la cuerda a la altura de la cara y da un paso atrás.',
    'Tira hacia la cara, con los codos altos y abiertos.',
    'Vuelve despacio hasta estirar los brazos.',
  ],
  'jalon-ancho': [
    'Siéntate con los muslos sujetos y agarra la barra bastante más ancha que los hombros.',
    'Lleva la barra al pecho alto bajando los codos.',
    'Sube despacio hasta estirar los brazos.',
  ],
  'jalon-normal': [
    'Siéntate con los muslos sujetos y agarra la barra algo más ancha que los hombros.',
    'Lleva la barra al pecho alto bajando los codos.',
    'Sube despacio hasta estirar los brazos.',
  ],
  'jalon-estrecho': [
    'Pon el agarre en V y siéntate con los muslos sujetos.',
    'Lleva las manos al pecho, con los codos pegados al cuerpo.',
    'Sube despacio hasta estirar los brazos.',
  ],
  'jalon-supino': [
    'Agarra la barra a la anchura de los hombros, con las palmas hacia ti.',
    'Lleva la barra al pecho alto bajando los codos.',
    'Sube despacio hasta estirar los brazos.',
  ],
  'jalon-neutro': [
    'Agarra las dos asas con las palmas enfrentadas.',
    'Baja los codos hacia los costados hasta la altura del pecho.',
    'Sube despacio hasta estirar los brazos.',
  ],
  'jalon-una-mano': [
    'Pon la polea arriba y agárrala con una mano, con el brazo estirado.',
    'Baja el codo hacia el costado sin girar el tronco.',
    'Vuelve despacio y repite con el otro brazo.',
  ],
  'dominadas': [
    'Cuélgate con las manos algo más anchas que los hombros y las palmas al frente.',
    'Sube llevando los codos hacia abajo hasta pasar la barbilla.',
    'Baja despacio hasta estirar los brazos.',
  ],
  'dominadas-supinas': [
    'Cuélgate con las manos a la anchura de los hombros y las palmas hacia ti.',
    'Sube llevando el pecho hacia la barra.',
    'Baja despacio hasta estirar los brazos.',
  ],
  'dominadas-neutras': [
    'Cuélgate de las asas con las palmas enfrentadas.',
    'Sube llevando los codos hacia los costados.',
    'Baja despacio hasta estirar los brazos.',
  ],
  'dominadas-asistidas': [
    'Elige la ayuda y apoya las rodillas en la almohadilla. Más placas es más ayuda.',
    'Sube llevando los codos hacia abajo hasta pasar la barbilla.',
    'Baja despacio hasta estirar los brazos.',
  ],
  'pullover-polea': [
    'Pon la polea arriba y agarra la barra con los brazos casi estirados.',
    'Baja la barra hasta los muslos sin doblar los codos.',
    'Sube despacio hasta notar que la espalda se estira.',
  ],
  'pullover-maquina': [
    'Siéntate, ajusta el cinturón si lo hay y coloca los brazos en las almohadillas.',
    'Baja los brazos en arco hasta el abdomen.',
    'Sube despacio hasta notar que la espalda se estira.',
  ],
  'remo-maquina': [
    'Ajusta el asiento y apoya el pecho, con los brazos estirados.',
    'Tira de las asas llevando los codos hacia atrás.',
    'Vuelve despacio, sin separar el pecho.',
  ],
  'remo-pecho-apoyado': [
    'Apoya el pecho en el banco inclinado y deja colgar las mancuernas.',
    'Lleva los codos hacia atrás hasta la altura del tronco.',
    'Baja despacio, sin separar el pecho del banco.',
  ],
  'remo-t-apoyado': [
    'Apoya el pecho en la almohadilla y agarra las asas.',
    'Tira hacia ti y junta los omóplatos arriba.',
    'Baja despacio hasta estirar los brazos.',
  ],
  'remo-polea-baja': [
    'Siéntate con los pies apoyados, las rodillas algo dobladas y la espalda recta.',
    'Lleva el agarre al abdomen, con los codos hacia atrás.',
    'Vuelve despacio, sin balancear el tronco.',
  ],
  'remo-mancuernas': [
    'Apoya una mano y la rodilla del mismo lado en el banco, con la espalda recta.',
    'Lleva el codo hacia la cadera.',
    'Baja despacio y repite con el otro lado.',
  ],
  'remo-alto-maquina': [
    'Ajusta el asiento y sujeta los muslos, con los brazos estirados hacia arriba.',
    'Tira de las asas hacia el pecho, con los codos abajo y atrás.',
    'Sube despacio hasta estirar los brazos.',
  ],
  'remo-invertido': [
    'Pon una barra fija a la altura de la cintura y cuélgate debajo, con el cuerpo recto.',
    'Lleva el pecho a la barra juntando los omóplatos.',
    'Baja despacio hasta estirar los brazos.',
  ],
  'encogimientos-mancuernas': [
    'De pie, con las mancuernas a los lados y los brazos estirados.',
    'Sube los hombros hacia las orejas y aguanta un segundo.',
    'Baja despacio, sin girar los hombros.',
  ],
  'encogimientos-polea': [
    'Pon la polea abajo y sujeta la barra delante de los muslos.',
    'Sube los hombros hacia las orejas y aguanta un segundo.',
    'Baja despacio, con los brazos siempre estirados.',
  ],
  'encogimientos-maquina': [
    'De pie entre las asas, agárralas con los brazos estirados.',
    'Sube los hombros hacia las orejas y aguanta un segundo.',
    'Baja despacio, sin doblar los codos.',
  ],
  'encogimientos-banco-inclinado': [
    'Siéntate con la espalda en el banco inclinado y las mancuernas colgando.',
    'Sube los hombros hacia las orejas y aguanta un segundo.',
    'Baja despacio, con los brazos siempre estirados.',
  ],
  'encogimientos-barra': [
    'Coge la barra de un soporte a media altura y ponte de pie, con la espalda recta.',
    'Sube los hombros hacia las orejas y aguanta un segundo.',
    'Baja despacio y deja la barra otra vez en el soporte.',
  ],
  'extension-espalda': [
    'Ajusta el banco para que la cadera pueda doblarse y sujeta los pies.',
    'Baja el tronco despacio, con la espalda recta.',
    'Sube hasta quedar en línea con las piernas, sin pasarte hacia atrás.',
  ],
  'curl-inclinado': [
    'Siéntate en un banco inclinado y deja colgar los brazos detrás del cuerpo.',
    'Sube las mancuernas sin adelantar los codos.',
    'Baja despacio hasta estirar los brazos.',
  ],
  'curl-predicador-barra-z': [
    'Apoya los brazos en el banco y agarra la barra con las palmas hacia arriba.',
    'Sube la barra sin separar los brazos del banco.',
    'Baja despacio hasta casi estirar los codos.',
  ],
  'curl-predicador-maquina': [
    'Ajusta el asiento para que los brazos queden bien apoyados.',
    'Sube las asas sin levantar los codos.',
    'Baja despacio hasta casi estirar los brazos.',
  ],
  'curl-biceps-barra': [
    'De pie, con la barra a la anchura de los hombros y las palmas al frente.',
    'Sube la barra con los codos pegados al cuerpo.',
    'Baja despacio, sin balancear la espalda.',
  ],
  'curl-barra-z': [
    'De pie, agarra la barra por las curvas, con las palmas hacia arriba.',
    'Sube la barra con los codos pegados al cuerpo.',
    'Baja despacio, sin balancear la espalda.',
  ],
  'curl-polea': [
    'Pon la polea abajo y agarra la barra con las palmas hacia arriba.',
    'Sube la barra con los codos quietos junto al cuerpo.',
    'Baja despacio hasta estirar los brazos.',
  ],
  'curl-mancuernas-alterno': [
    'De pie, con una mancuerna en cada mano y los brazos estirados.',
    'Sube una mancuerna girando la palma hacia arriba.',
    'Baja despacio y sigue con el otro brazo.',
  ],
  'curl-concentrado': [
    'Siéntate y apoya el codo en la parte interior del muslo.',
    'Sube la mancuerna sin mover el brazo del muslo.',
    'Baja despacio y repite con el otro brazo.',
  ],
  'curl-martillo': [
    'De pie, con una mancuerna en cada mano y las palmas hacia el cuerpo.',
    'Sube las mancuernas sin girar las manos.',
    'Baja despacio, con los codos quietos.',
  ],
  'curl-martillo-cruzado': [
    'De pie, con una mancuerna en cada mano y las palmas hacia el cuerpo.',
    'Sube una mancuerna cruzándola hacia el hombro contrario.',
    'Baja despacio y sigue con el otro brazo.',
  ],
  'extension-triceps-cabeza': [
    'Ponte de espaldas a la polea, con la cuerda detrás de la cabeza.',
    'Estira los codos hasta tener los brazos arriba.',
    'Vuelve despacio, con los codos cerca de la cabeza.',
  ],
  'triceps-cabeza-mancuerna': [
    'Siéntate y sujeta una mancuerna con las dos manos sobre la cabeza.',
    'Baja la mancuerna por detrás doblando los codos.',
    'Estira los brazos sin abrir los codos.',
  ],
  'extension-triceps-polea': [
    'Pon la polea arriba, con la barra V y los codos pegados al cuerpo.',
    'Empuja hacia abajo hasta estirar los brazos.',
    'Sube despacio, sin mover los codos.',
  ],
  'triceps-polea-cuerda': [
    'Pon la polea arriba, con la cuerda y los codos pegados al cuerpo.',
    'Empuja hacia abajo y separa un poco la cuerda al final.',
    'Sube despacio, sin mover los codos.',
  ],
  'extension-triceps-una-mano': [
    'Pon la polea arriba y agárrala con una mano, con el codo pegado al cuerpo.',
    'Empuja hacia abajo hasta estirar el brazo.',
    'Sube despacio y repite con el otro brazo.',
  ],
  'press-frances-barra': [
    'Túmbate con la barra sobre el pecho y los brazos estirados.',
    'Dobla los codos y baja la barra hacia la frente.',
    'Estira los brazos sin abrir los codos.',
  ],
  'press-banca-cerrado': [
    'Túmbate y agarra la barra a la anchura de los hombros.',
    'Bájala al pecho con los codos cerca del cuerpo.',
    'Empuja hacia arriba. Pon los topes o pide ayuda si vas al fallo.',
  ],
  'fondos-maquina': [
    'Siéntate con la espalda apoyada y agarra las asas a los lados.',
    'Empuja hacia abajo hasta estirar los brazos.',
    'Sube despacio, sin encoger los hombros.',
  ],
  'patada-triceps-polea': [
    'Inclina el tronco y pega el brazo al costado, con el codo doblado.',
    'Estira el brazo hacia atrás sin mover el codo.',
    'Vuelve despacio y repite con el otro brazo.',
  ],
  'flexiones-diamante': [
    'Apoya las manos juntas bajo el pecho, con el cuerpo recto.',
    'Baja con los codos cerca del cuerpo.',
    'Empuja hacia arriba sin que se hunda la cadera.',
  ],
  'fondos-banco': [
    'Apoya las manos en el borde del banco y saca la cadera por delante.',
    'Baja poco a poco doblando los codos, cerca del banco.',
    'Empuja hacia arriba. Para si te molesta el hombro.',
  ],
  'curl-muneca-barra': [
    'Apoya los antebrazos en el banco, con las palmas arriba y las muñecas fuera.',
    'Sube la barra doblando solo las muñecas.',
    'Baja despacio hasta notar que se estira.',
  ],
  'extension-muneca-barra': [
    'Apoya los antebrazos en el banco, con las palmas abajo y las muñecas fuera.',
    'Sube el dorso de las manos sin levantar los antebrazos.',
    'Baja despacio, con poco peso.',
  ],
  'curl-inverso-barra': [
    'De pie, agarra la barra con las palmas hacia abajo.',
    'Sube la barra con los codos pegados y las muñecas rectas.',
    'Baja despacio hasta estirar los brazos.',
  ],
  'colgado-pasivo': [
    'Agárrate a la barra con las dos manos, a la anchura de los hombros.',
    'Deja colgar el cuerpo con los brazos estirados y respira normal.',
    'Aguanta el tiempo marcado y baja apoyando los pies.',
  ],
  'farmer-walk': [
    'Coge una mancuerna pesada en cada mano y ponte recto.',
    'Camina con pasos cortos y los hombros atrás.',
    'Para antes de que se te abran las manos y deja el peso con cuidado.',
  ],
  'sentadilla-hack': [
    'Apoya la espalda y los hombros, con los pies a la anchura de los hombros.',
    'Baja despacio todo lo que puedas sin despegar la cadera.',
    'Empuja con todo el pie hasta casi estirar las rodillas.',
  ],
  'prensa-piernas': [
    'Apoya la espalda y pon los pies a la anchura de los hombros.',
    'Baja la plataforma hasta donde puedas sin despegar la cadera.',
    'Empuja sin llegar a bloquear las rodillas.',
  ],
  'extension-cuadriceps': [
    'Ajusta el respaldo para que la rodilla quede en el eje de la máquina.',
    'Estira las piernas hasta arriba y aguanta un segundo.',
    'Baja despacio sin que las placas lleguen a apoyar.',
  ],
  'sentadilla-goblet': [
    'Sujeta una mancuerna vertical contra el pecho, con los pies a la anchura de los hombros.',
    'Baja con el tronco recto y las rodillas en la dirección de los pies.',
    'Empuja con todo el pie para subir.',
  ],
  'sentadilla-mancuernas': [
    'De pie, con una mancuerna a cada lado y los pies a la anchura de los hombros.',
    'Baja doblando cadera y rodillas, con la espalda recta.',
    'Empuja con todo el pie para subir.',
  ],
  'sentadilla-barra': [
    'Apoya la barra en la parte alta de la espalda y sácala del soporte.',
    'Baja con la espalda recta y las rodillas en la dirección de los pies.',
    'Empuja con todo el pie para subir. Coloca siempre los topes.',
  ],
  'sentadilla-frontal': [
    'Apoya la barra en la parte delantera de los hombros, con los codos altos.',
    'Baja con el tronco lo más recto posible.',
    'Empuja con todo el pie para subir. Coloca siempre los topes.',
  ],
  'sentadilla-multipower': [
    'Apoya la barra en la parte alta de la espalda, con los pies algo adelantados.',
    'Coloca los topes, suelta la barra y baja despacio.',
    'Empuja con todo el pie y engánchala al terminar.',
  ],
  'sentadilla-bulgara': [
    'Apoya el empeine de atrás en un banco y adelanta el otro pie.',
    'Baja recto hasta que la rodilla de atrás quede cerca del suelo.',
    'Empuja con el pie de delante y luego cambia de pierna.',
  ],
  'zancada-atras-mancuernas': [
    'De pie, con una mancuerna a cada lado.',
    'Da un paso atrás y baja hasta acercar la rodilla al suelo.',
    'Empuja con el pie de delante para volver y cambia de pierna.',
  ],
  'subida-banco-mancuernas': [
    'Pon un pie entero sobre el banco, con una mancuerna a cada lado.',
    'Sube empujando solo con la pierna de arriba.',
    'Baja despacio y luego cambia de pierna.',
  ],
  'zancada-fija': [
    'Pon un pie delante y otro detrás, separados un paso largo.',
    'Baja recto hasta acercar la rodilla de atrás al suelo.',
    'Empuja con el pie de delante y luego cambia de pierna.',
  ],
  'sentadilla-sissy': [
    'Sujétate a algo fijo y levanta los talones.',
    'Dobla las rodillas y échate atrás, con rodillas, cadera y hombros en línea.',
    'Sube despacio. Baja solo hasta donde la rodilla vaya cómoda.',
  ],
  'curl-femoral-sentado': [
    'Ajusta el respaldo y sujeta los muslos, con el rodillo sobre los tobillos por detrás.',
    'Dobla las rodillas llevando los pies hacia abajo y atrás.',
    'Vuelve despacio hasta casi estirar las piernas.',
  ],
  'curl-femoral-tumbado': [
    'Túmbate boca abajo, con el rodillo justo encima de los talones.',
    'Dobla las rodillas sin levantar la cadera.',
    'Baja despacio hasta casi estirar las piernas.',
  ],
  'curl-femoral-rodilla': [
    'Apoya una rodilla y el tronco, con el rodillo encima del talón de la otra pierna.',
    'Dobla la rodilla llevando el talón hacia el glúteo.',
    'Baja despacio y luego cambia de pierna.',
  ],
  'puente-pies-banco': [
    'Túmbate boca arriba con los pies sobre un banco y las rodillas dobladas.',
    'Sube la cadera hasta alinear rodillas, cadera y hombros.',
    'Baja despacio, sin arquear la espalda.',
  ],
  'puente-pies-banco-barra': [
    'Túmbate con los pies en el banco y la barra sobre la cadera, con almohadilla.',
    'Sube la cadera sujetando la barra con las manos.',
    'Baja despacio, sin arquear la espalda.',
  ],
  'puente-gluteo-barra': [
    'Túmbate con las rodillas dobladas y la barra sobre la cadera, con almohadilla.',
    'Sube la cadera y aprieta los glúteos un segundo.',
    'Baja despacio, sin arquear la espalda.',
  ],
  'puente-gluteo': [
    'Túmbate boca arriba con las rodillas dobladas y los pies en el suelo.',
    'Sube la cadera y aprieta los glúteos un segundo.',
    'Baja despacio, sin arquear la espalda.',
  ],
  'puente-una-pierna': [
    'Túmbate con un pie en el suelo y la otra pierna estirada.',
    'Sube la cadera sin que se incline hacia un lado.',
    'Baja despacio y luego cambia de pierna.',
  ],
  'patada-gluteo-polea': [
    'Pon la tobillera en la polea baja y sujétate mirando a la máquina.',
    'Lleva la pierna hacia atrás sin arquear la espalda.',
    'Vuelve despacio y luego cambia de pierna.',
  ],
  'abduccion-maquina': [
    'Siéntate con la espalda apoyada y las almohadillas por fuera de las rodillas.',
    'Separa las piernas todo lo que puedas y aguanta un segundo.',
    'Junta despacio sin que las placas lleguen a apoyar.',
  ],
  'gemelos-de-pie': [
    'Apoya la punta de los pies en un disco o escalón, con una mancuerna a cada lado.',
    'Sube los talones todo lo que puedas y aguanta un segundo.',
    'Baja despacio hasta notar que el gemelo se estira.',
  ],
  'gemelos-maquina': [
    'Pon los hombros bajo las almohadillas y la punta de los pies en el escalón.',
    'Sube los talones todo lo que puedas y aguanta un segundo.',
    'Baja despacio, con las rodillas casi estiradas.',
  ],
  'gemelos-prensa': [
    'Apoya solo la punta de los pies en la parte baja de la plataforma.',
    'Empuja estirando los tobillos, con las rodillas casi estiradas.',
    'Vuelve despacio hasta notar que el gemelo se estira.',
  ],
  'gemelos-una-pierna': [
    'Apoya la punta de un pie, con una mancuerna en una mano y la otra en la pared.',
    'Sube el talón todo lo que puedas y aguanta un segundo.',
    'Baja despacio y luego cambia de pierna.',
  ],
  'gemelos-escalon': [
    'Apoya la punta de los pies en un escalón y sujétate a algo.',
    'Sube los talones todo lo que puedas y aguanta un segundo.',
    'Baja los talones despacio por debajo del escalón.',
  ],
  'gemelos-sentado': [
    'Siéntate con la almohadilla sobre los muslos y la punta de los pies en el apoyo.',
    'Sube los talones todo lo que puedas y aguanta un segundo.',
    'Baja despacio hasta notar que se estira.',
  ],
  'crunch-polea': [
    'Arrodíllate ante la polea alta y sujeta la cuerda junto a la cabeza.',
    'Encoge el tronco llevando los codos hacia los muslos.',
    'Sube despacio, sin tirar con los brazos.',
  ],
  'crunch-maquina': [
    'Siéntate con la espalda apoyada y agarra las asas.',
    'Encoge el tronco acercando el pecho a la cadera.',
    'Vuelve despacio sin que las placas lleguen a apoyar.',
  ],
  'elevacion-piernas-colgado': [
    'Cuélgate de la barra con los brazos estirados.',
    'Sube las rodillas y encoge también la cadera.',
    'Baja despacio, sin balancearte.',
  ],
  'rueda-abdominal': [
    'Arrodíllate con la rueda delante y el abdomen apretado.',
    'Rueda al frente solo hasta donde puedas sin arquear la espalda.',
    'Vuelve tirando con el abdomen.',
  ],
  'abdominales': [
    'Túmbate con las rodillas dobladas y los pies en el suelo.',
    'Despega los hombros del suelo encogiendo el abdomen.',
    'Baja despacio, sin tirar del cuello.',
  ],
  'crunch-inverso': [
    'Túmbate con las piernas en alto y las rodillas dobladas.',
    'Despega la cadera del suelo llevando las rodillas al pecho.',
    'Baja despacio, sin coger impulso.',
  ],
  'dead-bug': [
    'Túmbate con los brazos hacia el techo y las rodillas a 90 grados.',
    'Estira un brazo y la pierna contraria, con la espalda baja pegada al suelo.',
    'Vuelve despacio y sigue con el otro lado.',
  ],
  'plancha-frontal': [
    'Apoya los antebrazos bajo los hombros y las puntas de los pies.',
    'Mantén el cuerpo recto, con abdomen y glúteos apretados.',
    'Aguanta el tiempo marcado sin que se hunda la cadera.',
  ],
  'plancha-lateral': [
    'Túmbate de lado con el antebrazo bajo el hombro.',
    'Sube la cadera hasta que el cuerpo quede recto.',
    'Aguanta el tiempo marcado y cambia de lado.',
  ],
  'press-pallof-polea': [
    'Pon la polea a la altura del pecho y colócate de lado a ella.',
    'Estira los brazos al frente sin dejar que te gire.',
    'Vuelve al pecho despacio y luego cambia de lado.',
  ],
  'rodillas-colgado-lateral': [
    'Cuélgate de la barra con los brazos estirados.',
    'Sube las rodillas hacia un lado, encogiendo el costado.',
    'Baja despacio y sigue con el otro lado.',
  ],
  'crunch-oblicuo': [
    'Túmbate con las rodillas dobladas y las manos junto a la cabeza.',
    'Despega un hombro llevándolo hacia la rodilla contraria.',
    'Baja despacio, sin tirar del cuello.',
  ],
  'inclinacion-lateral': [
    'De pie, con una mancuerna en una mano y la otra en la cabeza.',
    'Inclínate despacio hacia el lado de la mancuerna.',
    'Sube con el costado contrario y luego cambia de lado.',
  ],
};
