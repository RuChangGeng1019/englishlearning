import { DEFAULT_SUPABASE_URL, DEFAULT_SUPABASE_KEY } from './config.js';

export const CFG_KEY = 'lexicontext_sb_cfg_v1';
export const AUTH_KEY = 'lexicontext_sb_session_v1';
export const LOCAL_PROG_KEY = 'lexicontext_local_progress_v1';
export const LOCAL_STATE_KEY = 'lexicontext_local_state_v1';

export function getSupabaseConfig() {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(CFG_KEY) || '{}');
  } catch {
    saved = {};
  }
  const url = (DEFAULT_SUPABASE_URL || saved.url || '')
    .trim()
    .replace(/\/rest\/v1\/?$/, '')
    .replace(/\/+$/, '');
  const key = (DEFAULT_SUPABASE_KEY || saved.key || '').trim();
  return { url, key, ready: Boolean(url && key && url.startsWith('http')) };
}

export function saveCustomSupabaseConfig(url, key) {
  const cleanUrl = url
    .trim()
    .replace(/\/rest\/v1\/?$/, '')
    .replace(/\/+$/, '');
  localStorage.setItem(CFG_KEY, JSON.stringify({ url: cleanUrl, key: key.trim() }));
}

export function getStoredSession() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredSession(session) {
  if (!session) localStorage.removeItem(AUTH_KEY);
  else localStorage.setItem(AUTH_KEY, JSON.stringify(session));
}

export async function sbFetch(path, options = {}) {
  const cfg = getSupabaseConfig();
  if (!cfg.ready) throw new Error('尚未配置 Supabase URL 或 Publishable Key');
  const session = getStoredSession();
  const token =
    options.useUserToken && session && session.access_token ? session.access_token : cfg.key;
  const headers = Object.assign(
    {
      apikey: cfg.key,
      Authorization: 'Bearer ' + token,
      'Content-Type': 'application/json',
    },
    options.headers || {}
  );
  const res = await fetch(cfg.url + path, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  if (
    res.status === 401 &&
    options.useUserToken &&
    session &&
    session.refresh_token &&
    !options._retried
  ) {
    const refreshed = await sbRefreshSession(session.refresh_token);
    if (refreshed) return sbFetch(path, Object.assign({}, options, { _retried: true }));
  }
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    const msg =
      (data && (data.msg || data.error_description || data.message || data.error)) ||
      'HTTP ' + res.status;
    throw new Error(msg);
  }
  return data;
}

export async function sbRefreshSession(refreshToken) {
  try {
    const data = await sbFetch('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: { refresh_token: refreshToken },
    });
    if (data && data.access_token) {
      setStoredSession(data);
      return data;
    }
  } catch {
    setStoredSession(null);
  }
  return null;
}

export async function sbSignIn(email, password) {
  const data = await sbFetch('/auth/v1/token?grant_type=password', {
    method: 'POST',
    body: { email, password },
  });
  setStoredSession(data);
  return data;
}

export async function sbSignUp(email, password) {
  const data = await sbFetch('/auth/v1/signup', {
    method: 'POST',
    body: { email, password },
  });
  if (data && data.access_token) setStoredSession(data);
  return data;
}

export async function sbSignOut() {
  try {
    await sbFetch('/auth/v1/logout', { method: 'POST', useUserToken: true });
  } catch {
    // ignore network error on logout
  }
  setStoredSession(null);
}
