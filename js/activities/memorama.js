/* ============================================================
   ACTIVITY 2: MEMORY GRID (COORDINATES A1, B2 - SOFT UI)
   ============================================================ */

((ECA) => {
  const DEFAULT_MEMORAMA = [
    { pair_a: 'Break a leg', pair_b: '¡Buena suerte!' },
    { pair_a: 'Call it a day', pair_b: 'Dar el día por terminado' },
    { pair_a: 'Bite the bullet', pair_b: 'Hacer de tripas corazón' },
    { pair_a: 'Under the weather', pair_b: 'Sentirse indispuesto' },
    { pair_a: 'Piece of cake', pair_b: 'Pan comido / Muy fácil' },
    { pair_a: 'Once in a blue moon', pair_b: 'Muy rara vez' }
  ];

  const MemoramaModule = {
    id: 'memorama',
    softUi: true,
    tabIcon: ECA.icon('grid-2x2', 16),
    tabLabel: 'Memory Grid',
    lessonKeys: ['memorama'],

    pairs: [...DEFAULT_MEMORAMA],
    cards: [],
    selectedCards: [],
    matchedCount: 0,
    attempts: 0,
    isLocked: false,

    schema: {
      title: 'Cargar Memory Grid',
      template: `[
  { "pair_a": "Break a leg", "pair_b": "¡Buena suerte!" },
  { "pair_a": "Piece of cake", "pair_b": "Pan comido / Muy fácil" },
  { "pair_a": "Call it a day", "pair_b": "Dar el día por terminado" },
  { "pair_a": "Under the weather", "pair_b": "Sentirse indispuesto" },
  { "pair_a": "Bite the bullet", "pair_b": "Hacer de tripas corazón" },
  { "pair_a": "Once in a blue moon", "pair_b": "Muy rara vez" }
]`,
      makePrompt: (topic) => `Genera un JSON con 6 parejas para un juego de Memorama en inglés sobre: "${topic || 'idioms y modismos comunes en inglés'}".
El campo "pair_a" debe ser la frase en inglés y "pair_b" su significado o traducción en español.
Responde ÚNICAMENTE con el JSON válido, sin introducciones ni comentarios:
[
  { "pair_a": "English phrase", "pair_b": "Significado en español" }
]`
    },

    renderHTML() {
      return `
        <div class="activity-header">
          <div class="activity-info">
            <h2>Memory Grid</h2>
          </div>
          <div class="activity-toolbar">
            <span class="counter-badge" id="memoPairsFound">Parejas: 0 / 6</span>
            <span class="counter-badge soft" id="memoAttempts">Intentos: 0</span>
            <button class="tool-btn" id="memoRestartBtn" title="Reiniciar tablero">
              ${ECA.icon('refresh-cw', 16)}
              <span>Reiniciar</span>
            </button>
            <button class="tool-btn highlight" id="memoLoadBtn">
              ${ECA.icon('folder-up', 16)}
              <span>Cargar Pares</span>
            </button>
          </div>
        </div>

        <div class="memorama-container" id="memoramaContainer"></div>
        <p class="activity-micro-hint">Indiquen las coordenadas (ej. B1 y C2) para destapar · Clic de nuevo en la primera carta para cubrirla</p>
      `;
    },

    init() {
      this.container = document.getElementById('memoramaContainer');
      this.pairsFoundBadge = document.getElementById('memoPairsFound');
      this.attemptsBadge = document.getElementById('memoAttempts');

      document.getElementById('memoRestartBtn').addEventListener('click', () => this.setupBoard());
      document.getElementById('memoLoadBtn').addEventListener('click', () => ECA.openModalFor(this.id));

      this.setupBoard();
    },

    setupBoard() {
      this.selectedCards = [];
      this.matchedCount = 0;
      this.attempts = 0;
      this.isLocked = false;
      this.pairsFoundBadge.textContent = `Parejas: 0 / ${this.pairs.length}`;
      this.attemptsBadge.textContent = 'Intentos: 0';

      const deck = [];
      this.pairs.forEach((p, idx) => {
        deck.push({ id: `p${idx}_a`, pairId: idx, text: p.pair_a || p.english || p.word, isEnglish: true });
        deck.push({ id: `p${idx}_b`, pairId: idx, text: p.pair_b || p.spanish || p.meaning, isEnglish: false });
      });

      deck.sort(() => Math.random() - 0.5);

      const totalCards = deck.length;
      let cols = 4;
      if (totalCards > 16) cols = 5;
      else if (totalCards <= 8) cols = 4;

      const colLetters = 'ABCDEFGH'.split('');

      this.cards = deck.map((c, i) => {
        const colIdx = i % cols;
        const rowIdx = Math.floor(i / cols) + 1;
        const coord = `${colLetters[colIdx]}${rowIdx}`;
        return {
          ...c,
          coord,
          isFlipped: false,
          isMatched: false
        };
      });

      this.render(cols);
    },

    render(cols) {
      this.container.innerHTML = '';
      const grid = document.createElement('div');
      grid.className = 'memo-grid-wrapper';
      grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

      this.cards.forEach((card, index) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'memo-card';
        cardEl.dataset.index = index;

        cardEl.innerHTML = `
          <div class="memo-card-inner">
            <div class="memo-face memo-face-back">
              <span class="memo-coordinate-badge">${card.coord}</span>
            </div>
            <div class="memo-face memo-face-front">
              <span class="memo-coord-corner">${card.coord}</span>
              <div class="memo-card-text">${card.text}</div>
            </div>
          </div>
        `;

        cardEl.addEventListener('click', () => this.handleCardClick(index, cardEl));
        grid.appendChild(cardEl);
      });

      this.container.appendChild(grid);
    },

    handleCardClick(index, cardEl) {
      if (this.isLocked) return;
      const card = this.cards[index];
      if (card.isMatched) return;

      // Allow clicking the first uncovered card again to cover it back
      if (card.isFlipped && this.selectedCards.length === 1 && this.selectedCards[0].card === card) {
        card.isFlipped = false;
        cardEl.classList.remove('flipped');
        this.selectedCards = [];
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
        return;
      }

      if (card.isFlipped) return;

      card.isFlipped = true;
      cardEl.classList.add('flipped');
      this.selectedCards.push({ card, element: cardEl });

      if (card.isEnglish) {
        ECA.speak(card.text);
      }

      if (this.selectedCards.length === 2) {
        this.attempts++;
        this.attemptsBadge.textContent = `Intentos: ${this.attempts}`;
        this.checkMatch();
      }
    },

    checkMatch() {
      const [first, second] = this.selectedCards;
      this.isLocked = true;

      if (first.card.pairId === second.card.pairId) {
        setTimeout(() => {
          first.card.isMatched = true;
          second.card.isMatched = true;
          first.element.classList.add('matched');
          second.element.classList.add('matched');
          this.matchedCount++;
          this.pairsFoundBadge.textContent = `Parejas: ${this.matchedCount} / ${this.pairs.length}`;
          this.selectedCards = [];
          this.isLocked = false;

          if (this.matchedCount === this.pairs.length) {
            ECA.playSound('complete');
            ECA.showToast('¡Felicidades! Completaron todo el Memory Grid.');
          } else {
            ECA.playSound('success');
          }
        }, 350);
      } else {
        setTimeout(() => {
          ECA.playSound('error');
          first.element.classList.add('shake');
          second.element.classList.add('shake');
        }, 400);

        setTimeout(() => {
          first.card.isFlipped = false;
          second.card.isFlipped = false;
          first.element.classList.remove('flipped', 'shake');
          second.element.classList.remove('flipped', 'shake');
          this.selectedCards = [];
          this.isLocked = false;
        }, 1200);
      }
    },

    loadData(newData) {
      if (Array.isArray(newData) && newData.length >= 2) {
        this.pairs = newData;
        this.setupBoard();
        ECA.showToast(`Se cargaron ${newData.length} parejas para Memory Grid.`);
      }
    }
  };

  ECA.registerActivity(MemoramaModule);
})(window.ECA);
