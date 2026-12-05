/* ============================================================
   ENGLISH CLASS ASSISTANT - CORE SHARED SERVICES
   Works 100% offline via classic scripts (compatible with file://)
   ============================================================ */

(() => {
  const activities = {};
  const activityOrder = [];

  let currentTab = 'flashcards';
  let soundEnabled = localStorage.getItem('eca_sound_enabled') !== 'false';
  let audioCtx = null;
  let toastTimer = null;

  // --- WEB AUDIO API SOUND EFFECTS ---
  function getAudioContext() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) audioCtx = new AudioCtx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(ctx, freq, startOffset, duration, type = 'sine', peakGain = 0.16) {
    const start = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peakGain, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function playSound(kind) {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    if (kind === 'success') {
      playTone(ctx, 523.25, 0, 0.14, 'sine', 0.16);
      playTone(ctx, 659.25, 0.09, 0.22, 'sine', 0.18);
    } else if (kind === 'error') {
      playTone(ctx, 196.0, 0, 0.14, 'triangle', 0.15);
      playTone(ctx, 146.83, 0.11, 0.22, 'triangle', 0.15);
    } else if (kind === 'complete') {
      playTone(ctx, 523.25, 0, 0.13, 'sine', 0.15);
      playTone(ctx, 659.25, 0.09, 0.13, 'sine', 0.15);
      playTone(ctx, 783.99, 0.18, 0.14, 'sine', 0.16);
      playTone(ctx, 1046.5, 0.27, 0.34, 'sine', 0.18);
    }
  }

  // --- SPEECH SYNTHESIS ---
  function speak(text, lang = 'en-US') {
    if (!('speechSynthesis' in window)) {
      showToast('La síntesis de voz no está soportada en este navegador.');
      return;
    }
    window.speechSynthesis.cancel();
    const cleanText = String(text || '').replace(/\[|\]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = lang;
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  }

  // --- TOAST NOTIFICATIONS ---
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.style.display = 'block';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.style.display = 'none';
    }, 3200);
  }

  // --- ACTIVITY REGISTRY ---
  function registerActivity(definition) {
    if (!definition || !definition.id) return;
    if (!activities[definition.id]) {
      activityOrder.push(definition.id);
    }
    activities[definition.id] = definition;
  }

  function getActivity(id) {
    return activities[id] || null;
  }

  function getActivities() {
    return activityOrder.map(id => activities[id]);
  }

  window.ECA = {
    registerActivity,
    getActivity,
    getActivities,
    speak,
    playSound,
    showToast,
    isSoundEnabled: () => soundEnabled,
    setSoundEnabled: (enabled) => {
      soundEnabled = Boolean(enabled);
      localStorage.setItem('eca_sound_enabled', String(soundEnabled));
    },
    getCurrentTab: () => currentTab,
    setCurrentTab: (tabId) => {
      currentTab = tabId;
    },
    openModalFor: () => {}
  };
})();
