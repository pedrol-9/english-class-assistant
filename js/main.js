/* ============================================================
   ENGLISH CLASS ASSISTANT - APPLICATION BOOTSTRAP
   Mounts registered activities, modals, global actions & shortcuts
   ============================================================ */

((ECA) => {
  const FULL_LESSON_SCHEMA = {
    title: 'Cargar Clase Completa (Paquete con todas las actividades)',
    template: `{
  "lesson_title": "Class 1: Daily Life and Travel",
  "flashcards": [ { "word": "Astonished", "category": "Adjective", "meaning": "Asombrado", "example": "She was astonished." } ],
  "memorama": [ { "pair_a": "Piece of cake", "pair_b": "Muy fácil" } ],
  "unscramble": [ { "sentence": "I have lived here for five years.", "hint": "Present Perfect", "translation": "He vivido aquí durante cinco años." } ],
  "fill_blanks": [ { "title": "Some vs Any", "sentence": "Are there [any] eggs?", "translation": "No sabes si quedan huevos." } ],
  "columns": [ { "left": "Turn on", "right": "Encender" } ],
  "sort_it": {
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
  },
  "dialogue": {
    "title": "At the Café",
    "scenario": "Ordering coffee",
    "roles": { "A": "Barista", "B": "Customer" },
    "turns": [ { "speaker": "A", "english": "What can I get you?", "spanish": "¿Qué le sirvo?" } ]
  },
  "translate_lab": [
    {
      "verb": "BE",
      "spanish": "El pollo estuvo muy desabrido sin especias.",
      "answers": [ "The chicken was too plain without spices." ],
      "hint": "be (was/were) + plain"
    }
  ]
}`,
    makePrompt: (topic) => `Genera un paquete de clase completo en JSON para una clase de inglés de 45 minutos sobre: "${topic || 'Viajes y Aeropuertos'}".
Debe incluir las actividades: flashcards, memorama, unscramble, fill_blanks, columns, sort_it, dialogue y translate_lab.
Responde ÚNICAMENTE con el JSON válido.`
  };

  const activities = ECA.getActivities();
  const tabsNav = document.getElementById('activityTabs');
  const mainContent = document.getElementById('mainContent');

  // --- MOUNT TABS & ACTIVITY SECTIONS ---
  if (activities.length > 0) {
    ECA.setCurrentTab(activities[0].id);
    document.body.classList.toggle('soft-ui-pilot', Boolean(activities[0].softUi));
    document.body.classList.toggle('sort-viewport-layout', activities[0].id === 'sortit');
  }

  activities.forEach((act, idx) => {
    const isFirst = idx === 0;

    const tabBtn = document.createElement('button');
    tabBtn.className = `tab-btn${isFirst ? ' active' : ''}`;
    tabBtn.dataset.tab = act.id;
    tabBtn.title = act.tabLabel || act.id;
    tabBtn.innerHTML = `
      <span class="tab-icon">${act.tabIcon || '📘'}</span>
      <span class="tab-label">${act.tabLabel || act.id}</span>
    `;
    tabBtn.addEventListener('click', () => switchTab(act.id));
    tabsNav.appendChild(tabBtn);

    const section = document.createElement('section');
    section.id = `tab-${act.id}`;
    section.className = `tab-content${isFirst ? ' active' : ''}`;
    section.innerHTML = act.renderHTML();
    mainContent.appendChild(section);
  });

  activities.forEach(act => {
    const section = document.getElementById(`tab-${act.id}`);
    act.init(section);
  });

  function switchTab(tabId) {
    ECA.setCurrentTab(tabId);
    const activeAct = ECA.getActivity(tabId);
    document.body.classList.toggle('soft-ui-pilot', Boolean(activeAct && activeAct.softUi));
    document.body.classList.toggle('sort-viewport-layout', tabId === 'sortit');

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    document.querySelectorAll('.tab-content').forEach(section => {
      section.classList.toggle('active', section.id === `tab-${tabId}`);
    });

    if (activeAct && typeof activeAct.onShow === 'function') {
      activeAct.onShow();
    }
  }

  // --- LOADER MODAL CONTROLLER ---
  let activeModalTarget = null;
  let loadedFileContent = '';
  let dragEnterCount = 0;
  const modal = document.getElementById('loaderModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalFileInput = document.getElementById('modalFileInput');
  const fileDropZone = document.getElementById('fileDropZone');
  const fileDropIcon = document.getElementById('fileDropIcon');
  const fileDropTitle = document.getElementById('fileDropTitle');
  const fileDropHint = document.getElementById('fileDropHint');
  const modalApplyBtn = document.getElementById('modalApplyBtn');
  const modalTemplatePreview = document.getElementById('modalTemplatePreview');
  const modalPromptPreview = document.getElementById('modalPromptPreview');
  const promptTopicInput = document.getElementById('promptTopicInput');
  const modalModeBar = document.getElementById('modalModeBar');
  const modalModeLabel = document.getElementById('modalModeLabel');
  const modalModeSwitch = document.getElementById('modalModeSwitch');

  function getSchemaForTarget(target) {
    if (target === 'full_lesson') return FULL_LESSON_SCHEMA;
    const act = ECA.getActivity(target);
    if (!act) return FULL_LESSON_SCHEMA;
    if (typeof act.getSchema === 'function') return act.getSchema();
    return act.schema || FULL_LESSON_SCHEMA;
  }

  function refreshModalSchemaContent(target) {
    const config = getSchemaForTarget(target);
    modalTitle.textContent = config.title;
    modalTemplatePreview.textContent = config.template;
    modalPromptPreview.textContent = config.makePrompt(promptTopicInput.value);
  }

  function renderModalModeSelector(target) {
    const act = target !== 'full_lesson' ? ECA.getActivity(target) : null;
    if (!act || typeof act.getModalModeConfig !== 'function') {
      modalModeBar.style.display = 'none';
      modalModeSwitch.innerHTML = '';
      return;
    }

    const modeCfg = act.getModalModeConfig();
    modalModeLabel.textContent = modeCfg.label || 'Modo';
    modalModeSwitch.innerHTML = '';

    modeCfg.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mode-switch-btn${opt.id === modeCfg.activeMode ? ' active' : ''}`;
      btn.innerHTML = `${opt.icon ? ECA.icon(opt.icon, 14) : ''}<span>${opt.label}</span>`;
      btn.addEventListener('click', () => {
        modeCfg.onChange(opt.id);
        modalModeSwitch.querySelectorAll('.mode-switch-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        refreshModalSchemaContent(target);
      });
      modalModeSwitch.appendChild(btn);
    });

    modalModeBar.style.display = 'flex';
  }

  function openModalFor(target) {
    activeModalTarget = target;
    resetFileDropZone();
    promptTopicInput.value = '';

    renderModalModeSelector(target);
    refreshModalSchemaContent(target);

    promptTopicInput.oninput = () => {
      refreshModalSchemaContent(target);
    };

    switchModalTab('input');
    modal.style.display = 'flex';
  }

  ECA.openModalFor = openModalFor;

  function closeModal() {
    modal.style.display = 'none';
  }

  function resetFileDropZone() {
    loadedFileContent = '';
    dragEnterCount = 0;
    modalFileInput.value = '';
    modalApplyBtn.disabled = true;
    fileDropZone.classList.remove('drag-over', 'has-file');
    fileDropIcon.innerHTML = ECA.icon('folder-up', 42);
    fileDropTitle.textContent = 'Arrastra un archivo .json o .txt aquí, o haz clic para buscar';
    fileDropHint.textContent = 'Formatos admitidos: .json, .txt';
  }

  resetFileDropZone();

  function switchModalTab(tabId) {
    document.querySelectorAll('.modal-tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.modaltab === tabId);
    });
    document.querySelectorAll('.modal-pane').forEach(p => {
      p.classList.toggle('active', p.id === `pane-${tabId}`);
    });
  }

  fileDropZone.addEventListener('click', (e) => {
    if (e.target !== modalFileInput) modalFileInput.click();
  });
  fileDropZone.addEventListener('keydown', (e) => {
    if (e.target === fileDropZone && ['Enter', ' '].includes(e.key)) {
      e.preventDefault();
      modalFileInput.click();
    }
  });
  fileDropZone.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dragEnterCount++;
    fileDropZone.classList.add('drag-over');
  });
  fileDropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    fileDropZone.classList.add('drag-over');
  });
  fileDropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dragEnterCount = Math.max(0, dragEnterCount - 1);
    if (dragEnterCount === 0) fileDropZone.classList.remove('drag-over');
  });
  fileDropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dragEnterCount = 0;
    fileDropZone.classList.remove('drag-over');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      readFile(e.dataTransfer.files[0]);
    }
  });

  modalFileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      readFile(e.target.files[0]);
    }
    e.target.value = '';
  });

  function readFile(file) {
    if (!/\.(json|txt)$/i.test(file.name)) {
      loadedFileContent = '';
      modalApplyBtn.disabled = true;
      fileDropZone.classList.remove('has-file');
      fileDropIcon.innerHTML = ECA.icon('folder-up', 42);
      fileDropTitle.textContent = 'Formato de archivo no admitido.';
      fileDropHint.textContent = 'Selecciona un archivo .json o .txt.';
      ECA.showToast('Selecciona un archivo .json o .txt.');
      return;
    }

    loadedFileContent = '';
    modalApplyBtn.disabled = true;
    fileDropZone.classList.remove('has-file');
    fileDropIcon.innerHTML = ECA.icon('folder-up', 42);
    fileDropTitle.textContent = `Leyendo ${file.name}...`;
    fileDropHint.textContent = 'Espera un momento.';

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string' || !reader.result.trim()) {
        fileDropTitle.textContent = 'El archivo está vacío o no se pudo leer.';
        fileDropHint.textContent = 'Selecciona otro archivo .json o .txt.';
        ECA.showToast('El archivo está vacío o no contiene texto legible.');
        return;
      }

      loadedFileContent = reader.result;
      modalApplyBtn.disabled = false;
      fileDropZone.classList.add('has-file');
      fileDropIcon.innerHTML = ECA.icon('check', 42);
      fileDropTitle.textContent = file.name;
      fileDropHint.textContent = 'Archivo listo. Pulsa "Aplicar al ejercicio" para continuar.';
      ECA.showToast(`Archivo "${file.name}" listo para cargar.`);
    };
    reader.onerror = () => {
      fileDropTitle.textContent = 'No se pudo leer el archivo.';
      fileDropHint.textContent = 'Intenta seleccionarlo de nuevo.';
      ECA.showToast(`No se pudo leer el archivo "${file.name}".`);
    };
    reader.readAsText(file);
  }

  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  document.getElementById('modalCancelBtn').addEventListener('click', closeModal);

  document.querySelectorAll('.modal-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchModalTab(btn.dataset.modaltab));
  });

  document.getElementById('btnCopyTemplate').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(modalTemplatePreview.textContent);
      ECA.showToast('Formato JSON copiado.');
    } catch {
      ECA.showToast('No se pudo copiar. Revisa los permisos del portapapeles del navegador.');
    }
  });

  document.getElementById('btnCopyPrompt').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(modalPromptPreview.textContent);
      ECA.showToast('Prompt copiado.');
    } catch {
      ECA.showToast('No se pudo copiar. Revisa los permisos del portapapeles del navegador.');
    }
  });

  modalApplyBtn.addEventListener('click', () => {
    const rawContent = loadedFileContent.trim();
    if (!rawContent) {
      ECA.showToast('Selecciona o arrastra un archivo antes de continuar.');
      return;
    }

    try {
      let parsed = null;
      const targetAct = ECA.getActivity(activeModalTarget);

      if (rawContent.startsWith('{') || rawContent.startsWith('[')) {
        parsed = JSON.parse(rawContent);
      } else if (targetAct && typeof targetAct.parseCustomInput === 'function') {
        parsed = targetAct.parseCustomInput(rawContent);
      } else {
        throw new Error('El formato no parece ser JSON válido ni líneas de texto.');
      }

      applyLoadedData(activeModalTarget, parsed);
      closeModal();
    } catch (err) {
      alert('Error al procesar el archivo o texto:\n' + err.message + '\n\nRevisa que el JSON no tenga comas sobrantes.');
    }
  });

  function applyLoadedData(target, data) {
    if (target === 'full_lesson') {
      activities.forEach(act => {
        const keys = act.lessonKeys || [act.id];
        const matchedKey = keys.find(k => data[k] !== undefined);
        if (matchedKey) {
          act.loadData(data[matchedKey], 'full_lesson');
        }
      });
      ECA.showToast(`¡Clase completa cargada! (${data.lesson_title || 'Plan de clase'})`);
      return;
    }

    const act = ECA.getActivity(target);
    if (act && typeof act.loadData === 'function') {
      act.loadData(data, 'modal');
    }
  }

  // --- GLOBAL BAR ACTIONS ---
  const sidebar = document.getElementById('appSidebar');
  const btnToggleSidebar = document.getElementById('btnToggleSidebar');
  let sidebarCollapsed = localStorage.getItem('eca_sidebar_collapsed') === 'true';

  function updateSidebarUI() {
    if (!sidebar || !btnToggleSidebar) return;
    sidebar.classList.toggle('collapsed', sidebarCollapsed);
    btnToggleSidebar.innerHTML = ECA.icon(sidebarCollapsed ? 'panel-left-open' : 'panel-left-close', 18);
    btnToggleSidebar.title = sidebarCollapsed ? 'Mostrar menú de actividades' : 'Contraer menú de actividades';
  }
  updateSidebarUI();

  if (btnToggleSidebar) {
    btnToggleSidebar.addEventListener('click', () => {
      sidebarCollapsed = !sidebarCollapsed;
      localStorage.setItem('eca_sidebar_collapsed', String(sidebarCollapsed));
      updateSidebarUI();
      setTimeout(() => {
        const activeAct = ECA.getActivity(ECA.getCurrentTab());
        if (activeAct && typeof activeAct.onShow === 'function') {
          activeAct.onShow();
        }
      }, 260);
    });
  }

  const brandIcon = document.getElementById('brandIcon');
  if (brandIcon) brandIcon.innerHTML = ECA.icon('graduation-cap', 22);

  const loadLessonIcon = document.getElementById('btnLoadLessonIcon');
  if (loadLessonIcon) loadLessonIcon.innerHTML = ECA.icon('package', 16);

  document.getElementById('btnLoadLesson').addEventListener('click', () => {
    openModalFor('full_lesson');
  });

  const btnToggleSound = document.getElementById('btnToggleSound');
  function updateSoundButtonUI() {
    const enabled = ECA.isSoundEnabled();
    btnToggleSound.innerHTML = ECA.icon(enabled ? 'bell' : 'bell-off', 18);
    btnToggleSound.classList.toggle('muted', !enabled);
    btnToggleSound.title = enabled
      ? 'Efectos de sonido activados (clic para silenciar)'
      : 'Efectos de sonido silenciados (clic para activar)';
  }
  updateSoundButtonUI();
  btnToggleSound.addEventListener('click', () => {
    const nextState = !ECA.isSoundEnabled();
    ECA.setSoundEnabled(nextState);
    updateSoundButtonUI();
    if (nextState) {
      ECA.playSound('success');
      ECA.showToast('Efectos de sonido activados.');
    } else {
      ECA.showToast('Efectos de sonido silenciados.');
    }
  });

  const helpModal = document.getElementById('helpModal');
  const btnHelp = document.getElementById('btnHelp');
  btnHelp.innerHTML = ECA.icon('keyboard', 18);
  btnHelp.addEventListener('click', () => {
    helpModal.style.display = 'flex';
  });
  document.getElementById('helpCloseBtn').addEventListener('click', () => {
    helpModal.style.display = 'none';
  });

  const btnFullscreen = document.getElementById('btnFullscreen');
  function updateFullscreenButtonUI() {
    btnFullscreen.innerHTML = ECA.icon(document.fullscreenElement ? 'minimize-2' : 'maximize-2', 18);
  }
  updateFullscreenButtonUI();
  document.addEventListener('fullscreenchange', updateFullscreenButtonUI);
  btnFullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  // --- GLOBAL KEYBOARD SHORTCUTS ---
  window.addEventListener('keydown', (e) => {
    if (['TEXTAREA', 'INPUT'].includes(document.activeElement.tagName)) {
      return;
    }

    if (e.key === 'Escape') {
      closeModal();
      helpModal.style.display = 'none';
      return;
    }

    const activeAct = ECA.getActivity(ECA.getCurrentTab());
    if (activeAct && typeof activeAct.onKeyDown === 'function') {
      activeAct.onKeyDown(e);
    }
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
    if (e.target === helpModal) helpModal.style.display = 'none';
  });
})(window.ECA);
