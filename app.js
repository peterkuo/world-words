'use strict';

// World Words — minimal paper-card deck with full-cycle Fisher-Yates shuffle,
// local bookmarks, #id deep linking, optional paper-rustle sound, and 18-language shell.
const STORAGE_KEY = 'world-words:state:v1';
const SCHEMA_VERSION = 1;
const HISTORY_LIMIT = 200;
const WORDS = typeof WORLD_WORDS !== 'undefined' ? WORLD_WORDS : [];
const WORD_BY_ID = new Map(WORDS.map(w => [w.id, w]));

let state = {
  schemaVersion: SCHEMA_VERSION,
  lang: '',
  sound: true,
  bilingual: false,
  deck: [],
  cursor: 0,
  bookmarks: []
};

let currentLang = 'en';
let activeWordId = '';
let historyStack = [];
let historyIndex = -1;
let audioCtx = null;
let toastTimer = null;
let turnTimer = null;
let undoAction = null;

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted private browsing failures.
  }
}

function clearStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}

function shuffledIds(avoidFirstId) {
  const arr = WORDS.map(w => w.id);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidFirstId && arr.length > 1 && arr[0] === avoidFirstId) {
    const swap = 1 + Math.floor(Math.random() * (arr.length - 1));
    [arr[0], arr[swap]] = [arr[swap], arr[0]];
  }
  return arr;
}

function sanitizeDeck(deck) {
  if (!Array.isArray(deck) || deck.length !== WORDS.length) return null;
  const seen = new Set();
  for (const id of deck) {
    if (!WORD_BY_ID.has(id) || seen.has(id)) return null;
    seen.add(id);
  }
  return deck.slice();
}

function loadState() {
  const saved = readStorage();
  if (saved) {
    if (typeof saved.lang === 'string' && (!saved.lang || Object.hasOwn(messages, saved.lang))) {
      state.lang = saved.lang;
    }
    if (typeof saved.sound === 'boolean') state.sound = saved.sound;
    if (typeof saved.bilingual === 'boolean') state.bilingual = saved.bilingual;
    if (Array.isArray(saved.bookmarks)) {
      const unique = [];
      const seen = new Set();
      for (const id of saved.bookmarks) {
        if (typeof id === 'string' && WORD_BY_ID.has(id) && !seen.has(id)) {
          seen.add(id);
          unique.push(id);
        }
      }
      state.bookmarks = unique;
    }
    const cleanDeck = sanitizeDeck(saved.deck);
    if (cleanDeck) {
      state.deck = cleanDeck;
      if (Number.isInteger(saved.cursor) && saved.cursor >= 0 && saved.cursor < cleanDeck.length) {
        state.cursor = saved.cursor;
      }
    }
  }
  if (!state.deck.length && WORDS.length) {
    state.deck = shuffledIds();
    state.cursor = 0;
  }
}

function resolveLanguage() {
  const params = new URLSearchParams(location.search);
  const urlLang = matchLanguage(params.get('lang'));
  if (urlLang) return urlLang;
  if (state.lang && Object.hasOwn(messages, state.lang)) return state.lang;
  return detectLanguage(navigator.languages, navigator.language);
}

function glossKey(lang) {
  return lang === 'zh-TW' ? 'zh' : 'en';
}

function pad4(n) {
  return String(n).padStart(Math.max(4, String(WORDS.length).length), '0');
}

function hideToast() {
  const toast = document.getElementById('toast');
  if (!toast) return;
  if (toastTimer) {
    clearTimeout(toastTimer);
    toastTimer = null;
  }
  undoAction = null;
  try {
    if (typeof toast.hidePopover === 'function' && toast.matches(':popover-open')) {
      toast.hidePopover();
    }
  } catch {
    // Ignore popover API errors.
  }
  toast.hidden = true;
}

