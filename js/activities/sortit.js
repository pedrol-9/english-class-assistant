/* ============================================================
   ACTIVITY 6: SORT IT! / CATEGORY ASSOCIATION (SOFT UI)
   ============================================================ */

((ECA) => {
  const DEFAULT_SORT_DATA = {
    Some: [
      {
        text: 'Would you like [some] coffee?',
        hint: 'Use it when making a polite offer.',
        translation: '¿Te gustaría un poco de café?'
      },
      {
        text: 'Can I have [some] water, please?',
        hint: 'Use it in a polite request.',
        translation: '¿Me puede dar un poco de agua, por favor?'
      },
      {
        text: 'There are [some] apples on the table.',
        hint: 'This is an affirmative sentence.',
        translation: 'Hay algunas manzanas sobre la mesa.'
      },
      {
        text: 'She bought [some] new books yesterday.',
        hint: 'This is an affirmative sentence.',
        translation: 'Ella compró algunos libros nuevos ayer.'
      }
    ],
    Any: [
      {
        text: 'Are there [any] eggs in the fridge?',
        hint: 'Use it in a general question.',
        translation: '¿Hay huevos en el refrigerador?'
      },
      {
        text: "I don't have [any] time today.",
        hint: 'Look for the negative verb.',
        translation: 'No tengo tiempo hoy.'
      },
      {
        text: 'Do you have [any] brothers or sisters?',
        hint: 'This is a question about whether something exists.',
        translation: '¿Tienes hermanos o hermanas?'
      },
      {
        text: "We didn't see [any] birds in the park.",
        hint: 'Look for the negative verb.',
        translation: 'No vimos pájaros en el parque.'
      }
    ]
  };

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hasBracketBlank(rawText) {
    return /\[[^\]]+\]/.test(rawText);
  }

  function formatMaskedHTML(rawText) {
    return escapeHTML(rawText).replace(/\[[^\]]+\]/g, '<span class="sort-gap">&nbsp;</span>');
  }

  function formatRevealedHTML(rawText) {
    return escapeHTML(rawText).replace(/\[([^\]]+)\]/g, '<strong class="sort-revealed-word">$1</strong>');
  }

  function formatGuidanceHTML(item, showTranslation = false) {
    if (!item.hint && !item.translation) return '';
    return `
      <span class="sort-item-guidance">
        ${item.hint ? `<span class="sort-item-hint">${ECA.icon('lightbulb', 16)}<span>${escapeHTML(item.hint)}</span></span>` : ''}
        ${showTranslation && item.translation ? `<span class="sort-item-translation"><strong>Traducción:</strong> ${escapeHTML(item.translation)}</span>` : ''}
      </span>
    `;
  }

  function normalizeSortEntry(entry) {
    if (typeof entry === 'string') {
      const text = entry.trim();
      return text ? { text, hint: '', translation: '' } : null;
    }

    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return null;

    const text = typeof entry.text === 'string' ? entry.text.trim() : '';
    const hint = typeof entry.hint === 'string' ? entry.hint.trim() : '';
    const translation = typeof entry.translation === 'string' ? entry.translation.trim() : '';
    if (!text) return null;

    return { text, hint, translation };
  }

  const SortItModule = {
    id: 'sortit',
    softUi: true,
    tabIcon: ECA.icon('folder-kanban', 16),
    tabLabel: 'Sort It!',
    lessonKeys: ['sort_it', 'sortit'],

    rawGroups: { ...DEFAULT_SORT_DATA },
    mode: 'single', // 'single' | 'pool'
    categories: [], // [{ name, total }]
    poolItems: [], // [{ id, text, hint, translation, hasBlank, category }]
    placedByCategory: {}, // { [category]: [{ id, text, hasBlank }] }
    selectedItemId: null,
    singleIndex: 0,
    draggedItemId: null,
    isLocked: false,

    schema: {
      title: 'Cargar Sort It! (Grupos en JSON)',
      template: `{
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
}`,
      makePrompt: (topic) => `Genera un JSON para una actividad de clasificación en inglés sobre: "${topic || 'Some vs Any'}".
Usa únicamente un objeto donde cada clave sea el nombre de una categoría (2 o más categorías) y su valor sea un arreglo de 4 a 6 elementos.
Cada elemento debe ser un objeto con estas propiedades:
- "text": oración completa en inglés. Si hay una palabra clave que el estudiante debe identificar, enciérrala entre corchetes [ ] (ej. "Would you like [some] coffee?").
- "hint": pista breve en inglés que guíe la respuesta sin decirla directamente.
- "translation": traducción natural de la oración al español.
Si no hay una palabra que ocultar, escribe la oración sin corchetes.
Responde ÚNICAMENTE con el JSON válido usando exactamente este formato:
{
  "Some": [
    {
      "text": "Full English sentence with [some] here.",
      "hint": "Brief hint in English",
      "translation": "Traducción natural de la oración al español."
    }
  ],
  "Any": [
    {
      "text": "Full English sentence with [any] here.",
      "hint": "Brief hint in English",
      "translation": "Traducción natural de la oración al español."
    }
  ]
}`
    },

    renderHTML() {
      return `
        <div class="activity-header">
          <div class="activity-info">
            <h2>Sort It!</h2>
          </div>
          <div class="activity-toolbar">
            <div class="mode-switch" id="sortModeSwitch" role="group" aria-label="Vista del banco">
              <button type="button" class="mode-switch-btn active" data-mode="single">
                ${ECA.icon('square-stack', 14)}
                <span>Uno por uno</span>
              </button>
              <button type="button" class="mode-switch-btn" data-mode="pool">
                ${ECA.icon('layout-grid', 14)}
                <span>Pozo completo</span>
              </button>
            </div>
            <span class="counter-badge" id="sortCounter">0 / 8</span>
            <button class="tool-btn" id="sortResetBtn" title="Reiniciar actividad">
              ${ECA.icon('refresh-cw', 16)}
              <span>Reiniciar</span>
            </button>
            <button class="tool-btn highlight" id="sortLoadBtn">
              ${ECA.icon('folder-up', 16)}
              <span>Cargar Grupos</span>
            </button>
          </div>
        </div>

        <div class="sort-workspace">
          <div class="sort-pool-section" id="sortPoolSection">
            <div class="sort-section-label" id="sortPoolLabel">Banco general</div>
            <div class="sort-pool-box" id="sortPoolBox"></div>
            <div class="sort-single-stage" id="sortSingleStage" style="display:none;"></div>
          </div>

          <div class="sort-buckets-grid" id="sortBucketsGrid"></div>

          <p class="activity-micro-hint">Selecciona o arrastra cada expresión hacia su grupo · Cambia a Uno por uno para frases largas</p>
        </div>
      `;
    },

    init() {
      this.modeSwitch = document.getElementById('sortModeSwitch');
      this.counter = document.getElementById('sortCounter');
      this.poolLabel = document.getElementById('sortPoolLabel');
      this.poolBox = document.getElementById('sortPoolBox');
      this.singleStage = document.getElementById('sortSingleStage');
      this.bucketsGrid = document.getElementById('sortBucketsGrid');

      this.modeSwitch.querySelectorAll('.mode-switch-btn').forEach(btn => {
        btn.addEventListener('click', () => this.setMode(btn.dataset.mode));
      });

      document.getElementById('sortResetBtn').addEventListener('click', () => this.setup());
      document.getElementById('sortLoadBtn').addEventListener('click', () => ECA.openModalFor(this.id));

      this.setup();
    },

    setMode(nextMode) {
      if (nextMode !== 'pool' && nextMode !== 'single') return;
      if (this.mode === nextMode) return;
      this.mode = nextMode;
      this.selectedItemId = null;
      this.updateModeUI();
      this.render();
    },

    updateModeUI() {
      if (!this.modeSwitch) return;
      this.modeSwitch.querySelectorAll('.mode-switch-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === this.mode);
      });
    },

    setup() {
      this.categories = [];
      this.poolItems = [];
      this.placedByCategory = {};
      this.selectedItemId = null;
      this.singleIndex = 0;
      this.draggedItemId = null;
      this.isLocked = false;

      let itemSeq = 0;
      Object.entries(this.rawGroups).forEach(([groupName, entries]) => {
        if (!Array.isArray(entries)) return;
        const cleanEntries = entries.map(normalizeSortEntry).filter(Boolean);
        this.categories.push({ name: groupName, total: cleanEntries.length });
        this.placedByCategory[groupName] = [];
        cleanEntries.forEach(entry => {
          this.poolItems.push({
            id: `sort_item_${itemSeq++}`,
            ...entry,
            hasBlank: hasBracketBlank(entry.text),
            category: groupName
          });
        });
      });

      this.poolItems.sort(() => Math.random() - 0.5);
      this.totalItemsCount = this.poolItems.length;
      this.updateModeUI();
      this.render();
    },

    getPlacedCount() {
      return this.totalItemsCount - this.poolItems.length;
    },

    getActiveItem() {
      if (this.poolItems.length === 0) return null;
      if (this.mode === 'single') {
        const idx = ((this.singleIndex % this.poolItems.length) + this.poolItems.length) % this.poolItems.length;
        this.singleIndex = idx;
        return this.poolItems[idx];
      }
      return this.poolItems.find(item => item.id === this.selectedItemId) || null;
    },

    render() {
      this.counter.textContent = `${this.getPlacedCount()} / ${this.totalItemsCount}`;
      this.renderPool();
      this.renderBuckets();
    },

    renderPool() {
      const isSingle = this.mode === 'single';
      this.poolLabel.textContent = isSingle ? 'Expresión actual' : 'Banco general';
      this.poolBox.classList.toggle('is-full-pool', !isSingle);
      this.poolBox.style.display = isSingle ? 'none' : '';
      this.singleStage.style.display = isSingle ? 'flex' : 'none';

      if (this.poolItems.length === 0) {
        if (isSingle) {
          this.singleStage.innerHTML = `<div class="sort-pool-box" style="width:100%"><span class="sort-pool-empty">${ECA.icon('check', 18)}<span>¡Todas las expresiones fueron clasificadas!</span></span></div>`;
        } else {
          this.poolBox.innerHTML = `<span class="sort-pool-empty">${ECA.icon('check', 18)}<span>¡Todas las expresiones fueron clasificadas!</span></span>`;
        }
        return;
      }

      if (isSingle) {
        this.renderSingleCard();
      } else {
        this.renderFullPool();
      }
    },

    renderFullPool() {
      this.poolBox.innerHTML = '';
      this.poolItems.forEach(item => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `sort-item-pill${this.selectedItemId === item.id ? ' selected' : ''}`;
        pill.dataset.itemId = item.id;
        pill.innerHTML = `
          <span>${formatMaskedHTML(item.text)}</span>
          ${this.selectedItemId === item.id ? formatGuidanceHTML(item) : ''}
        `;
        pill.draggable = true;

        pill.addEventListener('click', () => {
          if (this.isLocked) return;
          if (this.selectedItemId === item.id) {
            this.selectedItemId = null;
          } else {
            this.selectedItemId = item.id;
            if (!item.hasBlank) {
              ECA.speak(item.text);
            }
          }
          this.renderPool();
        });

        pill.addEventListener('dragstart', (e) => {
          this.draggedItemId = item.id;
          this.selectedItemId = item.id;
          pill.classList.add('dragging');
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', item.id);
        });

        pill.addEventListener('dragend', () => {
          this.draggedItemId = null;
          pill.classList.remove('dragging');
          this.clearBucketDragStates();
        });

        this.poolBox.appendChild(pill);
      });
    },

    renderSingleCard() {
      const item = this.getActiveItem();
      if (!item) return;
      const canCycle = this.poolItems.length > 1;
      const audioDisabled = item.hasBlank;

      this.singleStage.innerHTML = `
        <button type="button" class="sort-single-nav" id="sortSinglePrev" title="Anterior" ${canCycle ? '' : 'disabled'}>
          ${ECA.icon('chevron-left', 18)}
        </button>
        <div class="sort-single-card" id="sortSingleCard" draggable="true" data-item-id="${item.id}">
          <div class="sort-single-content">
            <span class="sort-single-index">Por clasificar · ${this.singleIndex + 1} de ${this.poolItems.length}</span>
            <div class="sort-single-text">${formatMaskedHTML(item.text)}</div>
            ${formatGuidanceHTML(item)}
          </div>
          <button type="button" class="sort-single-audio" id="sortSingleAudio"
            title="${audioDisabled ? 'Disponible al clasificar la expresión' : 'Escuchar pronunciación'}"
            ${audioDisabled ? 'disabled' : ''}>
            ${ECA.icon('volume-2', 18)}
          </button>
        </div>
        <button type="button" class="sort-single-nav" id="sortSingleNext" title="Siguiente" ${canCycle ? '' : 'disabled'}>
          ${ECA.icon('chevron-right', 18)}
        </button>
      `;

      document.getElementById('sortSinglePrev').addEventListener('click', () => {
        if (!canCycle || this.isLocked) return;
        this.singleIndex = (this.singleIndex - 1 + this.poolItems.length) % this.poolItems.length;
        this.renderPool();
      });

      document.getElementById('sortSingleNext').addEventListener('click', () => {
        if (!canCycle || this.isLocked) return;
        this.singleIndex = (this.singleIndex + 1) % this.poolItems.length;
        this.renderPool();
      });

      document.getElementById('sortSingleAudio').addEventListener('click', (e) => {
        e.stopPropagation();
        if (item.hasBlank) return;
        ECA.speak(item.text);
      });

      const card = document.getElementById('sortSingleCard');
      card.addEventListener('dragstart', (e) => {
        this.draggedItemId = item.id;
        card.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', item.id);
      });

      card.addEventListener('dragend', () => {
        this.draggedItemId = null;
        card.classList.remove('dragging');
        this.clearBucketDragStates();
      });
    },

    renderBuckets() {
      this.bucketsGrid.innerHTML = '';

      this.categories.forEach(cat => {
        const placed = this.placedByCategory[cat.name] || [];
        const isComplete = placed.length === cat.total && cat.total > 0;

        const bucket = document.createElement('div');
        bucket.className = `sort-bucket${isComplete ? ' completed' : ''}`;
        bucket.dataset.category = cat.name;

        const header = document.createElement('div');
        header.className = 'sort-bucket-header';
        header.innerHTML = `
          <h3 class="sort-bucket-title">${escapeHTML(cat.name)}</h3>
          <span class="sort-bucket-count">${placed.length} / ${cat.total}</span>
        `;

        const list = document.createElement('div');
        list.className = 'sort-bucket-items';

        if (placed.length === 0) {
          const empty = document.createElement('p');
          empty.className = 'sort-bucket-placeholder';
          empty.textContent = this.mode === 'single'
            ? 'Haz clic aquí o arrastra la tarjeta'
            : 'Selecciona una expresión y haz clic aquí';
          list.appendChild(empty);
        } else {
          placed.forEach(entry => {
            const row = document.createElement('div');
            row.className = 'sort-placed-item';
            row.title = 'Clic para escuchar frase completa';
            row.innerHTML = `
              ${ECA.icon('check', 15)}
              <span class="sort-placed-content">
                <span>${formatRevealedHTML(entry.text)}</span>
                ${entry.translation ? `<span class="sort-placed-translation">${escapeHTML(entry.translation)}</span>` : ''}
              </span>
            `;
            row.addEventListener('click', (e) => {
              e.stopPropagation();
              ECA.speak(entry.text);
            });
            list.appendChild(row);
          });
        }

        bucket.addEventListener('click', () => {
          const active = this.getActiveItem();
          if (!active) {
            if (this.mode === 'pool' && this.poolItems.length > 0) {
              ECA.showToast('Primero selecciona una expresión del banco general.');
            }
            return;
          }
          this.attemptPlace(active.id, cat.name, bucket);
        });

        bucket.addEventListener('dragover', (e) => {
          if (!this.draggedItemId) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
          bucket.classList.add('drag-over');
        });

        bucket.addEventListener('dragleave', (e) => {
          if (!bucket.contains(e.relatedTarget)) {
            bucket.classList.remove('drag-over');
          }
        });

        bucket.addEventListener('drop', (e) => {
          if (!this.draggedItemId) return;
          e.preventDefault();
          bucket.classList.remove('drag-over');
          const itemId = this.draggedItemId;
          this.draggedItemId = null;
          this.attemptPlace(itemId, cat.name, bucket);
        });

        bucket.appendChild(header);
        bucket.appendChild(list);
        this.bucketsGrid.appendChild(bucket);
      });
    },

    clearBucketDragStates() {
      this.bucketsGrid.querySelectorAll('.sort-bucket').forEach(b => b.classList.remove('drag-over'));
    },

    attemptPlace(itemId, targetCategory, bucketEl) {
      if (this.isLocked) return;
      const itemIdx = this.poolItems.findIndex(i => i.id === itemId);
      if (itemIdx === -1) return;

      const item = this.poolItems[itemIdx];
      if (item.category === targetCategory) {
        this.poolItems.splice(itemIdx, 1);
        this.placedByCategory[targetCategory].push(item);
        this.selectedItemId = null;

        if (this.singleIndex >= this.poolItems.length) {
          this.singleIndex = 0;
        }

        this.render();

        const placedEl = this.bucketsGrid.querySelector(`.sort-bucket[data-category="${CSS.escape(targetCategory)}"]`);
        if (placedEl) {
          placedEl.classList.add('just-matched');
          setTimeout(() => placedEl.classList.remove('just-matched'), 450);
        }

        if (this.poolItems.length === 0) {
          ECA.playSound('complete');
          ECA.showToast('¡Excelente! Clasificaron todas las expresiones.');
        } else {
          ECA.playSound('success');
        }
      } else {
        this.isLocked = true;
        ECA.playSound('error');
        if (bucketEl) bucketEl.classList.add('wrong');

        const sourceEl = this.mode === 'single'
          ? document.getElementById('sortSingleCard')
          : this.poolBox.querySelector(`.sort-item-pill[data-item-id="${CSS.escape(itemId)}"]`);
        if (sourceEl) sourceEl.classList.add('wrong');

        setTimeout(() => {
          if (bucketEl) bucketEl.classList.remove('wrong');
          if (sourceEl) sourceEl.classList.remove('wrong');
          this.isLocked = false;
        }, 650);
      }
    },

    loadData(newData) {
      if (!newData || typeof newData !== 'object' || Array.isArray(newData)) return;
      const validGroups = Object.entries(newData).filter(([, val]) => Array.isArray(val) && val.length > 0);
      if (validGroups.length < 2) {
        ECA.showToast('El JSON debe tener al menos 2 grupos con expresiones.');
        return;
      }

      const nextGroups = {};
      for (const [key, entries] of validGroups) {
        const normalizedEntries = entries.map(normalizeSortEntry);
        if (normalizedEntries.some((entry, index) => (
          !entry || (typeof entries[index] !== 'string' && (!entry.hint || !entry.translation))
        ))) {
          ECA.showToast('Cada elemento debe ser una cadena del formato anterior o un objeto con text, hint y translation.');
          return;
        }
        nextGroups[key] = normalizedEntries;
      }

      this.rawGroups = nextGroups;
      this.setup();
      ECA.showToast(`Se cargaron ${validGroups.length} grupos (${this.totalItemsCount} expresiones) en Sort It!.`);
    },

    onKeyDown(e) {
      if (this.mode !== 'single' || this.poolItems.length <= 1 || this.isLocked) return;
      if (e.key === 'ArrowRight') {
        this.singleIndex = (this.singleIndex + 1) % this.poolItems.length;
        this.renderPool();
      } else if (e.key === 'ArrowLeft') {
        this.singleIndex = (this.singleIndex - 1 + this.poolItems.length) % this.poolItems.length;
        this.renderPool();
      }
    }
  };

  ECA.registerActivity(SortItModule);
})(window.ECA);
