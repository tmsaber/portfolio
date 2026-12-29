/**
 * 3D AI Portfolio Assistant Controller
 * Integrates the Three.js Cyber-Buddy robot companion, non-modal top-layer <dialog popover="manual">,
 * grounded trilingual RAG/action brain, Web Speech API (optional voice/mic), and portfolio navigation.
 */

import { askAssistant, getContextSuggestions, getUiText } from './assistant-brain.js';

let robotModulePromise = null;
function loadRobotModule() {
  if (!robotModulePromise) {
    robotModulePromise = import('./robot-3d.js');
  }
  return robotModulePromise;
}

if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
}

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
}

async function closeTopLayerPopover(element) {
  if (!supportsTopLayerExit()) {
    element.setAttribute('data-closing', '');
    const animations = element.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400))
      ]);
    }
    if (!element.hasAttribute('data-closing')) return;
    element.removeAttribute('data-closing');
  }
  if (typeof element.hidePopover === 'function') {
    element.hidePopover();
  } else {
    element.classList.remove(':popover-open');
  }
}

function appendFormattedText(container, rawText) {
  const parts = String(rawText).split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith('**') && part.endsWith('**')) {
      const strong = document.createElement('strong');
      strong.textContent = part.slice(2, -2);
      container.appendChild(strong);
    } else if (part.startsWith('`') && part.endsWith('`')) {
      const code = document.createElement('code');
      code.textContent = part.slice(1, -1);
      container.appendChild(code);
    } else {
      container.appendChild(document.createTextNode(part));
    }
  }
}

function buildFallbackSvg() {
  return `<svg class="ai-robot-fallback" viewBox="0 0 120 140" aria-hidden="true">
    <defs>
      <linearGradient id="rbHood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#58D2F7"/>
        <stop offset="100%" stop-color="#2A62AE"/>
      </linearGradient>
    </defs>
    <circle cx="60" cy="48" r="36" fill="url(#rbHood)"/>
    <circle cx="60" cy="48" r="24" fill="#1E3052" stroke="#4BC8F2" stroke-width="5"/>
    <circle cx="50" cy="48" r="5" fill="#7DF5FF"/>
    <circle cx="70" cy="48" r="5" fill="#7DF5FF"/>
    <rect x="38" y="80" width="44" height="34" rx="14" fill="url(#rbHood)"/>
    <rect x="54" y="88" width="12" height="14" rx="3" fill="#171E2B"/>
    <rect x="56" y="90" width="8" height="2.5" fill="#7DF5FF"/>
    <rect x="56" y="95" width="8" height="2.5" fill="#7DF5FF"/>
    <rect x="56" y="100" width="8" height="2.5" fill="#7DF5FF"/>
  </svg>`;
}