function showToast(text, onUndo) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const undoBtn = document.getElementById('toastUndo');
  if (!toast || !toastText) return;
  if (toastTimer) clearTimeout(toastTimer);
  toastText.textContent = text;
  undoAction = typeof onUndo === 'function' ? onUndo : null;
  if (undoBtn) {
    undoBtn.hidden = !undoAction;
    undoBtn.textContent = messages[currentLang].bookmarkUndo;
  }
  const hasPopover = typeof toast.showPopover === 'function';
  if (!hasPopover) {
    const dlg = document.getElementById('helpDialog');
    const host = dlg?.open ? dlg : document.body;
    if (toast.parentElement !== host) host.appendChild(toast);
  }
  toast.hidden = false;
  if (hasPopover) {
    try {
      if (toast.matches(':popover-open')) toast.hidePopover();
      toast.showPopover();
    } catch {
      // Fall back to regular visible element if popover fails.
    }
  }
  toastTimer = setTimeout(hideToast, undoAction ? 3600 : 1900);
}

function playPaperSound() {
  if (!state.sound) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  try {
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const duration = 0.085;
    const sampleRate = audioCtx.sampleRate;
    const frameCount = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = audioCtx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      const env = Math.sin(Math.PI * (i / frameCount));
      data[i] = (Math.random() * 2 - 1) * env * 0.22;
    }
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1850;
    filter.Q.value = 0.9;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.16, audioCtx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    source.start();
    source.stop(audioCtx.currentTime + duration + 0.01);
  } catch {
    // Softly ignore autoplay or audio hardware errors.
  }
}

function closeAudioQuietly() {
  if (!audioCtx) return;
  try {
    if (audioCtx.state !== 'closed') audioCtx.close().catch(() => {});
  } catch {}
  audioCtx = null;
}

function updateFeedbackLink() {
  const feedback = document.getElementById('feedback');
  if (!feedback) return;
  const rel = typeof RELEASE === 'string' ? RELEASE : 'v003';
  feedback.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?app=world-words&v=' +
    encodeURIComponent(rel) + '&lang=' + encodeURIComponent(currentLang));
}

function updatePrevButton() {
  const prevBtn = document.getElementById('prevBtn');
  if (!prevBtn) return;
  prevBtn.disabled = historyIndex <= 0;
  const label = messages[currentLang].prevCard;
  prevBtn.setAttribute('aria-label', label);
  prevBtn.title = label;
}

function pushHistory(id) {
  if (!id || !WORD_BY_ID.has(id)) return;
  if (historyIndex >= 0 && historyStack[historyIndex] === id) {
    updatePrevButton();
    return;
  }
  if (historyIndex < historyStack.length - 1) {
    historyStack = historyStack.slice(0, historyIndex + 1);
  }
  historyStack.push(id);
  if (historyStack.length > HISTORY_LIMIT) {
    historyStack.shift();
  }
  historyIndex = historyStack.length - 1;
  updatePrevButton();
}

function renderCard(word, animate) {
  if (!word) return;
  const card = document.getElementById('card');
  const apply = () => {
    activeWordId = word.id;
    const t = messages[currentLang];
    const gk = glossKey(currentLang);
    const altKey = gk === 'zh' ? 'en' : 'zh';
    const deckPos = state.deck.indexOf(word.id);
    const idxNum = deckPos >= 0 ? deckPos + 1 : 1;

    document.getElementById('cardIndex').textContent = pad4(idxNum) + ' / ' + pad4(WORDS.length);
    document.getElementById('cardOrigin').textContent = word.origin[gk];
    document.getElementById('cardTag').textContent = t['tag_' + word.tag] || '';
    document.getElementById('wordTerm').textContent = word.term;
    document.getElementById('wordScript').textContent = word.script || '';
    document.getElementById('wordPron').textContent = word.pron ? '/' + word.pron + '/' : '';
    document.getElementById('wordMeaning').textContent = word.meaning[gk];

    const altEl = document.getElementById('wordMeaningAlt');
    if (state.bilingual) {
      altEl.textContent = word.meaning[altKey];
      altEl.hidden = false;
    } else {
      altEl.hidden = true;
      altEl.textContent = '';
    }

    document.getElementById('wordNote').textContent = word.note[gk] || '';
    const hintEl = document.getElementById('glossLangHint');
    if (hintEl) {
      hintEl.hidden = currentLang === 'zh-TW' || currentLang === 'en';
    }
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
      searchBtn.setAttribute('href', 'https://www.google.com/search?q=' + encodeURIComponent(word.query));
    }

    const isSaved = state.bookmarks.includes(word.id);
    const bmBtn = document.getElementById('bookmarkBtn');
    if (bmBtn) {
      bmBtn.setAttribute('aria-pressed', String(isSaved));
      bmBtn.setAttribute('aria-label', isSaved ? t.bookmarkRemove : t.bookmarkAdd);
    }
  };

  const reduceMotion = typeof matchMedia === 'function' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!animate || !card || reduceMotion) {
    apply();
    return;
  }
  if (turnTimer) clearTimeout(turnTimer);
  card.classList.add('is-turning');
  turnTimer = setTimeout(() => {
    apply();
    card.classList.remove('is-turning');
  }, 180);
}

