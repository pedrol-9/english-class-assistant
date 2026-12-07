# Plan: acceso de estudiantes, tareas y sesiones de práctica

**Estado:** propuesta para evaluar. Este documento no configura servicios ni implica empezar la implementación.

## Resumen ejecutivo

La aplicación actual es una herramienta web estática que ejecuta actividades de inglés en el navegador. No tiene cuentas, base de datos ni sincronización entre dispositivos; los ejemplos se cargan desde archivos JSON locales. Para añadir inicio de sesión, asignación de tareas y seguimiento de práctica con el menor costo y carga operativa posibles, se recomienda:

- **Cloudflare Pages (plan gratuito)** para publicar la aplicación estática por HTTPS.
- **Firebase Authentication** para cuentas con correo y contraseña.
- **Cloud Firestore (plan Spark)** para clases, tareas, membresías y resultados.
- **JavaScript existente**, sin migrar a un framework ni añadir un servidor propio en la primera etapa.

La meta inicial es operar con **costo mensual de $0**, sin activar facturación y mientras el uso permanezca dentro de las cuotas gratuitas vigentes. No usar Supabase, autenticación por SMS, Cloud Functions ni otros servicios que requieran habilitar facturación para el primer lanzamiento.

## Situación actual del proyecto

- [README.md](README.md) describe una aplicación que se abre localmente y funciona sin instalar dependencias ni ejecutar un servidor.
- [index.html](index.html) carga la interfaz y los módulos de actividades mediante scripts clásicos.
- [js/main.js](js/main.js) monta las actividades y permite cargar su contenido desde JSON o texto.
- [samples/full_lesson.json](samples/full_lesson.json) muestra un formato existente que se puede reutilizar para preparar tareas.
- El almacenamiento actual en el navegador se limita a preferencias de interfaz; no existe persistencia de usuarios, tareas o resultados en la nube.

Para autenticar usuarios y acceder a Firebase, la aplicación deberá servirse desde un origen web seguro (HTTPS en producción; servidor local para desarrollo). Abrirla directamente como `file://` no será el modo de uso para las funciones conectadas.

## Tecnologías y costos

| Necesidad | Tecnología propuesta | Costo inicial esperado | Consideraciones |
|---|---|---:|---|
| Publicar la web estática | Cloudflare Pages, plan Free | $0 | El plan publicado permite hasta 500 builds al mes. El límite de builds no es un límite de visitas de estudiantes. |
| Login y recuperación de acceso | Firebase Authentication, correo/contraseña | $0 esperado | Evitar SMS. Confirmar la cuota exacta del método de autenticación elegido antes de abrir el registro. |
| Datos de clases y progreso | Cloud Firestore, plan Spark | $0 dentro de cuota | Cuotas gratuitas publicadas: 1 GiB almacenado, 50.000 lecturas/día, 20.000 escrituras/día, 20.000 eliminaciones/día y 10 GiB/mes de transferencia. |
| Dominio propio | Opcional | Variable | No se necesita para el piloto; se puede comenzar con el dominio gratuito de Pages. |

Las cuotas y precios pueden cambiar. Mantener el proyecto en Spark evita cargos por uso excedente, pero las operaciones pueden dejar de estar disponibles si se agota una cuota. No cambiar al plan Blaze sin revisar primero el consumo, los precios aplicables y aprobar expresamente ese cambio.

### Fuentes oficiales de precios y seguridad

