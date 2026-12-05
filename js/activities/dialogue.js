/* ============================================================
   ACTIVITY 6: ROLEPLAY STUDIO / DIALOGUE (STEP-BY-STEP - SOFT UI)
   ============================================================ */

((ECA) => {
  const DEFAULT_DIALOGUE = {
    title: 'At the Airport Check-in Counter',
    scenario: 'Student A is the airline customer agent; Student B is the passenger checking bags.',
    roles: {
      A: 'Agent (Student A)',
      B: 'Passenger (Student B)'
    },
    turns: [
      {
        speaker: 'A',
        english: 'Good morning! May I see your passport and booking reference, please?',
        spanish: '¡Buenos días! ¿Puedo ver su pasaporte y código de reserva, por favor?'
      },
      {
        speaker: 'B',
        english: 'Good morning! Here you go. I have one checked bag and one carry-on.',
        spanish: '¡Buenos días! Aquí tiene. Tengo una maleta de bodega y un equipaje de mano.'
      },
      {
        speaker: 'A',
        english: 'Thank you. Please place your suitcase on the luggage scale.',
        spanish: 'Gracias. Por favor coloque su maleta en la báscula de equipaje.'
      },
      {
        speaker: 'B',
        english: 'Sure. Is the weight within the 23-kilogram allowance?',
        spanish: 'Seguro. ¿El peso está dentro del límite permitido de 23 kilos?'
      },
      {
        speaker: 'A',
        english: 'Yes, it is 21 kilos, so you are all set! Here is your boarding pass. Gate 14 opens at 10:15.',
        spanish: 'Sí, pesa 21 kilos, ¡así que todo perfecto! Aquí tiene su pase de abordar. La puerta 14 abre a las 10:15.'
      },
      {
        speaker: 'B',
        english: 'Thank you very much. Have a wonderful day!',
        spanish: '¡Muchas gracias! ¡Que tenga un excelente día!'
      }
    ]
  };

  const DialogueModule = {
    id: 'dialogue',
    softUi: true,
    tabIcon: ECA.icon('messages-square', 16),
    tabLabel: 'Roleplay Studio',
    lessonKeys: ['dialogue'],

    data: { ...DEFAULT_DIALOGUE },
    currentTurnIndex: 0,
    showTranslation: false,

    schema: {
      title: 'Cargar Conversación por Turnos (Roleplay)',
      template: `{
  "title": "At the Hotel Reception",
  "scenario": "Student A is the receptionist; Student B is checking in.",
  "roles": { "A": "Receptionist (Student A)", "B": "Guest (Student B)" },
  "turns": [
    { "speaker": "A", "english": "Welcome to Grand Hotel! Do you have a reservation?", "spanish": "¡Bienvenido! ¿Tiene una reserva?" },
    { "speaker": "B", "english": "Yes, I do. My name is Carlos Ruiz.", "spanish": "Sí. Mi nombre es Carlos Ruiz." },
    { "speaker": "A", "english": "Here is your key for room 302. Enjoy your stay!", "spanish": "Aquí está su llave para la habitación 302. ¡Disfrute su estancia!" }
  ]
}`,
      makePrompt: (topic) => `Genera una conversación en inglés para dos estudiantes (Student A y Student B) sobre la situación: "${topic || 'Pedir comida en un restaurante'}".
Debe tener 6 u 8 turnos intercalados.
Responde ÚNICAMENTE con el JSON válido con este formato:
{
  "title": "Título de la situación",
  "scenario": "Descripción del contexto y qué rol tiene cada estudiante",
  "roles": { "A": "Rol del Estudiante A", "B": "Rol del Estudiante B" },
  "turns": [
    { "speaker": "A", "english": "Sentence in English", "spanish": "Traducción en español" },
    { "speaker": "B", "english": "Sentence in English", "spanish": "Traducción en español" }
  ]
}`
    },

    renderHTML() {
      return `
        <div class="activity-header">
          <div class="activity-info">
            <h2>Roleplay Studio</h2>
          </div>
          <div class="activity-toolbar">
            <span class="counter-badge" id="dialogueTurnCounter">Turno 1 / 6</span>
            <button class="tool-btn" id="dialogueToggleTranslation">
              ${ECA.icon('eye', 16)}
              <span>Mostrar Traducción</span>
            </button>
            <button class="tool-btn" id="dialogueRestartBtn" title="Empezar de nuevo">
              ${ECA.icon('refresh-cw', 16)}
              <span>Empezar de nuevo</span>
            </button>
            <button class="tool-btn highlight" id="dialogueLoadBtn">
              ${ECA.icon('folder-up', 16)}
              <span>Cargar Conversación</span>
            </button>
          </div>
        </div>

        <div class="dialogue-workspace">
          <div class="dialogue-scenario-card">
            <div class="scenario-meta">
              <span class="scenario-badge">Escenario</span>
              <h3 id="dialogueTitle">At the Airport Check-in Counter</h3>
            </div>
            <p class="scenario-description" id="dialogueScenario"></p>
            <div class="roles-pills" id="dialogueRoles"></div>
          </div>

          <div class="dialogue-chat-flow" id="dialogueChatFlow"></div>

          <div class="dialogue-controls">
            <button class="btn-dialogue-audio" id="dialogueCurrentAudioBtn">
              ${ECA.icon('volume-2', 18)}
              <span>Escuchar este turno</span>
            </button>
            <button class="btn-check-main btn-next-turn" id="dialogueNextTurnBtn">
              <span>Siguiente Turno</span>
              ${ECA.icon('chevron-right', 18)}
            </button>
          </div>

          <p class="activity-micro-hint">Presiona Siguiente Turno o Espacio para avanzar en la conversación</p>
        </div>
      `;
    },

    init() {
      this.titleEl = document.getElementById('dialogueTitle');
      this.scenarioEl = document.getElementById('dialogueScenario');
      this.rolesEl = document.getElementById('dialogueRoles');
      this.chatFlow = document.getElementById('dialogueChatFlow');
      this.turnCounter = document.getElementById('dialogueTurnCounter');
      this.toggleTransBtn = document.getElementById('dialogueToggleTranslation');

      document.getElementById('dialogueNextTurnBtn').addEventListener('click', () => this.nextTurn());
      document.getElementById('dialogueRestartBtn').addEventListener('click', () => this.restart());
      document.getElementById('dialogueCurrentAudioBtn').addEventListener('click', () => this.speakCurrent());
      document.getElementById('dialogueLoadBtn').addEventListener('click', () => ECA.openModalFor(this.id));

      this.toggleTransBtn.addEventListener('click', () => {
        this.showTranslation = !this.showTranslation;
        this.toggleTransBtn.classList.toggle('is-on', this.showTranslation);
        this.toggleTransBtn.innerHTML = this.showTranslation
          ? `${ECA.icon('eye-off', 16)}<span>Ocultar Traducción</span>`
          : `${ECA.icon('eye', 16)}<span>Mostrar Traducción</span>`;
        this.render();
      });

      this.setup();
    },

    setup() {
      this.currentTurnIndex = 0;
      this.titleEl.textContent = this.data.title || 'Conversación en Inglés';
      this.scenarioEl.textContent = this.data.scenario || '';

      this.rolesEl.innerHTML = '';
      if (this.data.roles) {
        const roleA = document.createElement('span');
        roleA.className = 'role-pill role-a';
        roleA.textContent = `A: ${this.data.roles.A || 'Speaker A'}`;
        const roleB = document.createElement('span');
        roleB.className = 'role-pill role-b';
        roleB.textContent = `B: ${this.data.roles.B || 'Speaker B'}`;
        this.rolesEl.appendChild(roleA);
        this.rolesEl.appendChild(roleB);
      }

      this.render();
    },

    render() {
      const turns = this.data.turns || [];
      this.turnCounter.textContent = `Turno ${Math.min(this.currentTurnIndex + 1, turns.length)} / ${turns.length}`;
      this.chatFlow.innerHTML = '';

      for (let i = 0; i <= this.currentTurnIndex && i < turns.length; i++) {
        const turn = turns[i];
        const isSpeakerA = turn.speaker === 'A';
        const isActive = i === this.currentTurnIndex;

        const bubble = document.createElement('div');
        bubble.className = `chat-turn-bubble ${isSpeakerA ? 'speaker-a' : 'speaker-b'} ${isActive ? 'active-turn' : 'past-turn'}`;

        const roleName = this.data.roles ? (isSpeakerA ? this.data.roles.A : this.data.roles.B) : `Speaker ${turn.speaker}`;

        bubble.innerHTML = `
          <span class="turn-author-badge">${roleName}</span>
          <div class="turn-bubble-body">
            <div class="turn-english">${turn.english}</div>
            ${this.showTranslation && turn.spanish ? `<div class="turn-spanish">${turn.spanish}</div>` : ''}
          </div>
        `;

        this.chatFlow.appendChild(bubble);
      }

      this.chatFlow.scrollTop = this.chatFlow.scrollHeight;
    },

    nextTurn() {
      const turns = this.data.turns || [];
      if (this.currentTurnIndex < turns.length - 1) {
        this.currentTurnIndex++;
        this.render();
        this.speakCurrent();
      } else {
        ECA.showToast('¡Has llegado al final de la conversación!');
      }
    },

    speakCurrent() {
      const turns = this.data.turns || [];
      const turn = turns[this.currentTurnIndex];
      if (turn && turn.english) {
        ECA.speak(turn.english);
      }
    },

    restart() {
      this.currentTurnIndex = 0;
      this.render();
      this.speakCurrent();
    },

    loadData(newData) {
      if (newData && Array.isArray(newData.turns)) {
        this.data = newData;
        this.setup();
        ECA.showToast('Se cargó la conversación con éxito.');
      }
    },

    onKeyDown(e) {
      if (e.code === 'Space') {
        e.preventDefault();
        this.nextTurn();
      }
    }
  };

  ECA.registerActivity(DialogueModule);
})(window.ECA);