function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  const empty = document.getElementById('bookmarkEmpty');
  const count = document.getElementById('bookmarkCount');
  if (!list || !empty || !count) return;

  const t = messages[currentLang];
  const gk = glossKey(currentLang);
  count.textContent = String(state.bookmarks.length);
  empty.hidden = state.bookmarks.length > 0;
  list.replaceChildren();

  for (const id of state.bookmarks) {
    const word = WORD_BY_ID.get(id);
    if (!word) continue;
    const li = document.createElement('li');
    li.className = 'bookmark-item';

    const jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'bookmark-jump';
    const title = document.createElement('strong');
    title.textContent = word.term + (word.script ? ' · ' + word.script : '');
    const sub = document.createElement('span');
    sub.textContent = word.origin[gk] + ' — ' + word.meaning[gk];
    jump.append(title, sub);
    jump.addEventListener('click', () => {
      visitWord(word, true);
      const dlg = document.getElementById('helpDialog');
      if (dlg?.open) dlg.close();
    });

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'bookmark-del';
    del.textContent = '×';
    del.setAttribute('aria-label', t.bookmarkRemoveLabel + ' ' + word.term);
    del.addEventListener('click', () => removeBookmark(id));

    li.append(jump, del);
    list.append(li);
  }
}

function updatePrefsUI() {
  const t = messages[currentLang];
  const soundBtn = document.getElementById('soundToggle');
  if (soundBtn) {
    soundBtn.setAttribute('aria-pressed', String(state.sound));
    soundBtn.textContent = state.sound ? t.soundOn : t.soundOff;
  }
  const biBtn = document.getElementById('bilingualToggle');
  if (biBtn) {
    biBtn.setAttribute('aria-pressed', String(state.bilingual));
    biBtn.textContent = state.bilingual ? t.bilingualBoth : t.bilingualSingle;
  }
}

