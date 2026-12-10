/* =====================================================================
   ENTRENAMIENTO DE LEO
   =====================================================================
   Acá le enseñás a Leo qué responder. Cada bloque tiene:

     frases:    ejemplos de cómo lo puede escribir la persona.
                No hace falta poner tildes ni mayúsculas. Leo reconoce la
                frase aunque las palabras estén en otro orden, con otras
                palabras en el medio, o con pequeños errores ("ola", "grasias").
     respuesta: lo que Leo contesta (y dice en voz alta).
     botones:   (opcional) botones rápidos debajo de la respuesta:
                ['Texto del botón', 'destino']
                Destinos: una pantalla de la guía ('denuncia', 'pruebas',
                'prevencion', 'emergencia', 'a_hablar', 'j_contar', 'a_fotos',
                'j_fotos', 'a_extorsion', 'j_extorsion', 'a_encuentro',
                'j_encuentro', 'a_sospecha', 'j_raro'), los atajos 'x_fotos',
                'x_extorsion', 'x_encuentro', 'x_raro', o 'tel:911' para llamar.
     prioridad: (opcional) true = esta respuesta gana aunque el mensaje
                también hable de otro tema de la guía.
     urgente:   (opcional) true = gana siempre (riesgo para la vida).

   Para agregar uno: copiá un bloque { ... }, pegalo antes del ]; final
   y cambiale frases y respuesta. No te olvides de la coma entre bloques.

   Fuentes de teléfonos: 911 (emergencias), 102 (derechos de niñas, niños
   y adolescentes), 0800-999-0091 (urgencias de salud mental, Ministerio
   de Salud de la Nación, 24 h y gratis), Centro de Asistencia al Suicida
   (011) 5275-1135. Verificalos periódicamente.
   ===================================================================== */

const B_CONSULTAS = [['Le piden fotos o videos', 'x_fotos'], ['Amenazas o extorsión', 'x_extorsion'], ['Mensajes sospechosos', 'x_raro'], ['Cómo denunciar', 'denuncia']];

