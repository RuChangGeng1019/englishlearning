import {
  LOCAL_PROG_KEY,
  LOCAL_STATE_KEY,
  getSupabaseConfig,
  saveCustomSupabaseConfig,
  getStoredSession,
  sbFetch,
  sbSignIn,
  sbSignUp,
  sbSignOut,
} from './supabase.js';
import {
  createInitialState,
  applySrsReview,
  updateRevengeQueue,
  applyCatUpdate,
  generateNextQuestion,
  gradeAnswer,
} from './engine.js';
import { renderApp } from './views.js';

const state = {
  view: 'home', // 'home' | 'mode-select' | 'practice' | 'lexicon' | 'stats'
  mode: 'adaptive',
  dataset: { clusters: [], lexemes: [], examples: [], exercises: [] },
  vocabSource: 'seed',
  syncSource: 'local',
  user: null,
  progressMap: {},
  userState: createInitialState(),
  question: null,
  selectedIds: [],
  lastTappedId: null,
  typed: '',
  grade: null,
  showExplanation: false,
  recentIds: [],
  recentExerciseIds: [],
  showHint: false,
  lexQuery: '',
  lexFilter: 'all',
  lexLimit: 80,
  modalOpen: false,
  authMode: 'login',
  authMsg: '',
  authErr: '',
  authLoading: false,
  confirmReset: false,
};

function mergeById(baseArr, extraArr) {
  const map = new Map();
  for (const item of baseArr || []) map.set(item.id, item);
  for (const item of extraArr || []) {
    if (!map.has(item.id)) map.set(item.id, item);
  }
  return Array.from(map.values());
}

async function loadSeedDataset() {
  try {
    const res = await fetch('./src/data/vocab.json');
    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.lexemes) && data.lexemes.length > 0) {
        state.dataset = {
          clusters: data.clusters || [],
          lexemes: data.lexemes,
          examples: data.examples || [],
          exercises: data.exercises || [],
        };
        state.vocabSource = 'seed';
      }
    }
  } catch (e) {
    console.warn('本地词库加载失败：', e);
  }
}

async function loadAllData() {
  if (state.dataset.lexemes.length === 0) {
    await loadSeedDataset();
  }

  const cfg = getSupabaseConfig();
  const session = getStoredSession();
  state.user = session && session.user ? session.user : null;

  // 1. 尝试从 Supabase 拉取云端增量词库并与本地全量库合并（不覆盖本地全量词库与配套习题）
  if (cfg.ready) {
    try {
      const [clusters, lexemes, examples] = await Promise.all([
        sbFetch('/rest/v1/concept_clusters?select=*'),
        sbFetch('/rest/v1/lexemes?select=*'),
        sbFetch('/rest/v1/examples?select=*'),
      ]);
      if (Array.isArray(lexemes) && lexemes.length > 0) {
        state.dataset = {
          clusters: mergeById(state.dataset.clusters, clusters || []),
          lexemes: mergeById(state.dataset.lexemes, lexemes),
          examples: mergeById(state.dataset.examples, examples || []),
          exercises: state.dataset.exercises || [],
        };
        state.vocabSource = 'supabase';
      }
    } catch (e) {
      console.warn('云端词库读取失败，已使用本地全量词库：', e.message);
    }
  }

  // 2. 读取用户学习进度（已登录走云端，否则走 localStorage）
  if (cfg.ready && state.user) {
    try {
      const [progs, states] = await Promise.all([
        sbFetch(`/rest/v1/user_progress?user_id=eq.${state.user.id}&select=*`, { useUserToken: true }),
        sbFetch(`/rest/v1/user_state?user_id=eq.${state.user.id}&select=*`, { useUserToken: true }),
      ]);
      const map = {};
      for (const row of progs || []) map[row.lexeme_id] = row;
      state.progressMap = map;
      if (states && states.length > 0) {
        state.userState = Object.assign(createInitialState(), states[0]);
      } else {
        state.userState = createInitialState();
        await sbFetch('/rest/v1/user_state?on_conflict=user_id', {
          method: 'POST',
          useUserToken: true,
          headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
          body: Object.assign({ user_id: state.user.id }, state.userState),
        });
      }
      state.syncSource = 'supabase';
    } catch (e) {
      console.warn('云端进度加载失败，切换本地模式：', e.message);
      loadLocalData();
    }
  } else {
    loadLocalData();
  }

  if (state.view === 'practice' && !state.question && state.dataset.lexemes.length > 0) {
    spawnNext();
  }
  render();
}

