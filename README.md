# Asistente Grooming Salta

Guía interactiva, gratuita y sin IA, para saber qué hacer ante un caso de grooming en Salta.
Funciona con botones, se instala en el celular y anda sin internet.

## Archivos
- `index.html`: la app completa (textos, diseño y lógica).
- `manifest.json`: permite instalarla en el celular.
- `sw.js`: hace que funcione sin internet.
- `icon.svg`, `icon-192.png`, `icon-512.png`: íconos.

## Cómo editar los textos
En `index.html`, buscá `const N={`. Cada pantalla tiene:
- `t`: título
- `p`: texto de introducción
- `s`: lista de pasos
- `box`: recuadro con una aclaración
- `a:1`: la marca en rojo (urgente)
- `go`: botones `['Texto del botón', 'pantalla_destino']`. Un destino `tel:911` hace una llamada.

Después de cambiar algo, subí la versión en `sw.js` (`grooming-salta-v1` → `v2`) para que los celulares se actualicen.

## Antes de publicarlo
- Verificar teléfonos y lugares de denuncia con la dependencia correspondiente.
- Que lo revise alguien del área legal o de niñez.