function applyLanguage(lang) {
  currentLang = Object.hasOwn(messages, lang) ? lang : 'en';
  const t = messages[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appName;

  const titleEl = document.getElementById('appTitle');
  if (titleEl) titleEl.textContent = t.appName;

  const versionEl = document.getElementById('version');
  if (versionEl && typeof RELEASE === 'string') {
    versionEl.textContent = RELEASE + ' · Beta';
  }

  for (const el of document.querySelectorAll('[data-text]')) {
    const key = el.dataset.text;
    if (key && Object.hasOwn(t, key)) {
      el.textContent = t[key];
    }
  }

  const langSelect = document.getElementById('language');
  if (langSelect) {
    langSelect.setAttribute('aria-label', t.language);
    langSelect.value = state.lang;
  }
  const helpBtn = document.getElementById('help');
  if (helpBtn) helpBtn.setAttribute('aria-label', t.help);
  const closeBtn = document.getElementById('close');
  if (closeBtn) closeBtn.setAttribute('aria-label', t.close);
  const otherApps = document.getElementById('otherApps');
  if (otherApps) otherApps.setAttribute('aria-label', t.otherAppsAria);

  updateFeedbackLink();
  updatePrefsUI();
  updatePrevButton();
  renderBookmarks();

  const currentWord = WORD_BY_ID.get(activeWordId) || WORD_BY_ID.get(state.deck[state.cursor]) || WORDS[0];
  renderCard(currentWord, false);
}

function populateLanguageSelect() {
  const select = document.getElementById('language');
  if (!select) return;
  select.replaceChildren();
  const autoOpt = document.createElement('option');
  autoOpt.value = '';
  autoOpt.dataset.text = 'auto';
  autoOpt.textContent = messages[currentLang].auto;
  select.append(autoOpt);
  for (const [code, dict] of Object.entries(messages)) {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = dict.name;
    select.append(opt);
  }
}

function updateHash(id) {
  if (!id || !WORD_BY_ID.has(id)) return;
  try {
    if (location.protocol !== 'file:') {
      history.replaceState(history.state, '', '#' + encodeURIComponent(id));
    } else {
      location.hash = encodeURIComponent(id);
    }
  } catch {
    // Ignore history restrictions.
  }
}

function visitWord(word, animate = true) {
  if (!word) return;
  pushHistory(word.id);
  playPaperSound();
  renderCard(word, animate);
  updateHash(word.id);
}

function goPrev() {
  if (historyIndex <= 0) return;
  historyIndex--;
  const prevWord = WORD_BY_ID.get(historyStack[historyIndex]);
  updatePrevButton();
  if (!prevWord) return;
  playPaperSound();
  renderCard(prevWord, true);
  updateHash(prevWord.id);
}

function drawNext() {
  if (!WORDS.length) return;
  if (historyIndex < historyStack.length - 1) {
    historyIndex++;
    const nextVisited = WORD_BY_ID.get(historyStack[historyIndex]);
    updatePrevButton();
    if (nextVisited) {
      playPaperSound();
      renderCard(nextVisited, true);
      updateHash(nextVisited.id);
      return;
    }
  }
  const lastId = activeWordId || state.deck[state.cursor];
  let nextCursor = state.cursor + 1;
  if (nextCursor >= state.deck.length) {
    state.deck = shuffledIds(lastId);
    nextCursor = 0;
    showToast(messages[currentLang].cycleDone);
  }
  state.cursor = nextCursor;
  const nextWord = WORD_BY_ID.get(state.deck[state.cursor]) || WORDS[0];
  writeStorage();
  pushHistory(nextWord.id);
  playPaperSound();
  renderCard(nextWord, true);
  updateHash(nextWord.id);
}

function toggleBookmark() {
  if (!activeWordId || !WORD_BY_ID.has(activeWordId)) return;
  const idx = state.bookmarks.indexOf(activeWordId);
  if (idx >= 0) {
    removeBookmark(activeWordId);
  } else {
    state.bookmarks.unshift(activeWordId);
    writeStorage();
    renderBookmarks();
    renderCard(WORD_BY_ID.get(activeWordId), false);
    showToast(messages[currentLang].savedBookmark);
  }
}

function removeBookmark(id) {
  const idx = state.bookmarks.indexOf(id);
  if (idx < 0) return;
  state.bookmarks.splice(idx, 1);
  writeStorage();
  renderBookmarks();
  if (activeWordId === id) {
    renderCard(WORD_BY_ID.get(activeWordId), false);
  }
  showToast(messages[currentLang].removedBookmark, () => {
    if (!state.bookmarks.includes(id) && WORD_BY_ID.has(id)) {
      state.bookmarks.splice(Math.min(idx, state.bookmarks.length), 0, id);
      writeStorage();
      renderBookmarks();
      if (activeWordId === id) {
        renderCard(WORD_BY_ID.get(activeWordId), false);
      }
    }
  });
}

function copyFallback(text) {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function buildShareURL(word) {
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    const url = new URL(location.href);
    url.hash = encodeURIComponent(word.id);
    return url.href;
  }
  return 'https://peterkuo.github.io/world-words/#' + encodeURIComponent(word.id);
}

async function shareCurrentCard() {
  const word = WORD_BY_ID.get(activeWordId);
  if (!word) return;
  updateHash(word.id);
  const url = buildShareURL(word);
  const gk = glossKey(currentLang);
  const text = word.term + (word.script ? ' (' + word.script + ')' : '') + ' — ' + word.meaning[gk];
  const shareText = text + '\n' + url;

  if (navigator.share) {
    try {
      await navigator.share({ title: messages[currentLang].appName, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(shareText);
      showToast(messages[currentLang].copied);
      return;
    } catch {
      // Fall through to execCommand fallback.
    }
  }
  if (copyFallback(shareText)) {
    showToast(messages[currentLang].copied);
  } else {
    showToast(messages[currentLang].shareFailed);
  }
}

function readHashWord() {
  try {
    const raw = decodeURIComponent((location.hash || '').replace(/^#/, '')).trim();
    if (raw && WORD_BY_ID.has(raw)) return WORD_BY_ID.get(raw);
  } catch {
    // Ignore malformed hash.
  }
  return null;
}

function showErrorEscape() {
  const banner = document.getElementById('errorBanner');
  if (banner) banner.hidden = false;
}

function bindEvents() {
  document.getElementById('prevBtn')?.addEventListener('click', goPrev);
  document.getElementById('nextBtn')?.addEventListener('click', drawNext);
  document.getElementById('shareBtn')?.addEventListener('click', shareCurrentCard);
  document.getElementById('bookmarkBtn')?.addEventListener('click', toggleBookmark);

  document.getElementById('help')?.addEventListener('click', () => {
    renderBookmarks();
    const dlg = document.getElementById('helpDialog');
    if (dlg && !dlg.open) dlg.showModal();
  });

  document.getElementById('helpDialog')?.addEventListener('click', event => {
    const dlg = event.currentTarget;
    if (event.target === dlg) dlg.close();
  });

  document.getElementById('helpDialog')?.addEventListener('close', () => {
    const toast = document.getElementById('toast');
    if (toast && toast.parentElement !== document.body) {
      document.body.appendChild(toast);
    }
  });

  document.getElementById('language')?.addEventListener('change', event => {
    const chosen = event.currentTarget.value;
    state.lang = chosen && Object.hasOwn(messages, chosen) ? chosen : '';
    writeStorage();
    applyLanguage(resolveLanguage());
  });

  document.getElementById('soundToggle')?.addEventListener('click', () => {
    state.sound = !state.sound;
    writeStorage();
    updatePrefsUI();
    if (state.sound) playPaperSound();
  });

  document.getElementById('bilingualToggle')?.addEventListener('click', () => {
    state.bilingual = !state.bilingual;
    writeStorage();
    updatePrefsUI();
    const word = WORD_BY_ID.get(activeWordId);
    if (word) renderCard(word, false);
  });

  document.getElementById('toastUndo')?.addEventListener('click', () => {
    if (typeof undoAction === 'function') {
      const fn = undoAction;
      hideToast();
      fn();
    }
  });

  document.getElementById('errorReload')?.addEventListener('click', () => location.assign(location.href));
  document.getElementById('errorReset')?.addEventListener('click', () => {
    clearStorage();
    location.assign(location.href);
  });

  window.addEventListener('hashchange', () => {
    const target = readHashWord();
    if (target && target.id !== activeWordId) {
      visitWord(target, true);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  });

  window.addEventListener('pagehide', closeAudioQuietly);

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const dlg = document.getElementById('helpDialog');

    if (event.key === '?' || (event.shiftKey && event.key === '/')) {
      event.preventDefault();
      if (dlg?.open) dlg.close();
      else { renderBookmarks(); dlg?.showModal(); }
      return;
    }
    if (dlg?.open) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      drawNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === ' ') {
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      drawNext();
    } else if (event.key === 'n' || event.key === 'N') {
      event.preventDefault();
      drawNext();
    } else if (event.key === 'b' || event.key === 'B') {
      event.preventDefault();
      toggleBookmark();
    } else if (event.key === 's' || event.key === 'S') {
      event.preventDefault();
      shareCurrentCard();
    }
  });

  window.addEventListener('error', showErrorEscape);
  window.addEventListener('unhandledrejection', showErrorEscape);
}

function init() {
  loadState();
  currentLang = resolveLanguage();
  populateLanguageSelect();

  const hashed = readHashWord();
  if (hashed) {
    activeWordId = hashed.id;
  } else {
    activeWordId = state.deck[state.cursor] || WORDS[0]?.id || '';
  }
  historyStack = activeWordId ? [activeWordId] : [];
  historyIndex = historyStack.length - 1;

  applyLanguage(currentLang);
  bindEvents();
}

init();