function loadLocalData() {
  state.syncSource = 'local';
  try {
    state.progressMap = JSON.parse(localStorage.getItem(LOCAL_PROG_KEY) || '{}');
  } catch {
    state.progressMap = {};
  }
  try {
    state.userState = Object.assign(
      createInitialState(),
      JSON.parse(localStorage.getItem(LOCAL_STATE_KEY) || '{}')
    );
  } catch {
    state.userState = createInitialState();
  }
}

async function persistOutcome(lexProg, nextUserState) {
  const cfg = getSupabaseConfig();
  if (cfg.ready && state.user) {
    try {
      const jobs = [
        sbFetch('/rest/v1/user_state?on_conflict=user_id', {
          method: 'POST',
          useUserToken: true,
          headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
          body: Object.assign({ user_id: state.user.id }, nextUserState),
        }),
      ];
      if (lexProg && lexProg.lexeme_id) {
        jobs.push(
          sbFetch('/rest/v1/user_progress?on_conflict=user_id,lexeme_id', {
            method: 'POST',
            useUserToken: true,
            headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
            body: Object.assign({ user_id: state.user.id }, lexProg),
          })
        );
      }
      await Promise.all(jobs);
      return;
    } catch (e) {
      console.warn('云端保存失败，回退本地保存：', e.message);
    }
  }
  try {
    localStorage.setItem(LOCAL_PROG_KEY, JSON.stringify(state.progressMap));
    localStorage.setItem(LOCAL_STATE_KEY, JSON.stringify(state.userState));
  } catch {
    // ignore quota error
  }
}

async function resetAllProgress() {
  const fresh = createInitialState();
  const cfg = getSupabaseConfig();
  if (cfg.ready && state.user) {
    try {
      await sbFetch(`/rest/v1/user_progress?user_id=eq.${state.user.id}`, {
        method: 'DELETE',
        useUserToken: true,
      });
      await sbFetch('/rest/v1/user_state?on_conflict=user_id', {
        method: 'POST',
        useUserToken: true,
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: Object.assign({ user_id: state.user.id }, fresh),
      });
    } catch {
      // ignore
    }
  }
  localStorage.removeItem(LOCAL_PROG_KEY);
  localStorage.setItem(LOCAL_STATE_KEY, JSON.stringify(fresh));
  state.progressMap = {};
  state.userState = fresh;
  state.recentIds = [];
  state.recentExerciseIds = [];
  state.confirmReset = false;
  state.question = null;
  state.grade = null;
  state.showExplanation = false;
  render();
}

function spawnNext(skipLexemeId = null, skipExerciseId = null) {
  if (!state.dataset.lexemes.length) return;
  state.question = generateNextQuestion(
    state.dataset,
    state.progressMap,
    state.userState,
    state.mode,
    state.recentIds,
    skipLexemeId,
    state.recentExerciseIds,
    skipExerciseId
  );
  state.selectedIds = [];
  state.lastTappedId = null;
  state.typed = '';
  state.grade = null;
  state.showExplanation = false;
  state.showHint = false;
}

