# UMBRAL — Plan de producción

Especificación aprobada, 6 diciembre 2026. Capítulo I: 12 diciembre. Capítulo II: 25 diciembre. Control crítico: 8 diciembre. Exámenes: 9 y 11 diciembre.

## Checklist
- [ ] T0 Resguardo (rama dev creada; main intacta; tags y prueba Pages pendientes)
- [ ] T1 Modularizar umbral-corte.html sin modificar comportamiento; Three r160 local, debug, res=480|640|960, jumpTo/setStage/bench. Aceptación: recorrido completo, consola limpia, mediciones en tres presets.
- [ ] T2 Medir y optimizar: quitar límite de FPS si existe, Lambert/Basic, tres luces, benchmark de 10 s en tres puntos; archivar prototipos solo después de validar reemplazo.
- [ ] T3 Nivel de datos: recepción 7×6 m, corredor 2.4×5.2 m, oficina 5×5 m, ascensor; colisiones por segmentos, selfTest y recorrido manual.
- [ ] T4 Solo mobiliario indispensable (~15 modelos), carga perezosa y sombras de contacto. Validar presupuesto.
- [ ] T5 FSM, tres registros en cualquier orden, radioHeard, corridorChanged, elevatorPowered; pistas contextuales; sin bloqueos.
- [ ] T6 Audio WebAudio, radio, pasos, puertas, ascensor y subtítulos.
- [ ] T7 Corredor de 5.2 a 11.4 m, cambio único fuera de frustum, mirada opuesta y observación previa de 2 s; señuelo sonoro.
- [ ] T8 Ascensor, transmisión final, fundido, tarjeta UMBRAL · La observación continuará · 25.12.2026.
- [ ] T9 Control 8 diciembre: recepción → oficina → anomalía → ascensor → final, consola limpia y FPS medidos.
- [ ] T10 Arte: terrazo, pintura verde, decals, iluminación y sonido; capturas comparativas.
- [ ] T11 Menú, pausa Esc, fundido y revisión de textos.
- [ ] T12 Congelar funcionalidades 10 diciembre noche; benchmark y preset por defecto.
- [ ] T13 Correcciones y prueba real 11–12 diciembre; publicar tras aprobación.

## Reglas
Una tarea por iteración, commits reversibles, no modificar main hasta validar. No inventar resultados de pruebas. Conservar todos los prototipos. Base: umbral-corte.html; extraer del prototipo 33 solo sistemas y modelos necesarios. No refactorizar el prototipo 33. ES modules/importmap, Three r160 local. No usar file://.

## Presupuesto provisional
Celeron N4020, UHD 600, 4 GB. Promedio <=28 ms; p95 <=40 ms; <=60k triángulos visibles, <=60 draw calls, máximo 3 luces, ~12 texturas 512², arranque <=8 s. Medir, no asumir. Tres presets 480/640/960 de ancho. Mantener coherencia visual.

## Plan B
Si falla T9, adaptar corte-01 con audio, radio y tarjeta final; sustituir ascensor por puerta si necesario.

## Capítulo II
13–15 subterráneo; 16–18 instrumentos y péndulo; control 18; 19–21 entidad y revelación; 22–23 pulido; 24 congelación; 25 entrega. Desfase de 31 ms, dos puntos de registro, corredor con dos longitudes, péndulo sensible a condiciones iniciales. Observación como metáfora ficticia, no conciencia cuántica.

## Registro T0
Rama dev creada desde main. Tags pendientes: interfaz disponible no ofrece creación de tags. No se ha ejecutado prueba de navegador ni benchmark. Ningún archivo de juego modificado.
