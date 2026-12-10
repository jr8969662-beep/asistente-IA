# Asistente Grooming Salta

Guía interactiva gratuita, sin IA, para saber qué hacer ante un caso de grooming en Salta.
La presenta **Leo**, un guía 3D realista que habla en voz alta, mueve los labios, gesticula y mira a la persona.
Se instala en el celular y funciona sin internet.

Publicada con GitHub Pages: `https://jr8969662-beep.github.io/asistente-IA/`

## Archivos
- `index.html`: la app (textos, diseño, guía y conexión con Leo).
- `avatars/leo.glb`: el modelo 3D de Leo. **Ahora hay uno provisorio** (libre, CC0); reemplazalo por el tuyo.
- `modules/`: TalkingHead (animación, gestos y labios) y `lipsync-es.mjs` (labios en español).
- `vendor/three/`: librería 3D Three.js, incluida para que funcione sin internet.
- `manifest.json`, `sw.js`, íconos: instalación y modo sin internet.

## Cómo crear a Leo con Blender + MPFB (gratis)
Instrucciones completas (en inglés, con imágenes):
https://github.com/met4citizen/TalkingHead/blob/main/blender/MPFB/MPFB.md

Resumen:
1. Instalá **Blender** y, desde `Edit → Preferences → Get extensions`, la extensión **MPFB**.
2. En la pestaña MPFB → `System and resources → Web resources → Asset packs`, descargá e instalá
   "MakeHuman system assets" y, **muy importante**, "Visemes 02" y "Faceunits 01" (son los gestos de la boca y la cara).
3. Instalá el complemento de TalkingHead (`talkinghead-addon.py`) y cargá el esqueleto
   `talkinghead.mpfbskel` y los pesos `talkinghead.mhw`, como explica la guía.
4. `New human → From scratch`: elegí **Gender masculino**, edad, altura, cara. Agregá el esqueleto
   "Custom: talkinghead", piel, ojos, cejas, dientes, lengua, pelo corto y ropa (por ejemplo, camisa o chomba).
5. Exportá: `Operations → Export copy` con las opciones de visemas ARKit y Meta tildadas, y después
   `File → Export → glTF 2.0 (.glb)`. Guardalo como `leo.glb`.

## Cómo poner tu modelo
1. (Recomendado) Achicalo para que cargue rápido en el celular. Con Node instalado:
   `npx @gltf-transform/cli optimize leo.glb leo-chico.glb --compress meshopt --texture-compress webp --texture-size 1024 --simplify false --join false --instance false --flatten false --weld false`
2. Reemplazá `avatars/leo.glb` por tu archivo (con ese mismo nombre).
3. En `index.html`, buscá `const AVATAR=` y cambiá `body:'F'` por `body:'M'`.
4. Si el auricular queda corrido, ajustá los números de `const AJUSTE=` (están en metros).
5. Subí la versión en `sw.js` (`grooming-salta-v5` → `v6`) para que los celulares se actualicen.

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
- Ya trae 65 respuestas y casi 900 frases (con modismos, abreviaturas y errores comunes): emociones (culpa, miedo, vergüenza), riesgo de suicidio o autolesión, perfiles falsos, "es mi novio", regalos y recargas, videollamadas, cuentas hackeadas, pruebas borradas, dudas sobre la denuncia, docentes, amigos, familiares acosadores, apps y control parental, fotos ya enviadas o difundidas, pedidos de dirección o ubicación, abuso físico, presión de chicos de la misma edad, qué llevar a la denuncia y más.
- Después de cambiarlo, subí la versión en `sw.js` para que los celulares se actualicen.
- En GitHub lo podés editar directo desde la web: abrí el archivo, tocá el lápiz ✏️, cambiá y "Commit changes".

## Cómo editar los textos
En `index.html`, buscá `const N={`. Cada pantalla tiene `t` (título), `p` (intro), `s` (pasos),
`box` (aclaración), `a:1` (urgente, en rojo) y `go` (botones `['Texto', 'destino']`; `tel:911` llama).

## Antes de difundirlo
- Verificar teléfonos y lugares de denuncia con la dependencia correspondiente.
- Que lo revise alguien del área legal o de niñez.

## Créditos y licencias
- TalkingHead, de Mika Suominen. Licencia MIT (`modules/LICENSE-TalkingHead.txt`).
- Three.js. Licencia MIT (`vendor/three/LICENSE`).
- Modelo provisorio: hecho con Blender + MPFB (MakeHuman), CC0. Proviene de los ejemplos de TalkingHead.
- La voz es la del navegador del usuario (Web Speech API): no tiene costo ni envía datos a terceros desde la app.