function bootAssistant() {
  if (document.getElementById('ai-companion-dock')) return;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = false;
  let voiceEnabled = false;
  let isOpen = false;
  let isBusy = false;
  let hasGreeted = false;
  let conversationHistory = [];
  let lastOpener = null;

  const getLang = () => {
    const l = document.documentElement.lang;
    return l === 'fr' || l === 'ar' ? l : 'en';
  };
  const isLightTheme = () => document.documentElement.classList.contains('light');
  const getCurrentSlug = () => (location.hash.startsWith('#/project/') ? location.hash.slice('#/project/'.length) : '');

  // ========================
  // Inject Companion Dock & Studio Dialog
  // ========================
  const dock = document.createElement('aside');
  dock.id = 'ai-companion-dock';
  dock.className = 'ai-dock';
  dock.setAttribute('aria-label', 'AI Assistant Companion');
  dock.setAttribute('data-panel-open', 'false');
  dock.innerHTML = `
    <div class="ai-dock-stage" id="ai-dock-stage">
      <canvas class="ai-dock-canvas" id="ai-dock-canvas" aria-hidden="true"></canvas>
    </div>
    <div class="ai-dock-controls">
      <button type="button" class="ai-dock-motion-btn" id="ai-dock-motion-btn" aria-label="Pause 3D motion" title="Pause 3D motion">
        <svg id="ai-motion-pause-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
        <svg id="ai-motion-play-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" hidden><polygon points="7,5 19,12 7,19"/></svg>
      </button>
      <button type="button" class="ai-dock-pill" id="ai-dock-open-btn" aria-expanded="false" aria-controls="ai-assistant-panel">
        <span class="ai-dock-dot" aria-hidden="true"></span>
        <span id="ai-dock-label">Ask Cyber AI</span>
      </button>
    </div>
  `;

  const panel = document.createElement('dialog');
  panel.id = 'ai-assistant-panel';
  panel.setAttribute('popover', 'manual');
  panel.setAttribute('aria-labelledby', 'ai-assistant-title');
  panel.innerHTML = `
    <header class="ai-panel-header">
      <div class="ai-panel-brand">
        <div class="ai-panel-avatar" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="16" height="12" rx="4"/><circle cx="9" cy="12" r="1.5" fill="currentColor"/><circle cx="15" cy="12" r="1.5" fill="currentColor"/><path d="M12 2v4"/><path d="M2 11v2"/><path d="M22 11v2"/></svg>
        </div>
        <div class="ai-panel-titles">
          <h2 class="ai-panel-title" id="ai-assistant-title">Saber AI · 3D Assistant</h2>
          <div class="ai-panel-status">
            <span class="ai-dock-dot" aria-hidden="true"></span>
            <span id="ai-panel-status-text">Online</span>
          </div>
        </div>
      </div>
      <div class="ai-panel-actions">
        <button type="button" class="ai-icon-btn" id="ai-voice-btn" aria-pressed="false" title="Toggle voice">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
        </button>
        <button type="button" class="ai-icon-btn" id="ai-clear-btn" title="Clear chat">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
        </button>
        <button type="button" class="ai-icon-btn" id="ai-close-btn" aria-label="Close assistant">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </header>

    <div class="ai-stage-box" id="ai-stage-box">
      <canvas class="ai-stage-canvas" id="ai-stage-canvas" aria-hidden="true"></canvas>
      <div class="ai-stage-hint" id="ai-stage-hint">Drag robot to rotate 360° · Double-click to reset</div>
      <div class="ai-pose-bar" role="group" aria-label="Robot gestures">
        <button type="button" class="ai-pose-btn" data-pose="wave">Wave</button>
        <button type="button" class="ai-pose-btn" data-pose="speaking">Explain</button>
        <button type="button" class="ai-pose-btn" data-pose="scan">Scan</button>
        <button type="button" class="ai-pose-btn" data-pose="happy">Celebrate</button>
        <button type="button" class="ai-pose-btn" data-pose="reset">Reset 3D</button>
      </div>
    </div>

    <div class="ai-messages" id="ai-messages" aria-live="polite"></div>
    <div class="ai-suggestions" id="ai-suggestions"></div>

    <form class="ai-input-form" id="ai-input-form">
      <textarea class="ai-input" id="ai-input" rows="1" autocomplete="off"></textarea>
      <button type="button" class="ai-icon-btn ai-mic-btn" id="ai-mic-btn" hidden aria-label="Speak your question">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
      </button>
      <button type="submit" class="ai-send-btn" id="ai-send-btn">Send</button>
    </form>
  `;

  document.body.appendChild(dock);
  document.body.appendChild(panel);

  // Elements
  const dockCanvas = document.getElementById('ai-dock-canvas');
  const stageCanvas = document.getElementById('ai-stage-canvas');
  const dockOpenBtn = document.getElementById('ai-dock-open-btn');
  const dockLabel = document.getElementById('ai-dock-label');
  const motionBtn = document.getElementById('ai-dock-motion-btn');
  const pauseIcon = document.getElementById('ai-motion-pause-icon');
  const playIcon = document.getElementById('ai-motion-play-icon');

  const closeBtn = document.getElementById('ai-close-btn');
  const voiceBtn = document.getElementById('ai-voice-btn');
  const clearBtn = document.getElementById('ai-clear-btn');
  const messagesEl = document.getElementById('ai-messages');
  const suggestionsEl = document.getElementById('ai-suggestions');
  const inputForm = document.getElementById('ai-input-form');
  const inputEl = document.getElementById('ai-input');
  const sendBtn = document.getElementById('ai-send-btn');
  const micBtn = document.getElementById('ai-mic-btn');
  const statusText = document.getElementById('ai-panel-status-text');

  let dockStage = null;
  let panelStage = null;
  let dockBootStarted = false;
  let panelBootStarted = false;

  const showDockFallback = () => {
    const host = document.getElementById('ai-dock-stage');
    if (!host || host.querySelector('.ai-robot-fallback')) return;
    host.innerHTML = buildFallbackSvg();
    host.addEventListener('click', () => openPanel(dockOpenBtn));
  };

  const showPanelFallback = () => {
    const c = document.getElementById('ai-stage-canvas');
    if (!c) return;
    const wrap = document.createElement('div');
    wrap.style.cssText = 'height:100%;display:grid;place-items:center;';
    wrap.innerHTML = buildFallbackSvg();
    c.replaceWith(wrap);
  };

  async function ensureDockStage() {
    if (dockBootStarted) return dockStage;
    dockBootStarted = true;
    try {
      const { RobotStage } = await loadRobotModule();
      dockStage = new RobotStage(dockCanvas, {
        compact: true,
        reducedMotion: motionQuery.matches,
        onInteract: () => openPanel(dockOpenBtn),
        onLoadError: showDockFallback
      });
      if (!dockStage.webglReady) {
        showDockFallback();
      } else {
        dockStage.setTheme(isLightTheme());
        dockStage.setPaused(userPaused);
        dockStage.setVisible(!isOpen);
        setTimeout(() => {
          if (!motionQuery.matches && !userPaused && !isOpen) {
            dockStage?.setState('wave', 2200);
          }
        }, 650);
      }
    } catch {
      showDockFallback();
    }
    return dockStage;
  }

  async function ensurePanelStage() {
    if (panelBootStarted) return panelStage;
    panelBootStarted = true;
    try {
      const { RobotStage } = await loadRobotModule();
      panelStage = new RobotStage(stageCanvas, {
        compact: false,
        reducedMotion: motionQuery.matches,
        onInteract: () => panelStage?.setState('happy', 1400),
        onLoadError: showPanelFallback
      });
      if (!panelStage.webglReady) {
        showPanelFallback();
      } else {
        panelStage.setTheme(isLightTheme());
        panelStage.setPaused(userPaused);
        panelStage.setVisible(isOpen);
      }
    } catch {
      showPanelFallback();
    }
    return panelStage;
  }

  const scheduleDockBoot = () => {
    const start = () => {
      if (!dockBootStarted) ensureDockStage();
    };
    const onFirstInteraction = () => {
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('scroll', onFirstInteraction);
      window.removeEventListener('keydown', onFirstInteraction);
      start();
    };
    window.addEventListener('pointerdown', onFirstInteraction, { passive: true, once: true });
    window.addEventListener('scroll', onFirstInteraction, { passive: true, once: true });
    window.addEventListener('keydown', onFirstInteraction, { passive: true, once: true });
    setTimeout(start, 2600);
  };

  if (document.readyState === 'complete') {
    scheduleDockBoot();
  } else {
    window.addEventListener('load', scheduleDockBoot, { once: true });
  }
  dock.addEventListener('pointerenter', () => ensureDockStage(), { once: true });

  function syncTheme() {
    const light = isLightTheme();
    dockStage?.setTheme(light);
    panelStage?.setTheme(light);
  }

  function syncStrings() {
    const lang = getLang();
    const ui = getUiText(lang);

    dockLabel.textContent = ui.dockBadge;
    dock.setAttribute('aria-label', ui.dockAria);
    dockOpenBtn.setAttribute('aria-label', ui.dockAria);
    document.getElementById('ai-assistant-title').textContent = ui.title;
    if (!isBusy) statusText.textContent = ui.statusReady;
    document.getElementById('ai-stage-hint').textContent = ui.dragHint;
    inputEl.placeholder = ui.placeholder;
    sendBtn.textContent = ui.send;
    micBtn.setAttribute('aria-label', ui.micAria);
    closeBtn.setAttribute('aria-label', ui.closeAria);
    clearBtn.setAttribute('title', ui.clearChat);
    voiceBtn.setAttribute('title', voiceEnabled ? ui.voiceOn : ui.voiceOff);

    const motionLabel = userPaused ? ui.motionResume : ui.motionPause;
    motionBtn.setAttribute('aria-label', motionLabel);
    motionBtn.setAttribute('title', motionLabel);

    const poseMap = {
      wave: ui.poseWave,
      speaking: ui.poseExplain,
      scan: ui.poseScan,
      happy: ui.poseCelebrate,
      reset: ui.poseReset
    };
    panel.querySelectorAll('.ai-pose-btn[data-pose]').forEach((btn) => {
      if (poseMap[btn.dataset.pose]) btn.textContent = poseMap[btn.dataset.pose];
    });

    document.querySelectorAll('[data-open-ai-label]').forEach((el) => {
      el.textContent = ui.heroBtn;
    });

    renderSuggestions();
  }

  function renderSuggestions() {
    const list = getContextSuggestions(getLang(), getCurrentSlug());
    suggestionsEl.innerHTML = '';
    for (const text of list) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ai-suggest-btn';
      btn.textContent = text;
      btn.addEventListener('click', () => handleSubmitQuery(text));
      suggestionsEl.appendChild(btn);
    }
  }

  function speakText(text) {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const clean = text.replace(/\*\*|`/g, '');
      const utter = new SpeechSynthesisUtterance(clean);
      const lang = getLang();
      utter.lang = lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar-DZ' : 'en-US';
      utter.rate = 1.04;
      utter.pitch = 1.12;
      utter.onstart = () => panelStage?.setState('speaking');
      utter.onend = () => panelStage?.setState('idle');
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  function runPortfolioAction(action) {
    if (!action) return;
    const type = action.type;
    const target = action.target || action.value || '';

    if (type === 'open_project' || type === 'project') {
      location.hash = '#/project/' + target;
      panelStage?.setState('happy', 1400);
    } else if (type === 'navigate_section' || type === 'scroll') {
      if (location.hash.startsWith('#/project/')) {
        location.hash = '#' + target;
      } else {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      panelStage?.setState('happy', 1200);
    } else if (type === 'filter_projects' || type === 'filter') {
      if (location.hash.startsWith('#/project/')) {
        location.hash = '#projects';
      }
      setTimeout(() => {
        const filterBtn = document.querySelector(`.filter-btn[data-filter="${target}"]`);
        if (filterBtn) filterBtn.click();
        const projSec = document.getElementById('projects');
        if (projSec) projSec.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      panelStage?.setState('happy', 1200);
    } else if (type === 'copy_email' || type === 'copyEmail') {
      const copyBtn = document.querySelector('[data-copy-email]');
      if (copyBtn) copyBtn.click();
      panelStage?.setState('happy', 1200);
    } else if (type === 'open_cv' || type === 'cv') {
      const cvLink = document.querySelector('[data-link="cv"]');
      if (cvLink) cvLink.click();
      panelStage?.setState('happy', 1200);
    } else if (type === 'open_contact') {
      if (location.hash.startsWith('#/project/')) {
        location.hash = '#contact';
      } else {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      panelStage?.setState('happy', 1200);
    } else if (type === 'set_theme' || type === 'theme') {
      const isLight = document.documentElement.classList.contains('light');
      if ((target === 'light' && !isLight) || (target === 'dark' && isLight)) {
        const themeBtn = document.querySelector('[data-theme-btn]');
        if (themeBtn) themeBtn.click();
      }
      panelStage?.setState('happy', 1200);
    }
  }

  function addMessage(role, text, actions = [], animate = false) {
    const wrap = document.createElement('div');
    wrap.className = `ai-msg ${role === 'user' ? 'ai-msg-user' : 'ai-msg-bot'}`;

    const bubble = document.createElement('div');
    bubble.className = 'ai-bubble';
    bubble.setAttribute('dir', 'auto');
    wrap.appendChild(bubble);
    messagesEl.appendChild(wrap);

    const finalize = () => {
      bubble.innerHTML = '';
      appendFormattedText(bubble, text);
      if (actions && actions.length > 0) {
        const actRow = document.createElement('div');
        actRow.className = 'ai-msg-actions';
        for (const act of actions) {
          if (act.autoRun) {
            runPortfolioAction(act);
            continue;
          }
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ai-action-chip';
          btn.textContent = act.label;
          btn.addEventListener('click', () => runPortfolioAction(act));
          actRow.appendChild(btn);
        }
        if (actRow.childElementCount > 0) wrap.appendChild(actRow);
      }
      messagesEl.scrollTop = messagesEl.scrollHeight;
    };

    if (!animate || motionQuery.matches || userPaused) {
      finalize();
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      const words = text.split(' ');
      let idx = 0;
      panelStage?.setState('speaking');
      const step = () => {
        idx = Math.min(words.length, idx + 3);
        bubble.textContent = words.slice(0, idx).join(' ');
        messagesEl.scrollTop = messagesEl.scrollHeight;
        if (idx < words.length) {
          setTimeout(step, 38);
        } else {
          finalize();
          if (!voiceEnabled) {
            setTimeout(() => panelStage?.setState('idle'), 900);
          }
          resolve();
        }
      };
      step();
    });
  }

  function addErrorMessage(errorText, retryQuery) {
    const ui = getUiText(getLang());
    const wrap = document.createElement('div');
    wrap.className = 'ai-msg ai-msg-bot ai-msg-error';

    const bubble = document.createElement('div');
    bubble.className = 'ai-bubble';
    bubble.textContent = `${ui.errorPrefix} ${errorText}`;
    wrap.appendChild(bubble);

    if (retryQuery) {
      const actRow = document.createElement('div');
      actRow.className = 'ai-msg-actions';
      const retryBtn = document.createElement('button');
      retryBtn.type = 'button';
      retryBtn.className = 'ai-action-chip';
      retryBtn.textContent = ui.retry;
      retryBtn.addEventListener('click', () => {
        wrap.remove();
        handleSubmitQuery(retryQuery, true);
      });
      actRow.appendChild(retryBtn);
      wrap.appendChild(actRow);
    }

    messagesEl.appendChild(wrap);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function handleSubmitQuery(rawQuery, isRetry = false) {
    const query = rawQuery.trim();
    if (!query || isBusy) return;
    isBusy = true;
    sendBtn.disabled = true;
    if (!isRetry) {
      inputEl.value = '';
      inputEl.style.height = 'auto';
    }

    const lang = getLang();
    const ui = getUiText(lang);
    if (!isRetry) {
      await addMessage('user', query);
    }

    statusText.textContent = ui.statusThinking;
    panelStage?.setState('thinking');

    try {
      const result = await askAssistant(query, conversationHistory, lang, getCurrentSlug());
      conversationHistory.push({ role: 'user', text: query });
      conversationHistory.push({ role: 'model', text: result.text });
      if (conversationHistory.length > 16) {
        conversationHistory = conversationHistory.slice(-16);
      }

      statusText.textContent = ui.statusSpeaking;
      panelStage?.setState(result.mood || 'speaking', result.mood === 'happy' ? 2200 : 0);
      await addMessage('bot', result.text, result.actions, true);
      speakText(result.text);

      statusText.textContent = ui.statusReady;
    } catch (err) {
      panelStage?.setState('thinking', 1600);
      statusText.textContent = ui.statusError;
      addErrorMessage(err?.message || 'Unknown error', query);
    } finally {
      isBusy = false;
      sendBtn.disabled = false;
    }
  }

  function openPanel(opener = null) {
    if (isOpen) return;
    isOpen = true;
    lastOpener = opener || document.activeElement;
    dock.setAttribute('data-panel-open', 'true');
    dockOpenBtn.setAttribute('aria-expanded', 'true');
    dockStage?.setVisible(false);
    panel.removeAttribute('data-closing');

    if (typeof panel.showPopover === 'function') {
      panel.showPopover();
    } else {
      panel.classList.add(':popover-open');
    }

    if (!hasGreeted) {
      hasGreeted = true;
      const ui = getUiText(getLang());
      addMessage('bot', ui.welcome, [], false);
    }

    ensurePanelStage().then((stage) => {
      if (stage && isOpen) {
        stage.setVisible(true);
        stage.setState('wave', 1700);
        stage.resize();
      }
    });

    setTimeout(() => {
      panelStage?.resize();
      inputEl.focus();
    }, 60);
  }

  async function closePanel() {
    if (!isOpen) return;
    isOpen = false;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    await closeTopLayerPopover(panel);
    dock.setAttribute('data-panel-open', 'false');
    dockOpenBtn.setAttribute('aria-expanded', 'false');
    panelStage?.setVisible(false);
    dockStage?.setVisible(true);
    dockStage?.resize();
    if (lastOpener && typeof lastOpener.focus === 'function' && document.contains(lastOpener)) {
      lastOpener.focus();
    } else {
      dockOpenBtn.focus();
    }
    lastOpener = null;
  }

  // Event Listeners
  dockOpenBtn.addEventListener('click', () => openPanel(dockOpenBtn));
  closeBtn.addEventListener('click', () => closePanel());

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-ai]');
    if (trigger) {
      openPanel(trigger);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      closePanel();
    }
  });

  motionBtn.addEventListener('click', () => {
    userPaused = !userPaused;
    dockStage?.setPaused(userPaused);
    panelStage?.setPaused(userPaused);
    pauseIcon.toggleAttribute('hidden', userPaused);
    playIcon.toggleAttribute('hidden', !userPaused);
    syncStrings();
  });

  motionQuery.addEventListener('change', (e) => {
    dockStage?.setReducedMotion(e.matches);
    panelStage?.setReducedMotion(e.matches);
  });

  voiceBtn.addEventListener('click', () => {
    voiceEnabled = !voiceEnabled;
    voiceBtn.setAttribute('aria-pressed', String(voiceEnabled));
    if (!voiceEnabled && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    syncStrings();
  });

  clearBtn.addEventListener('click', () => {
    conversationHistory = [];
    messagesEl.innerHTML = '';
    const ui = getUiText(getLang());
    statusText.textContent = ui.statusReady;
    addMessage('bot', ui.welcome, [], false);
    panelStage?.setState('wave', 1400);
  });

  panel.querySelectorAll('.ai-pose-btn[data-pose]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pose = btn.dataset.pose;
      if (pose === 'reset') {
        panelStage?.resetView();
      } else {
        panelStage?.setState(pose, 2400);
      }
    });
  });

  inputEl.addEventListener('input', () => {
    inputEl.style.height = 'auto';
    const nextH = Math.min(92, inputEl.scrollHeight);
    inputEl.style.height = nextH + 'px';
    inputEl.style.overflowY = inputEl.scrollHeight > 92 ? 'auto' : 'hidden';
  });

  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmitQuery(inputEl.value);
    }
  });

  inputForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSubmitQuery(inputEl.value);
  });

  // Web Speech API Dictation (if browser supports it)
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRec) {
    micBtn.hidden = false;
    let recognition = null;
    micBtn.addEventListener('click', () => {
      if (recognition) {
        recognition.stop();
        return;
      }
      recognition = new SpeechRec();
      const l = getLang();
      recognition.lang = l === 'fr' ? 'fr-FR' : l === 'ar' ? 'ar-DZ' : 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      micBtn.classList.add('is-listening');
      panelStage?.setState('listening');
      recognition.onresult = (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript;
        if (transcript) handleSubmitQuery(transcript);
      };
      recognition.onend = () => {
        micBtn.classList.remove('is-listening');
        panelStage?.setState('idle');
        recognition = null;
      };
      recognition.onerror = () => {
        micBtn.classList.remove('is-listening');
        panelStage?.setState('idle');
        recognition = null;
      };
      recognition.start();
    });
  }

  // Observe <html> lang/dir/theme mutations & hash navigation
  const htmlObserver = new MutationObserver(() => {
    syncTheme();
    syncStrings();
  });
  htmlObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class', 'lang', 'dir']
  });

  window.addEventListener('hashchange', () => renderSuggestions());

  syncTheme();
  syncStrings();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootAssistant);
} else {
  bootAssistant();
}
