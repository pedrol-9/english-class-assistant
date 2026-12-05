/* ============================================================
   ACTIVITY 4: GAP FILL [ ] (LIST OF SENTENCES + PARAGRAPHS - SOFT UI)
   ============================================================ */

((ECA) => {
  const DEFAULT_SENTENCES = [
    {
      title: 'Past Simple — Irregular Verbs',
      sentence: 'Yesterday she [went] to the market and [bought] fresh fruit.',
      hint: 'go / buy',
      translation: 'Ayer ella fue al mercado y compró fruta fresca.'
    },
    {
      title: 'Some vs Any',
      sentence: 'Are there [any] eggs in the fridge?',
      hint: 'some / any',
      translation: '¿Quedan algunos huevos en la nevera?'
    },
    {
      title: 'Some vs Any',
      sentence: 'Would you like [some] coffee with almond milk?',
      hint: 'some / any',
      translation: '¿Te gustaría algo de café con leche de almendras?'
    },
    {
      title: 'Present Perfect vs Past Simple',
      sentence: 'We have [lived] here since 2020, and we [moved] from Madrid.',
      hint: 'live / move',
      translation: 'Hemos vivido aquí desde 2020 y nos mudamos desde Madrid.'
    },
    {
      title: 'Prepositions of Time',
      sentence: 'The meeting starts [at] 9:00 AM [on] Monday morning.',
      hint: 'in / on / at',
      translation: 'La reunión empieza a las 9:00 AM el lunes por la mañana.'
    }
  ];

  const DEFAULT_PARAGRAPHS = [
    {
      title: 'A Trip to London (Past Simple)',
      text: 'Last summer, Carlos [traveled] to London for the first time. He [visited] the British Museum and [took] photos of Big Ben. Although it [rained] almost every day, he [had] a wonderful experience and [bought] traditional tea for his family.',
      hint: 'travel / visit / take / rain / have / buy',
      translation: 'El verano pasado, Carlos viajó a Londres por primera vez. Visitó el Museo Británico y tomó fotos del Big Ben. Aunque llovió casi todos los días, tuvo una experiencia maravillosa y compró té tradicional para su familia.'
    },
    {
      title: 'Ordering at a Café (Common Requests)',
      text: 'Good morning! I would [like] a cup of hot coffee with almond milk. Could you also [bring] me a warm blueberry muffin? Please [let] me know if you [accept] credit cards or cash.',
      hint: 'like / bring / let / accept',
      translation: '¡Buenos días! Me gustaría una taza de café caliente con leche de almendras. ¿Podrías traerme también un muffin tibio de arándanos? Por favor avísame si aceptan tarjetas de crédito o efectivo.'
    }
  ];

  const SCHEMAS_BY_MODE = {
    sentences: {
      title: 'Cargar Gap Fill — Lista de frases',
      template: `[
  {
    "title": "Past Simple",
    "sentence": "Yesterday she [went] to the market and [bought] fresh fruit.",
    "hint": "go / buy",
    "translation": "Ayer ella fue al mercado y compró fruta fresca."
  },
  {
    "title": "Some vs Any",
    "sentence": "Are there [any] eggs in the fridge?",
    "hint": "some / any",
    "translation": "¿Quedan huevos en la nevera?"
  }
]`,
      makePrompt: (topic) => `Genera una lista de 6 frases individuales en inglés para completar espacios en blanco sobre: "${topic || 'Past Simple - Irregular Verbs'}".
En cada frase:
- Encierra entre corchetes [ ] cada palabra que debe ocultarse.
- Incluye "hint" con las pistas separadas por "/" en el orden de los espacios (ej. "go / buy") si aplica.
- Incluye "translation" con la traducción natural al español.
Responde ÚNICAMENTE con el JSON válido usando exactamente esta estructura:
[
  {
    "title": "Título breve del tema",
    "sentence": "Yesterday she [went] to the market and [bought] fresh fruit.",
    "hint": "go / buy",
    "translation": "Ayer ella fue al mercado y compró fruta fresca."
  }
]`
    },
    paragraphs: {
      title: 'Cargar Gap Fill — Párrafo completo',
      template: `[
  {
    "title": "A Trip to London (Past Simple)",
    "text": "Last summer, Carlos [traveled] to London. He [visited] the museum and [took] photos.",
    "hint": "travel / visit / take",
    "translation": "El verano pasado, Carlos viajó a Londres. Visitó el museo y tomó fotos."
  }
]`,
      makePrompt: (topic) => `Genera 2 párrafos completos en inglés (4 a 6 líneas cada uno) para practicar espacios en blanco sobre: "${topic || 'Past Simple & Travel'}".
En cada párrafo:
- Encierra entre corchetes [ ] de 5 a 7 palabras clave que el alumno debe completar.
- Incluye "hint" con las pistas separadas por "/" en orden (ej. "travel / visit / take").
- Incluye "translation" con la traducción completa del párrafo al español.
Responde ÚNICAMENTE con el JSON válido usando exactamente esta estructura:
[
  {
    "title": "Título del párrafo",
    "text": "Párrafo completo con palabras entre [corchetes].",
    "hint": "pista 1 / pista 2 / pista 3",
    "translation": "Traducción completa al español."
  }
]`
    }
  };

  function formatHintText(rawHint) {
    const trimmed = String(rawHint || '').trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('(') && trimmed.endsWith(')')) return trimmed;
    return `(${trimmed})`;
  }

  const FillBlanksModule = {
    id: 'fillblanks',
    softUi: true,
    tabIcon: ECA.icon('pen-line', 16),
    tabLabel: 'Gap Fill',
    lessonKeys: ['fill_blanks', 'fillblanks'],

    mode: 'sentences',
    showHints: true,
    datasets: {
      sentences: [...DEFAULT_SENTENCES],
      paragraphs: [...DEFAULT_PARAGRAPHS]
    },
    indices: {
      sentences: 0,
      paragraphs: 0
    },
    blanks: [],

    getSchema() {
      return SCHEMAS_BY_MODE[this.mode] || SCHEMAS_BY_MODE.sentences;
    },

    getModalModeConfig() {
      return {
        label: 'Formato de ejercicio',
        activeMode: this.mode,
        options: [
          { id: 'sentences', label: 'Lista de frases', icon: 'list' },
          { id: 'paragraphs', label: 'Párrafo', icon: 'align-left' }
        ],
        onChange: (nextMode) => {
          this.setMode(nextMode);
        }
      };
    },

    renderHTML() {
      return `
        <div class="activity-header">
          <div class="activity-info">
            <h2>Gap Fill</h2>
          </div>
          <div class="activity-toolbar">
            <div class="mode-switch" id="clozeModeSwitch" role="group" aria-label="Modo de Gap Fill">
              <button type="button" class="mode-switch-btn active" data-mode="sentences">
                ${ECA.icon('list', 14)}
                <span>Lista de frases</span>
              </button>
              <button type="button" class="mode-switch-btn" data-mode="paragraphs">
                ${ECA.icon('align-left', 14)}
                <span>Párrafo</span>
              </button>
            </div>
            <span class="counter-badge" id="clozeCounter">1 / 5</span>
            <button class="tool-btn is-on" id="clozeToggleHintsBtn" title="Mostrar u ocultar pistas en todas las frases">
              ${ECA.icon('eye', 16)}
              <span>Pistas ON</span>
            </button>
            <button class="tool-btn" id="clozeAudioBtn" title="Disponible tras comprobar la respuesta correcta" disabled>
              ${ECA.icon('volume-2', 16)}
              <span>Escuchar</span>
            </button>
            <button class="tool-btn" id="clozeResetBtn" title="Reiniciar ejercicio">
              ${ECA.icon('rotate-ccw', 16)}
              <span>Reiniciar</span>
            </button>
            <button class="tool-btn" id="clozeRevealBtn" title="Revelar respuestas">
              ${ECA.icon('lightbulb', 16)}
              <span>Revelar</span>
            </button>
            <button class="tool-btn highlight" id="clozeLoadBtn">
              ${ECA.icon('folder-up', 16)}
              <span>Cargar</span>
            </button>
          </div>
        </div>

        <div class="cloze-workspace">
          <div class="cloze-meta-row">
            <div class="cloze-title-bar" id="clozeTitleBar">
              <h3 id="clozeExerciseTitle"></h3>
            </div>
            <div class="cloze-hint-banner" id="clozeHintBanner" hidden>
              ${ECA.icon('lightbulb', 15)}
              <span id="clozeHintText"></span>
            </div>
          </div>

          <div class="cloze-paragraph-box" id="clozeParagraphBox"></div>
          <p class="cloze-translation" id="clozeTranslation" hidden></p>

          <div class="cloze-actions">
            <button class="nav-arrow-btn" id="clozePrevBtn">
              ${ECA.icon('chevron-left', 18)}
              <span>Anterior</span>
            </button>
            <button class="btn-check-main" id="clozeCheckBtn">
              ${ECA.icon('check', 18)}
              <span>Comprobar Respuestas</span>
            </button>
            <button class="nav-arrow-btn" id="clozeNextBtn">
              <span>Siguiente</span>
              ${ECA.icon('chevron-right', 18)}
            </button>
          </div>

          <p class="activity-micro-hint">Escribe directamente en cada espacio · Enter para comprobar · Flechas para navegar</p>
        </div>
      `;
    },

    init() {
      this.titleEl = document.getElementById('clozeExerciseTitle');
      this.hintBanner = document.getElementById('clozeHintBanner');
      this.hintText = document.getElementById('clozeHintText');
      this.paragraphBox = document.getElementById('clozeParagraphBox');
      this.translationEl = document.getElementById('clozeTranslation');
      this.counter = document.getElementById('clozeCounter');
      this.audioBtn = document.getElementById('clozeAudioBtn');
      this.toggleHintsBtn = document.getElementById('clozeToggleHintsBtn');
      this.modeSwitch = document.getElementById('clozeModeSwitch');

      this.modeSwitch.querySelectorAll('.mode-switch-btn').forEach(btn => {
        btn.addEventListener('click', () => this.setMode(btn.dataset.mode));
      });

      this.toggleHintsBtn.addEventListener('click', () => {
        this.showHints = !this.showHints;
        this.updateHintsButtonUI();
        this.updateHintDisplay();
      });

      document.getElementById('clozeCheckBtn').addEventListener('click', () => this.checkAnswers());
      document.getElementById('clozeResetBtn').addEventListener('click', () => this.reset());
      document.getElementById('clozeRevealBtn').addEventListener('click', () => this.revealAll());
      this.audioBtn.addEventListener('click', () => this.speakFullText());
      document.getElementById('clozePrevBtn').addEventListener('click', () => this.prev());
      document.getElementById('clozeNextBtn').addEventListener('click', () => this.next());
      document.getElementById('clozeLoadBtn').addEventListener('click', () => ECA.openModalFor(this.id));

      this.updateModeSwitchUI();
      this.updateHintsButtonUI();
      this.loadExercise(0);
    },

    getActiveData() {
      return this.datasets[this.mode] || [];
    },

    getCurrentIndex() {
      return this.indices[this.mode] || 0;
    },

    setMode(nextMode) {
      if (nextMode !== 'sentences' && nextMode !== 'paragraphs') return;
      if (this.mode === nextMode) return;
      this.mode = nextMode;
      this.updateModeSwitchUI();
      this.loadExercise(this.getCurrentIndex());
    },

    updateModeSwitchUI() {
      if (!this.modeSwitch) return;
      this.modeSwitch.querySelectorAll('.mode-switch-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === this.mode);
      });
      if (this.paragraphBox) {
        this.paragraphBox.classList.toggle('is-paragraph-mode', this.mode === 'paragraphs');
      }
    },

    updateHintsButtonUI() {
      if (!this.toggleHintsBtn) return;
      this.toggleHintsBtn.classList.toggle('is-on', this.showHints);
      this.toggleHintsBtn.innerHTML = this.showHints
        ? `${ECA.icon('eye', 16)}<span>Pistas ON</span>`
        : `${ECA.icon('eye-off', 16)}<span>Pistas OFF</span>`;
    },

    updateHintDisplay() {
      const data = this.getActiveData();
      const ex = data[this.getCurrentIndex()];
      const rawHint = ex && ex.hint ? formatHintText(ex.hint) : '';
      if (this.showHints && rawHint) {
        this.hintText.textContent = rawHint;
        this.hintBanner.hidden = false;
      } else {
        this.hintText.textContent = '';
        this.hintBanner.hidden = true;
      }
    },

    clearVerificationUI() {
      this.translationEl.textContent = '';
      this.translationEl.hidden = true;
      this.audioBtn.disabled = true;
      this.audioBtn.title = 'Disponible tras comprobar la respuesta correcta';
    },

    loadExercise(index) {
      const data = this.getActiveData();
      if (!data || data.length === 0) return;

      const safeIndex = ((index % data.length) + data.length) % data.length;
      this.indices[this.mode] = safeIndex;

      const ex = data[safeIndex];
      const prefix = this.mode === 'paragraphs' ? 'Párrafo' : 'Frase';
      this.titleEl.textContent = ex.title || (this.mode === 'paragraphs' ? 'Gap Fill Paragraph' : 'Gap Fill');
      this.counter.textContent = `${prefix} ${safeIndex + 1} / ${data.length}`;

      this.clearVerificationUI();
      this.updateHintDisplay();
      this.parseAndRender(ex.sentence || ex.text || '');
    },

    parseAndRender(rawText) {
      this.blanks = [];
      let blankCounter = 0;

      const parts = rawText.split(/(\[[^\]]+\])/g);
      this.paragraphBox.innerHTML = '';

      parts.forEach(part => {
        if (part.startsWith('[') && part.endsWith(']')) {
          const answer = part.slice(1, -1).trim();
          const blankId = `blank_${blankCounter++}`;
          this.blanks.push({
            id: blankId,
            answer,
            currentVal: '',
            isCorrect: null
          });

          const blankEl = document.createElement('input');
          blankEl.type = 'text';
          blankEl.className = 'cloze-blank-input';
          blankEl.id = blankId;
          blankEl.placeholder = '_________';
          blankEl.setAttribute('aria-label', `Espacio en blanco ${blankCounter}`);
          blankEl.autocomplete = 'off';
          blankEl.spellcheck = false;

          blankEl.addEventListener('input', () => {
            const blank = this.blanks.find(item => item.id === blankId);
            blank.currentVal = blankEl.value;
            blankEl.classList.remove('correct', 'wrong');
            this.clearVerificationUI();
          });

          blankEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              this.checkAnswers();
            }
          });

          this.paragraphBox.appendChild(blankEl);
        } else if (part) {
          this.paragraphBox.appendChild(document.createTextNode(part));
        }
      });
    },

    checkAnswers() {
      let correctCount = 0;
      this.blanks.forEach(b => {
        const el = document.getElementById(b.id);
        if (b.currentVal.trim().toLowerCase() === b.answer.trim().toLowerCase()) {
          el.className = 'cloze-blank-input correct';
          correctCount++;
        } else {
          el.className = 'cloze-blank-input wrong';
        }
      });

      const data = this.getActiveData();
      const ex = data[this.getCurrentIndex()];

      if (this.blanks.length > 0 && correctCount === this.blanks.length) {
        this.audioBtn.disabled = false;
        this.audioBtn.title = 'Escuchar frase o texto completo';

        if (ex && ex.translation) {
          this.translationEl.textContent = ex.translation;
          this.translationEl.hidden = false;
        } else {
          this.translationEl.textContent = '';
          this.translationEl.hidden = true;
        }

        ECA.playSound('complete');
        ECA.showToast('¡Excelente! Todos los espacios están correctos.');
      } else {
        this.clearVerificationUI();
        ECA.playSound('error');
        ECA.showToast(`Tienen ${correctCount} de ${this.blanks.length} respuestas correctas.`);
      }
    },

    revealAll() {
      this.blanks.forEach(b => {
        b.currentVal = b.answer;
        const el = document.getElementById(b.id);
        el.value = b.answer;
        el.classList.add('correct');
      });
      this.checkAnswers();
    },

    reset() {
      const data = this.getActiveData();
      const ex = data[this.getCurrentIndex()];
      this.clearVerificationUI();
      this.parseAndRender((ex && (ex.sentence || ex.text)) || '');
    },

    speakFullText() {
      if (this.audioBtn && this.audioBtn.disabled) return;
      const data = this.getActiveData();
      const ex = data[this.getCurrentIndex()];
      if (ex) {
        ECA.speak(ex.sentence || ex.text || '');
      }
    },

    next() {
      this.loadExercise(this.getCurrentIndex() + 1);
    },

    prev() {
      this.loadExercise(this.getCurrentIndex() - 1);
    },

    loadData(newData, source) {
      if (!Array.isArray(newData) || newData.length === 0) return;

      let targetMode = this.mode;
      if (source === 'full_lesson') {
        const looksLikeParagraph = newData.some(item => item && item.text && !item.sentence);
        targetMode = looksLikeParagraph ? 'paragraphs' : 'sentences';
      }

      this.datasets[targetMode] = newData;
      this.indices[targetMode] = 0;
      this.mode = targetMode;
      this.updateModeSwitchUI();
      this.loadExercise(0);

      const label = targetMode === 'paragraphs' ? 'párrafos' : 'frases';
      ECA.showToast(`Se cargaron ${newData.length} ${label} para Gap Fill.`);
    },

    onKeyDown(e) {
      if (e.key === 'ArrowRight') {
        this.next();
      } else if (e.key === 'ArrowLeft') {
        this.prev();
      }
    }
  };

  ECA.registerActivity(FillBlanksModule);
})(window.ECA);
