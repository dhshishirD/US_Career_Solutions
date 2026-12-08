'use client';

const VID_KEY = 'usc_vid';
const SID_KEY = 'usc_sid';
const SID_TS_KEY = 'usc_sid_ts';
const SESSION_TTL_MS = 30 * 60 * 1000;

function makeId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 12)}`;
  }
  return `${prefix}_${Math.random().toString(36).slice(2, 12)}`;
}

export function getVisitorMeta(): {
  visitorId: string;
  sessionId: string;
  isNewVisitor: boolean;
} {
  if (typeof window === 'undefined') {
    return { visitorId: 'ssr', sessionId: 'ssr', isNewVisitor: false };
  }

  let isNewVisitor = false;
  let visitorId = '';
  try {
    visitorId = localStorage.getItem(VID_KEY) || '';
    if (!visitorId) {
      visitorId = makeId('v');
      localStorage.setItem(VID_KEY, visitorId);
      isNewVisitor = true;
    }
  } catch {
    visitorId = makeId('v');
  }

  let sessionId = '';
  try {
    const now = Date.now();
    const lastTs = Number(sessionStorage.getItem(SID_TS_KEY) || '0');
    sessionId = sessionStorage.getItem(SID_KEY) || '';
    if (!sessionId || now - lastTs > SESSION_TTL_MS) {
      sessionId = makeId('s');
      sessionStorage.setItem(SID_KEY, sessionId);
    }
    sessionStorage.setItem(SID_TS_KEY, String(now));
  } catch {
    sessionId = makeId('s');
  }

  return { visitorId, sessionId, isNewVisitor };
}

export function sendTrackEvent(payload: {
  event_type: 'pageview' | 'action';
  action_name?: string;
  path?: string;
}): void {
  if (typeof window === 'undefined') return;
  const path = payload.path || window.location.pathname || '/';
  if (path.startsWith('/admin')) return;

  const { visitorId, sessionId, isNewVisitor } = getVisitorMeta();
  const body = JSON.stringify({
    event_type: payload.event_type,
    action_name: payload.action_name,
    path,
    referrer: document.referrer || '',
    session_id: sessionId,
    visitor_id: visitorId,
    is_new_visitor: isNewVisitor,
  });

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'application/json' });
      navigator.sendBeacon('/api/track', blob);
      return;
    }
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Ignore analytics network errors
  }
}

export function trackAction(actionName: string, path?: string): void {
  sendTrackEvent({ event_type: 'action', action_name: actionName, path });
}
