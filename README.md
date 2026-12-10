# Asistente Grooming Salta

Guía interactiva gratuita, sin IA, para saber qué hacer ante un caso de grooming en Salta.
La presenta **Leo**, un oficial en 3D con la cara de la imagen original (gira con volumen y luz siguiendo el cursor) que habla en voz alta, mueve la boca sincronizada con la voz, parpadea, saluda con la mano y sigue el cursor con la mirada.
Se instala en el celular y funciona sin internet.

Publicada con GitHub Pages: `https://jr8969662-beep.github.io/asistente-IA/`

## Archivos
- `index.html`: la app (diseño, chat, guía y animación de Leo).
- `entrenamiento.js`: las respuestas que Leo sabe dar (se edita fácil, ver abajo).
- `leo/`: las piezas de la imagen de Leo: `leo-base.webp` (cuerpo sin fondo), `leo-brazo.webp` (mano que saluda), `leo-iris*.webp` (ojos que siguen el cursor) y `leo-relieve.png` / `leo-brazo-relieve.png` (versión 2D de respaldo). La boca se dibuja en vivo.
- `leo/leo3d.glb`: el modelo 3D (unos 25.000 triángulos), generado con TRELLIS a partir de la imagen. `leo/leo-cara.webp`: la cara de la imagen original, que se proyecta sobre la cabeza 3D.
- `leo/leo3d.mjs`: el motor 3D compactado (WebGL). Su fuente legible está en `fuente/leo3d.src.mjs`, con las instrucciones para regenerarlo. Si un equipo no soporta WebGL, Leo se muestra en 2D automáticamente (con la ilustración y sus piezas).
- `modules/lipsync-es.mjs`: convierte el texto en formas de boca en español.
- `manifest.json`, `sw.js`, íconos: instalación y modo sin internet.

## Cómo cambiar la imagen de Leo
Las piezas se generaron a partir de una ilustración de 864 × 1152 px. Si cambiás la ilustración, hay que volver a recortar
el brazo, los ojos y la boca y actualizar las coordenadas del objeto `G` en `index.html` (pedíselo a Claude con la imagen nueva).

## Cómo entrenar a Leo (que responda lo que vos quieras)
Abrí `entrenamiento.js`. Cada bloque es una respuesta:

```js
{
  frases: ['hola', 'buenas', 'buen dia'],          // cómo lo puede escribir la persona
  respuesta: 'Hola. ¿En qué te puedo ayudar?',     // lo que contesta Leo (también en voz)
  botones: [['Cómo denunciar', 'denuncia']]        // opcional: botones debajo
},
```

- No hace falta poner tildes ni mayúsculas; Leo tolera errores chicos ("ola", "grasias").
- Para agregar uno, copiá un bloque, pegalo antes del `];` final y cambiá frases y respuesta (con la coma entre bloques).
- Si alguien escribe algo de peligro ("me está esperando"), Leo siempre va primero a la pantalla de emergencia.
- `prioridad: true` hace que esa respuesta gane aunque el mensaje también hable de otro tema de la guía; `urgente: true` es para riesgo de vida (gana siempre y se muestra en rojo).
- Ya trae 90 respuestas y más de 1.100 frases (con modismos, abreviaturas y errores comunes): emociones (culpa, miedo, vergüenza), riesgo de suicidio o autolesión, perfiles falsos, "es mi novio", regalos y recargas, videollamadas, cuentas hackeadas, pruebas borradas, dudas sobre la denuncia, docentes, amigos, familiares acosadores, apps y control parental, fotos ya enviadas o difundidas, pedidos de dirección o ubicación, abuso físico, presión de chicos de la misma edad, qué llevar a la denuncia, insistencia del acosador, pagos por extorsión, imágenes falsas con IA, bullying, violencia en el hogar, Cámara Gesell, dudas sobre denunciar y más.
- Además, Leo sigue la conversación: entiende "¿y ahora qué?", "ya lo hice" o "sí" según lo último que se habló, y si no entiende un mensaje igual responde con algo útil y opciones.
- Después de cambiarlo, subí la versión en `sw.js` para que los celulares se actualicen.
- En GitHub lo podés editar directo desde la web: abrí el archivo, tocá el lápiz ✏️, cambiá y "Commit changes".

## Cómo editar los textos
En `index.html`, buscá `const N={`. Cada pantalla tiene `t` (título), `p` (intro), `s` (pasos),
`box` (aclaración), `a:1` (urgente, en rojo) y `go` (botones `['Texto', 'destino']`; `tel:911` llama).

## Antes de difundirlo
- Verificar teléfonos y lugares de denuncia con la dependencia correspondiente.
- Que lo revise alguien del área legal o de niñez.

## Créditos y licencias
- Ilustración de Leo: aportada por el autor del proyecto.
- Three.js (licencia MIT), incluido dentro de `leo/leo3d.mjs`.
- Modelo 3D generado con TRELLIS (Microsoft) en Hugging Face a partir de la imagen de Leo.
- `lipsync-es.mjs` sigue el formato de los módulos de lip-sync de TalkingHead (Mika Suominen, licencia MIT).
- La voz es la del navegador del usuario (Web Speech API): no tiene costo ni envía datos a terceros desde la app.