- [Precios de Firebase](https://firebase.google.com/pricing)
- [Cuotas de Cloud Firestore](https://firebase.google.com/docs/firestore/quotas)
- [Autenticación de Firebase](https://firebase.google.com/docs/auth)
- [Reglas de seguridad de Firestore](https://firebase.google.com/docs/firestore/security/get-started)
- [Límites de Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/)

## Alcance funcional inicial

### Docente

- Iniciar y cerrar sesión.
- Crear y administrar clases.
- Incorporar estudiantes a sus clases.
- Crear una tarea reutilizando una de las actividades existentes.
- Definir instrucciones, fecha límite y estado (borrador/publicada).
- Consultar quién comenzó o completó una tarea y los resultados que la actividad permita calcular.

### Estudiante

- Crear una cuenta o iniciar sesión y recuperar el acceso.
- Ver únicamente sus clases y tareas asignadas.
- Abrir la actividad, practicar y guardar el avance.
- Consultar su propio historial y los resultados disponibles.

### Seguimiento que conviene limitar al piloto

Registrar inicio y finalización de sesión. Guardar puntuación solo cuando una actividad tenga un resultado objetivo y fiable. Para actividades abiertas, como roleplay, registrar participación o finalización, sin presentar una evaluación automática inexistente.

## Modelo de datos inicial

Una estructura pequeña y orientada a permisos facilita mantener el uso de Firestore bajo:

```text
users/{uid}
  displayName
  role                 // "teacher" o "student"
  createdAt

classes/{classId}
  teacherUid
  name
  createdAt

classes/{classId}/members/{studentUid}
  joinedAt
  status

assignments/{assignmentId}
  classId
  createdBy
  activityType
  content              // contenido JSON de la actividad
  instructions
  dueAt
  status               // "draft" o "published"
  createdAt

attempts/{attemptId}
  assignmentId
  classId
  studentUid
  status               // "started" o "completed"
  startedAt
  completedAt
  result               // opcional, solo si la actividad lo calcula
```

La tarea guardaría una copia del contenido usado al publicarse, para que una edición posterior de una actividad o plantilla no cambie lo que el estudiante ya recibió. El modelo puede ajustarse tras definir si cada estudiante tendrá uno o varios intentos.

## Flujos de alta y autorización

### Piloto recomendado: incorporación controlada

1. Crear la cuenta docente y asignar su rol mediante una operación administrativa confiable, nunca desde un control editable por el usuario en la interfaz.
2. Permitir el registro de estudiantes con rol fijo `student`.
3. El docente agrega a cada estudiante a su clase después de verificar su identidad.
4. Las reglas de Firestore validan en cada lectura y escritura que el usuario autenticado tenga permiso para ese documento.

Este flujo evita construir un backend solo para canjear códigos de invitación. Si luego se necesita autoinscripción mediante códigos, diseñar primero una forma segura de validarlos, limitar intentos y prevenir que un usuario se atribuya permisos docentes.

## Seguridad y privacidad: requisitos antes de publicar

- Denegar por defecto accesos que no estén permitidos de forma explícita en las reglas de Firestore.
- Estudiantes: leer tareas publicadas de sus clases; crear/actualizar solo sus propios intentos; no modificar roles ni leer resultados privados de otros estudiantes.
- Docentes: administrar solo sus clases y tareas; consultar solo los intentos de estudiantes de esas clases.
- El rol docente debe aprovisionarse de forma confiable. No confiar en un valor de rol enviado por el navegador.
- Probar las reglas con casos permitidos y denegados, incluidos usuarios sin sesión, estudiantes de otra clase y estudiantes que intenten elevar permisos.
- No guardar contraseñas propias, claves privadas ni secretos del servidor en JavaScript. La configuración web de Firebase no sustituye las reglas de seguridad.
- Recopilar solo los datos personales necesarios. Definir procedimiento de eliminación de cuentas y registros y revisar requisitos de privacidad aplicables a la edad y ubicación de los estudiantes.
- No añadir analítica o seguimiento de terceros al piloto salvo que exista una necesidad y se revise su impacto en privacidad.

## Plan de implementación por etapas

### Etapa 0 — Decisiones y preparación

- Confirmar cantidad aproximada de docentes y estudiantes, edad de los estudiantes y si el registro será abierto o por invitación.
- Acordar si una tarea admite reintentos y qué datos de progreso verá cada rol.
- Crear el proyecto Firebase y mantenerlo en Spark; crear el proyecto Cloudflare Pages.
- Publicar una versión de prueba sin datos reales y verificar el inicio en HTTPS.

**Resultado esperado:** entorno de prueba disponible y decisiones de producto mínimas documentadas.

### Etapa 1 — Login y roles

- Añadir pantallas de registro, login, cierre de sesión y recuperación.
- Conservar la interfaz y actividades actuales; proteger las pantallas de docente y estudiante.
- Establecer los roles de forma segura y definir reglas de datos antes de guardar información real.

**Validación:** usuarios sin sesión no acceden a datos; estudiante y docente ven vistas distintas; un estudiante no puede cambiar su rol.

### Etapa 2 — Clases y asignaciones

- Crear, editar y listar clases.
- Incorporar estudiantes a una clase de forma controlada.
- Permitir al docente seleccionar un tipo de actividad, cargar o preparar contenido compatible con los JSON existentes y publicar la tarea.
- Mostrar al estudiante solo sus asignaciones publicadas.

**Validación:** las operaciones de cada rol se restringen a sus clases y tareas.

### Etapa 3 — Práctica y progreso

- Adaptar las actividades seleccionadas para iniciar y finalizar un intento.
- Guardar puntuación únicamente en actividades que la calculen correctamente.
- Mostrar una vista sencilla de entregas y progreso al docente y un historial propio al estudiante.

**Validación:** una sesión completada queda asociada al estudiante autenticado y no puede alterarse desde otra cuenta.

### Etapa 4 — Revisión del piloto

- Probar las reglas de seguridad con el emulador/simulador de Firebase.
- Probar registro, permisos, asignaciones y práctica con cuentas de prueba.
- Revisar lecturas, escrituras, almacenamiento y transferencia en la consola.
- Confirmar que no se activó facturación y que existe un procedimiento para eliminar una cuenta y sus datos.

**Resultado esperado:** decidir con datos reales si se amplía el piloto, se mantiene Spark o se evalúa otro modelo.

## Riesgos y límites conocidos

- **Crecimiento del consumo:** consultas repetidas, listeners en tiempo real y listas sin límite pueden aumentar lecturas. Empezar con consultas específicas, paginación cuando haga falta y sin sondeo frecuente.
- **Exceso de cuota Spark:** puede causar fallos de lectura o escritura hasta que se restablezca la cuota diaria. Monitorizar el uso y comunicar el error claramente.
- **Cambio de plan:** activar facturación habilita posibles cargos. Las alertas de presupuesto avisan, pero no necesariamente bloquean el gasto; no activar Blaze sin autorización.
- **Integración con el frontend existente:** pasar de scripts clásicos y uso offline a acceso autenticado debe hacerse gradualmente. No es necesario migrar todo el proyecto a React ni instalar un framework para probar el modelo.
- **Calificación de actividades:** no todas las actividades actuales generan un resultado cuantificable; definir el comportamiento por actividad antes de prometer reportes de notas.
- **Privacidad de estudiantes:** las obligaciones dependen de la jurisdicción, edad y tipo de datos. Revisarlas antes de usar datos reales.
- **Dependencia de proveedor:** Firebase y Cloudflare reducen operación inicial, pero implican dependencia de sus servicios y reglas. Mantener el contenido de actividades en JSON conocido y exportable reduce el costo futuro de migración.

## Fuera de alcance para la primera versión

- Pagos, SMS, videollamadas o mensajería integrada.
- Aplicación móvil nativa.
- Paneles analíticos avanzados o seguimiento detallado de comportamiento.
- Códigos de autoinscripción con lógica de servidor.
- Migración a un framework frontend o a una base de datos SQL.
- Uso de funciones o servicios que exijan facturación antes de validar el piloto.

## Criterios para decidir si empezar

Se recomienda pasar de este plan a implementación cuando estén claros:

1. El número inicial aproximado de docentes y estudiantes.
2. La forma de incorporar estudiantes y asignarles clases.
3. Si se permite más de un intento por tarea.
4. Qué actividades deben guardar puntuación y cuáles solo finalización.
5. Las condiciones de privacidad, retención y eliminación de datos para los estudiantes previstos.

La primera entrega de software debería ser pequeña: **login seguro + una clase + una tarea de una actividad existente + registro de finalización**. Después de validar ese flujo y las reglas de acceso, ampliar el resto.
