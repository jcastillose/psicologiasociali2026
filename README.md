# Consulta de calificaciones — Psicología Social I 2026

Sitio estático de consulta individual de calificaciones. Cada estudiante ingresa su RUN
(con o sin puntos, con guión y dígito verificador) y ve el detalle por ítem de cada
evaluación, la calificación correspondiente y su nota parcial acumulada.

## Archivos

- `index.html` — la página pública de consulta.
- `datos.js` — los datos del curso, generados desde la planilla de notas.
- `actualizar.html` — herramienta interna para regenerar `datos.js` desde la planilla.

## Publicación (GitHub Pages)

Settings → Pages → Build and deployment → Source: *Deploy from a branch*,
branch `main`, folder `/ (root)`. La página queda disponible en
`https://<usuario>.github.io/psicologiasociali2026/`.

## Actualizar las notas

1. Exporta la planilla del curso en formato `.xlsx`.
2. Abre `actualizar.html` (basta con hacer doble clic en el archivo, o visitarlo en el
   sitio publicado) y arrastra la planilla.
3. Revisa la tabla de evaluaciones: nombres, ponderaciones y puntaje por ítem. Los valores
   quedan guardados en el navegador para la próxima vez.
4. Contrasta las notas de la vista previa con tu planilla y descarga `datos.js`.
5. Reemplaza `datos.js` en este repositorio (*Add file → Upload files*, o editando el
   archivo) y haz commit a `main`.

No hay que tocar `index.html` para actualizar notas.

### Qué lee de la planilla

La herramienta busca la fila de encabezados que contiene `RUN` y, a partir de ella,
las columnas `PRIMER APELLIDO`, `SEGUNDO APELLIDO`, `NOMBRES` y los ítems. Cada bloque de
ítems (`P1`, `P2`, …) se cierra con una columna `NOTA n`, de donde sale la calificación
de esa evaluación: **las notas se toman tal como están en la planilla, no se recalculan**.

- Ítems `P1`, `P2`, … se muestran como **puntajes**, con su total y su máximo.
- Ítems `E1`, `E2`, … se muestran como **calificaciones ponderadas** (por defecto 40% y 60%).
- Una celda vacía o con `—` no suma al total ni al puntaje máximo.
- Una evaluación sin ningún dato en sus ítems aparece como *Pendiente*, aunque su columna
  `NOTA` tenga algo (así se ignoran fórmulas a medio escribir).
- `Ejercicios` no tiene columnas en la planilla; se declara como pendiente desde la
  herramienta hasta que existan.

La nota parcial acumulada es el promedio ponderado de las evaluaciones ya calificadas.

## Privacidad

Los datos de `datos.js` están indexados por un hash del RUN y su contenido está ofuscado:
el archivo publicado no contiene nombres ni notas legibles, y solo se descifra en el
navegador de quien conoce el RUN. Es una protección razonable para una publicación
abierta, no un cifrado criptográfico: no publiques aquí información que no pueda quedar
expuesta.

Toda la consulta ocurre en el navegador; no hay servidor ni registro de consultas. La
planilla tampoco se sube a ninguna parte: `actualizar.html` la procesa localmente.
