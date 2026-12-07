# 🎓 English Class Assistant (Auxiliar Interactivo para Clases Virtuales)

Una aplicación web ultraligera, moderna e interactiva diseñada especialmente para profesores de inglés que comparten pantalla en plataformas como Zoom, Google Meet o Microsoft Teams.

Funciona de forma **100% local y offline**: no requiere instalar Node.js, librerías, dependencias ni servidores. Solo necesitas abrir `index.html` en tu navegador.

---

## 🚀 Cómo Iniciar en 5 Segundos

1. Abre la carpeta `english-class-assistant`.
2. Haz doble clic en el archivo **`index.html`** (se abrirá en Chrome, Edge, Brave o Firefox).
3. ¡Listo! Ya viene con ejemplos interactivos precargados en cada una de las 6 actividades para que puedas empezar a dar tu clase de inmediato.

---

## 🎮 Las 6 Actividades y su Dinámica en Clase

### 1. 🗂️ Tarjetas Giratorias (Flashcards)
* **Objetivo:** Repasar vocabulario, colocaciones o phrasal verbs.
* **Dinámica:** La tarjeta gira en 3D al hacer clic o al presionar la barra espaciadora. Muestra la palabra en inglés con botón de audio nativo; al reverso muestra el significado en español y un ejemplo de uso en contexto.
* **Atajos:** `Espacio` para voltear, `◀` y `▶` para navegar, botón `🔀` para barajar.

### 2. 🧩 Memorama con Coordenadas (A1, B2...)
* **Objetivo:** Emparejar términos o frases idiomáticas con su significado.
* **Dinámica para videollamada:** Cada tarjeta tiene una coordenada visible en grande en su reverso (ej. `A1`, `B2`, `C3`). Los alumnos participan por micrófono diciendo: *"Teacher, B1 and C2!"*. Tú volteas las cartas que ellos eligen. Si aciertan, quedan en verde; si fallan, tiemblan brevemente y vuelven a ocultarse.

### 3. 🔤 Frases Desordenadas (Sentence Builder - Estilo Duolingo)
* **Objetivo:** Sintaxis, orden de palabras, tiempos verbales y estructura de oraciones.
* **Dinámica:** Las palabras aparecen desorganizadas en píldoras interactivas. Al hacer clic en una palabra, se mueve a la línea de respuesta pronunciándose en inglés. Al hacer clic en una palabra colocada, regresa al banco. Permite comprobar con `Enter`, revelar o limpiar.

### 4. ✍️ Llenar Espacios en Blanco `[ ]` (Cloze Test)
* **Objetivo:** Comprensión lectora, conjugaciones verbales y preposiciones en oraciones o párrafos largos.
* **Formato JSON opcional para rondas de frases:** Al cargar un JSON, cada elemento puede tener una frase con la respuesta entre corchetes y una traducción/pista contextual que se muestra en letra pequeña e itálica. Por ejemplo:
  ```json
  { "title": "Some vs Any", "sentence": "Are there [any] eggs in the fridge?", "translation": "No sabes si quedan huevos." }
  ```
  La aplicación muestra una frase por vez y puedes avanzar con los botones o con `◀` / `▶`. Esta ronda se carga desde `samples/fill_blanks.json`; los ejercicios predeterminados originales se mantienen y no se reemplazan hasta que cargues el JSON. También se conserva el formato anterior de párrafos:
  `"Yesterday, Sarah [traveled] to London because she [wanted] to visit the museum."`
* **Dinámica:** El sistema convierte automáticamente las palabras entre corchetes en campos vacíos donde los alumnos escriben sus respuestas directamente. Consulta `samples/fill_blanks.json` para un ejemplo completo.

### 5. 🔗 Conectar Columnas (A-E con 1-5)
* **Objetivo:** Conectar phrasal verbs (*Turn* + *On*), sinónimos, antónimos o términos con su traducción.
* **Dinámica:** Columna izquierda con letras (A, B, C, D, E) y columna derecha con números (1, 2, 3, 4, 5). Los alumnos dicen: *"A with 3"*; al hacer clic en ambos se valida la conexión con retroalimentación visual inmediata.

