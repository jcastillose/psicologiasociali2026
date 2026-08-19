# Consulta de calificaciones — Psicología Social I 2026

Página estática de consulta individual de calificaciones. Cada estudiante ingresa su RUN
(con o sin puntos, con guión y dígito verificador) y ve el puntaje por ítem de cada
evaluación, la calificación correspondiente y su nota parcial acumulada.

## Archivos

- `index.html` — la página completa (estructura, estilos y lógica de consulta).
- `datos.js` — los datos del curso, generados desde la planilla de notas.

## Publicación (GitHub Pages)

Settings → Pages → Build and deployment → Source: *Deploy from a branch*,
branch `main`, folder `/ (root)`. La página queda disponible en
`https://<usuario>.github.io/psicologiasociali2026/`.

## Privacidad

Los datos de `datos.js` están indexados por un hash del RUN y su contenido está ofuscado:
el archivo publicado no contiene nombres ni notas legibles, y solo se descifra en el
navegador de quien conoce el RUN. Es una protección razonable para una publicación
abierta, no un cifrado criptográfico: no publiques aquí información que no pueda
quedar expuesta.

Toda la consulta ocurre en el navegador; no hay servidor ni registro de consultas.

## Actualizar las notas

Solo se reemplaza `datos.js`. Se regenera desde la planilla del curso
(`nomina_estudiantes_curso_453140T2_12026_*.xlsx`), que define para cada estudiante el
RUN, los nombres y los puntajes por ítem. La estructura de evaluaciones y sus
ponderaciones (Prueba I 25%, Prueba II 25%, Evaluación III 20%, Ejercicios 30%) vive en
`window.PS1_CFG`, dentro del mismo archivo.

## Cálculo

- Cada ítem vale 2,0 puntos; un ítem sin puntaje (`—`) no se cuenta en el total ni en el máximo.
- La calificación de cada prueba es el puntaje total más 1,0.
- La nota parcial acumulada es el promedio ponderado de las evaluaciones ya calificadas.
