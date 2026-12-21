/* ============================================================
   ACTIVITY 1: FLASHCARDS (3D FLIP - SOFT UI PILOT)
   ============================================================ */

((ECA) => {
  const DEFAULT_FLASHCARDS = [
    {
      word: 'Astonished',
      category: 'Adjective',
      meaning: 'Muy sorprendido o asombrado',
      example: 'She was astonished by the unexpected news.',
      example_translate: 'Ella estaba asombrada por la noticia inesperada.'
    },
    {
      word: 'Reluctant',
      category: 'Adjective',
      meaning: 'Renuente o indeciso',
      example: 'He was reluctant to commit to the plan.',
      example_translate: 'Él estaba renuente a comprometerse con el plan.'
    },
    {
      word: 'Overwhelmed',
      category: 'Adjective',
      meaning: 'Abrumado / Con demasiadas cosas',
      example: 'They felt overwhelmed by all the homework.',
      example_translate: 'Ellos se sentían abrumados por tanta tarea.'
    },
    {
      word: 'Effortless',
      category: 'Adjective',
      meaning: 'Sin esfuerzo / Fluido y fácil',
      example: 'Her performance seemed completely effortless.',
      example_translate: 'Su actuación parecía completamente fluida y sin esfuerzo.'
    },
    {
      word: 'Cautious',
      category: 'Adjective',
      meaning: 'Prudente / Cuidadoso',
      example: 'Be cautious when driving in the heavy rain.',
      example_translate: 'Sé prudente al conducir bajo la lluvia fuerte.'
    }
  ];

  const FlashcardsModule = {
    id: 'flashcards',
    softUi: true,
    tabIcon: ECA.icon('layers', 16),
    tabLabel: 'Flashcards',
    lessonKeys: ['flashcards'],

    data: [...DEFAULT_FLASHCARDS],
    currentIndex: 0,
    isFlipped: false,
    isFlippingBack: false,
    backUpdateTimer: null,

    schema: {
      title: 'Cargar Tarjetas Giratorias (Flashcards)',
      template: `[
  {
    "word": "Astonished",
    "category": "Adjective",
    "meaning": "Muy sorprendido o asombrado",
    "example": "She was astonished by the news.",
    "example_translate": "Ella estaba asombrada por la noticia."
  },
  {
    "word": "Reluctant",
    "category": "Adjective",
    "meaning": "Renuente o indeciso",
    "example": "He was reluctant to join.",
    "example_translate": "Él estaba renuente a unirse."
  }
]`,
      makePrompt: (topic) => `Genera un JSON con 8 tarjetas de vocabulario en inglés sobre el tema: "${topic || 'adjetivos avanzados en inglés'}". 
Responde ÚNICAMENTE con el bloque de código JSON válido, sin texto adicional, usando esta estructura exacta (incluye la categoría gramatical o temática, el significado en español y la traducción del ejemplo):
[
  {
    "word": "English Word",
    "category": "Adjective / Noun / Verb / Phrasal Verb",
    "meaning": "Significado en español",
    "example": "Example sentence in English.",
    "example_translate": "Traducción de la oración de ejemplo en español."
  }
]`
    },

    renderHTML() {
      return `
        <div class="activity-header">
          <div class="activity-info">
            <h2>Flashcards</h2>
          </div>
          <div class="activity-toolbar">
            <span class="counter-badge" id="fcCounter">1 / 5</span>
            <button class="tool-btn" id="fcShuffleBtn" title="Barajar tarjetas">
              ${ECA.icon('shuffle', 16)}
              <span>Barajar</span>
            </button>
            <button class="tool-btn" id="fcSpeakBtn" title="Pronunciar en inglés (Audio)">
              ${ECA.icon('volume-2', 16)}
              <span>Pronunciar</span>
            </button>
            <button class="tool-btn highlight" id="fcLoadBtn">
              ${ECA.icon('folder-up', 16)}
              <span>Cargar Vocabulario</span>
            </button>
          </div>
        </div>

        <div class="flashcard-scene">
          <div class="flashcard-wrapper" id="flashcardElement" tabindex="0">
            <div class="card-face card-front">
              <span class="card-category-badge" id="fcCategoryBadge" style="display:none;"></span>
              <div class="card-tag">English Word</div>
              <div class="card-main-text" id="fcFrontWord">Astonished</div>
              <button class="speak-btn-card" id="fcCardSpeak" title="Escuchar pronunciación" aria-label="Escuchar pronunciación">
                ${ECA.icon('volume-2', 20)}
              </button>
            </div>
            <div class="card-face card-back">
              <div class="card-tag tag-meaning">Significado en Español</div>
              <div class="card-main-text meaning-text" id="fcBackMeaning">Muy sorprendido o asombrado</div>
              <div class="card-example-box" id="fcBackExampleBox">
                <div class="example-header-bar">
                  <span class="example-label">Ejemplo</span>
                </div>
                <p class="example-english" id="fcBackExample">"She was astonished by the unexpected news."</p>
                <p class="example-translate-text" id="fcBackExampleTrans"></p>
              </div>
            </div>
          </div>
        </div>

        <div class="flashcard-nav-controls">
          <button class="nav-arrow-btn" id="fcPrevBtn" title="Anterior (Flecha Izquierda)">
            ${ECA.icon('chevron-left', 18)}
            <span>Anterior</span>
          </button>
          <button class="flip-action-btn" id="fcFlipBtn">
            ${ECA.icon('refresh-cw', 18)}
            <span>Voltear Tarjeta</span>
          </button>
          <button class="nav-arrow-btn" id="fcNextBtn" title="Siguiente (Flecha Derecha)">
            <span>Siguiente</span>
            ${ECA.icon('chevron-right', 18)}
          </button>
        </div>

        <p class="activity-micro-hint">Haz clic en la tarjeta o presiona Espacio para voltear · Usa las flechas para navegar</p>
      `;
    },

    init() {
      this.categoryBadge = document.getElementById('fcCategoryBadge');
      this.cardWrapper = document.getElementById('flashcardElement');
      this.frontWord = document.getElementById('fcFrontWord');
      this.backMeaning = document.getElementById('fcBackMeaning');
      this.backExample = document.getElementById('fcBackExample');
      this.backExampleTrans = document.getElementById('fcBackExampleTrans');
      this.counter = document.getElementById('fcCounter');

      this.cardWrapper.addEventListener('click', () => this.toggleFlip());
      document.getElementById('fcFlipBtn').addEventListener('click', () => this.toggleFlip());
      document.getElementById('fcNextBtn').addEventListener('click', () => this.next());
      document.getElementById('fcPrevBtn').addEventListener('click', () => this.prev());
      document.getElementById('fcShuffleBtn').addEventListener('click', () => this.shuffle());
      document.getElementById('fcSpeakBtn').addEventListener('click', () => this.speakCurrent());
      document.getElementById('fcCardSpeak').addEventListener('click', (e) => {
        e.stopPropagation();
        this.speakCurrent();
      });
      document.getElementById('fcLoadBtn').addEventListener('click', () => {
        ECA.openModalFor(this.id);
      });

      this.render();
    },

    updateExampleTransView() {
      const item = this.data[this.currentIndex];
      const trans = item ? (item.example_translate || item.example_translation || item.example_es) : null;
      if (trans) {
        this.backExampleTrans.textContent = `"${trans}"`;
        this.backExampleTrans.style.display = 'block';
      } else {
        this.backExampleTrans.textContent = '';
        this.backExampleTrans.style.display = 'none';
      }
    },

    toggleFlip() {
      if (this.backUpdateTimer) {
        clearTimeout(this.backUpdateTimer);
        this.backUpdateTimer = null;
      }
      this.isFlippingBack = false;
      this.isFlipped = !this.isFlipped;
      if (this.isFlipped) {
        this.renderBack();
      }
      this.cardWrapper.classList.toggle('is-flipped', this.isFlipped);
    },

    navigateTo(index) {
      if (this.data.length === 0) return;
      const deferBack = this.isFlipped || this.isFlippingBack;
      if (this.backUpdateTimer) {
        clearTimeout(this.backUpdateTimer);
        this.backUpdateTimer = null;
      }

      this.currentIndex = (index + this.data.length) % this.data.length;
      this.isFlipped = false;
      this.cardWrapper.classList.remove('is-flipped');

      if (deferBack) {
        this.isFlippingBack = true;
        this.renderFront();
        this.backUpdateTimer = setTimeout(() => {
          this.backUpdateTimer = null;
          this.isFlippingBack = false;
          if (!this.isFlipped) {
            this.renderBack();
          }
        }, 600);
      } else {
        this.render();
      }
    },

    next() {
      this.navigateTo(this.currentIndex + 1);
    },

    prev() {
      this.navigateTo(this.currentIndex - 1);
    },

    shuffle() {
      this.data.sort(() => Math.random() - 0.5);
      this.navigateTo(0);
      ECA.showToast('Tarjetas barajadas.');
    },

    speakCurrent() {
      const item = this.data[this.currentIndex];
      if (item && item.word) {
        ECA.speak(item.word);
      }
    },

    renderFront() {
      if (!this.data || this.data.length === 0) {
        this.frontWord.textContent = 'No hay tarjetas cargadas';
        this.counter.textContent = '0 / 0';
        if (this.categoryBadge) this.categoryBadge.style.display = 'none';
        return;
      }

      const item = this.data[this.currentIndex];

      if (this.categoryBadge) {
        const category = String(item.category || item.categoria || item.categoría || '').trim();
        if (category) {
          this.categoryBadge.textContent = category;
          this.categoryBadge.style.display = 'inline-flex';
        } else {
          this.categoryBadge.textContent = '';
          this.categoryBadge.style.display = 'none';
        }
      }

      this.frontWord.textContent = item.word || item.front || '';
      this.counter.textContent = `${this.currentIndex + 1} / ${this.data.length}`;
    },

    renderBack() {
      if (!this.data || this.data.length === 0) {
        this.backMeaning.textContent = 'Carga un archivo o usa la plantilla.';
        this.backExample.textContent = '';
        this.backExampleTrans.textContent = '';
        this.backExampleTrans.style.display = 'none';
        return;
      }

      const item = this.data[this.currentIndex];
      this.backMeaning.textContent = item.meaning || item.back || item.translation || '';
      this.backExample.textContent = item.example ? `"${item.example}"` : '';
      this.updateExampleTransView();
    },

    render() {
      this.renderFront();
      this.renderBack();
    },

    loadData(newData) {
      if (Array.isArray(newData) && newData.length > 0) {
        this.data = newData;
        this.navigateTo(0);
        ECA.showToast(`Se cargaron ${newData.length} tarjetas con éxito.`);
      }
    },

    onKeyDown(e) {
      if (e.code === 'Space') {
        e.preventDefault();
        this.toggleFlip();
      } else if (e.key === 'ArrowRight') {
        this.next();
      } else if (e.key === 'ArrowLeft') {
        this.prev();
      }
    }
  };

  ECA.registerActivity(FlashcardsModule);
})(window.ECA);