window.ENTRENAMIENTO = [

  /* ==================== RIESGO PARA LA VIDA (siempre primero) ==================== */

  {
    urgente: true,
    frases: ['me quiero matar', 'me quiero morir', 'no quiero vivir', 'no quiero vivir mas', 'quiero desaparecer', 'me voy a matar', 'pienso en matarme',
      'quiero suicidarme', 'suicidarme', 'suicidio', 'mejor me muero', 'no aguanto mas', 'no vale la pena vivir', 'terminar con todo', 'quitarme la vida',
      'me quiero lastimar', 'me lastimo', 'me estoy cortando', 'me corto los brazos', 'cortarme', 'quiero hacerme dano'],
    respuesta: 'Gracias por contármelo. Lo que estás sintiendo importa y no tenés que pasarlo solo ni sola. Si estás en peligro ahora, llamá al 911 o andá a la guardia más cercana. Podés llamar gratis, las 24 horas, a la línea de salud mental 0800-999-0091. Y si podés, contale ahora a un adulto de confianza que esté cerca. Lo que te pasó no es tu culpa y tiene salida.',
    botones: [['Llamar al 911', 'tel:911'], ['Llamar al 0800-999-0091', 'tel:08009990091'], ['Llamar a la Línea 102', 'tel:102']]
  },

  {
    urgente: true,
    frases: ['mi hijo se quiere matar', 'mi hija se quiere matar', 'mi hijo habla de suicidarse', 'mi hija habla de suicidarse', 'se quiere lastimar', 'se esta cortando', 'se lastima',
      'dijo que se quiere morir', 'habla de morirse'],
    respuesta: 'Eso es urgente y hay que tomarlo en serio. No lo dejes solo ni sola, quedate cerca y sacá de su alcance cualquier cosa con la que pueda lastimarse. Si hay peligro ahora, llamá al 911 o llevalo a la guardia. Para orientación, llamá gratis y las 24 horas al 0800-999-0091.',
    botones: [['Llamar al 911', 'tel:911'], ['Llamar al 0800-999-0091', 'tel:08009990091']]
  },

  /* ==================== CHARLA BÁSICA ==================== */

  {
    frases: ['hola', 'holis', 'buenas', 'buen dia', 'buenos dias', 'buenas tardes', 'buenas noches', 'hey', 'que tal', 'hola leo', 'hola que tal', 'alo'],
    respuesta: 'Hola. Estoy para ayudarte. Contame con tus palabras qué está pasando, o elegí una de las consultas.',
    botones: B_CONSULTAS
  },
  {
    frases: ['como estas', 'como andas', 'como va', 'todo bien', 'como te va'],
    respuesta: 'Bien, gracias por preguntar. Estoy acá para ayudarte. ¿Qué está pasando?'
  },
  {
    frases: ['quien sos', 'que sos', 'como te llamas', 'sos un robot', 'sos real', 'sos una persona', 'con quien hablo', 'sos policia', 'sos de la policia', 'sos una ia', 'sos inteligencia artificial'],
    respuesta: 'Soy Leo, un orientador virtual automático. No soy una persona: te doy pasos claros sobre qué hacer ante un caso de grooming y a dónde acudir. Si necesitás hablar con una persona, llamá a la Línea 102 o acercate a una comisaría.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Cómo denunciar', 'denuncia']]
  },
  {
    frases: ['gracias', 'muchas gracias', 'mil gracias', 'genial gracias', 'ok gracias', 'buenisimo', 'me ayudaste'],
    respuesta: 'De nada. Si necesitás algo más, escribime. Y recordá: si hay peligro, llamá al 911.'
  },
  {
    frases: ['chau', 'adios', 'nos vemos', 'hasta luego', 'me voy'],
    respuesta: 'Cuidate mucho. Podés volver cuando quieras. Ante cualquier peligro, llamá al 911.'
  },
  {
    frases: ['ok', 'dale', 'bueno', 'entiendo', 'listo', 'perfecto', 'si', 'ya'],
    respuesta: '¿Hay algo más en lo que te pueda ayudar?',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    frases: ['ayuda', 'ayudame', 'necesito ayuda', 'no se que hacer', 'que hago', 'que tengo que hacer', 'estoy desesperado', 'estoy desesperada', 'por favor ayuda'],
    respuesta: 'Estoy para ayudarte. Si hay un peligro ahora mismo, llamá al 911. Si no, contame qué pasó con tus palabras, o elegí lo que más se parece.',
    botones: [['Hay peligro ahora', 'emergencia'], ['Le piden fotos o videos', 'x_fotos'], ['Amenazas o extorsión', 'x_extorsion'], ['Mensajes sospechosos', 'x_raro']]
  },
  {
    frases: ['no entendes', 'no me entendes', 'no sirve', 'no me ayuda', 'respuesta mala'],
    respuesta: 'Perdón. Soy un asistente automático y a veces no entiendo bien. Probá contarlo con otras palabras, o hablá con una persona en la Línea 102 o en una comisaría.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Cómo denunciar', 'denuncia']]
  },

  /* ==================== QUÉ ES / DUDAS GENERALES ==================== */

  {
    frases: ['que es el grooming', 'que es grooming', 'que significa grooming', 'grooming', 'de que se trata', 'para que servis', 'que haces'],
    respuesta: 'El grooming es cuando un adulto contacta a una niña, niño o adolescente por internet (redes, juegos, chats) para ganarse su confianza y conseguir fotos íntimas o un encuentro. En Argentina es un delito. Te puedo explicar las señales de alerta, qué hacer y cómo denunciar.',
    botones: [['Señales de alerta', 'prevencion'], ['Cómo denunciar', 'denuncia']]
  },
  {
    frases: ['es delito', 'es ilegal', 'va preso', 'lo pueden detener', 'que le pasa al acosador', 'tiene pena', 'que pena tiene'],
    respuesta: 'Sí. En Argentina el grooming es delito: está en el artículo 131 del Código Penal (Ley 26.904). Por eso es importante guardar las pruebas y hacer la denuncia. Qué pena corresponde lo decide la Justicia en cada caso.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['como se si es grooming', 'esto es grooming', 'es grooming o no', 'no se si es grooming', 'sera grooming', 'es normal que un adulto'],
    respuesta: 'Algunas señales: es un adulto (o dice ser de tu edad pero no estás seguro), te halaga mucho, te pide secreto, quiere pasar a otra app privada, te hace regalos o recargas, te pide fotos o encontrarse. Si aparece alguna de estas cosas, tratalo como grooming: guardá las pruebas y hablalo con un adulto de confianza.',
    botones: [['Señales de alerta', 'prevencion'], ['Cómo guardar pruebas', 'pruebas']]
  },
  {
    prioridad: true,
    frases: ['dice que tiene mi edad', 'dice que es de mi edad', 'como se si es adulto', 'no se si es un adulto', 'no se cuantos anos tiene', 'perfil falso', 'no se quien es', 'dice que tiene mi edad', 'tiene mi edad', 'dice que tiene 13', 'dice que tiene 14', 'dice que tiene 15', 'dice que tiene 16', 'dice que tiene 17', 'dice que es un chico', 'dice que es una chica'],
    respuesta: 'Mucha gente miente su edad en internet: fotos robadas, perfiles falsos, voces que no muestran. Si te pide fotos, secreto o encontrarse, no importa la edad que diga: cortá la conversación, guardá capturas y contale a un adulto de confianza.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['es mi novio', 'es mi novia', 'estamos de novios', 'estoy enamorado', 'estoy enamorada', 'dice que me ama', 'es mayor que yo pero me quiere'],
    respuesta: 'Entiendo que lo sientas así. Pero un adulto que busca una relación con alguien menor de edad, le pide fotos o secretos, está haciendo algo que no está bien, aunque sea cariñoso. No es tu culpa. Te recomiendo hablarlo con un adulto de confianza o con la Línea 102.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['me manda fotos de el', 'me mando fotos de el', 'me manda fotos desnudo', 'me mando fotos desnudo', 'me manda videos porno', 'me mostro sus partes', 'me manda cosas sexuales', 'le manda fotos desnudo'],
    respuesta: 'Que un adulto le mande imágenes sexuales a un menor también puede ser delito. No respondas ni reenvíes esas imágenes. Guardá capturas del chat y del perfil (sin descargar las imágenes) y hacé la denuncia.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['videollamada', 'prender la camara', 'que prenda la camara', 'me pide camara', 'llamada de video'],
    respuesta: 'Si un adulto le pide a un chico o una chica prender la cámara, sacarse ropa o hacer cosas en videollamada, es una señal grave. Cortá la llamada, no vuelvas a atender, guardá capturas del perfil y del chat, y contale a un adulto de confianza.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['me ofrece plata', 'me ofrece dinero', 'me ofrece regalos', 'me hace regalos', 'me paga', 'me carga el celular', 'me ofrece recargas', 'me regala skins', 'me regala diamantes', 'me regala robux', 'me ofrece pavos'],
    respuesta: 'Regalos, recargas, plata o cosas para juegos son una forma típica de ganarse la confianza para después pedir algo a cambio. No aceptes nada más, guardá capturas y contale a un adulto de confianza. Si ya aceptaste, no pasa nada: no es tu culpa.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['me hackearon', 'me robaron la cuenta', 'entro a mi cuenta', 'tiene mi contrasena', 'me suplanta', 'se hace pasar por mi'],
    respuesta: 'Si alguien entró a tu cuenta: desde otro dispositivo cambiá la contraseña, cerrá las sesiones abiertas y activá la verificación en dos pasos. Avisá a tus contactos. Si usa tu cuenta para amenazarte o pedir fotos, guardá capturas y hacé la denuncia.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },

  /* ==================== EMOCIONES (chicos y chicas) ==================== */

  {
    prioridad: true,
    frases: ['es mi culpa', 'fue mi culpa', 'yo tuve la culpa', 'yo le mande', 'yo acepte', 'soy un tonto', 'soy una tonta', 'que estupido', 'que estupida', 'me lo busque'],
    respuesta: 'No es tu culpa. El adulto es el que hizo algo mal y el que cometió un delito, aunque vos hayas respondido o mandado algo. Muchos chicos y chicas pasan por esto, y se puede resolver. Lo más importante ahora es contarle a un adulto de confianza.',
    botones: [['No me animo a contarle a nadie', 'j_contar'], ['Llamar a la Línea 102', 'tel:102']]
  },
  {
    prioridad: true,
    frases: ['tengo miedo', 'estoy asustado', 'estoy asustada', 'tengo mucho miedo', 'no puedo dormir', 'estoy mal', 'me siento mal', 'no paro de llorar', 'estoy angustiado', 'estoy angustiada'],
    respuesta: 'Es normal sentir miedo o angustia con algo así, y está bien pedir ayuda. No estás solo ni sola. Contale a un adulto de confianza hoy. Si querés hablar con alguien ahora, la Línea 102 es gratuita. Si sentís que no podés más, llamá al 0800-999-0091, que atiende las 24 horas.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Llamar al 0800-999-0091', 'tel:08009990091'], ['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['me da verguenza', 'me muero de verguenza', 'que van a pensar', 'se van a enterar todos', 'en el colegio se van a enterar', 'mis amigos se van a enterar'],
    respuesta: 'Entiendo la vergüenza, pero vos no hiciste nada malo. Las personas que te quieren van a querer ayudarte. Y en una denuncia los datos de un menor se cuidan. Empezá contándole a una sola persona de confianza.',
    botones: [['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['me van a retar', 'me van a castigar', 'me van a sacar el celular', 'mis papas me van a matar', 'mis viejos me van a matar', 'se van a enojar'],
    respuesta: 'Puede que al principio se preocupen o se enojen, pero lo más importante para ellos es que estés bien. Podés empezar diciendo: "Me pasó algo en internet y necesito ayuda, no me retes". Si no te animás con tus papás, buscá a otro adulto de confianza: un familiar, un profe o alguien del gabinete de la escuela.',
    botones: [['No me animo a contarle a nadie', 'j_contar'], ['Llamar a la Línea 102', 'tel:102']]
  },
  {
    prioridad: true,
    frases: ['no me creen', 'mis papas no me creen', 'nadie me cree', 'no me dan bola', 'no me escuchan'],
    respuesta: 'Lo siento mucho. Seguí buscando a alguien que te escuche: otro familiar, un profe, el preceptor o el gabinete de la escuela. También podés llamar a la Línea 102, que es gratuita y atiende a chicos y adolescentes. Mostrarles las capturas puede ayudar a que te crean.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Cómo guardar pruebas', 'pruebas']]
  },
  {
    prioridad: true,
    frases: ['no tengo a nadie', 'estoy solo', 'estoy sola', 'no tengo con quien hablar', 'no confio en nadie'],
    respuesta: 'No estás solo ni sola. Podés llamar a la Línea 102: es gratuita y atiende a chicos y adolescentes. También podés hablar con alguien de la escuela, como el gabinete, un profe o el preceptor. Si hay peligro, llamá al 911.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Llamar al 911', 'tel:911']]
  },
  {
    prioridad: true,
    frases: ['me dijo que no le cuente a nadie', 'me pide que no le cuente', 'me pidio secreto', 'es un secreto', 'dice que es nuestro secreto', 'no le cuentes a tus papas'],
    respuesta: 'Cuando un adulto te pide guardar un secreto así, es una señal de alerta: lo hace para protegerse él, no a vos. Ese secreto no hay que guardarlo. Contale a un adulto de confianza.',
    botones: [['No me animo a contarle a nadie', 'j_contar'], ['Cómo guardar pruebas', 'pruebas']]
  },
  {
    prioridad: true,
    frases: ['dice que si cuento me pasa algo', 'me amenaza si cuento', 'si le cuento a alguien', 'dice que le va a hacer algo a mi familia', 'amenaza a mi familia', 'sabe donde estudio'],
    respuesta: 'Esas amenazas son para que tengas miedo y no hables. Contarlo es justamente lo que te protege. Contale hoy a un adulto de confianza. Si te amenaza con hacerte daño a vos o a tu familia, o sabe dónde estás, llamá al 911.',
    botones: [['Llamar al 911', 'tel:911'], ['Lo amenazan', 'x_extorsion']]
  },

  /* ==================== PRUEBAS (casos difíciles) ==================== */

  {
    prioridad: true,
    frases: ['ya borre todo', 'borre el chat', 'borre los mensajes', 'lo bloquee y borre', 'ya lo bloquee', 'borro la cuenta', 'se borraron los mensajes', 'elimino la cuenta', 'mensajes temporales'],
    respuesta: 'No te preocupes, igual se puede denunciar. Anotá todo lo que recuerdes: nombre de usuario, la app, fechas y lo que te dijo. Si tenés otras capturas, mensajes en otro dispositivo o alguien más habló con esa persona, guardalo. La investigación puede pedir datos a las plataformas.',
    botones: [['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['como saco captura', 'como hago captura', 'como saco una captura', 'como hago screenshot', 'como guardo el chat', 'exportar chat'],
    respuesta: 'En casi todos los celulares, la captura se hace apretando a la vez el botón de encendido y el de bajar volumen. Asegurate de que se vea el nombre de usuario, la fecha y la hora. Para guardar todo el chat, en WhatsApp podés usar "Exportar chat" desde el menú de la conversación.',
    botones: [['Cómo guardar pruebas', 'pruebas']]
  },
  {
    prioridad: true,
    frases: ['puedo mandar las fotos a la policia', 'mando las fotos como prueba', 'reenvio las fotos', 'guardo las fotos de mi hija', 'guardo las fotos de mi hijo', 'muestro las fotos'],
    respuesta: 'No. Nunca descargues, reenvíes ni muestres imágenes íntimas de un menor, ni siquiera como prueba. Guardá capturas del chat donde no se vea el contenido íntimo y llevá el celular a la denuncia: la policía o la fiscalía se encargan del resto.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },

  /* ==================== DENUNCIA ==================== */

  {
    prioridad: true,
    frases: ['puedo denunciar por internet', 'denuncia online', 'denunciar online', 'denuncia virtual', 'denunciar sin ir'],
    respuesta: 'Para que la denuncia de grooming avance, lo más seguro es hacerla en persona en una comisaría o fiscalía, llevando el celular y las capturas. Si hay riesgo, llamá al 911 y la policía va a orientarte. Además, denunciá la cuenta dentro de la app.',
    botones: [['Cómo denunciar', 'denuncia'], ['Llamar al 911', 'tel:911']]
  },
  {
    prioridad: true,
    frases: ['puedo denunciar si soy menor', 'puedo denunciar solo', 'puedo denunciar sola', 'necesito a mis papas para denunciar', 'tengo que ir con un adulto'],
    respuesta: 'Si sos menor, lo mejor es ir con un adulto de confianza, que no tiene que ser tu mamá o tu papá: puede ser otro familiar o alguien de la escuela. Si no tenés a quién, llamá a la Línea 102 y te orientan.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['denuncia anonima', 'puedo denunciar anonimo', 'sin dar mi nombre', 'que no sepan que fui yo', 'se va a enterar que lo denuncie'],
    respuesta: 'La denuncia de grooming normalmente necesita los datos de quien denuncia y de la víctima, pero los datos de un menor se protegen. Si tenés miedo de que el acosador se entere, contalo al denunciar: la policía y la fiscalía pueden tomar medidas para cuidarte.',
    botones: [['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['cuanto tarda', 'cuanto demora la denuncia', 'que pasa despues de denunciar', 'y despues de la denuncia', 'me van a llamar', 'tengo que declarar'],
    respuesta: 'Después de la denuncia, la fiscalía investiga y puede pedir datos a las aplicaciones. Los tiempos dependen de cada caso. Es posible que te llamen para ampliar la declaración. Guardá la copia de la denuncia y anotá cualquier contacto nuevo del acosador.',
    botones: [['Cómo guardar pruebas', 'pruebas']]
  },
  {
    prioridad: true,
    frases: ['necesito abogado', 'tengo que pagar', 'cuesta plata denunciar', 'es gratis denunciar', 'hace falta abogado'],
    respuesta: 'Hacer la denuncia es gratis y no necesitás un abogado para hacerla. Si después querés asesoramiento legal, podés consultar en la fiscalía o en los servicios de asistencia a la víctima.',
    botones: [['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['no me quisieron tomar la denuncia', 'no me tomaron la denuncia', 'me dijeron que no es delito', 'me mandaron a otro lado'],
    respuesta: 'Te tienen que tomar la denuncia aunque no sea de tu barrio. Si no lo hacen, podés ir directamente a una fiscalía. Pedí siempre una copia o el número de la denuncia.',
    botones: [['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['paso hace mucho', 'paso hace tiempo', 'fue hace anos', 'cuando era chico', 'cuando era chica'],
    respuesta: 'Aunque haya pasado hace tiempo, podés hacer la denuncia y pedir ayuda. Lo que viviste importa. Anotá todo lo que recuerdes y, si te angustia, buscá acompañamiento profesional.',
    botones: [['Cómo denunciar', 'denuncia'], ['Llamar al 0800-999-0091', 'tel:08009990091']]
  },

  /* ==================== ADULTOS QUE ACOMPAÑAN ==================== */

  {
    prioridad: true,
    frases: ['le saco el celular', 'le quito el celular', 'tengo que sacarle el celular', 'le prohibo internet', 'le borro las redes'],
    respuesta: 'No le saques el celular de golpe ni borres sus cuentas: ahí están las pruebas, y el chico o la chica puede sentir que contar trae castigo. Guardá las pruebas primero, acompañalo y después acuerden juntos reglas de uso.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo hablar con el chico', 'a_hablar']]
  },
  {
    prioridad: true,
    frases: ['me hago pasar por mi hija', 'me hago pasar por mi hijo', 'le escribo yo', 'le respondo yo', 'lo engano para atraparlo', 'le tiendo una trampa', 'quiero encontrarlo'],
    respuesta: 'No te hagas pasar por el chico ni le tiendas trampas al acosador: puede ponerlos en riesgo y perjudicar la investigación. Guardá las pruebas como están y hacé la denuncia. La investigación la hace la autoridad.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['lo voy a escrachar', 'voy a escrachar', 'escrachar', 'lo escracho', 'lo publico en redes', 'subo sus fotos', 'lo quiero cagar a palos', 'le voy a pegar', 'lo voy a buscar', 'hacer justicia'],
    respuesta: 'Entiendo la bronca. Pero escracharlo o enfrentarlo puede ponerte en riesgo, exponer a tu hijo o hija y arruinar la investigación. El camino que protege a tu familia es guardar las pruebas y denunciar.',
    botones: [['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['soy docente', 'soy profesor', 'soy profesora', 'soy maestra', 'soy maestro', 'un alumno me conto', 'una alumna me conto'],
    respuesta: 'Gracias por actuar. Escuchá sin interrogar, no le pidas que te muestre imágenes, avisá al equipo directivo y comunicalo a las autoridades: docentes y personal de salud tienen la obligación de hacerlo (Ley 26.061). Acompañá a la familia para hacer la denuncia.',
    botones: [['Cómo denunciar', 'denuncia'], ['Cómo hablar con el chico', 'a_hablar']]
  },
  {
    prioridad: true,
    frases: ['le paso a un amigo', 'le paso a una amiga', 'a mi amiga le paso', 'a mi amigo le paso', 'mi amiga me conto', 'mi amigo me conto', 'a una companera'],
    respuesta: 'Qué bueno que quieras ayudar. Decile que no es su culpa, que no mande nada más y que no borre los chats. Animalo a contarle a un adulto de confianza, o contale vos a uno para que lo ayuden. No compartas sus capturas con otros chicos.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Llamar a la Línea 102', 'tel:102']]
  },
  {
    prioridad: true,
    frases: ['es un familiar', 'es mi tio', 'es mi primo', 'es mi padrastro', 'es un vecino', 'es un profesor', 'es el entrenador', 'es conocido de la familia'],
    respuesta: 'Cuando quien acosa es alguien conocido, es igual de grave y también se denuncia. Priorizá que el chico o la chica no quede a solas con esa persona. Guardá las pruebas y hacé la denuncia. Si hay riesgo inmediato, llamá al 911.',
    botones: [['Cómo denunciar', 'denuncia'], ['Llamar al 911', 'tel:911']]
  },
  {
    prioridad: true,
    frases: ['como lo ayudo', 'como la ayudo', 'como lo contengo', 'como la contengo', 'necesita psicologo', 'necesita ayuda psicologica', 'esta muy mal mi hijo', 'esta muy mal mi hija'],
    respuesta: 'Lo más importante es que sienta que le creés y que no es su culpa. Mantené rutinas, no lo expongas contando el tema a otros y estate atento a cambios de ánimo, sueño o alimentación. Un psicólogo, el centro de salud o el gabinete de la escuela pueden acompañar. Ante una crisis: 0800-999-0091, gratis y las 24 horas.',
    botones: [['Cómo hablar con el chico', 'a_hablar'], ['Llamar al 0800-999-0091', 'tel:08009990091']]
  },

  /* ==================== APPS Y PREVENCIÓN ==================== */

  {
    frases: ['que apps usan', 'en que juegos', 'roblox es peligroso', 'free fire es peligroso', 'discord es peligroso', 'tiktok es peligroso', 'que redes'],
    respuesta: 'Pasa en cualquier lugar donde se pueda chatear: Instagram, TikTok, WhatsApp, Discord y juegos online con chat, como Roblox, Free Fire o Minecraft. No hace falta prohibir: configurá perfiles privados, desactivá chats con desconocidos si el juego lo permite y hablen seguido de con quién juegan.',
    botones: [['Señales de alerta', 'prevencion']]
  },
  {
    frases: ['como bloqueo', 'como lo bloqueo', 'como denuncio la cuenta', 'como reporto la cuenta', 'reportar perfil'],
    respuesta: 'Primero guardá las capturas. Después, en el perfil o el chat, tocá los tres puntos o el nombre y elegí "Denunciar" o "Reportar", y luego "Bloquear". Denunciar la cuenta en la app no reemplaza la denuncia policial.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    frases: ['control parental', 'como controlo el celular', 'como cuido a mi hijo en internet', 'como cuido a mi hija en internet', 'configuracion de privacidad'],
    respuesta: 'Podés usar herramientas de control parental, como Family Link en Android o Tiempo de uso en iPhone, y poner los perfiles en privado. Pero lo que más protege es la confianza: que tu hijo o hija sepa que puede contarte cualquier cosa sin perder el celular.',
    botones: [['Señales de alerta', 'prevencion']]
  },

  /* ==================== PRIVACIDAD Y CONTACTO HUMANO ==================== */

  {
    frases: ['se guarda', 'se guarda esto', 'guardan la conversacion', 'guardan esto', 'queda guardado', 'es anonimo', 'alguien lee esto', 'me van a ver', 'es privado', 'es confidencial', 'se enteran mis papas', 'quien ve esto'],
    respuesta: 'Esta conversación no se guarda ni se envía a nadie: queda solo en tu pantalla y se borra al cerrar la página. Si alguien puede ver tu pantalla, usá el botón "Salir rápido".'
  },
  {
    frases: ['quiero hablar con alguien', 'hablar con una persona', 'quiero hablar con un policia', 'necesito una persona', 'humano', 'me atiende alguien', 'un psicologo'],
    respuesta: 'Para hablar con una persona: si hay peligro, llamá al 911. Para asesoramiento sobre derechos de chicos y adolescentes, la Línea 102. Para apoyo emocional urgente, el 0800-999-0091, las 24 horas. También podés ir a cualquier comisaría o fiscalía.',
    botones: [['Llamar al 911', 'tel:911'], ['Llamar a la Línea 102', 'tel:102'], ['Llamar al 0800-999-0091', 'tel:08009990091']]
  }

];
