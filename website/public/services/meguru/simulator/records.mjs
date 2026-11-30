const KEY = 'meguru-record-session-v1';
let visit = null;
let timer;
let pending = null;
let sending = false;
let lastSaved = '';

function newId(){const b=crypto.getRandomValues(new Uint8Array(16));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;const h=[...b].map(v=>v.toString(16).padStart(2,'0')).join('');return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;}

function session() {
  if (visit) return visit;
  try { visit = JSON.parse(sessionStorage.getItem(KEY)); } catch { /* new browser session */ }
  if (!visit || typeof visit.id !== 'string' || !Number.isSafeInteger(visit.revision)) visit = { id: newId(), revision: 0 };
  return visit;
}

// Share the existing estimate session with a material tab, without another ID or cookie.
export function recordSessionId(preferredId, revision = 0) {
  const state = session();
  if (typeof preferredId === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(preferredId)) {
    if(preferredId !== state.id) visit = { id: preferredId, revision: 0 };
    if(Number.isSafeInteger(revision) && revision > visit.revision) visit.revision = revision;
  }
  try { sessionStorage.setItem(KEY, JSON.stringify(visit)); } catch { /* memory remains usable */ }
  return visit.id;
}

function status(message) {
  const element = document.getElementById('record-status');
  if (element) element.textContent = message;
}

export function recordEstimate(params, period, facilityName) {
  const snapshot = { params: { ...params }, period, facilityName: '' };
  const signature = JSON.stringify(snapshot);
  if (signature === lastSaved && !sending) {clearTimeout(timer);timer=null;pending=null;status('実行した試算内容を記録しました');return;}
  pending = { snapshot, signature };
  clearTimeout(timer);
  status('実行した試算内容を記録します');
  timer = setTimeout(flushEstimateRecord, 3000);
}

export function cancelPendingRecord() {
  clearTimeout(timer); timer = null; pending = null;
  status('入力内容を確認すると、記録を再開します');
}

export async function flushEstimateRecord() {
  clearTimeout(timer);
  timer = null;
  if (sending || !pending) return;
  const item = pending;
  pending = null;
  const state = session();
  state.revision += 1;
  try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch { /* memory state remains usable */ }
  sending = true;
  status('試算内容を記録しています…');
  try {
    const result = await fetch('https://meguru-hospitality-estimator.accelhack-7433.chatgpt.site/api/estimates', {
      method: 'POST', credentials: 'same-origin', keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: state.id, revision: state.revision, ...item.snapshot }),
    });
    if (result.status === 409) {
      visit = { id: newId(), revision: 0 };
      try { sessionStorage.setItem(KEY, JSON.stringify(visit)); } catch { /* memory state remains usable */ }
    }
    if (!result.ok) throw new Error('record_failed');
    lastSaved = item.signature;
    status('実行した試算内容を記録しました');
  } catch {
    if (!pending) pending = item;
    status('試算はできます。記録は通信回復後に再試行します');
    timer = setTimeout(flushEstimateRecord, 15000);
  } finally {
    sending = false;
    if (pending && !timer) timer = setTimeout(flushEstimateRecord, 3000);
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') flushEstimateRecord();
});
window.addEventListener('pagehide', flushEstimateRecord);
window.addEventListener('online', flushEstimateRecord);
