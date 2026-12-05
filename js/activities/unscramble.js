/* ============================================================
   ACTIVITY 3: ORDER UP! (SENTENCE BUILDER - SOFT UI + DRAG & DROP)
   ============================================================ */

((ECA) => {
  const DEFAULT_UNSCRAMBLE = [
    {
      sentence: 'I have lived in this city for five years.',
      hint: 'Present Perfect Tense',
      translation: 'He vivido en esta ciudad durante cinco años.'
    },
    {
      sentence: 'Could you please tell me how to get to the train station?',
      hint: 'Polite Request for Directions',
      translation: '¿Podrías decirme por favor cómo llegar a la estación de tren?'
    },
    {
      sentence: 'They will have finished their presentation by tomorrow morning.',
      hint: 'Future Perfect Tense',
      translation: 'Habrán terminado su presentación para mañana por la mañana.'
    },
    {
      sentence: 'She really enjoys reading English novels during the weekend.',
      hint: 'Habits & Free Time',
      translation: 'Ella disfruta mucho leer novelas en inglés durante el fin de semana.'
    },
    {
      sentence: 'If it rains this afternoon, we will stay at home.',
      hint: 'First Conditional',
      translation: 'Si llueve esta tarde, nos quedaremos en casa.'
    }
  ];

  const UnscrambleModule = {
    id: 'unscramble',
    softUi: true,
    tabIcon: ECA.icon('list-ordered', 16),
    tabLabel: 'Order Up!',
    lessonKeys: ['unscramble'],

    data: [...DEFAULT_UNSCRAMBLE],
    currentIndex: 0,
    wordsInPool: [],
    wordsInAnswer: [],
    dragSource: null,

    schema: {
      title: 'Cargar Order Up! (.txt o .json)',
      template: `// OPCIÓN A: Archivo de texto (.txt) simple (una oración por línea):
I have lived in this city for five years.
Could you please tell me how to get to the station?
If it rains tomorrow, we will stay at home.

// OPCIÓN B: Formato JSON con pista y traducción:
[
  {
    "sentence": "I have lived in this city for five years.",
    "hint": "Present Perfect",
    "translation": "He vivido en esta ciudad durante cinco años."
  },
  {
    "sentence": "Could you please tell me how to get to the station?",
    "hint": "Directions",
    "translation": "¿Podrías decirme cómo llegar a la estación?"
  }
]`,
      makePrompt: (topic) => `Genera 5 oraciones en inglés para practicar: "${topic || 'Pasado Continuo vs Pasado Simple'}".
Responde ÚNICAMENTE con el JSON válido usando exactamente las claves "sentence", "hint" y "translation":
[
  {
    "sentence": "Full English sentence here.",
    "hint": "Pista gramatical breve en español",
    "translation": "Traducción natural de la oración al español."
  }
]`
    },

    parseCustomInput(rawContent) {
      const lines = rawContent.split('\n').map(l => l.trim()).filter(l => l.length > 0);
      return lines.map(l => ({ sentence: l }));
    },

    renderHTML() {
      return `
        <div class="activity-header">
          <div class="activity-info">
            <h2>Order Up!</h2>
          </div>
          <div class="activity-toolbar">
            <span class="counter-badge" id="unscrambleCounter">Frase 1 / 5</span>
            <button class="tool-btn" id="unscrambleSpeakTarget" title="Disponible tras comprobar la respuesta correcta" disabled>
              ${ECA.icon('volume-2', 16)}
              <span>Escuchar</span>
            </button>
            <button class="tool-btn" id="unscrambleResetBtn" title="Limpiar frase">
              ${ECA.icon('rotate-ccw', 16)}
              <span>Limpiar</span>
            </button>
            <button class="tool-btn" id="unscrambleRevealBtn" title="Revelar respuesta">
              ${ECA.icon('lightbulb', 16)}
              <span>Revelar</span>
            </button>
            <button class="tool-btn highlight" id="unscrambleLoadBtn">
              ${ECA.icon('folder-up', 16)}
              <span>Cargar Frases</span>
            </button>
          </div>
        </div>

        <div class="unscramble-workspace">
          <div class="sentence-hint-banner" id="unscrambleHintBanner" style="display:none;">
            <span class="hint-icon">${ECA.icon('lightbulb', 16)}</span>
            <span id="unscrambleHintText">Pista gramatical</span>
          </div>

          <div class="answer-line-container">
            <div class="answer-line-label">Línea de respuesta</div>
            <div class="answer-line-box" id="answerLineBox">
              <span class="placeholder-text">Haz clic o arrastra las palabras de abajo para formar la frase...</span>
            </div>
            <p class="unscramble-translation" id="unscrambleTranslation" hidden></p>
          </div>

          <div class="feedback-banner" id="unscrambleFeedback"></div>

          <div class="scrambled-words-box">
            <div class="pool-label">Palabras disponibles</div>
            <div class="words-pool" id="wordsPool"></div>
          </div>

          <div class="unscramble-actions">
            <button class="nav-arrow-btn" id="unscramblePrevBtn">
              ${ECA.icon('chevron-left', 18)}
              <span>Anterior</span>
            </button>
            <button class="btn-check-main" id="unscrambleCheckBtn">
              ${ECA.icon('check', 18)}
              <span>Comprobar Respuesta</span>
            </button>
            <button class="nav-arrow-btn" id="unscrambleNextBtn">
              <span>Siguiente</span>
              ${ECA.icon('chevron-right', 18)}
            </button>
          </div>

          <p class="activity-micro-hint">Clic para mover palabras o arrástralas para reordenar · Enter para comprobar · Flechas para cambiar de frase</p>
        </div>
      `;
    },

    init() {
      this.counter = document.getElementById('unscrambleCounter');
      this.hintBanner = document.getElementById('unscrambleHintBanner');
      this.hintText = document.getElementById('unscrambleHintText');
      this.answerBox = document.getElementById('answerLineBox');
      this.translationEl = document.getElementById('unscrambleTranslation');
      this.poolBox = document.getElementById('wordsPool');
      this.feedback = document.getElementById('unscrambleFeedback');
      this.speakBtn = document.getElementById('unscrambleSpeakTarget');

      document.getElementById('unscrambleNextBtn').addEventListener('click', () => this.next());
      document.getElementById('unscramblePrevBtn').addEventListener('click', () => this.prev());
      document.getElementById('unscrambleCheckBtn').addEventListener('click', () => this.checkAnswer());
      document.getElementById('unscrambleResetBtn').addEventListener('click', () => this.resetCurrent());
      document.getElementById('unscrambleRevealBtn').addEventListener('click', () => this.revealAnswer());
      this.speakBtn.addEventListener('click', () => this.speakTarget());
      document.getElementById('unscrambleLoadBtn').addEventListener('click', () => ECA.openModalFor(this.id));

      this.bindDropZones();
      this.loadSentence(0);
    },

    bindDropZones() {
      this.answerBox.addEventListener('dragover', (e) => {
        if (!this.dragSource) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        this.answerBox.classList.add('drop-zone-active');
      });

      this.answerBox.addEventListener('dragleave', (e) => {
        if (!this.answerBox.contains(e.relatedTarget)) {
          this.answerBox.classList.remove('drop-zone-active');
        }
      });

      this.answerBox.addEventListener('drop', (e) => {
        if (!this.dragSource) return;
        e.preventDefault();
        this.moveDraggedWord('answer', this.wordsInAnswer.length);
      });

      this.poolBox.addEventListener('dragover', (e) => {
        if (!this.dragSource) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        this.poolBox.classList.add('drop-zone-active');
      });

      this.poolBox.addEventListener('dragleave', (e) => {
        if (!this.poolBox.contains(e.relatedTarget)) {
          this.poolBox.classList.remove('drop-zone-active');
        }
      });

      this.poolBox.addEventListener('drop', (e) => {
        if (!this.dragSource) return;
        e.preventDefault();
        this.moveDraggedWord('pool', this.wordsInPool.length);
      });
    },

    clearDragIndicators() {
      this.answerBox.classList.remove('drop-zone-active');
      this.poolBox.classList.remove('drop-zone-active');
      document.querySelectorAll('.word-pill').forEach(el => {
        el.classList.remove('dragging', 'drag-over-before', 'drag-over-after');
      });
    },

    clearValidationState() {
      this.answerBox.classList.remove('correct', 'wrong');
      this.feedback.className = 'feedback-banner';
      this.feedback.style.display = 'none';
      this.translationEl.textContent = '';
      this.translationEl.hidden = true;
      if (this.speakBtn) {
        this.speakBtn.disabled = true;
        this.speakBtn.title = 'Disponible tras comprobar la respuesta correcta';
      }
    },

    moveDraggedWord(targetList, targetIndex) {
      if (!this.dragSource) return;
      const { list: fromList, index: fromIndex } = this.dragSource;
      this.dragSource = null;
      this.clearDragIndicators();

      const sourceArr = fromList === 'answer' ? this.wordsInAnswer : this.wordsInPool;
      const destArr = targetList === 'answer' ? this.wordsInAnswer : this.wordsInPool;

      if (fromIndex < 0 || fromIndex >= sourceArr.length) return;

      let insertAt = targetIndex;
      if (fromList === targetList) {
        if (fromIndex < insertAt) insertAt--;
        if (fromIndex === insertAt) return;
      }

      const [movedWord] = sourceArr.splice(fromIndex, 1);
      destArr.splice(insertAt, 0, movedWord);

      if (fromList === 'pool' && targetList === 'answer') {
        ECA.speak(movedWord.text);
      }

      this.clearValidationState();
      this.render();
    },

    getCurrentSentence() {
      const item = this.data[this.currentIndex];
      if (typeof item === 'string') return item;
      return item.sentence || '';
    },

    loadSentence(index) {
      if (!this.data || this.data.length === 0) return;
      this.currentIndex = index;
      const item = this.data[this.currentIndex];
      const sentence = this.getCurrentSentence();

      this.counter.textContent = `Frase ${this.currentIndex + 1} / ${this.data.length}`;

      if (item && item.hint) {
        this.hintBanner.style.display = 'flex';
        this.hintText.textContent = item.hint;
      } else {
        this.hintBanner.style.display = 'none';
      }

      this.clearValidationState();

      const rawWords = sentence.trim().split(/\s+/);
      this.wordsInPool = rawWords.map((w, idx) => ({ id: `w_${idx}`, text: w })).sort(() => Math.random() - 0.5);
      this.wordsInAnswer = [];

      this.render();
    },

    createWordPill(wordObj, listName, index) {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `word-pill${listName === 'answer' ? ' in-answer' : ''}`;
      pill.textContent = wordObj.text;
      pill.draggable = true;

      pill.addEventListener('click', () => {
        if (listName === 'answer') {
          this.moveToPool(index);
        } else {
          this.moveToAnswer(index);
        }
      });

      pill.addEventListener('dragstart', (e) => {
        this.dragSource = { list: listName, index };
        pill.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', wordObj.text);
      });

      pill.addEventListener('dragend', () => {
        this.dragSource = null;
        this.clearDragIndicators();
      });

      pill.addEventListener('dragover', (e) => {
        if (!this.dragSource) return;
        if (this.dragSource.list === listName && this.dragSource.index === index) return;
        e.preventDefault();
        e.stopPropagation();
        e.dataTransfer.dropEffect = 'move';

        const rect = pill.getBoundingClientRect();
        const isAfter = e.clientX > rect.left + rect.width / 2;
        pill.classList.toggle('drag-over-before', !isAfter);
        pill.classList.toggle('drag-over-after', isAfter);
      });

      pill.addEventListener('dragleave', () => {
        pill.classList.remove('drag-over-before', 'drag-over-after');
      });

      pill.addEventListener('drop', (e) => {
        if (!this.dragSource) return;
        e.preventDefault();
        e.stopPropagation();

        const rect = pill.getBoundingClientRect();
        const isAfter = e.clientX > rect.left + rect.width / 2;
        const insertIndex = isAfter ? index + 1 : index;
        this.moveDraggedWord(listName, insertIndex);
      });

      return pill;
    },

    render() {
      this.answerBox.innerHTML = '';
      if (this.wordsInAnswer.length === 0) {
        this.answerBox.innerHTML = '<span class="placeholder-text">Haz clic o arrastra las palabras de abajo para formar la frase...</span>';
      } else {
        this.wordsInAnswer.forEach((w, index) => {
          this.answerBox.appendChild(this.createWordPill(w, 'answer', index));
        });
      }

      this.poolBox.innerHTML = '';
      this.wordsInPool.forEach((w, index) => {
        this.poolBox.appendChild(this.createWordPill(w, 'pool', index));
      });
    },

    moveToAnswer(index) {
      const word = this.wordsInPool.splice(index, 1)[0];
      this.wordsInAnswer.push(word);
      ECA.speak(word.text);
      this.clearValidationState();
      this.render();
    },

    moveToPool(index) {
      const word = this.wordsInAnswer.splice(index, 1)[0];
      this.wordsInPool.push(word);
      this.clearValidationState();
      this.render();
    },

    checkAnswer() {
      const target = this.getCurrentSentence().trim();
      const current = this.wordsInAnswer.map(w => w.text).join(' ').trim();
      const clean = str => str.replace(/[.,?!]/g, '').toLowerCase();
      const item = this.data[this.currentIndex];

      if (clean(target) === clean(current)) {
        this.answerBox.classList.remove('wrong');
        this.answerBox.classList.add('correct');
        this.feedback.className = 'feedback-banner success';
        this.feedback.innerHTML = `${ECA.icon('check', 18)}<span>¡Excelente! La oración está perfectamente ordenada.</span>`;
        this.feedback.style.display = 'flex';

        if (item && typeof item === 'object' && item.translation) {
          this.translationEl.textContent = item.translation;
          this.translationEl.hidden = false;
        } else {
          this.translationEl.textContent = '';
          this.translationEl.hidden = true;
        }

        if (this.speakBtn) {
          this.speakBtn.disabled = false;
          this.speakBtn.title = 'Escuchar frase completa';
        }

        ECA.playSound('success');
        setTimeout(() => ECA.speak(target), ECA.isSoundEnabled() ? 240 : 0);
      } else {
        this.answerBox.classList.remove('correct');
        this.answerBox.classList.add('wrong');
        this.feedback.className = 'feedback-banner error';
        this.feedback.textContent = 'Aún no está en el orden correcto. Arrastra o reacomoda las palabras.';
        this.feedback.style.display = 'flex';
        this.translationEl.textContent = '';
        this.translationEl.hidden = true;
        ECA.playSound('error');
      }
    },

    revealAnswer() {
      const targetWords = this.getCurrentSentence().trim().split(/\s+/);
      this.wordsInAnswer = targetWords.map((w, idx) => ({ id: `rev_${idx}`, text: w }));
      this.wordsInPool = [];
      this.render();
      this.checkAnswer();
    },

    resetCurrent() {
      this.loadSentence(this.currentIndex);
    },

    speakTarget() {
      ECA.speak(this.getCurrentSentence());
    },

    next() {
      this.loadSentence((this.currentIndex + 1) % this.data.length);
    },

    prev() {
      this.loadSentence((this.currentIndex - 1 + this.data.length) % this.data.length);
    },

    loadData(newData) {
      if (Array.isArray(newData) && newData.length > 0) {
        this.data = newData;
        this.loadSentence(0);
        ECA.showToast(`Se cargaron ${newData.length} frases para Order Up!.`);
      }
    },

    onKeyDown(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.checkAnswer();
      } else if (e.key === 'ArrowRight') {
        this.next();
      } else if (e.key === 'ArrowLeft') {
        this.prev();
      }
    }
  };

  ECA.registerActivity(UnscrambleModule);
})(window.ECA);
