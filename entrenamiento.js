/* =====================================================================
   ENTRENAMIENTO DE LEO
   =====================================================================
   Acá le enseñás a Leo qué responder. Cada bloque tiene:

     frases:    ejemplos de cómo lo puede escribir la persona.
                No hace falta poner tildes ni mayúsculas, y Leo tolera
                pequeños errores de tipeo ("ola", "grasias").
     respuesta: lo que Leo contesta (y dice en voz alta).
     botones:   (opcional) botones rápidos debajo de la respuesta:
                ['Texto del botón', 'destino']
                Destinos posibles: el nombre de una pantalla de la guía
                ('denuncia', 'pruebas', 'prevencion', 'emergencia',
                'adulto', 'joven', 'a_hablar', 'j_contar'...), o los atajos
                'x_fotos', 'x_extorsion', 'x_encuentro', 'x_raro',
                o 'tel:911' / 'tel:102' para llamar.

   Para agregar uno nuevo: copiá un bloque { ... }, pegalo antes del ];
   final y cambiale las frases y la respuesta. No te olvides de la coma
   entre bloques.
   ===================================================================== */

window.ENTRENAMIENTO = [

  {
    frases: ['hola', 'holis', 'buenas', 'buen dia', 'buenos dias', 'buenas tardes', 'buenas noches', 'hey', 'que tal', 'hola leo', 'hola que tal'],
    respuesta: 'Hola. Estoy para ayudarte. Contame con tus palabras qué está pasando, o elegí una de las consultas.',
    botones: [['Le piden fotos o videos', 'x_fotos'], ['Amenazas o extorsión', 'x_extorsion'], ['Mensajes sospechosos', 'x_raro'], ['Cómo denunciar', 'denuncia']]
  },

  {
    frases: ['como estas', 'como andas', 'como va', 'todo bien', 'como te va'],
    respuesta: 'Bien, gracias por preguntar. Estoy acá para ayudarte. ¿Qué está pasando?'
  },

  {
    frases: ['quien sos', 'que sos', 'como te llamas', 'sos un robot', 'sos real', 'sos una persona', 'con quien hablo', 'sos policia', 'sos de la policia'],
    respuesta: 'Soy Leo, un orientador virtual automático. No soy una persona: te doy pasos claros sobre qué hacer ante un caso de grooming y a dónde acudir. Si necesitás hablar con una persona, llamá a la Línea 102 o acercate a una comisaría.',
    botones: [['Llamar a la Línea 102', 'tel:102'], ['Cómo denunciar', 'denuncia']]
  },

  {
    frases: ['que es el grooming', 'que es grooming', 'que significa grooming', 'grooming', 'de que se trata', 'para que servis', 'que haces'],
    respuesta: 'El grooming es cuando un adulto contacta a una niña, niño o adolescente por internet (redes, juegos, chats) para ganarse su confianza y obtener fotos íntimas o un encuentro. En Argentina es un delito. Te puedo explicar las señales de alerta, qué hacer y cómo denunciar.',
    botones: [['Señales de alerta', 'prevencion'], ['Cómo denunciar', 'denuncia']]
  },

  {
    frases: ['es delito', 'es ilegal', 'va preso', 'lo pueden detener', 'que le pasa al acosador', 'tiene pena'],
    respuesta: 'Sí. En Argentina el grooming es delito, está en el artículo 131 del Código Penal (Ley 26.904). Por eso es importante guardar las pruebas y hacer la denuncia.',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  },

  {
    frases: ['se guarda esto', 'queda guardado', 'es anonimo', 'alguien lee esto', 'me van a ver', 'es privado', 'es confidencial', 'se enteran mis papas'],
    respuesta: 'Esta conversación no se guarda ni se envía a nadie: queda solo en tu pantalla y se borra al cerrar la página. Si alguien puede ver tu pantalla, usá el botón "Salir rápido".'
  },

  {
    frases: ['quiero hablar con alguien', 'hablar con una persona', 'quiero hablar con un policia', 'necesito una persona', 'humano', 'me atiende alguien'],
    respuesta: 'Para hablar con una persona: si hay peligro, llamá al 911. Para asesoramiento sobre derechos de chicos y adolescentes, llamá a la Línea 102. También podés ir a cualquier comisaría o fiscalía.',
    botones: [['Llamar al 911', 'tel:911'], ['Llamar a la Línea 102', 'tel:102']]
  },

  {
    frases: ['ayuda', 'ayudame', 'necesito ayuda', 'no se que hacer', 'que hago', 'estoy desesperado', 'estoy desesperada'],
    respuesta: 'Estoy para ayudarte. Si hay un peligro ahora mismo, llamá al 911. Si no, contame qué pasó con tus palabras, o elegí lo que más se parece.',
    botones: [['Hay peligro ahora', 'emergencia'], ['Le piden fotos o videos', 'x_fotos'], ['Amenazas o extorsión', 'x_extorsion'], ['Mensajes sospechosos', 'x_raro']]
  },

  {
    frases: ['gracias', 'muchas gracias', 'mil gracias', 'genial gracias', 'ok gracias', 'buenisimo'],
    respuesta: 'De nada. Si necesitás algo más, escribime. Y recordá: si hay peligro, llamá al 911.'
  },

  {
    frases: ['chau', 'adios', 'nos vemos', 'hasta luego', 'me voy'],
    respuesta: 'Cuidate mucho. Podés volver cuando quieras. Ante cualquier peligro, llamá al 911.'
  },

  {
    frases: ['ok', 'dale', 'bueno', 'entiendo', 'listo', 'perfecto'],
    respuesta: '¿Hay algo más en lo que te pueda ayudar?',
    botones: [['Cómo guardar pruebas', 'pruebas'], ['Cómo denunciar', 'denuncia']]
  }

];