function submitCurrent() {
  const q = state.question;
  if (!q || state.grade) return;
  const lexId = q.target && q.target.id ? q.target.id : null;
  const prevProg = lexId ? state.progressMap[lexId] : null;
  const graded = gradeAnswer(
    q,
    state.selectedIds,
    state.typed,
    state.dataset,
    prevProg ? prevProg.mastery : 0
  );

  let updated = null;
  let archivedNow = false;
  let shouldRevenge = false;
  if (lexId) {
    const res = applySrsReview(prevProg, lexId, graded.status, q.type);
    updated = res.updated;
    archivedNow = res.archivedNow;
    shouldRevenge = res.shouldRevenge;
    state.progressMap[lexId] = updated;
    state.recentIds = [lexId, ...state.recentIds.filter((id) => id !== lexId)].slice(0, 12);
  }
  if (q.exerciseId) {
    state.recentExerciseIds = [
      q.exerciseId,
      ...state.recentExerciseIds.filter((id) => id !== q.exerciseId),
    ].slice(0, 40);
  }

  const catUp = applyCatUpdate(state.userState, graded.status);
  const nextQueue = updateRevengeQueue(
    catUp.revenge_queue,
    lexId,
    graded.status,
    q.type,
    graded.errorDiagnosis
  );
  const nextState = Object.assign({}, catUp, { revenge_queue: nextQueue });
  state.userState = nextState;

  state.grade = Object.assign({}, graded, {
    newMastery: updated ? updated.mastery : 0,
    archivedNow,
    pushedToRevenge: shouldRevenge,
  });
  state.showExplanation = false;
  persistOutcome(updated, nextState);
  render();
}

function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  } catch {
    // ignore speech error
  }
}

function render() {
  const cfg = getSupabaseConfig();
  const root = document.getElementById('app');
  root.innerHTML = renderApp(state, cfg);
  bindEvents();

  if (
    state.view === 'practice' &&
    state.question &&
    state.question.modeGroup === 'fill' &&
    !state.grade &&
    !state.modalOpen
  ) {
    const inp = document.getElementById('fill-input');
    if (inp) inp.focus();
  }
}

