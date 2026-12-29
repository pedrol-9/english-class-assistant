/* ============================================================
   ACTIVITY 8: TRANSLATE LAB (PAST SIMPLE + IRREGULAR VERBS - SOFT UI)
   ============================================================ */

((ECA) => {
  const DEFAULT_TRANSLATIONS = [
    {
      verb: 'BE',
      spanish: 'El pollo estuvo muy desabrido sin especias.',
      answers: [
        'The chicken was too plain without spices.',
        'The chicken was very plain without spices.',
        'The chicken was too plain without any spices.',
        'The chicken was very plain without any spices.'
      ],
      hint: 'be (was / were) + plain (desabrido)'
    },
    {
      verb: 'HAVE',
      spanish: 'No tuvimos que cocinar anoche porque comimos las sobras.',
      answers: [
        "We didn't have to cook last night because we ate the leftovers.",
        "We didn't have to cook last night because we ate leftovers.",
        'We did not have to cook last night because we ate the leftovers.'
      ],
      hint: "have (didn't have to / did not have to) + leftovers (sobras)"
    },
    {
      verb: 'DO',
      spanish: '¿Lavaste los platos después de la cena?',
      answers: [
        'Did you wash up the dishes after dinner?',
        'Did you wash up the dishes after the dinner?',
        'Did you wash the dishes after dinner?'
      ],
      hint: 'do (Did...) + wash up (lavar los platos)'
    },
    {
      verb: 'SAY',
      spanish: 'Ella dijo que no pudo descongelar el pollo durante toda la noche.',
      answers: [
        "She said she couldn't thaw out the chicken overnight.",
        "She said that she couldn't thaw out the chicken overnight.",
        "She said she couldn't thaw the chicken overnight.",
        "She said that she couldn't thaw the chicken overnight."
      ],
      hint: "say (said) + couldn't + thaw out (descongelar) + overnight"
    },
    {
      verb: 'GO',
      spanish: 'Fui a sacar la basura después de limpiar la cocina.',
      answers: [
        'I went to take out the trash after cleaning up the kitchen.',
        'I went to take out the trash after I cleaned up the kitchen.',
        'I went to take out the garbage after cleaning up the kitchen.',
        'I went to take out the trash after cleaning the kitchen.'
      ],
      hint: 'go (went) + take out (sacar) + clean up (limpiar)'
    },
    {
      verb: 'GET',
      spanish: 'Llegué a casa cansado, así que preparé rápido unos huevos revueltos.',
      answers: [
        'I got home tired, so I whipped up some scrambled eggs.',
        'I got home tired, so I just whipped up some scrambled eggs.',
        'I got home tired, so I whipped up scrambled eggs.'
      ],
      hint: 'get (got home) + whip up (preparar rápido)'
    },
    {
      verb: 'MAKE',
      spanish: 'Piqué las cebollas e hice la salsa en una sartén grande.',
      answers: [
        'I chopped up the onions and made the sauce in a large pan.',
        'I chopped the onions and made the sauce in a large pan.',
        'I chopped up the onions and made the sauce in a big pan.',
        'I chopped the onions and made the sauce in a big pan.'
      ],
      hint: 'make (made) + chop up (picar) + pan (sartén)'
    },
    {
      verb: 'KNOW',
      spanish: 'No sabíamos que teníamos que revolver la salsa constantemente.',
      answers: [
        "We didn't know we had to stir the sauce constantly.",
        "We didn't know that we had to stir the sauce constantly."
      ],
      hint: "know (didn't know) + stir (revolver)"
    },
    {
      verb: 'THINK',
      spanish: 'Pensé que sazonaste el filete antes de freírlo en la sartén.',
      answers: [
        'I thought you seasoned the steak before pan-frying it.',
        'I thought that you seasoned the steak before pan-frying it.',
        'I thought you had seasoned the steak before pan-frying it.',
        'I thought you seasoned the steak before you pan-fried it.'
      ],
      hint: 'think (thought) + season (sazonar) + pan-fry (freír en sartén)'
    },
    {
      verb: 'TAKE',
      spanish: 'Tomaste el trapo húmedo y limpiaste el mesón después de enjuagar el arroz.',
      answers: [
        'You took the damp cloth and wiped down the counter after rinsing the rice.',
        'You took a damp cloth and wiped down the counter after rinsing the rice.',
        'You took the cloth and wiped down the counter after rinsing the rice.',
        'You took the rag and wiped down the counter after rinsing the rice.'
      ],
      hint: 'take (took) + wipe down (limpiar con trapo) + rinse (enjuagar)'
    }
  ];

  // Expand contractions & normalize text so contracted and full forms match equally
  const CONTRACTION_REPLACEMENTS = [
    [/\bcan't\b/g, 'cannot'],
    [/\bcant\b/g, 'cannot'],
    [/\bcan\s+not\b/g, 'cannot'],
    [/\bwon't\b/g, 'will not'],
    [/\bwont\b/g, 'will not'],
    [/\bshan't\b/g, 'shall not'],
    [/\bain't\b/g, 'am not'],
    [/\bdon't\b/g, 'do not'],
    [/\bdont\b/g, 'do not'],
    [/\bdoesn't\b/g, 'does not'],
    [/\bdoesnt\b/g, 'does not'],
    [/\bdidn't\b/g, 'did not'],
    [/\bdidnt\b/g, 'did not'],
    [/\bwasn't\b/g, 'was not'],
    [/\bwasnt\b/g, 'was not'],
    [/\bweren't\b/g, 'were not'],
    [/\bwerent\b/g, 'were not'],
    [/\bhadn't\b/g, 'had not'],
    [/\bhadnt\b/g, 'had not'],
    [/\bhasn't\b/g, 'has not'],
    [/\bhasnt\b/g, 'has not'],
    [/\bhaven't\b/g, 'have not'],
    [/\bhavent\b/g, 'have not'],
    [/\bcouldn't\b/g, 'could not'],
    [/\bcouldnt\b/g, 'could not'],
    [/\bwouldn't\b/g, 'would not'],
    [/\bwouldnt\b/g, 'would not'],
    [/\bshouldn't\b/g, 'should not'],
    [/\bshouldnt\b/g, 'should not'],
    [/\bisn't\b/g, 'is not'],
    [/\bisnt\b/g, 'is not'],
    [/\baren't\b/g, 'are not'],
    [/\barent\b/g, 'are not'],
    [/\bmustn't\b/g, 'must not'],
    [/\bmustnt\b/g, 'must not'],
    [/\bi'm\b/g, 'i am'],
    [/\bim\b/g, 'i am'],
    [/\byou're\b/g, 'you are'],
    [/\bwe're\b/g, 'we are'],
    [/\bthey're\b/g, 'they are'],
    [/\bi've\b/g, 'i have'],
    [/\byou've\b/g, 'you have'],
    [/\bwe've\b/g, 'we have'],
    [/\bthey've\b/g, 'they have'],
    [/\b([a-z]+)'ll\b/g, '$1 will'],
    [/\b([a-z]+)'re\b/g, '$1 are'],
    [/\b([a-z]+)'ve\b/g, '$1 have'],
    [/\b([a-z]+)n't\b/g, '$1 not']
  ];

  function normalizeTranslation(raw) {
    let text = String(raw || '')
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/-/g, ' ')
      .trim();

    CONTRACTION_REPLACEMENTS.forEach(([regex, replacement]) => {
      text = text.replace(regex, replacement);
    });

    return text
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isTranslationMatch(userInput, expectedList) {
    const normalizedUser = normalizeTranslation(userInput);
    if (!normalizedUser) return false;

    return expectedList.some((candidate) => {
      const normalizedCandidate = normalizeTranslation(candidate);
      if (normalizedUser === normalizedCandidate) return true;

      // Handle ambiguous 'd (had / would) and 's (is / has) if present in user input
      if (/\b[a-z]+'[ds]\b/i.test(userInput)) {
        const asHad = normalizeTranslation(userInput.replace(/\b([a-z]+)'d\b/gi, '$1 had').replace(/\b([a-z]+)'s\b/gi, '$1 has'));
        const asWould = normalizeTranslation(userInput.replace(/\b([a-z]+)'d\b/gi, '$1 would').replace(/\b([a-z]+)'s\b/gi, '$1 is'));
        return asHad === normalizedCandidate || asWould === normalizedCandidate;
      }
      return false;
    });
  }

  const TranslateLabModule = {
    id: 'translatelab',
    softUi: true,
    tabIcon: ECA.icon('languages', 16),
    tabLabel: 'Translate Lab',
    lessonKeys: ['translate_lab', 'translatelab'],

    items: [...DEFAULT_TRANSLATIONS],
    currentIndex: 0,
    results: [],
    hintVisible: false,
    showingSummary: false,

    schema: {
      title: 'Cargar Translate Lab (.json)',
      template: `[
  {
    "verb": "BE",
    "spanish": "El pollo estuvo muy desabrido sin especias.",
    "answers": [
      "The chicken was too plain without spices.",
      "The chicken was very plain without spices."
    ],
    "hint": "be (was/were) + plain (desabrido)"
  }
]`,
      makePrompt: (topic) => `Genera un JSON con 10 frases en español en Past Simple para traducir al inglés sobre: "${topic || 'Los 10 verbos irregulares principales (BE, HAVE, DO, SAY, GO, GET, MAKE, KNOW, THINK, TAKE)'}".
Responde ÚNICAMENTE con el JSON válido usando exactamente estas claves:
[
  {
    "verb": "BE",
    "spanish": "Frase en español en pasado simple.",
    "answers": [
      "Primary valid English translation.",
      "Alternative valid English translation."
    ],
    "hint": "verbo base + vocabulario clave"
  }
]`
    },

    renderHTML() {
      return `
        <div class="activity-header">
          <div class="activity-info">
            <h2>Translate Lab</h2>
          </div>
          <div class="activity-toolbar">
            <span class="counter-badge" id="tlabProgressBadge">Frase 1 / 10</span>
            <span class="counter-badge soft" id="tlabScoreBadge">Aciertos: 0 / 10</span>
            <button class="tool-btn" id="tlabRestartBtn" title="Reiniciar práctica">
              ${ECA.icon('refresh-cw', 16)}
              <span>Reiniciar</span>
            </button>
            <button class="tool-btn highlight" id="tlabLoadBtn">
              ${ECA.icon('folder-up', 16)}
              <span>Cargar Frases</span>
            </button>
          </div>
        </div>

        <div class="tlab-workspace" id="tlabWorkspace">
          <div class="tlab-card" id="tlabCard">
            <div class="tlab-card-top">
              <span class="tlab-step-badge" id="tlabStepBadge">01 · Pasado Simple</span>
              <button type="button" class="tool-btn" id="tlabHintBtn">
                ${ECA.icon('lightbulb', 16)}
                <span>Pista</span>
              </button>
            </div>

            <p class="tlab-prompt-es" id="tlabSpanishPrompt"></p>

            <div class="tlab-hint-box" id="tlabHintBox" hidden></div>

            <div class="tlab-input-wrap">
              <label class="tlab-input-label" for="tlabInput">Escribe la traducción en inglés (acepta contracciones y formas completas):</label>
              <textarea
                id="tlabInput"
                class="tlab-textarea"
                rows="2"
                placeholder="Ej: The chicken was too plain without spices."
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
              ></textarea>
            </div>

            <div class="tlab-feedback" id="tlabFeedback" hidden>
              <div class="tlab-feedback-header">
                <span class="tlab-feedback-status" id="tlabFeedbackStatus"></span>
                <button type="button" class="tool-btn" id="tlabSpeakBtn" title="Escuchar pronunciación">
                  ${ECA.icon('volume-2', 16)}
                  <span>Escuchar</span>
                </button>
              </div>
              <div class="tlab-model-row">
                <span class="tlab-model-text" id="tlabModelAnswer"></span>
              </div>
            </div>

            <div class="tlab-actions">
              <button type="button" class="tool-btn" id="tlabPrevBtn">
                ${ECA.icon('chevron-left', 16)}
                <span>Anterior</span>
              </button>
              <div class="tlab-actions-right">
                <button type="button" class="btn-check-main" id="tlabCheckBtn">
                  ${ECA.icon('check', 18)}
                  <span>Verificar</span>
                </button>
                <button type="button" class="tool-btn highlight" id="tlabNextBtn">
                  <span>Siguiente</span>
                  ${ECA.icon('chevron-right', 16)}
                </button>
              </div>
            </div>
          </div>

          <div class="tlab-summary" id="tlabSummary" hidden>
            <h3>¡Práctica completada!</h3>
            <div class="tlab-summary-score" id="tlabSummaryScore">0 / 10</div>
            <div class="tlab-summary-list" id="tlabSummaryList"></div>
            <div style="display:flex; justify-content:center; gap:0.75rem; margin-top:0.5rem;">
              <button type="button" class="btn-check-main" id="tlabSummaryRestartBtn">
                ${ECA.icon('refresh-cw', 16)}
                <span>Intentar de nuevo</span>
              </button>
            </div>
          </div>
        </div>
      `;
    },

    init(container) {
      this.els = {
        progressBadge: container.querySelector('#tlabProgressBadge'),
        scoreBadge: container.querySelector('#tlabScoreBadge'),
        card: container.querySelector('#tlabCard'),
        stepBadge: container.querySelector('#tlabStepBadge'),
        spanishPrompt: container.querySelector('#tlabSpanishPrompt'),
        hintBtn: container.querySelector('#tlabHintBtn'),
        hintBox: container.querySelector('#tlabHintBox'),
        input: container.querySelector('#tlabInput'),
        feedback: container.querySelector('#tlabFeedback'),
        feedbackStatus: container.querySelector('#tlabFeedbackStatus'),
        modelAnswer: container.querySelector('#tlabModelAnswer'),
        speakBtn: container.querySelector('#tlabSpeakBtn'),
        prevBtn: container.querySelector('#tlabPrevBtn'),
        checkBtn: container.querySelector('#tlabCheckBtn'),
        nextBtn: container.querySelector('#tlabNextBtn'),
        restartBtn: container.querySelector('#tlabRestartBtn'),
        loadBtn: container.querySelector('#tlabLoadBtn'),
        summary: container.querySelector('#tlabSummary'),
        summaryScore: container.querySelector('#tlabSummaryScore'),
        summaryList: container.querySelector('#tlabSummaryList'),
        summaryRestartBtn: container.querySelector('#tlabSummaryRestartBtn')
      };

      this.els.hintBtn.addEventListener('click', () => this.toggleHint());
      this.els.checkBtn.addEventListener('click', () => this.checkAnswer());
      this.els.nextBtn.addEventListener('click', () => this.next());
      this.els.prevBtn.addEventListener('click', () => this.prev());
      this.els.speakBtn.addEventListener('click', () => this.speakModel());
      this.els.restartBtn.addEventListener('click', () => this.restart());
      this.els.summaryRestartBtn.addEventListener('click', () => this.restart());
      this.els.loadBtn.addEventListener('click', () => {
        if (typeof ECA.openModalFor === 'function') {
          ECA.openModalFor(this.id);
        }
      });

      this.els.input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          this.checkAnswer();
        }
      });

      this.restart();
    },

    getAnswersList(item) {
      if (Array.isArray(item.answers) && item.answers.length > 0) return item.answers;
      if (item.answer) return [item.answer];
      if (item.english) return [item.english];
      return [];
    },

    restart() {
      this.currentIndex = 0;
      this.results = this.items.map(() => ({ userInput: '', status: 'pending' }));
      this.showingSummary = false;
      this.hintVisible = false;
      this.render();
    },

    render() {
      const total = this.items.length;
      const correctCount = this.results.filter(r => r.status === 'correct').length;

      this.els.progressBadge.textContent = `Frase ${Math.min(this.currentIndex + 1, total)} / ${total}`;
      this.els.scoreBadge.textContent = `Aciertos: ${correctCount} / ${total}`;

      if (this.showingSummary) {
        this.els.card.hidden = true;
        this.els.summary.hidden = false;
        this.renderSummary(correctCount, total);
        return;
      }

      this.els.card.hidden = false;
      this.els.summary.hidden = true;

      const item = this.items[this.currentIndex];
      const state = this.results[this.currentIndex];
      const answers = this.getAnswersList(item);
      const model = answers[0] || '';

      const numLabel = String(this.currentIndex + 1).padStart(2, '0');
      const topicLabel = item.verb ? item.verb : 'Pasado Simple';
      this.els.stepBadge.textContent = `${numLabel} · ${topicLabel}`;
      this.els.spanishPrompt.textContent = item.spanish || '';

      // Hint
      this.els.hintBox.hidden = !this.hintVisible || !item.hint;
      this.els.hintBox.textContent = item.hint ? `Pista: ${item.hint}` : '';
      this.els.hintBtn.disabled = !item.hint;

      // Input & card state
      this.els.input.value = state.userInput || '';
      this.els.input.classList.remove('correct', 'wrong');
      this.els.card.classList.remove('is-correct', 'is-wrong');

      if (state.status === 'correct') {
        this.els.input.classList.add('correct');
        this.els.card.classList.add('is-correct');
        this.els.feedback.hidden = false;
        this.els.feedback.className = 'tlab-feedback is-correct';
        this.els.feedbackStatus.textContent = '¡Correcto!';
        this.els.modelAnswer.textContent = `Modelo: ${model}`;
      } else if (state.status === 'wrong') {
        this.els.input.classList.add('wrong');
        this.els.card.classList.add('is-wrong');
        this.els.feedback.hidden = false;
        this.els.feedback.className = 'tlab-feedback is-wrong';
        this.els.feedbackStatus.textContent = 'Revisa tu traducción e inténtalo de nuevo:';
        this.els.modelAnswer.textContent = `Respuesta sugerida: ${model}`;
      } else {
        this.els.feedback.hidden = true;
      }

      this.els.prevBtn.disabled = this.currentIndex === 0;
      const isLast = this.currentIndex === total - 1;
      this.els.nextBtn.querySelector('span').textContent = isLast ? 'Ver resumen' : 'Siguiente';
    },

    renderSummary(correctCount, total) {
      this.els.summaryScore.textContent = `${correctCount} / ${total} aciertos`;
      this.els.summaryList.innerHTML = '';

      this.items.forEach((item, idx) => {
        const res = this.results[idx];
        const ok = res.status === 'correct';
        const row = document.createElement('div');
        row.className = `tlab-summary-item ${ok ? 'ok' : 'fail'}`;

        const textWrap = document.createElement('div');
        const esLine = document.createElement('div');
        esLine.style.fontWeight = '700';
        esLine.textContent = `${idx + 1}. ${item.spanish}`;
        const ansLine = document.createElement('div');
        ansLine.style.color = 'var(--soft-subtle)';
        ansLine.textContent = this.getAnswersList(item)[0] || '';
        textWrap.appendChild(esLine);
        textWrap.appendChild(ansLine);

        const badge = document.createElement('span');
        badge.className = 'tlab-summary-badge';
        badge.textContent = ok ? 'Correcto' : 'A repasar';

        row.appendChild(textWrap);
        row.appendChild(badge);
        this.els.summaryList.appendChild(row);
      });

      ECA.playSound('complete');
    },

    toggleHint() {
      this.hintVisible = !this.hintVisible;
      this.render();
    },

    checkAnswer() {
      const raw = this.els.input.value.trim();
      if (!raw) {
        ECA.showToast('Escribe tu traducción en inglés antes de verificar.');
        this.els.input.focus();
        return;
      }

      const item = this.items[this.currentIndex];
      const answers = this.getAnswersList(item);
      const matched = isTranslationMatch(raw, answers);

      this.results[this.currentIndex] = {
        userInput: raw,
        status: matched ? 'correct' : 'wrong'
      };

      ECA.playSound(matched ? 'success' : 'error');
      this.render();
    },

    speakModel() {
      const item = this.items[this.currentIndex];
      const model = this.getAnswersList(item)[0] || '';
      if (model) ECA.speak(model, 'en-US');
    },

    next() {
      if (this.currentIndex < this.items.length - 1) {
        this.currentIndex += 1;
        this.hintVisible = false;
        this.render();
        this.els.input.focus();
      } else {
        this.showingSummary = true;
        this.render();
      }
    },

    prev() {
      if (this.currentIndex > 0) {
        this.currentIndex -= 1;
        this.hintVisible = false;
        this.render();
        this.els.input.focus();
      }
    },

    loadData(newData) {
      let list = newData;
      if (list && !Array.isArray(list) && typeof list === 'object') {
        const wrapperKey = ['translate_lab', 'translatelab', 'items', 'sentences', 'phrases', 'data']
          .find((k) => Array.isArray(list[k]));
        if (wrapperKey) {
          list = list[wrapperKey];
        } else if (list.spanish || list.es || list.prompt || list.sentence) {
          list = [list];
        } else {
          // Support category-grouped format (e.g. { "Present Perfect": [{ text, hint, translation }], ... })
          const grouped = [];
          Object.entries(list).forEach(([category, arr]) => {
            if (!Array.isArray(arr)) return;
            arr.forEach((entry) => {
              if (entry && typeof entry === 'object') {
                grouped.push({ ...entry, _category: category });
              }
            });
          });
          if (grouped.length > 0) {
            list = grouped;
          }
        }
      }

      if (!Array.isArray(list) || list.length === 0) {
        ECA.showToast('El archivo JSON debe contener un arreglo de frases para Translate Lab.');
        return;
      }

      const normalized = list
        .map((item) => {
          if (!item || typeof item !== 'object') return null;
          const spanish = item.spanish || item.es || item.prompt || item.translation || item.sentence || '';
          let answers = [];
          if (Array.isArray(item.answers)) {
            answers = item.answers.map((a) => String(a).trim()).filter(Boolean);
          } else if (typeof item.answers === 'string' && item.answers.trim()) {
            answers = [item.answers.trim()];
          } else if (item.answer) {
            answers = [String(item.answer).trim()];
          } else if (item.english) {
            answers = [String(item.english).trim()];
          } else if (item.en) {
            answers = [String(item.en).trim()];
          } else if (item.text) {
            answers = [String(item.text).replace(/\[|\]/g, '').trim()];
          }

          if (!spanish || answers.length === 0) return null;
          return {
            verb: item.verb || item._category || '',
            spanish: String(spanish).trim(),
            answers,
            hint: item.hint ? String(item.hint).trim() : ''
          };
        })
        .filter(Boolean);

      if (normalized.length === 0) {
        ECA.showToast('No se encontraron frases válidas (requiere "spanish" y "answers").');
        return;
      }

      this.items = normalized;
      this.restart();
      ECA.showToast(`Se cargaron ${normalized.length} frases para Translate Lab.`);
    },

    onShow() {
      if (!this.showingSummary && this.els && this.els.input) {
        setTimeout(() => this.els.input.focus(), 50);
      }
    }
  };

  ECA.registerActivity(TranslateLabModule);
})(window.ECA);
