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
      'me quiero lastimar', 'me lastimo', 'me estoy cortando', 'me corto los brazos', 'cortarme', 'quiero hacerme dano', 'me quiero matar ya', 'quiero matarme', 'quiero dejar de existir', 'no quiero existir', 'quisiera estar muerto', 'quisiera estar muerta', 'ojala me muera', 'no le veo sentido a nada', 'no tengo ganas de vivir', 'todos estarian mejor sin mi', 'me quiero ir para siempre', 'me quiero cortar', 'me estoy lastimando', 'tome pastillas', 'me tome pastillas', 'quiero tomar pastillas'],
    respuesta: 'Gracias por contármelo. Lo que estás sintiendo importa y no tenés que pasarlo solo ni sola. Si estás en peligro ahora, llamá al 911 o andá a la guardia más cercana. Podés llamar gratis, las 24 horas, a la línea de salud mental 0800-999-0091. Y si podés, contale ahora a un adulto de confianza que esté cerca. Lo que te pasó no es tu culpa y tiene salida.',
    botones: [['Llamar al 911', 'tel:911'], ['Llamar al 0800-999-0091', 'tel:08009990091'], ['Llamar a la Línea 102', 'tel:102']]
  },

  {
    urgente: true,
    frases: ['mi hijo se quiere matar', 'mi hija se quiere matar', 'mi hijo habla de suicidarse', 'mi hija habla de suicidarse', 'se quiere lastimar', 'se esta cortando', 'se lastima',
      'dijo que se quiere morir', 'habla de morirse', 'mi hijo se quiere morir', 'mi hija se quiere morir', 'mi hijo se lastima', 'mi hija se lastima', 'mi hija se corta', 'mi hijo se corta', 'encontre cortes', 'tiene cortes en los brazos', 'dejo una carta', 'se despidio', 'tomo pastillas', 'mi alumno se quiere matar', 'mi alumna se quiere matar'],
    respuesta: 'Eso es urgente y hay que tomarlo en serio. No lo dejes solo ni sola, quedate cerca y sacá de su alcance cualquier cosa con la que pueda lastimarse. Si hay peligro ahora, llamá al 911 o llevalo a la guardia. Para orientación, llamá gratis y las 24 horas al 0800-999-0091.',
    botones: [['Llamar al 911', 'tel:911'], ['Llamar al 0800-999-0091', 'tel:08009990091']]
  },

  /* ==================== CHARLA BÁSICA ==================== */

  {
    frases: ['hola', 'holis', 'buenas', 'buen dia', 'buenos dias', 'buenas tardes', 'buenas noches', 'hey', 'que tal', 'hola leo', 'hola que tal', 'alo', 'holaa', 'holaaa', 'hola buenas', 'hola buen dia', 'hello', 'hi', 'que onda', 'q onda', 'wenas', 'ey', 'buenas leo', 'hola como estas', 'holi', 'holaaaa', 'buenass', 'buen dia como estas', 'hola necesito ayuda', 'hola me ayudas', 'hola leo como estas'],
    respuesta: 'Hola. Estoy para ayudarte. Contame con tus palabras qué está pasando, o elegí una de las consultas.',
    botones: B_CONSULTAS
  },
  {
    frases: ['como estas', 'como andas', 'como va', 'todo bien', 'como te va', 'como estas leo', 'todo bien leo', 'como andas leo', 'bien y vos'],
    respuesta: 'Bien, gracias por preguntar. Estoy acá para ayudarte. ¿Qué está pasando?'
  },
  {
    prioridad: true,
    frases: ['quien sos', 'que sos', 'como te llamas', 'sos un robot', 'sos real', 'sos una persona', 'con quien hablo', 'sos policia', 'sos de la policia', 'sos una ia', 'sos inteligencia artificial', 'sos la policia de verdad', 'es la policia', 'es oficial esto', 'quien te hizo', 'sos un bot', 'sos chatgpt', 'me estas grabando', 'me hablas de verdad'],
    respuesta: 'Soy Leo, un orientador virtual automático. No soy una persona: te doy pasos claros sobre qué hacer ante un caso de grooming y a dónde acudir. Si necesitás hablar con una persona, llamá a la Línea 102 o acercate a una comisaría.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Cómo denunciar', 'denuncia']]
  },
  {
    frases: ['gracias', 'muchas gracias', 'mil gracias', 'genial gracias', 'ok gracias', 'buenisimo', 'me ayudaste', 'grax', 'graciass', 'gracias leo', 'te agradezco', 're util', 'me sirvio', 'muy amable', 'muchisimas gracias', 'gracias por ayudarme', 'gracias por escucharme', 'sos un genio', 'te pasaste'],
    respuesta: 'De nada. Si necesitás algo más, escribime. Y recordá: si hay peligro, llamá al 911.'
  },
  {
    frases: ['chau', 'adios', 'nos vemos', 'hasta luego', 'me voy', 'chao', 'bye', 'me tengo que ir', 'despues te escribo', 'nos hablamos'],
    respuesta: 'Cuidate mucho. Podés volver cuando quieras. Ante cualquier peligro, llamá al 911.'
  },
  {
    frases: ['ok', 'dale', 'bueno', 'entiendo', 'listo', 'perfecto', 'si', 'ya'],
    respuesta: '¿Hay algo más en lo que te pueda ayudar?',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    frases: ['ayuda', 'ayudame', 'necesito ayuda', 'no se que hacer', 'que hago', 'que tengo que hacer', 'estoy desesperado', 'estoy desesperada', 'por favor ayuda', 'ayudaa', 'necesito ayuda urgente', 'me pueden ayudar', 'podes ayudarme', 'me ayudas', 'no se a quien recurrir', 'a quien acudo', 'que debo hacer', 'q hago', 'que hacemos', 'estoy perdido', 'estoy perdida', 'no se por donde empezar', 'me pasa algo', 'ayudenme', 'auxilio no se que hacer', 'necesito que me ayuden', 'me podes dar una mano', 'estoy en problemas', 'me meti en un problema', 'me pasa algo feo'],
    respuesta: 'Estoy para ayudarte. Si hay un peligro ahora mismo, llamá al 911. Si no, contame qué pasó con tus palabras, o elegí lo que más se parece.',
    botones: [['Hay peligro ahora', 'emergencia'], ['Le piden fotos o videos', 'x_fotos'], ['Amenazas o extorsión', 'x_extorsion'], ['Mensajes sospechosos', 'x_raro']]
  },
  {
    frases: ['no entendes', 'no me entendes', 'no sirve', 'no me ayuda', 'respuesta mala', 'sos un inutil', 'no servis para nada', 'sos malo', 'boludo', 'tonto', 'no es eso', 'eso no', 'no era eso', 'no te pregunte eso'],
    respuesta: 'Perdón. Soy un asistente automático y a veces no entiendo bien. Probá contarlo con otras palabras, o hablá con una persona en la Línea 102 o en una comisaría.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Cómo denunciar', 'denuncia']]
  },

  /* ==================== QUÉ ES / DUDAS GENERALES ==================== */

  {
    prioridad: true,
    frases: ['que es el grooming', 'que es grooming', 'que significa grooming', 'grooming', 'de que se trata', 'para que servis', 'que haces', 'que es grumin', 'que es el gruming', 'que es gruming', 'grumin', 'gruming', 'que es un groomer', 'que es un pedofilo', 'pedofilo', 'que es acoso por internet', 'acoso virtual', 'que es ciberacoso sexual'],
    respuesta: 'El grooming es cuando un adulto contacta a una niña, niño o adolescente por internet (redes, juegos, chats) para ganarse su confianza y conseguir fotos íntimas o un encuentro. En Argentina es un delito. Te puedo explicar las señales de alerta, qué hacer y cómo denunciar.',
    botones: [['Señales de alerta', 'prevencion'], ['Cómo denunciar', 'denuncia']]
  },
  {
    frases: ['es delito', 'es ilegal', 'va preso', 'lo pueden detener', 'que le pasa al acosador', 'tiene pena', 'que pena tiene', 'lo van a meter preso', 'va a ir en cana', 'va en cana', 'lo pueden meter preso', 'cuantos anos le dan', 'es grave'],
    respuesta: 'Sí. En Argentina el grooming es delito: está en el artículo 131 del Código Penal (Ley 26.904). Por eso es importante guardar las pruebas y hacer la denuncia. Qué pena corresponde lo decide la Justicia en cada caso.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['como se si es grooming', 'esto es grooming', 'es grooming o no', 'no se si es grooming', 'sera grooming', 'es normal que un adulto', 'me parece raro', 'me da mala espina', 'es raro que un grande', 'es normal que me hable un grande', 'esta bien que un adulto me hable', 'tengo dudas', 'es peligroso', 'sospecho'],
    respuesta: 'Algunas señales: es un adulto (o dice ser de tu edad pero no estás seguro), te halaga mucho, te pide secreto, quiere pasar a otra app privada, te hace regalos o recargas, te pide fotos o encontrarse. Si aparece alguna de estas cosas, tratalo como grooming: guardá las pruebas y hablalo con un adulto de confianza.',
    botones: [['Señales de alerta', 'prevencion'], ['Cómo guardar pruebas', 'pruebas']]
  },
  {
    prioridad: true,
    frases: ['dice que tiene mi edad', 'dice que es de mi edad', 'como se si es adulto', 'no se si es un adulto', 'no se cuantos anos tiene', 'perfil falso', 'no se quien es', 'dice que tiene mi edad', 'tiene mi edad', 'dice que tiene 13', 'dice que tiene 14', 'dice que tiene 15', 'dice que tiene 16', 'dice que tiene 17', 'dice que es un chico', 'dice que es una chica', 'no se si es real', 'creo que es un viejo', 'creo que es un adulto', 'la foto no es de el', 'usa foto de otro', 'nunca muestra la cara', 'no quiere hacer videollamada'],
    respuesta: 'Mucha gente miente su edad en internet: fotos robadas, perfiles falsos, voces que no muestran. Si te pide fotos, secreto o encontrarse, no importa la edad que diga: cortá la conversación, guardá capturas y contale a un adulto de confianza.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['es mi novio', 'es mi novia', 'estamos de novios', 'estoy enamorado', 'estoy enamorada', 'dice que me ama', 'es mayor que yo pero me quiere', 'me tira onda', 'me tira los perros', 'me dice que me quiere', 'me dice que soy especial', 'es mayor y me gusta', 'me gusta un chico grande', 'salgo con alguien mayor', 'tengo novio de 20', 'tengo novio mayor', 'me dice que me entiende', 'dice que es el unico que me entiende', 'me dice mi amor'],
    respuesta: 'Entiendo que lo sientas así. Pero un adulto que busca una relación con alguien menor de edad, le pide fotos o secretos, está haciendo algo que no está bien, aunque sea cariñoso. No es tu culpa. Te recomiendo hablarlo con un adulto de confianza o con la Línea 102.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['me manda fotos de el', 'me mando fotos de el', 'me manda fotos desnudo', 'me mando fotos desnudo', 'me manda videos porno', 'me mostro sus partes', 'me manda cosas sexuales', 'le manda fotos desnudo', 'me mando una foto de sus partes', 'me mando un video de el', 'me manda fotos zarpadas', 'me manda fotos hot', 'me mostro cosas por camara', 'le mando fotos de sus partes', 'me manda porno'],
    respuesta: 'Que un adulto le mande imágenes sexuales a un menor también puede ser delito. No respondas ni reenvíes esas imágenes. Guardá capturas del chat y del perfil (sin descargar las imágenes) y hacé la denuncia.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['videollamada', 'prender la camara', 'que prenda la camara', 'me pide camara', 'llamada de video', 'me pide que haga un vivo', 'me pide un live', 'que me desnude en camara', 'que me saque la ropa en camara', 'por camara', 'me pide que me muestre', 'facetime', 'me pidio que me muestre'],
    respuesta: 'Si un adulto le pide a un chico o una chica prender la cámara, sacarse ropa o hacer cosas en videollamada, es una señal grave. Cortá la llamada, no vuelvas a atender, guardá capturas del perfil y del chat, y contale a un adulto de confianza.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['me ofrece plata', 'me ofrece dinero', 'me ofrece regalos', 'me hace regalos', 'me paga', 'me carga el celular', 'me ofrece recargas', 'me regala skins', 'me regala diamantes', 'me regala robux', 'me ofrece pavos', 'me mando plata', 'me transfirio', 'me compro cosas', 'me paga la carga', 'me da vbucks', 'me regala pavos', 'me ofrecio un celular', 'me ofrece ropa', 'me manda regalos', 'me ofrecio trabajo de modelo', 'me ofrece ser modelo', 'me ofrece fama'],
    respuesta: 'Regalos, recargas, plata o cosas para juegos son una forma típica de ganarse la confianza para después pedir algo a cambio. No aceptes nada más, guardá capturas y contale a un adulto de confianza. Si ya aceptaste, no pasa nada: no es tu culpa.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['me hackearon', 'me robaron la cuenta', 'entro a mi cuenta', 'tiene mi contrasena', 'me suplanta', 'se hace pasar por mi', 'me pidieron un codigo', 'codigo de whatsapp', 'me robaron el whatsapp', 'entraron a mi instagram', 'me robaron el insta', 'me robaron el face', 'abrieron mi cuenta', 'me sacaron la cuenta', 'me mandaron un link raro'],
    respuesta: 'Si alguien entró a tu cuenta: desde otro dispositivo cambiá la contraseña, cerrá las sesiones abiertas y activá la verificación en dos pasos. Avisá a tus contactos. Si usa tu cuenta para amenazarte o pedir fotos, guardá capturas y hacé la denuncia.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },

  /* ==================== EMOCIONES (chicos y chicas) ==================== */

  {
    prioridad: true,
    frases: ['es mi culpa', 'fue mi culpa', 'yo tuve la culpa', 'yo le mande', 'yo acepte', 'soy un tonto', 'soy una tonta', 'que estupido', 'que estupida', 'me lo busque', 'me siento culpable', 'me arrepiento', 'la cague', 'soy un idiota', 'soy una idiota', 'me deje enganar', 'cai como un boludo', 'cai como una boluda', 'como pude ser tan tonto', 'como pude ser tan tonta', 'yo lo provoque', 'yo empece', 'yo le segui la charla', 'soy una estupida', 'me lo merezco', 'soy tonta por creerle', 'soy tonto por creerle', 'como no me di cuenta', 'me engano'],
    respuesta: 'No es tu culpa. El adulto es el que hizo algo mal y el que cometió un delito, aunque vos hayas respondido o mandado algo. Muchos chicos y chicas pasan por esto, y se puede resolver. Lo más importante ahora es contarle a un adulto de confianza.',
    botones: [['No me animo a contarle a nadie', 'j_contar'], ['Llamar a la Línea 102', 'tel:102']]
  },
  {
    prioridad: true,
    frases: ['tengo miedo', 'estoy asustado', 'estoy asustada', 'tengo mucho miedo', 'no puedo dormir', 'estoy mal', 'me siento mal', 'no paro de llorar', 'estoy angustiado', 'estoy angustiada', 'estoy nervioso', 'estoy nerviosa', 'tengo panico', 'no puedo parar de pensar', 'tengo ansiedad', 'estoy triste', 'me siento sucio', 'me siento sucia', 'no quiero ir al colegio', 'no quiero salir', 'tengo pesadillas', 'estoy re mal', 'estoy horrible', 'me siento una basura', 'tengo mucho miedo de lo que pueda pasar', 'no paro de temblar', 'estoy en shock', 'me siento horrible', 'no puedo concentrarme', 'lloro todo el tiempo'],
    respuesta: 'Es normal sentir miedo o angustia con algo así, y está bien pedir ayuda. No estás solo ni sola. Contale a un adulto de confianza hoy. Si querés hablar con alguien ahora, la Línea 102 es gratuita. Si sentís que no podés más, llamá al 0800-999-0091, que atiende las 24 horas.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Llamar al 0800-999-0091', 'tel:08009990091'], ['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['me da verguenza', 'me muero de verguenza', 'que van a pensar', 'se van a enterar todos', 'en el colegio se van a enterar', 'mis amigos se van a enterar', 'me da cosa', 'me da pena contar', 'me da verguenza contar', 'no se como decirlo', 'me cuesta decirlo', 'me van a juzgar'],
    respuesta: 'Entiendo la vergüenza, pero vos no hiciste nada malo. Las personas que te quieren van a querer ayudarte. Y en una denuncia los datos de un menor se cuidan. Empezá contándole a una sola persona de confianza.',
    botones: [['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['me van a retar', 'me van a castigar', 'me van a sacar el celular', 'mis papas me van a matar', 'mis viejos me van a matar', 'se van a enojar', 'me van a cagar a pedos', 'me van a odiar', 'no me van a dejar salir', 'me van a sacar la play', 'me van a sacar el celu', 'me van a sacar el telefono'],
    respuesta: 'Puede que al principio se preocupen o se enojen, pero lo más importante para ellos es que estés bien. Podés empezar diciendo: "Me pasó algo en internet y necesito ayuda, no me retes". Si no te animás con tus papás, buscá a otro adulto de confianza: un familiar, un profe o alguien del gabinete de la escuela.',
    botones: [['No me animo a contarle a nadie', 'j_contar'], ['Llamar a la Línea 102', 'tel:102']]
  },
  {
    prioridad: true,
    frases: ['no me creen', 'mis papas no me creen', 'nadie me cree', 'no me dan bola', 'no me escuchan', 'mi mama no me cree', 'mi papa no me cree', 'dicen que exagero', 'dicen que es mentira', 'no me dieron importancia'],
    respuesta: 'Lo siento mucho. Seguí buscando a alguien que te escuche: otro familiar, un profe, el preceptor o el gabinete de la escuela. También podés llamar a la Línea 102, que es gratuita y atiende a chicos y adolescentes. Mostrarles las capturas puede ayudar a que te crean.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Cómo guardar pruebas', 'pruebas']]
  },
  {
    prioridad: true,
    frases: ['no tengo a nadie', 'estoy solo', 'estoy sola', 'no tengo con quien hablar', 'no confio en nadie', 'nadie me ayuda', 'no tengo amigos', 'no tengo papas', 'vivo con mi abuela', 'mis papas no estan', 'no puedo contarle a nadie'],
    respuesta: 'No estás solo ni sola. Podés llamar a la Línea 102: es gratuita y atiende a chicos y adolescentes. También podés hablar con alguien de la escuela, como el gabinete, un profe o el preceptor. Si hay peligro, llamá al 911.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Llamar al 911', 'tel:911']]
  },
  {
    prioridad: true,
    frases: ['me dijo que no le cuente a nadie', 'me pide que no le cuente', 'me pidio secreto', 'es un secreto', 'dice que es nuestro secreto', 'no le cuentes a tus papas', 'dijo que no diga nada', 'que quede entre nosotros', 'que no le diga a nadie', 'me pidio que borre los mensajes', 'me dice que borre todo', 'me dijo que borre el chat'],
    respuesta: 'Cuando un adulto te pide guardar un secreto así, es una señal de alerta: lo hace para protegerse él, no a vos. Ese secreto no hay que guardarlo. Contale a un adulto de confianza.',
    botones: [['No me animo a contarle a nadie', 'j_contar'], ['Cómo guardar pruebas', 'pruebas']]
  },
  {
    prioridad: true,
    frases: ['dice que si cuento me pasa algo', 'me amenaza si cuento', 'si le cuento a alguien', 'dice que le va a hacer algo a mi familia', 'amenaza a mi familia', 'sabe donde estudio', 'si hablo me mata', 'me dijo que si cuento', 'sabe donde vivo y me amenaza', 'conoce a mi familia', 'me dijo que va a lastimar a mi hermano'],
    respuesta: 'Esas amenazas son para que tengas miedo y no hables. Contarlo es justamente lo que te protege. Contale hoy a un adulto de confianza. Si te amenaza con hacerte daño a vos o a tu familia, o sabe dónde estás, llamá al 911.',
    botones: [['Llamar al 911', 'tel:911'], ['Lo amenazan', 'x_extorsion']]
  },

  /* ==================== PRUEBAS (casos difíciles) ==================== */

  {
    prioridad: true,
    frases: ['ya borre todo', 'borre el chat', 'borre los mensajes', 'lo bloquee y borre', 'ya lo bloquee', 'borro la cuenta', 'se borraron los mensajes', 'elimino la cuenta', 'mensajes temporales', 'se borro todo', 'me borro', 'me bloqueo', 'desaparecio', 'borro todo', 'no tengo pruebas', 'no tengo capturas', 'no guarde nada', 'se borraron las fotos', 'era de mensajes que se borran', 'era snapchat'],
    respuesta: 'No te preocupes, igual se puede denunciar. Anotá todo lo que recuerdes: nombre de usuario, la app, fechas y lo que te dijo. Si tenés otras capturas, mensajes en otro dispositivo o alguien más habló con esa persona, guardalo. La investigación puede pedir datos a las plataformas.',
    botones: [['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['como saco captura', 'como hago captura', 'como saco una captura', 'como hago screenshot', 'como guardo el chat', 'exportar chat', 'como hago captura de pantalla', 'como guardo los mensajes', 'como saco foto de la pantalla', 'captura en iphone', 'captura en samsung', 'grabar la pantalla'],
    respuesta: 'En casi todos los celulares, la captura se hace apretando a la vez el botón de encendido y el de bajar volumen. Asegurate de que se vea el nombre de usuario, la fecha y la hora. Para guardar todo el chat, en WhatsApp podés usar "Exportar chat" desde el menú de la conversación.',
    botones: [['Cómo guardar pruebas', 'pruebas']]
  },
  {
    prioridad: true,
    frases: ['puedo mandar las fotos a la policia', 'mando las fotos como prueba', 'reenvio las fotos', 'guardo las fotos de mi hija', 'guardo las fotos de mi hijo', 'muestro las fotos', 'tengo que mostrar las fotos', 'la policia va a ver las fotos', 'tengo que llevar las fotos', 'borro las fotos'],
    respuesta: 'No. Nunca descargues, reenvíes ni muestres imágenes íntimas de un menor, ni siquiera como prueba. Guardá capturas del chat donde no se vea el contenido íntimo y llevá el celular a la denuncia: la policía o la fiscalía se encargan del resto.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },

  /* ==================== DENUNCIA ==================== */

  {
    prioridad: true,
    frases: ['puedo denunciar por internet', 'denuncia online', 'denunciar online', 'denuncia virtual', 'denunciar sin ir', 'denunciar por whatsapp', 'hay una pagina para denunciar', 'puedo denunciar desde casa', 'denunciar por telefono', 'tengo que ir a la comisaria si o si'],
    respuesta: 'Para que la denuncia de grooming avance, lo más seguro es hacerla en persona en una comisaría o fiscalía, llevando el celular y las capturas. Si hay riesgo, llamá al 911 y la policía va a orientarte. Además, denunciá la cuenta dentro de la app.',
    botones: [['Cómo denunciar', 'denuncia'], ['Llamar al 911', 'tel:911']]
  },
  {
    prioridad: true,
    frases: ['puedo denunciar si soy menor', 'puedo denunciar solo', 'puedo denunciar sola', 'necesito a mis papas para denunciar', 'tengo que ir con un adulto', 'puedo ir solo a la comisaria', 'puedo ir sola a la comisaria', 'tengo 14 puedo denunciar', 'sin mis papas'],
    respuesta: 'Si sos menor, lo mejor es ir con un adulto de confianza, que no tiene que ser tu mamá o tu papá: puede ser otro familiar o alguien de la escuela. Si no tenés a quién, llamá a la Línea 102 y te orientan.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['denuncia anonima', 'puedo denunciar anonimo', 'sin dar mi nombre', 'que no sepan que fui yo', 'se va a enterar que lo denuncie', 'quiero denunciar sin que sepa', 'va a saber que lo denuncie', 'se va a vengar', 'tengo miedo de denunciar', 'me da miedo denunciar'],
    respuesta: 'La denuncia de grooming normalmente necesita los datos de quien denuncia y de la víctima, pero los datos de un menor se protegen. Si tenés miedo de que el acosador se entere, contalo al denunciar: la policía y la fiscalía pueden tomar medidas para cuidarte.',
    botones: [['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['cuanto tarda', 'cuanto demora la denuncia', 'que pasa despues de denunciar', 'y despues de la denuncia', 'me van a llamar', 'tengo que declarar', 'que pasa si denuncio', 'que va a pasar', 'lo van a buscar', 'como sigue esto', 'me van a llamar de la fiscalia', 'tengo que ir a juicio', 'me van a hacer preguntas'],
    respuesta: 'Después de la denuncia, la fiscalía investiga y puede pedir datos a las aplicaciones. Los tiempos dependen de cada caso. Es posible que te llamen para ampliar la declaración. Guardá la copia de la denuncia y anotá cualquier contacto nuevo del acosador.',
    botones: [['Cómo guardar pruebas', 'pruebas']]
  },
  {
    prioridad: true,
    frases: ['necesito abogado', 'tengo que pagar', 'cuesta plata denunciar', 'es gratis denunciar', 'hace falta abogado', 'es gratis', 'cuanto cuesta', 'hay que pagar algo', 'necesito un abogado gratis'],
    respuesta: 'Hacer la denuncia es gratis y no necesitás un abogado para hacerla. Si después querés asesoramiento legal, podés consultar en la fiscalía o en los servicios de asistencia a la víctima.',
    botones: [['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['no me quisieron tomar la denuncia', 'no me tomaron la denuncia', 'me dijeron que no es delito', 'me mandaron a otro lado', 'en la comisaria no me atendieron', 'me dijeron que vuelva otro dia', 'no me dieron bola en la comisaria', 'me rechazaron la denuncia'],
    respuesta: 'Te tienen que tomar la denuncia aunque no sea de tu barrio. Si no lo hacen, podés ir directamente a una fiscalía. Pedí siempre una copia o el número de la denuncia.',
    botones: [['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['paso hace mucho', 'paso hace tiempo', 'fue hace anos', 'cuando era chico', 'cuando era chica', 'paso el ano pasado', 'me paso de chica', 'me paso de chico', 'ahora soy grande', 'ya soy mayor', 'todavia me acuerdo'],
    respuesta: 'Aunque haya pasado hace tiempo, podés hacer la denuncia y pedir ayuda. Lo que viviste importa. Anotá todo lo que recuerdes y, si te angustia, buscá acompañamiento profesional.',
    botones: [['Cómo denunciar', 'denuncia'], ['Llamar al 0800-999-0091', 'tel:08009990091']]
  },

  /* ==================== ADULTOS QUE ACOMPAÑAN ==================== */

  {
    prioridad: true,
    frases: ['le saco el celular', 'le quito el celular', 'tengo que sacarle el celular', 'le prohibo internet', 'le borro las redes', 'le reviso el celular', 'tengo que revisar su celular', 'le leo los mensajes', 'le cambio la contrasena', 'le cierro las redes'],
    respuesta: 'No le saques el celular de golpe ni borres sus cuentas: ahí están las pruebas, y el chico o la chica puede sentir que contar trae castigo. Guardá las pruebas primero, acompañalo y después acuerden juntos reglas de uso.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo hablar con el chico', 'a_hablar']]
  },
  {
    prioridad: true,
    frases: ['me hago pasar por mi hija', 'me hago pasar por mi hijo', 'le escribo yo', 'le respondo yo', 'lo engano para atraparlo', 'le tiendo una trampa', 'quiero encontrarlo', 'le escribo haciendome pasar', 'quiero agarrarlo', 'quiero que caiga', 'arreglo un encuentro para atraparlo', 'voy al encuentro yo'],
    respuesta: 'No te hagas pasar por el chico ni le tiendas trampas al acosador: puede ponerlos en riesgo y perjudicar la investigación. Guardá las pruebas como están y hacé la denuncia. La investigación la hace la autoridad.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['lo voy a escrachar', 'voy a escrachar', 'escrachar', 'lo escracho', 'lo publico en redes', 'subo sus fotos', 'lo quiero cagar a palos', 'le voy a pegar', 'lo voy a buscar', 'hacer justicia', 'lo voy a matar', 'lo voy a cagar a trompadas', 'quiero vengarme', 'voy a ir a su casa', 'le voy a escribir yo', 'lo voy a amenazar'],
    respuesta: 'Entiendo la bronca. Pero escracharlo o enfrentarlo puede ponerte en riesgo, exponer a tu hijo o hija y arruinar la investigación. El camino que protege a tu familia es guardar las pruebas y denunciar.',
    botones: [['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['soy docente', 'soy profesor', 'soy profesora', 'soy maestra', 'soy maestro', 'un alumno me conto', 'una alumna me conto', 'soy preceptor', 'soy preceptora', 'soy directora', 'soy director', 'trabajo en una escuela', 'soy psicopedagoga', 'soy psicologa', 'soy psicologo', 'soy medico', 'soy medica', 'soy enfermera', 'soy enfermero', 'soy trabajadora social', 'soy catequista', 'soy entrenador'],
    respuesta: 'Gracias por actuar. Escuchá sin interrogar, no le pidas que te muestre imágenes, avisá al equipo directivo y comunicalo a las autoridades: docentes y personal de salud tienen la obligación de hacerlo (Ley 26.061). Acompañá a la familia para hacer la denuncia.',
    botones: [['Cómo denunciar', 'denuncia'], ['Cómo hablar con el chico', 'a_hablar']]
  },
  {
    prioridad: true,
    frases: ['le paso a un amigo', 'le paso a una amiga', 'a mi amiga le paso', 'a mi amigo le paso', 'mi amiga me conto', 'mi amigo me conto', 'a una companera', 'a mi prima le paso', 'a mi primo le paso', 'a una amiga', 'a un amigo', 'mi companera', 'mi companero', 'una chica de mi curso', 'un chico de mi curso', 'una amiga me mostro'],
    respuesta: 'Qué bueno que quieras ayudar. Decile que no es su culpa, que no mande nada más y que no borre los chats. Animalo a contarle a un adulto de confianza, o contale vos a uno para que lo ayuden. No compartas sus capturas con otros chicos.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Llamar a la Línea 102', 'tel:102']]
  },
  {
    prioridad: true,
    frases: ['es un familiar', 'es mi tio', 'es mi primo', 'es mi padrastro', 'es un vecino', 'es un profesor', 'es el entrenador', 'es conocido de la familia', 'es mi papa', 'es mi padre', 'es mi hermano mayor', 'es la pareja de mi mama', 'es el novio de mi mama', 'es mi abuelo', 'es mi cunado', 'es un amigo de mi papa', 'es el chofer', 'es el profe de', 'es el de la iglesia'],
    respuesta: 'Cuando quien acosa es alguien conocido, es igual de grave y también se denuncia. Priorizá que el chico o la chica no quede a solas con esa persona. Guardá las pruebas y hacé la denuncia. Si hay riesgo inmediato, llamá al 911.',
    botones: [['Cómo denunciar', 'denuncia'], ['Llamar al 911', 'tel:911']]
  },
  {
    prioridad: true,
    frases: ['como lo ayudo', 'como la ayudo', 'como lo contengo', 'como la contengo', 'necesita psicologo', 'necesita ayuda psicologica', 'esta muy mal mi hijo', 'esta muy mal mi hija', 'como acompano a mi hijo', 'como acompano a mi hija', 'que le digo', 'como lo apoyo', 'como la apoyo', 'esta encerrado en su pieza', 'no quiere salir de la pieza', 'cambio mucho', 'esta raro mi hijo', 'esta rara mi hija'],
    respuesta: 'Lo más importante es que sienta que le creés y que no es su culpa. Mantené rutinas, no lo expongas contando el tema a otros y estate atento a cambios de ánimo, sueño o alimentación. Un psicólogo, el centro de salud o el gabinete de la escuela pueden acompañar. Ante una crisis: 0800-999-0091, gratis y las 24 horas.',
    botones: [['Cómo hablar con el chico', 'a_hablar'], ['Llamar al 0800-999-0091', 'tel:08009990091']]
  },

  /* ==================== APPS Y PREVENCIÓN ==================== */

  {
    frases: ['que apps usan', 'en que juegos', 'roblox es peligroso', 'free fire es peligroso', 'discord es peligroso', 'tiktok es peligroso', 'que redes', 'instagram es seguro', 'whatsapp es seguro', 'minecraft', 'fortnite', 'twitch', 'snapchat', 'telegram', 'omegle', 'facebook', 'juegos online', 'free fire', 'roblox'],
    respuesta: 'Pasa en cualquier lugar donde se pueda chatear: Instagram, TikTok, WhatsApp, Discord y juegos online con chat, como Roblox, Free Fire o Minecraft. No hace falta prohibir: configurá perfiles privados, desactivá chats con desconocidos si el juego lo permite y hablen seguido de con quién juegan.',
    botones: [['Señales de alerta', 'prevencion']]
  },
  {
    frases: ['como bloqueo', 'como lo bloqueo', 'como denuncio la cuenta', 'como reporto la cuenta', 'reportar perfil', 'como reporto', 'como denuncio en instagram', 'como denuncio en tiktok', 'como denuncio en whatsapp', 'como denuncio en roblox', 'como lo saco'],
    respuesta: 'Primero guardá las capturas. Después, en el perfil o el chat, tocá los tres puntos o el nombre y elegí "Denunciar" o "Reportar", y luego "Bloquear". Denunciar la cuenta en la app no reemplaza la denuncia policial.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    frases: ['control parental', 'como controlo el celular', 'como cuido a mi hijo en internet', 'como cuido a mi hija en internet', 'configuracion de privacidad', 'family link', 'como superviso', 'a que edad redes', 'a que edad pueden tener instagram', 'a que edad celular', 'edad minima redes'],
    respuesta: 'Podés usar herramientas de control parental, como Family Link en Android o Tiempo de uso en iPhone, y poner los perfiles en privado. Pero lo que más protege es la confianza: que tu hijo o hija sepa que puede contarte cualquier cosa sin perder el celular.',
    botones: [['Señales de alerta', 'prevencion']]
  },

  /* ==================== PRIVACIDAD Y CONTACTO HUMANO ==================== */

  {
    frases: ['se guarda', 'se guarda esto', 'guardan la conversacion', 'guardan esto', 'queda guardado', 'es anonimo', 'alguien lee esto', 'me van a ver', 'es privado', 'es confidencial', 'se enteran mis papas', 'quien ve esto', 'me pueden rastrear', 'queda registro', 'se graba', 'borra la conversacion', 'como borro esto', 'alguien mas puede ver'],
    respuesta: 'Esta conversación no se guarda ni se envía a nadie: queda solo en tu pantalla y se borra al cerrar la página. Si alguien puede ver tu pantalla, usá el botón "Salir rápido".'
  },
  {
    frases: ['quiero hablar con alguien', 'hablar con una persona', 'quiero hablar con un policia', 'necesito una persona', 'humano', 'me atiende alguien', 'un psicologo', 'hablar con un operador', 'atencion humana', 'quiero llamar', 'hay un telefono', 'numero de telefono', 'a que numero llamo', 'donde llamo'],
    respuesta: 'Para hablar con una persona: si hay peligro, llamá al 911. Para asesoramiento sobre derechos de chicos y adolescentes, la Línea 102. Para apoyo emocional urgente, el 0800-999-0091, las 24 horas. También podés ir a cualquier comisaría o fiscalía.',
    botones: [['Llamar al 911', 'tel:911'], ['Llamar a la Línea 102', 'tel:102'], ['Llamar al 0800-999-0091', 'tel:08009990091']]
  },

  /* ==================== SITUACIONES ADICIONALES ==================== */

  {
    prioridad: true,
    frases: ['ya le mande fotos', 'le mande fotos', 'le mande un video', 'le mande nudes', 'le pase fotos', 'le pase el pack', 'mande fotos y ahora', 'ya mande', 'le mostre por camara', 'me saque fotos para el', 'mi hija le mando fotos', 'mi hijo le mando fotos'],
    respuesta: 'Haber mandado fotos no te hace culpable: el delito lo comete el adulto que las pidió. Ahora: no mandes nada más, no le respondas, no borres el chat (sacá capturas donde no se vean las fotos) y contale a un adulto de confianza. Si las publica o amenaza con hacerlo, se puede denunciar y pedir que las bajen.',
    botones: [['Me amenaza con publicarlas', 'x_extorsion'], ['Cómo guardar pruebas', 'pruebas'], ['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['subio mis fotos', 'publico mis fotos', 'estan circulando mis fotos', 'pasaron mis fotos', 'mis fotos estan en un grupo', 'subieron fotos de mi hija', 'subieron fotos de mi hijo', 'viralizaron', 'se viralizo', 'estan en internet mis fotos', 'las pasaron en el grupo del curso'],
    respuesta: 'Sé que da mucha angustia, pero tiene salida y no es tu culpa. Sacá capturas de dónde aparecen (sin descargar las fotos), denunciá la publicación en cada app con la opción "Denunciar" para que la bajen, y hacé la denuncia policial. Compartir imágenes íntimas de menores también es delito, así que quienes las reenvían también pueden ser denunciados.',
    botones: [['Cómo denunciar', 'denuncia'], ['Cómo guardar pruebas', 'pruebas'], ['Llamar a la Línea 102', 'tel:102']]
  },
  {
    prioridad: true,
    frases: ['mis companeros comparten fotos', 'en el grupo pasan fotos de una chica', 'me mandaron fotos de una companera', 'me pasaron un pack', 'me llego un pack', 'me mandaron fotos de una menor', 'circulan fotos de una chica'],
    respuesta: 'No las reenvíes ni las guardes, y no te rías ni comentes: compartir imágenes íntimas de menores es delito y lastima mucho a quien aparece. Borrá lo que te llegó, contale a un adulto de confianza o a alguien de la escuela para que intervengan, y si podés, avisale a la persona afectada que no está sola.',
    botones: [['Llamar a la Línea 102', 'tel:102']]
  },
  {
    prioridad: true,
    frases: ['un chico de mi edad me pide fotos', 'mi novio me pide fotos', 'mi novia me pide fotos', 'un companero me pide fotos', 'un pibe del colegio me pide fotos', 'mi novio de mi edad'],
    respuesta: 'Aunque sea alguien de tu edad, nadie tiene derecho a presionarte para mandar fotos. Si no querés, decí que no: el que te quiere lo respeta. Las fotos íntimas se pueden difundir y escapar de tu control. Si te presiona o amenaza, guardá capturas y contale a un adulto de confianza.',
    botones: [['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['me pregunto donde vivo', 'me pide mi direccion', 'quiere saber donde vivo', 'me pregunta a que colegio voy', 'me pregunta mis horarios', 'me pide mi ubicacion', 'quiere mi ubicacion', 'me pide que comparta ubicacion'],
    respuesta: 'No le des tu dirección, tu escuela, tus horarios ni tu ubicación. Que un desconocido quiera saber dónde estás es una señal de alerta. Guardá capturas y contale a un adulto de confianza. Si sentís que te puede buscar, llamá al 911.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Llamar al 911', 'tel:911']]
  },
  {
    prioridad: true,
    frases: ['ya le di mi direccion', 'sabe donde vivo', 'le dije donde vivo', 'sabe mi colegio', 'le dije mi colegio', 'le comparti mi ubicacion', 'sabe donde estudio'],
    respuesta: 'Está bien que lo cuentes. Contale ahora mismo a un adulto de confianza para que estén atentos, y no vayas sola o solo a lugares donde te pueda esperar. Desactivá la ubicación compartida. Si lo ves cerca, te sigue o te espera, llamá al 911.',
    botones: [['Llamar al 911', 'tel:911'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['me obliga a hacer cosas', 'me pide que haga cosas', 'me hace hacer cosas', 'me pide que me toque', 'me pide cosas sexuales', 'me pide cosas raras', 'me pide retos', 'me manda retos'],
    respuesta: 'Nadie puede obligarte a hacer cosas que no querés, y menos un adulto. Eso es grave y es delito. No hagas nada más de lo que te pide, no le respondas, guardá capturas y contale hoy a un adulto de confianza. Si te amenaza, tratalo como una extorsión.',
    botones: [['Me amenaza', 'x_extorsion'], ['No me animo a contarle a nadie', 'j_contar'], ['Llamar a la Línea 102', 'tel:102']]
  },
  {
    prioridad: true,
    frases: ['me toco las partes', 'me toco sin permiso', 'me manoseo', 'me manosea', 'abuso de mi', 'me violo', 'me forzo', 'me obligo a tener relaciones', 'me lastimo en persona', 'abuso de mi hija', 'abuso de mi hijo', 'tocaron a mi hija', 'tocaron a mi hijo'],
    respuesta: 'Lo que pasó es muy grave y no es tu culpa. Si fue hace poco o hay lesiones, llamá al 911 o andá a una guardia: te tienen que atender. Si podés, no te bañes ni cambies la ropa antes de que te revisen, porque puede servir como prueba. Contale a un adulto de confianza. La Línea 102 también te orienta.',
    urgente: true,
    botones: [['Llamar al 911', 'tel:911'], ['Llamar a la Línea 102', 'tel:102']]
  },
  {
    prioridad: true,
    frases: ['me puede pasar algo a mi', 'voy a ir presa', 'voy a ir preso', 'me pueden denunciar a mi', 'tengo problemas por mandar fotos', 'me meto en problemas'],
    respuesta: 'No. Si sos menor y un adulto te engañó o presionó, vos sos la víctima, no quien cometió el delito. Contarlo y denunciar no te mete en problemas: te protege.',
    botones: [['Cómo denunciar', 'denuncia'], ['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['le puede pasar a varones', 'a los varones tambien', 'mi hijo es varon', 'soy varon', 'a los chicos tambien les pasa', 'solo le pasa a chicas'],
    respuesta: 'Sí, le puede pasar a cualquiera: varones, mujeres y personas de cualquier identidad. A los varones a veces les cuesta más contarlo por vergüenza, pero no es culpa de ellos y tienen el mismo derecho a recibir ayuda.',
    botones: [['Señales de alerta', 'prevencion'], ['No me animo a contarle a nadie', 'j_contar']]
  },
  {
    prioridad: true,
    frases: ['donde queda la comisaria', 'comisaria mas cercana', 'donde esta la fiscalia', 'fiscalia mas cercana', 'direccion de la comisaria', 'a que comisaria voy', 'horario de la comisaria', 'a que hora atienden'],
    respuesta: 'Podés ir a cualquier comisaría, aunque no sea la de tu barrio, porque te tienen que tomar la denuncia. Las comisarías atienden todos los días. Si no sabés cuál te queda cerca o hay riesgo, llamá al 911 y te orientan.',
    botones: [['Llamar al 911', 'tel:911'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['que llevo a la denuncia', 'que tengo que llevar', 'que necesito para denunciar', 'que documentos', 'llevo el dni', 'llevo el celular'],
    respuesta: 'Llevá: tu DNI (y el del chico o la chica si es menor), el celular o la computadora donde están los chats, las capturas, el nombre de usuario o link del perfil, y anotado lo que pasó con fechas aproximadas. Si sos menor, andá con un adulto de confianza.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['no me quiere mostrar el celular', 'no me deja ver el celular', 'esconde el celular', 'borra los mensajes', 'se encierra con el celular', 'no me cuenta nada', 'no me quiere contar'],
    respuesta: 'Forzarlo suele cerrar más la comunicación. Buscá un momento tranquilo, contale que te preocupa su bienestar, que no está en problemas y que nada de lo que te cuente le va a costar el celular. Si hay señales fuertes de riesgo, pedí ayuda a la escuela o a la Línea 102.',
    botones: [['Cómo hablar con el chico', 'a_hablar'], ['Señales de alerta', 'prevencion']]
  },
  {
    prioridad: true,
    frases: ['soy mayor de edad', 'tengo 18', 'tengo 19', 'tengo 20', 'mi ex publico mis fotos', 'soy adulta y me acosan', 'soy adulto y me acosan'],
    respuesta: 'Si sos mayor de edad no se considera grooming, que es contra menores, pero el acoso, la extorsión o la difusión de imágenes íntimas sin consentimiento también se pueden denunciar. Guardá capturas y hacé la denuncia en una comisaría o fiscalía.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    frases: ['contame un chiste', 'jugamos', 'que hora es', 'como esta el clima', 'ayudame con la tarea', 'estoy aburrido', 'estoy aburrida', 'cantame', 'te quiero', 'sos lindo', 'queres ser mi amigo'],
    respuesta: 'Gracias por escribirme. Yo solo puedo ayudarte con temas de grooming y seguridad en internet. Si algo te preocupa, contame.',
    botones: B_CONSULTAS
  },
  {
    frases: ['prevenir', 'como prevenir', 'como lo prevengo', 'consejos', 'tips', 'como me cuido', 'como cuidarme en internet', 'como cuidar a mis hijos'],
    respuesta: 'Algunos consejos: perfiles privados, no aceptar desconocidos, no pasar a otra app con alguien que conociste online, nunca mandar fotos íntimas, no compartir dónde vivís ni tu escuela, y contar enseguida si alguien te incomoda. Para los adultos: hablar seguido y sin juzgar.',
    botones: [['Señales de alerta', 'prevencion'], ['Qué apps usan', 'prevencion']]
  },
  /* ==================== MÁS CONVERSACIONES ==================== */

  /* --- Para empezar a hablar --- */
  {
    frases: ['estas ahi', 'hay alguien', 'me escuchas', 'me lees', 'hola hay alguien', 'alguien me puede ayudar', 'necesito hablar', 'puedo contarte algo', 'te puedo contar algo', 'te puedo preguntar algo', 'puedo preguntar algo', 'una consulta', 'tengo una pregunta', 'tengo una duda'],
    respuesta: 'Sí, acá estoy. Podés contarme lo que quieras, con tus palabras y a tu ritmo. No hace falta que des nombres. ¿Qué está pasando?',
    botones: B_CONSULTAS
  },
  {
    prioridad: true,
    frases: ['no se como empezar', 'no se como explicarlo', 'no se por donde empezar', 'me cuesta escribir esto', 'me da miedo escribir esto', 'no se si contarte', 'es dificil de explicar'],
    respuesta: 'Tranquilo o tranquila, no hay apuro. Podés empezar por lo más simple: ¿alguien te escribe por internet y te hace sentir incómodo o incómoda? Si querés, tocá la opción que más se parezca.',
    botones: [['Alguien me pide fotos', 'x_fotos'], ['Me amenaza', 'x_extorsion'], ['Me habla raro', 'x_raro'], ['Quiere encontrarse conmigo', 'x_encuentro']]
  },
  {
    prioridad: true,
    frases: ['es secreto lo que te cuento', 'no le digas a nadie', 'que quede entre nosotros', 'no se lo cuentes a nadie', 'no le vas a decir a nadie', 'vas a avisar a la policia', 'le vas a contar a mis papas'],
    respuesta: 'Yo no le cuento nada a nadie: esta conversación no se guarda ni se envía a ningún lado. Pero para que esto se resuelva, es importante que lo sepa un adulto de confianza. Contarlo no te mete en problemas: te protege.',
    botones: [['No me animo a contarle a nadie', 'j_contar']]
  },

  /* --- Chicos y chicas muy chicos --- */
  {
    prioridad: true,
    frases: ['tengo 8', 'tengo 9', 'tengo 10', 'tengo 11', 'tengo 12', 'tengo 8 anos', 'tengo 9 anos', 'tengo 10 anos', 'tengo 11 anos', 'tengo 12 anos', 'soy chiquito', 'soy chiquita', 'estoy en la primaria', 'voy a la primaria'],
    respuesta: 'Sos muy valiente por escribir. Si alguien que conociste por internet o en un juego te pide fotos, secretos o verte, no le contestes más y contale ya a tu mamá, tu papá, tu seño o un grande de confianza. Vos no hiciste nada malo.',
    botones: [['No me animo a contarle a nadie', 'j_contar'], ['Llamar a la Línea 102', 'tel:102']]
  },

  /* --- Vínculo con el acosador --- */
  {
    prioridad: true,
    frases: ['lo extrano', 'la extrano', 'yo lo quiero', 'lo quiero mucho', 'lo amo', 'es bueno conmigo', 'me trata bien', 'es el unico que me escucha', 'no quiero perderlo', 'no quiero que lo metan preso', 'no quiero que le pase nada', 'no es malo', 'el no es malo'],
    respuesta: 'Es normal sentir cariño por alguien que te trató bien y te escuchó; justamente así actúan estas personas, para ganarse la confianza. Lo que sientas no está mal. Pero un adulto que busca algo así con un menor te está haciendo daño. Hablar con un adulto de confianza o con la Línea 102 te puede ayudar a ordenar lo que sentís.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['No me animo a contarle a nadie', 'j_contar']]
  },

  /* --- Cuando el acosador insiste --- */
  {
    prioridad: true,
    frases: ['me sigue escribiendo', 'me vuelve a escribir', 'volvio a escribir', 'me escribio de nuevo', 'me creo otra cuenta', 'se hizo otra cuenta', 'me escribe desde otro numero', 'me escribe de otra cuenta', 'no para de escribirme', 'me escribe todos los dias', 'me llena de mensajes'],
    respuesta: 'No le respondas, aunque insista. Guardá capturas también de las cuentas nuevas o números nuevos (eso sirve mucho para la investigación) y bloquealos después de guardar todo. Si ya hiciste la denuncia, agregá estos nuevos contactos a la causa.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['me llamo por telefono', 'me llama por telefono', 'me hizo una llamada', 'me mando un audio', 'me manda audios', 'me llamo por whatsapp'],
    respuesta: 'No atiendas ni contestes los audios. Si podés, sacá captura del registro de llamadas y de los audios (sin reenviarlos), y anotá el número. Contale a un adulto de confianza. Si te amenaza o dice que te va a buscar, llamá al 911.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Llamar al 911', 'tel:911']]
  },
  {
    prioridad: true,
    frases: ['me dejo de hablar', 'me bloqueo el', 'desaparecio', 'borro su cuenta', 'ya no me escribe'],
    respuesta: 'Aunque haya desaparecido, lo que pasó igual se puede denunciar, y es importante hacerlo: puede estar haciendo lo mismo con otros chicos. Anotá todo lo que recuerdes (usuario, app, fechas) y juntá las capturas que tengas.',
    botones: [['Cómo denunciar', 'denuncia'], ['Cómo guardar pruebas', 'pruebas']]
  },

  /* --- Plataformas --- */
  {
    prioridad: true,
    frases: ['en free fire', 'por free fire', 'en roblox', 'por roblox', 'en minecraft', 'en fortnite', 'jugando online', 'en un juego', 'en el juego', 'por discord', 'en discord', 'en un servidor de discord'],
    respuesta: 'En los juegos con chat pasa mucho: alguien se hace amigo, regala cosas del juego y después pide pasar a otra app o pide fotos. Guardá capturas del chat y del nombre de usuario, usá la opción "Reportar" del juego, y contale a un adulto de confianza. Si te pidió fotos o encontrarse, hay que denunciar.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['en tiktok', 'por tiktok', 'en un vivo', 'en un live', 'en instagram', 'por instagram', 'por insta', 'en snapchat', 'por snapchat', 'por telegram', 'en telegram', 'en un grupo de whatsapp', 'por facebook', 'por messenger'],
    respuesta: 'En cualquier red se puede denunciar la cuenta desde los tres puntos o el perfil, con la opción "Denunciar". Antes, guardá capturas del perfil (con el usuario o el link) y del chat. Si te pidió fotos, te amenazó o quiere verte, además hay que hacer la denuncia policial.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },

  /* --- Extorsión con dinero --- */
  {
    prioridad: true,
    frases: ['le pague', 'ya le pague', 'le transferi', 'me pide plata', 'me pide dinero', 'me pide criptomonedas', 'me pide una transferencia', 'me pidio un alias', 'me pide que le cargue', 'me pide tarjetas de regalo', 'me pide giftcards'],
    respuesta: 'No pagues más: casi siempre vuelven a pedir. Guardá los comprobantes, el alias o la cuenta a la que pide la plata y las capturas de las amenazas. Todo eso sirve para la denuncia. Si sos menor, contale a un adulto hoy mismo.',
    botones: [['Lo amenazan', 'x_extorsion'], ['Cómo denunciar', 'denuncia']]
  },

  /* --- Imágenes falsas --- */
  {
    prioridad: true,
    frases: ['fotos falsas', 'montaje', 'hicieron fotos con ia', 'me desnudaron con ia', 'inteligencia artificial', 'deepfake', 'editaron mi foto', 'pusieron mi cara', 'trucaron una foto'],
    respuesta: 'Aunque las imágenes sean falsas o hechas con inteligencia artificial, el daño es real y se puede denunciar. Guardá capturas de dónde aparecen y quién las comparte, denunciá las publicaciones en cada app para que las bajen, y hacé la denuncia policial. No es tu culpa.',
    botones: [['Cómo denunciar', 'denuncia'], ['Llamar a la Línea 102', 'tel:102']]
  },

  /* --- Bullying y otras violencias --- */
  {
    prioridad: true,
    frases: ['me hacen bullying', 'me molestan en el colegio', 'me cargan', 'ciberbullying', 'ciberacoso', 'se burlan de mi', 'me insultan en el grupo', 'me excluyen'],
    respuesta: 'Lo que contás suena a bullying o ciberacoso entre compañeros, que también es grave. Guardá capturas de los mensajes, contale a un adulto de confianza y a alguien de la escuela (preceptor, gabinete o directivos) para que intervengan. La Línea 102 también te puede orientar.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Cómo guardar pruebas', 'pruebas']]
  },
  {
    prioridad: true,
    frases: ['mi papa me pega', 'mi mama me pega', 'me pegan en mi casa', 'me maltratan', 'violencia en mi casa', 'en mi casa me lastiman', 'mi padrastro me pega'],
    respuesta: 'Nadie tiene derecho a lastimarte, y menos en tu casa. Si estás en peligro ahora, llamá al 911. Si no, llamá a la Línea 102, que es gratuita y te orienta, o contale a un adulto de confianza de la escuela o de tu familia.',
    urgente: true,
    botones: [['Llamar al 911', 'tel:911'], ['Llamar a la Línea 102', 'tel:102']]
  },

  /* --- Adultos: situaciones concretas --- */
  {
    prioridad: true,
    frases: ['encontre fotos de mi hija', 'encontre fotos de mi hijo', 'encontre fotos intimas', 'encontre videos en su celular', 'vi fotos desnuda', 'vi fotos desnudo'],
    respuesta: 'Entiendo que es un golpe muy fuerte. No reenvíes, no descargues ni muestres esas imágenes a nadie: dejalas donde están. Guardá capturas de los chats sin que se vea el contenido íntimo, hablá con tu hijo o hija con calma (no es su culpa) y llevá el celular a la denuncia.',
    botones: [['Cómo hablar con el chico', 'a_hablar'], ['Cómo denunciar', 'denuncia']]
  },
  {
    prioridad: true,
    frases: ['tiene 10 anos y celular', 'es muy chico para celular', 'a que edad le doy celular', 'le doy el celular', 'deberia sacarle las redes', 'le prohibo las redes'],
    respuesta: 'No hay una edad exacta, pero sí algunas claves: que el celular y las redes vengan con acompañamiento, perfiles privados, control parental y charlas seguidas sobre con quién habla. Prohibir del todo suele hacer que oculten cosas; acompañar protege más.',
    botones: [['Señales de alerta', 'prevencion']]
  },
  {
    prioridad: true,
    frases: ['la escuela no hace nada', 'el colegio no hace nada', 'el colegio no me ayuda', 'la directora no me escucha', 'en la escuela no me dan bola'],
    respuesta: 'Si la escuela no responde, igual podés hacer la denuncia directamente en una comisaría o fiscalía: no necesitás que la escuela intervenga primero. También podés pedir orientación a la Línea 102 o al área de supervisión educativa.',
    botones: [['Cómo denunciar', 'denuncia'], ['Llamar a la Línea 102', 'tel:102']]
  },
  {
    prioridad: true,
    frases: ['la policia no hace nada', 'la fiscalia no hace nada', 'no avanza la causa', 'no me llamaron', 'denuncie y no paso nada', 'como sigo la causa', 'como se como va la denuncia', 'numero de causa', 'quiero hablar con el fiscal'],
    respuesta: 'Con el número de denuncia o de causa podés consultar en la fiscalía cómo avanza, y pedir hablar con quien la lleva. Si aparecen pruebas o contactos nuevos, llevalos para que los agreguen. Si te sentís desatendido, podés pedir orientación en los servicios de asistencia a la víctima.',
    botones: [['Cómo guardar pruebas', 'pruebas']]
  },
  {
    prioridad: true,
    frases: ['va a tener que declarar', 'mi hijo tiene que declarar', 'mi hija tiene que declarar', 'camara gesell', 'lo van a interrogar', 'la van a interrogar', 'tengo que declarar yo'],
    respuesta: 'Cuando la víctima es menor, en Argentina suele declarar una sola vez en una Cámara Gesell: una sala preparada, con profesionales especializados, para que no tenga que repetir su relato muchas veces. Podés preguntar en la fiscalía cómo será y acompañarlo o acompañarla.',
    botones: [['Cómo hablar con el chico', 'a_hablar']]
  },
  {
    prioridad: true,
    frases: ['no se si denunciar', 'vale la pena denunciar', 'para que denunciar', 'no quiero denunciar', 'me da miedo denunciar', 'no quiero problemas', 'no quiero exponer a mi hijo', 'no quiero exponer a mi hija'],
    respuesta: 'Es entendible tener dudas. Denunciar sirve para frenar al acosador (muchas veces tiene varias víctimas), para que se investigue y para proteger a tu hijo o hija. Los datos de un menor se cuidan durante todo el proceso. Si no estás seguro, podés pedir orientación primero a la Línea 102.',
    botones: [['Cómo denunciar', 'denuncia'], ['Llamar a la Línea 102', 'tel:102']]
  },
  {
    prioridad: true,
    frases: ['hablo con los padres del chico', 'hablo con la familia del acosador', 'le digo a sus padres', 'conozco a la familia', 'sus padres son conocidos'],
    respuesta: 'Mejor no hablar con el acosador ni con su familia: pueden borrar pruebas o presionar a tu hijo o hija. Guardá todo y hacé la denuncia; la autoridad se encarga de lo demás.',
    botones: [['Cómo denunciar', 'denuncia']]
  },

  /* --- Escuela y prevención --- */
  {
    frases: ['charla en la escuela', 'taller de grooming', 'material para padres', 'como enseno grooming', 'actividad para alumnos', 'como prevengo en la escuela', 'campana de prevencion'],
    respuesta: 'Para prevenir en la escuela funcionan las charlas con ejemplos reales, hablar de privacidad y de pedir ayuda sin culpa, y que los chicos sepan a quién recurrir. Esta misma página se puede mostrar en clase: tiene las señales de alerta, qué hacer y dónde denunciar.',
    botones: [['Señales de alerta', 'prevencion']]
  },

  /* --- Cierre y ánimo --- */
  {
    frases: ['me siento mejor', 'ya estoy mejor', 'me tranquilice', 'me ayudo mucho', 'ahora entiendo', 'ya entendi', 'perfecto entendi'],
    respuesta: 'Me alegra mucho. Hiciste muy bien en pedir ayuda. Recordá los pasos: no responder, guardar las pruebas, contarle a un adulto y denunciar. Si pasa algo nuevo, volvé cuando quieras.'
  },
  {
    frases: ['no puedo', 'no puedo hacerlo', 'es mucho', 'no voy a poder', 'no me sale', 'no tengo fuerzas'],
    respuesta: 'Está bien sentirlo así. No tenés que hacer todo de una vez: el primer paso es solo contárselo a una persona de confianza. Ella te puede ayudar con el resto. Si no tenés a quién, la Línea 102 te acompaña.',
    botones: [['No me animo a contarle a nadie', 'j_contar'], ['Llamar a la Línea 102', 'tel:102']]
  },
  {
    frases: ['no se', 'ni idea', 'no estoy seguro', 'no estoy segura', 'capaz', 'puede ser', 'mas o menos'],
    respuesta: 'No pasa nada si no estás seguro o segura. Contame lo que sí sabés: ¿alguien te escribió, te pidió algo o te hizo sentir incómodo o incómoda?',
    botones: B_CONSULTAS
  }

];