### 6. 💬 Conversación por Turnos (Roleplay Paso a Paso)
* **Objetivo:** Práctica guiada de conversación en parejas (*Speaking* y *Fluidez*).
* **Dinámica:**
  * Define el escenario y asigna roles a dos alumnos (ej: *Student A = Recepcionista, Student B = Huésped*).
  * La conversación se revela turno por turno con el botón **Siguiente Turno** o presionando `Espacio`.
  * La línea activa se resalta en grande con botón de pronunciación nativa en inglés.
  * Botón opcional de **Mostrar Traducción** (oculta por defecto para forzar la comprensión auditiva/lectora).

---

## 📂 Cómo Cargar tu Propio Contenido

Cada pestaña tiene un botón verde destacado: **`📂 Cargar...`**. Al hacer clic se abre una ventana con 3 pestañas:

1. **Subir Archivo o Pegar Texto:** Puedes arrastrar un archivo `.json` (o `.txt` para frases) o simplemente pegar el texto/JSON directamente.
2. **Ver Formato de Ejemplo:** Te muestra la estructura exacta para que la copies o la uses de guía.
3. **🤖 Copiar Prompt para IA:** ¡La función más rápida! Puedes escribir el tema que deseas (ej. *"Past Continuous"* o *"Food and Restaurants"*) y hacer clic en **Copiar Prompt Listo para IA**. Pégalo en ChatGPT, Gemini o Claude y te devolverá el JSON exacto listo para pegar.

### Formato JSON de Sort It!
Cada categoría contiene una lista de objetos. `text` es la oración en inglés; encierra entre corchetes la palabra que se ocultará. La pista se muestra al seleccionar la tarjeta y la traducción aparece al clasificarla correctamente.

```json
{
  "Category 1": [
    {
      "text": "Full English sentence here.",
      "hint": "Pista breve en inglés",
      "translation": "Traducción natural de la oración al español."
    }
  ],
  "Category 2": [
    {
      "text": "Full English sentence here.",
      "hint": "Pista breve en inglés",
      "translation": "Traducción natural de la oración al español."
    }
  ]
}
```

### 📦 Cargar Clase Completa (Un Solo Archivo)
En la barra superior encontrarás el botón **`📦 Clase Completa`**. Te permite cargar un solo archivo JSON que contenga las 6 actividades preparadas para toda tu sesión de clase. Puedes ver el ejemplo en `samples/full_lesson.json`.

---

## ⌨️ Atajos de Teclado (Para no perder tiempo con el mouse en Zoom)

| Tecla | Acción |
| :--- | :--- |
| **`Espacio`** | Voltear Flashcard / Avanzar al siguiente turno de diálogo |
| **`◀` / `▶`** | Tarjeta o frase anterior / siguiente |
| **`Enter`** | Comprobar respuesta en Frases Desordenadas |
| **`Esc`** | Cerrar cualquier ventana emergente o modal |

La pantalla completa se activa desde el botón **⛶** de la barra superior. La tecla `F` queda disponible para escribir.

---

## 📁 Archivos de Ejemplo Incluidos en `/samples`

* `samples/flashcards.json` (Vocabulario avanzado con ejemplos)
* `samples/memorama.json` (Idioms populares en inglés y español)
* `samples/unscramble.txt` (Frases en texto plano, una por línea)
* `samples/unscramble.json` (Frases con pistas gramaticales)
* `samples/fill_blanks.json` (Párrafo narrativo con corchetes `[ ]`)
* `samples/columns.json` (Phrasal verbs A-E / 1-5)
* `samples/dialogue.json` (Conversación en el mostrador del aeropuerto)
* `samples/full_lesson.json` (Paquete completo con las 6 dinámicas juntas)
