/* ============================================================
   ACTIVITY 5: PAIR UP! / COLUMN CONNECTOR (A-E WITH 1-5 - SOFT UI)
   ============================================================ */

((ECA) => {
  const DEFAULT_COLUMNS = [
    { left: 'Turn on', right: 'Encender un aparato' },
    { left: 'Give up', right: 'Rendirse o abandonar' },
    { left: 'Look after', right: 'Cuidar de alguien' },
    { left: 'Look forward to', right: 'Esperar algo con entusiasmo' },
    { left: 'Run out of', right: 'Quedarse sin existencias' }
  ];

  const ColumnsModule = {
    id: 'columns',
    softUi: true,
    tabIcon: ECA.icon('link-2', 16),
    tabLabel: 'Pair Up!',
    lessonKeys: ['columns'],

    pairs: [...DEFAULT_COLUMNS],
    leftSelection: null,
    rightSelection: null,
    wrongPair: null,
    lastMatchedIndex: null,
    isLocked: false,
    matchedPairs: new Set(),

    schema: {
      title: 'Cargar Pair Up! (A-E con 1-5)',
      template: `[
  { "left": "Turn on", "right": "Encender un aparato" },
  { "left": "Give up", "right": "Rendirse o abandonar" },
  { "left": "Look after", "right": "Cuidar de alguien" },
  { "left": "Look forward to", "right": "Esperar con entusiasmo" },
  { "left": "Run out of", "right": "Quedarse sin existencias" }
]`,
      makePrompt: (topic) => `Genera un JSON con 5 parejas para conectar dos columnas en clase de inglés sobre: "${topic || 'Phrasal verbs comunes'}".
"left" debe ser el término en inglés (columna A-E) y "right" su significado o contraparte (columna 1-5).
Responde ÚNICAMENTE con el bloque JSON válido:
[
  { "left": "Term in English", "right": "Significado o contraparte" }
]`
    },

    renderHTML() {
      return `
        <div class="activity-header">
          <div class="activity-info">
            <h2>Pair Up!</h2>
          </div>
          <div class="activity-toolbar">
            <span class="counter-badge" id="columnsMatchedBadge">Aciertos: 0 / 5</span>
            <button class="tool-btn" id="columnsResetBtn" title="Reiniciar pares">
              ${ECA.icon('refresh-cw', 16)}
              <span>Reiniciar</span>
            </button>
            <button class="tool-btn highlight" id="columnsLoadBtn">
              ${ECA.icon('folder-up', 16)}
              <span>Cargar Pares</span>
            </button>
          </div>
        </div>

        <div class="columns-workspace" id="columnsWorkspace">
          <svg class="columns-svg-layer" id="columnsSvgLayer" aria-hidden="true"></svg>

          <div class="column-block">
            <div class="col-header-label">Columna A - E</div>
            <div class="col-items-list" id="colLeftList"></div>
          </div>

          <div class="column-block">
            <div class="col-header-label">Columna 1 - 5</div>
            <div class="col-items-list" id="colRightList"></div>
          </div>
        </div>

        <p class="activity-micro-hint">Elijan una letra y un número (ej. A con 3) para conectar cada par</p>
      `;
    },

    init() {
      this.workspace = document.getElementById('columnsWorkspace');
      this.svgLayer = document.getElementById('columnsSvgLayer');
      this.leftList = document.getElementById('colLeftList');
      this.rightList = document.getElementById('colRightList');
      this.matchedBadge = document.getElementById('columnsMatchedBadge');

      document.getElementById('columnsResetBtn').addEventListener('click', () => this.setup());
      document.getElementById('columnsLoadBtn').addEventListener('click', () => ECA.openModalFor(this.id));
      window.addEventListener('resize', () => {
        if (ECA.getCurrentTab() === this.id) this.drawLines(false);
      });

      this.setup();
    },

    onShow() {
      requestAnimationFrame(() => this.drawLines(false));
    },

    setup() {
      this.leftSelection = null;
      this.rightSelection = null;
      this.wrongPair = null;
      this.lastMatchedIndex = null;
      this.isLocked = false;
      this.matchedPairs.clear();
      this.matchedBadge.textContent = `Aciertos: 0 / ${this.pairs.length}`;

      const letters = 'ABCDEFGHIJ'.split('');
      this.leftItems = this.pairs.map((p, i) => ({
        index: i,
        badge: letters[i],
        text: p.left
      }));

      const shuffledIndices = this.pairs.map((_, i) => i).sort(() => Math.random() - 0.5);
      this.rightItems = shuffledIndices.map((origIdx, pos) => ({
        index: origIdx,
        badge: `${pos + 1}`,
        text: this.pairs[origIdx].right
      }));

      this.render();
    },

    render() {
      this.leftList.innerHTML = '';
      this.leftItems.forEach(item => {
        const card = document.createElement('div');
        const isMatched = this.matchedPairs.has(item.index);
        const isWrong = this.wrongPair && this.wrongPair.left === item.index;
        const isSelected = !isWrong && this.leftSelection === item.index;
        card.className = `col-match-card ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''} ${isWrong ? 'wrong' : ''}`;
        card.dataset.pairIndex = item.index;
        card.innerHTML = `
          <span class="col-badge">${item.badge}</span>
          <span class="col-match-text">${item.text}</span>
        `;
        if (!isMatched) {
          card.addEventListener('click', () => this.selectLeft(item.index));
        }
        this.leftList.appendChild(card);
      });

      this.rightList.innerHTML = '';
      this.rightItems.forEach(item => {
        const card = document.createElement('div');
        const isMatched = this.matchedPairs.has(item.index);
        const isWrong = this.wrongPair && this.wrongPair.right === item.index;
        const isSelected = !isWrong && this.rightSelection === item.index;
        card.className = `col-match-card ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''} ${isWrong ? 'wrong' : ''}`;
        card.dataset.pairIndex = item.index;
        card.innerHTML = `
          <span class="col-badge num-badge">${item.badge}</span>
          <span class="col-match-text">${item.text}</span>
        `;
        if (!isMatched) {
          card.addEventListener('click', () => this.selectRight(item.index));
        }
        this.rightList.appendChild(card);
      });

      requestAnimationFrame(() => this.drawLines(true));
    },

    drawLines(animateNew = true) {
      if (!this.svgLayer || !this.workspace) return;
      const wsRect = this.workspace.getBoundingClientRect();
      if (wsRect.width === 0 || wsRect.height === 0) return;

      this.svgLayer.innerHTML = '';
      const svgNS = 'http://www.w3.org/2000/svg';

      this.matchedPairs.forEach(pairIdx => {
        const leftEl = this.leftList.querySelector(`.col-match-card[data-pair-index="${pairIdx}"]`);
        const rightEl = this.rightList.querySelector(`.col-match-card[data-pair-index="${pairIdx}"]`);
        if (!leftEl || !rightEl) return;

        const lRect = leftEl.getBoundingClientRect();
        const rRect = rightEl.getBoundingClientRect();

        const x1 = lRect.right - wsRect.left;
        const y1 = lRect.top + lRect.height / 2 - wsRect.top;
        const x2 = rRect.left - wsRect.left;
        const y2 = rRect.top + rRect.height / 2 - wsRect.top;

        const dx = (x2 - x1) * 0.48;
        const flatArch = Math.abs(y2 - y1) < 10 ? -18 : 0;
        const d = `M ${x1} ${y1} C ${x1 + dx} ${y1 + flatArch}, ${x2 - dx} ${y2 + flatArch}, ${x2} ${y2}`;

        const path = document.createElementNS(svgNS, 'path');
        const shouldAnimate = animateNew && this.lastMatchedIndex === pairIdx;
        path.setAttribute('d', d);
        path.setAttribute('class', `col-neon-line${shouldAnimate ? ' animate-draw' : ''}`);
        this.svgLayer.appendChild(path);

        [
          { cx: x1, cy: y1 },
          { cx: x2, cy: y2 }
        ].forEach(pt => {
          const dot = document.createElementNS(svgNS, 'circle');
          dot.setAttribute('cx', pt.cx);
          dot.setAttribute('cy', pt.cy);
          dot.setAttribute('r', '4.5');
          dot.setAttribute('class', 'col-neon-dot');
          this.svgLayer.appendChild(dot);
        });
      });

      if (animateNew) {
        this.lastMatchedIndex = null;
      }
    },

    selectLeft(pairIndex) {
      if (this.isLocked) return;
      if (this.leftSelection === pairIndex && this.rightSelection === null) {
        this.leftSelection = null;
        this.render();
        return;
      }
      this.leftSelection = pairIndex;
      ECA.speak(this.leftItems.find(i => i.index === pairIndex).text);
      this.checkPair();
      this.render();
    },

    selectRight(pairIndex) {
      if (this.isLocked) return;
      if (this.rightSelection === pairIndex && this.leftSelection === null) {
        this.rightSelection = null;
        this.render();
        return;
      }
      this.rightSelection = pairIndex;
      this.checkPair();
      this.render();
    },

    checkPair() {
      if (this.leftSelection !== null && this.rightSelection !== null) {
        if (this.leftSelection === this.rightSelection) {
          this.matchedPairs.add(this.leftSelection);
          this.lastMatchedIndex = this.leftSelection;
          this.matchedBadge.textContent = `Aciertos: ${this.matchedPairs.size} / ${this.pairs.length}`;
          this.leftSelection = null;
          this.rightSelection = null;

          if (this.matchedPairs.size === this.pairs.length) {
            ECA.playSound('complete');
            ECA.showToast('¡Excelente! Han conectado todas las columnas.');
          } else {
            ECA.playSound('success');
          }
        } else {
          this.isLocked = true;
          this.wrongPair = { left: this.leftSelection, right: this.rightSelection };
          ECA.playSound('error');
          setTimeout(() => {
            this.wrongPair = null;
            this.leftSelection = null;
            this.rightSelection = null;
            this.isLocked = false;
            this.render();
          }, 850);
        }
      }
    },

    loadData(newData) {
      if (Array.isArray(newData) && newData.length >= 2) {
        this.pairs = newData;
        this.setup();
        ECA.showToast(`Se cargaron ${newData.length} pares para Pair Up!.`);
      }
    }
  };

  ECA.registerActivity(ColumnsModule);
})(window.ECA);