function bindEvents() {
  document.querySelectorAll('[data-action]').forEach((el) => {
    el.addEventListener('click', async () => {
      const act = el.getAttribute('data-action');
      const val = el.getAttribute('data-val');

      if (act === 'go-view') {
        state.view = val;
        state.showExplanation = false;
        render();
      } else if (act === 'start-mode') {
        state.mode = val;
        state.view = 'practice';
        spawnNext();
        render();
      } else if (act === 'skip-or-next') {
        if (!state.question) return;
        if (!state.grade) {
          spawnNext(state.question.target ? state.question.target.id : null, state.question.exerciseId || null);
        } else {
          spawnNext();
        }
        render();
      } else if (act === 'toggle-opt') {
        if (state.grade || !state.question) return;
        state.lastTappedId = val;
        if (state.question.isMultiSelect) {
          state.selectedIds = state.selectedIds.includes(val)
            ? state.selectedIds.filter((x) => x !== val)
            : [...state.selectedIds, val];
          render();
        } else {
          state.selectedIds = [val];
          submitCurrent();
        }
      } else if (act === 'submit') {
        submitCurrent();
      } else if (act === 'view-explain') {
        state.showExplanation = true;
        render();
      } else if (act === 'back-to-question') {
        state.showExplanation = false;
        state.lastTappedId = null;
        render();
      } else if (act === 'show-hint') {
        state.showHint = true;
        render();
      } else if (act === 'speak') {
        const q = state.question;
        if (q) {
          speakText(
            q.sentenceParts
              ? q.sentenceParts.before + q.sentenceParts.highlight + q.sentenceParts.after
              : q.target.word
          );
        }
      } else if (act === 'lex-filter') {
        state.lexFilter = val;
        state.lexLimit = 80;
        render();
      } else if (act === 'lex-more') {
        state.lexLimit += 80;
        render();
      } else if (act === 'open-modal') {
        state.modalOpen = true;
        state.authErr = '';
        state.authMsg = '';
        render();
      } else if (act === 'close-modal') {
        state.modalOpen = false;
        render();
      } else if (act === 'switch-auth') {
        state.authMode = state.authMode === 'login' ? 'signup' : 'login';
        state.authErr = '';
        state.authMsg = '';
        render();
      } else if (act === 'signout') {
        await sbSignOut();
        state.user = null;
        state.modalOpen = false;
        await loadAllData();
      } else if (act === 'ask-reset') {
        state.confirmReset = true;
        render();
      } else if (act === 'cancel-reset') {
        state.confirmReset = false;
        render();
      } else if (act === 'do-reset') {
        await resetAllProgress();
      }
    });
  });

  const fillInput = document.getElementById('fill-input');
  if (fillInput) {
    fillInput.addEventListener('input', (e) => {
      state.typed = e.target.value;
      const btn = document.querySelector('#fill-form button[type="submit"]');
      if (btn) btn.disabled = !state.typed.trim();
      const slot = document.querySelector('.blank-slot');
      if (slot && !state.grade) slot.textContent = state.typed || '______';
    });
  }

  const fillForm = document.getElementById('fill-form');
  if (fillForm) {
    fillForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!state.grade) submitCurrent();
      else {
        spawnNext();
        render();
      }
    });
  }

  const lexSearch = document.getElementById('lex-search');
  if (lexSearch) {
    lexSearch.addEventListener('input', (e) => {
      state.lexQuery = e.target.value;
      state.lexLimit = 80;
      const pos = e.target.selectionStart;
      render();
      const again = document.getElementById('lex-search');
      if (again) {
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }

  const authForm = document.getElementById('auth-form');
  if (authForm) {
    authForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('auth-email').value.trim();
      const pass = document.getElementById('auth-pass').value;
      state.authLoading = true;
      state.authErr = '';
      state.authMsg = '';
      render();
      try {
        if (state.authMode === 'login') {
          await sbSignIn(email, pass);
          state.modalOpen = false;
          state.authLoading = false;
          await loadAllData();
        } else {
          const res = await sbSignUp(email, pass);
          state.authLoading = false;
          if (res && res.access_token) {
            state.modalOpen = false;
            await loadAllData();
          } else {
            state.authMsg = '注册成功！如开启了邮箱验证请查收邮件，未开启请直接切换登录。';
            state.authMode = 'login';
            render();
          }
        }
      } catch (err) {
        state.authLoading = false;
        state.authErr = err.message || '请求失败，请检查账号或网络';
        render();
      }
    });
  }

  const cfgForm = document.getElementById('cfg-form');
  if (cfgForm) {
    cfgForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const url = document.getElementById('cfg-url').value;
      const key = document.getElementById('cfg-key').value;
      saveCustomSupabaseConfig(url, key);
      state.authMode = 'login';
      await loadAllData();
    });
  }
}

// 桌面端快捷键：1-5 直接选答，Enter 提交或下一题
window.addEventListener('keydown', (e) => {
  if (state.modalOpen || state.view !== 'practice' || !state.question) return;
  const inInput = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA');
  if (e.key === 'Enter') {
    if (state.grade) {
      e.preventDefault();
      spawnNext();
      render();
    } else if (state.question.modeGroup === 'choice' && state.selectedIds.length > 0) {
      e.preventDefault();
      submitCurrent();
    }
    return;
  }
  if (!inInput && !state.grade && state.question.modeGroup === 'choice') {
    const idx = Number(e.key) - 1;
    if (idx >= 0 && idx < state.question.options.length) {
      e.preventDefault();
      const optId = state.question.options[idx].id;
      state.lastTappedId = optId;
      if (state.question.isMultiSelect) {
        state.selectedIds = state.selectedIds.includes(optId)
          ? state.selectedIds.filter((x) => x !== optId)
          : [...state.selectedIds, optId];
        render();
      } else {
        state.selectedIds = [optId];
        submitCurrent();
      }
    }
  }
});

loadAllData();
