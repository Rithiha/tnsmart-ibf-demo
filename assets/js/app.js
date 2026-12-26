/* TN-SMART Impact-Based Forecasting — Tamil Nadu demonstration */
'use strict';

const S = {
  gate: true,
  signedIn: false,
  user: '',
  loginUser: 'state_command',
  loginPass: '',
  showPass: false,
  desk: 'command',
  district: 'CHN',
  unit: '',
  page: 'dashboard',
  hazard: 'flood',
  horizon: 3,
  mapLevel: 'state',
  selected: '',
  phase: 'during',
  lang: 'en',
  dataTab: 'collect',
  collectFormat: 'form',
  collectDistrict: '',
  collectUnit: '',
  draft: {},
  collectErr: '',
  postOpen: false,
  pastKey: '',
  pages: {},
  helpOn: false,
  helpStep: 0,
  helpPage: '',
  portal: 'officer',
  ufGate: false,
  ufPage: 'collect',
  ufPhase: 'during',
  ufDraft: {},
  ufErr: '',
  ufPhoto: '',
  ufFile: '',
  ufDept: '',
  ufPhaseFilter: '',
  ufOpen: '',
  ufEdit: false,
  ufGeoMode: 'point',
  ufMapLevel: 'district',
  ufPoly: [],
};
const PAGE_SIZE = 8;

const PAGES = [
  { id: 'dashboard', en: 'Command dashboard', ta: 'கட்டுப்பாட்டு பலகை', hint: 'What needs attention now' },
  { id: 'forecast', en: 'Impact forecast', ta: 'பாதிப்பு முன்னறிவிப்பு', hint: 'Map, places, chart and divisions' },
  { id: 'data', en: 'Disaster data', ta: 'பேரிடர் தரவு', hint: 'Collect · verify · PRE/DURING/POST' },
  { id: 'history', en: 'Past impacts', ta: 'முந்தைய பாதிப்பு', hint: 'Lessons from earlier years' },
];

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Number(n || 0).toLocaleString('en-IN');
const hz = () => IBF.HAZARDS.find((h) => h.id === S.hazard) || IBF.HAZARDS[0];
const series = () => IBF.FORECAST_SERIES[S.hazard];
const account = () => IBF.ACCOUNTS[S.user] || null;

function deskMeta() { return IBF.DESKS.find((d) => d.id === S.desk) || IBF.DESKS[0]; }
function districtName(code) { const d = IBF.districtByCode(code); return d ? d.name : code; }
function unitName() { const u = IBF.unitById(S.unit); return u ? u.name : ''; }
function scopeLabel() {
  if (S.desk === 'command' || S.desk === 'tangedco') {
    return S.mapLevel === 'district' ? `${districtName(S.district)} · Tamil Nadu` : 'Tamil Nadu · 38 districts';
  }
  if (S.desk === 'ddma') return `${districtName(S.district)} District`;
  if (S.desk === 'local') return `${districtName(S.district)} · ${unitName()}`;
  if (S.desk === 'public') return `${districtName(S.district)} · ${unitName()}`;
  return deskMeta().scope;
}
function districtRows() { return IBF.districtRows(S.hazard, S.horizon); }
function unitRows(dc) { return IBF.unitForecast(S.hazard, S.horizon, dc || S.district); }
function activePast() { return S.pastKey ? IBF.pastByKey(S.pastKey) : null; }
function liveDistrictRows() { const past = activePast(); return past ? IBF.pastDistrictRows(past) : districtRows(); }
function liveUnitRows(dc) { const past = activePast(); return past ? IBF.pastUnitRows(past, dc || S.district) : unitRows(dc); }
function viewingDistrict() {
  if (S.desk === 'ddma' || S.desk === 'local' || S.desk === 'public') return true;
  return S.mapLevel === 'district';
}
function visibleRows() {
  if (S.desk === 'local' || S.desk === 'public') return liveUnitRows(S.district).filter((u) => u.id === S.unit);
  if (S.desk === 'ddma') return liveUnitRows(S.district);
  if (viewingDistrict()) return liveUnitRows(S.district);
  return liveDistrictRows();
}
function selectedRow() {
  const list = viewingDistrict() || S.desk === 'ddma' ? liveUnitRows(S.district) : liveDistrictRows();
  return list.find((r) => r.id === S.selected) || list.slice().sort((a, b) => b.score - a.score)[0];
}
function pageSlice(list, key) {
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const n = Math.min(Math.max(1, S.pages[key] || 1), pages);
  S.pages[key] = n;
  return { rows: list.slice((n - 1) * PAGE_SIZE, n * PAGE_SIZE), n, pages, total: list.length };
}
function pager(key, info) {
  return `<div class="pager">
    <button type="button" data-pager="${key}" data-dir="-1" ${info.n <= 1 ? 'disabled' : ''}>Previous</button>
    <span>Page ${info.n} of ${info.pages} · ${info.total} rows</span>
    <button type="button" data-pager="${key}" data-dir="1" ${info.n >= info.pages ? 'disabled' : ''}>Next</button>
  </div>`;
}
function analogNote(analog) {
  if (!analog) return '';
  return `<button type="button" class="note analogbtn" data-past="${esc(IBF.pastKey(analog))}">Closest past event: <b>${analog.year} ${esc(analog.name)}</b>. ${esc(analog.note)} <span>Open this event on the map, with affected areas and relief.</span></button>`;
}
function pastBanner() {
  const past = activePast();
  if (!past) return '';
  return `<div class="note pastbar"><b>Showing ${past.year} ${esc(past.name)}</b> — map, affected areas and relief for that event. <button type="button" class="btn" data-clearpast>Back to current forecast</button></div>`;
}
function openPast(key) {
  if (!IBF.pastByKey(key)) return;
  S.pastKey = key;
  if (S.desk === 'command' || S.desk === 'tangedco') { S.mapLevel = 'state'; S.selected = ''; }
  render();
}
function worst(list) { return list.slice().sort((a, b) => b.score - a.score)[0]; }
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('on'), 2400);
}
function remapPackets(store) {
  const next = {};
  let changed = false;
  ['pre', 'during', 'post'].forEach((phase) => {
    const used = [];
    next[phase] = (store[phase] || []).map((row) => {
      const fresh = Object.assign({}, row);
      if (!fresh.key) { fresh.key = fresh.id; changed = true; }
      const id = IBF.packetCode(fresh.from);
      if (fresh.id !== id) { fresh.id = id; changed = true; }
      used.push(fresh.key);
      return fresh;
    });
  });
  if (changed) savePackets(next);
  return next;
}
function loadPackets() {
  try {
    const raw = localStorage.getItem('ibf_packets_tn_v1');
    if (raw) return remapPackets(JSON.parse(raw));
  } catch (e) { /* demo storage may be blocked */ }
  return JSON.parse(JSON.stringify(IBF.PACKETS));
}
function savePackets(p) {
  try { localStorage.setItem('ibf_packets_tn_v1', JSON.stringify(p)); } catch (e) { /* ignore */ }
}
let PACKETS = loadPackets();
function remapReports(list) {
  const used = [];
  let changed = false;
  const next = list.map((row) => {
    const fresh = Object.assign({}, row);
    if (!fresh.key) { fresh.key = fresh.id; changed = true; }
    const id = IBF.reportCode(fresh.district, fresh.unit);
    if (fresh.id !== id) { fresh.id = id; changed = true; }
    used.push(fresh.key);
    return fresh;
  });
  if (changed) saveReports(next);
  return next;
}
function loadReports() {
  try {
    const raw = localStorage.getItem('ibf_reports_tn_v1');
    if (raw) return remapReports(JSON.parse(raw));
  } catch (e) { /* demo storage may be blocked */ }
  return JSON.parse(JSON.stringify(IBF.REPORTS));
}
function saveReports(list) {
  try { localStorage.setItem('ibf_reports_tn_v1', JSON.stringify(list)); } catch (e) { /* ignore */ }
}
let REPORTS = loadReports();

function saveSession() {
  try {
    sessionStorage.setItem('ibf_session', JSON.stringify({
      signedIn: S.signedIn, user: S.user, desk: S.desk, district: S.district, unit: S.unit, portal: S.portal,
    }));
  } catch (e) { /* ignore */ }
}
function loadSession() {
  try {
    const raw = sessionStorage.getItem('ibf_session');
    if (!raw) return;
    const s = JSON.parse(raw);
    if (s.desk === 'public') {
      S.gate = false; S.desk = 'public'; S.district = s.district || 'CHN';
      S.unit = s.unit || (IBF.unitsOf(S.district).find((u) => u.code === 'Z15') || IBF.unitsOf(S.district)[0] || {}).id || '';
      S.mapLevel = 'district'; S.selected = S.unit;
    } else if (s.signedIn && IBF.UF_ACCOUNTS && IBF.UF_ACCOUNTS[s.user]) {
      applyUfAccount(s.user);
    } else if (s.signedIn && IBF.ACCOUNTS[s.user]) {
      applyAccount(s.user);
    }
  } catch (e) { /* ignore */ }
}
function applyAccount(user) {
  const a = IBF.ACCOUNTS[user];
  if (!a) return;
  S.signedIn = true;
  S.gate = false;
  S.ufGate = false;
  S.portal = 'officer';
  S.user = user;
  S.desk = a.desk;
  S.district = a.district || 'CHN';
  const units = IBF.unitsOf(S.district);
  const match = a.unitCode ? units.find((u) => u.code === a.unitCode) : null;
  S.unit = (match || units[0] || {}).id || '';
  S.page = 'dashboard';
  S.ufOpen = '';
  S.ufEdit = false;
  S.mapLevel = a.desk === 'command' || a.desk === 'tangedco' ? 'state' : 'district';
  S.selected = S.mapLevel === 'state' ? '' : S.unit;
  saveSession();
}

let loginIntro = true;
function loginHtml() {
  const typed = (S.loginUser || '').trim().toLowerCase();
  const hint = IBF.ACCOUNTS[typed];
  const intro = loginIntro && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  loginIntro = false;
  const ev = IBF.EVENT || {};
  const ticker = [
    `<b class="tk red">Red</b> Heavy to very heavy rain · Chennai, Chengalpattu, Tiruvallur · next 48 h`,
    `<b class="tk orange">Orange</b> Coastal and delta districts · be prepared for water-logging`,
    `<b class="tk gold">Track</b> Depression over the Bay of Bengal moving west-northwest`,
    `<b class="tk">Event</b> ${esc(ev.id || '')} · issued ${esc(ev.issued || '')}`,
    `<b class="tk">Note</b> Demonstration data only — not an official warning`,
  ].map((x) => `<span>${x}</span>`).join('');
  return `<main class="login ${intro ? 'intro' : ''}" id="login">
    <canvas id="lgcv" aria-hidden="true"></canvas>
    <div class="lg-tip" id="lgtip" hidden></div>
    <header class="lg-top">
      <div class="lg-tricolor" aria-hidden="true"></div>
      <div class="lg-topbar">
        <div class="lg-gov">
          <svg class="lg-emblem" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="2"/>
            <circle cx="24" cy="24" r="15" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3" class="lg-emblem-ring"/>
            <path d="M12 28c4-3 8-3 12 0s8 3 12 0M12 33c4-3 8-3 12 0s8 3 12 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <path d="M24 9v12M19 15l5-6 5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div>
            <b>Government of Tamil Nadu</b>
            <span>தமிழ்நாடு அரசு · Disaster management · Demonstration</span>
          </div>
        </div>
        <div class="lg-status">
          <span class="lg-live"><i></i>Monitoring</span>
          <span class="lg-clock" id="lgclock"></span>
        </div>
      </div>
    </header>
    <div class="login-wrap">
      <section class="login-brand">
        <p class="kicker">TN-SMART · State emergency operations</p>
        <h1>Impact-Based<br><span class="lg-grad">Forecasting</span></h1>
        <p class="lg-lead">Sign in to see what the hazard may do across all 38 districts, then down to each taluk or GCC zone — and what officers should do next.</p>
        <div class="login-stats">
          <div><b data-count="38">38</b><span>Districts</span></div>
          <div><b data-count="315">315</b><span>Taluks and zones</span></div>
          <div><b data-count="5">5</b><span>Hazards</span></div>
        </div>
        <div class="lg-legend" aria-label="Map legend">
          <span><i class="red"></i>Take action</span>
          <span><i class="orange"></i>Be prepared</span>
          <span><i class="yellow"></i>Be aware</span>
          <span><i class="none"></i>No alert</span>
        </div>
        <p class="login-help">Hover the map to read a district and its alert. Public users can open the advisory without an officer account.</p>
      </section>
      <section class="login-card" aria-labelledby="lgtitle">
        <div class="lg-cardbar" aria-hidden="true"></div>
        <div class="lg-cardhead">
          <div class="lg-lock" aria-hidden="true">
            <svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="15" r="1.6" fill="currentColor"/></svg>
          </div>
          <div>
            <p class="kicker dark">Officer sign-in</p>
            <h2 id="lgtitle">அலுவலர் உள்நுழைவு</h2>
          </div>
        </div>
        <p class="muted small">The desk and jurisdiction come from the account. They are not chosen after sign-in.</p>
        <form id="loginForm" novalidate>
          <label for="lu">User ID</label>
          <div class="lg-field">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            <input id="lu" value="${esc(S.loginUser)}" autocomplete="username" spellcheck="false" placeholder="e.g. state_command">
          </div>
          <label for="lp">Password</label>
          <div class="passrow">
            <div class="lg-field">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M11.6 12H20M17 12v3M20 12v2.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
              <input id="lp" type="${S.showPass ? 'text' : 'password'}" value="${esc(S.loginPass)}" autocomplete="current-password" placeholder="Password">
            </div>
            <button type="button" class="chip" data-showpass aria-pressed="${S.showPass ? 'true' : 'false'}">${S.showPass ? 'Hide' : 'Show'}</button>
          </div>
          <div class="login-known ${hint ? 'ok' : ''}">
            <span>Desk</span><b id="ldesk">${hint ? esc(hint.role) : '—'}</b>
            <span>Duty</span><b id="lduty">${hint ? esc(hint.duty) : 'Enter a demonstration user ID'}</b>
          </div>
          <p class="login-err" id="lerr" role="alert"></p>
          <button class="btn primary big block lg-submit" type="submit"><span>Sign in</span><i class="lg-spin" aria-hidden="true"></i></button>
        </form>
        <div class="demoacc">
          <p><b>Demonstration accounts</b> · password <span class="mono">demo</span></p>
          <div class="demo-chips">
            ${Object.keys(IBF.ACCOUNTS).map((u) => `<button type="button" class="dchip ${typed === u ? 'on' : ''}" data-fill="${u}" title="${esc(IBF.ACCOUNTS[u].duty)}"><b>${u}</b><small>${esc(IBF.ACCOUNTS[u].duty)}</small></button>`).join('')}
          </div>
        </div>
        <div class="lg-links">
          <button type="button" class="lg-link" data-urbanlogin>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15c3-2 6-2 9 0s6 2 9 0M3 19c3-2 6-2 9 0s6 2 9 0M7 11V5h10v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span><b>Urban flood</b><small>Line-department login</small></span>
          </button>
          <button type="button" class="lg-link" data-public>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19L12 3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 10v4.5M12 17.2v.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            <span><b>Public advisory</b><small>No account needed</small></span>
          </button>
          <button type="button" class="lg-link" data-help>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .8-1 1.5v.4M12 16.8v.1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            <span><b>Help</b><small>How to sign in</small></span>
          </button>
        </div>
        <p class="note">${esc(IBF.DEMO_NOTE)} This sign-in is for the prototype only.</p>
      </section>
    </div>
    <footer class="lg-foot">
      <div class="lg-ticker" aria-label="Current advisories (demonstration)">
        <b class="lg-ticker-tag">Advisory</b>
        <div class="lg-ticker-view"><div class="lg-ticker-track">${ticker}${ticker.replace(/<span>/g, '<span aria-hidden="true">')}</div></div>
      </div>
      <p class="lg-legal">TN-SMART · Impact-based forecasting demonstration · Dummy data · Best viewed in Chrome, Edge or Firefox</p>
    </footer>
  </main>`;
}

function shell(inner) {
  const d = deskMeta();
  const a = account();
  return `<div class="app">
    <aside class="side">
      <div class="brand"><b>TN-SMART IBF</b><span>Tamil Nadu · 38 districts</span></div>
      ${PAGES.map((p) => `<button class="navbtn ${S.page === p.id ? 'on' : ''}" data-page="${p.id}"><span>${esc(S.lang === 'ta' ? p.ta : p.en)}</span><small>${esc(p.hint)}</small></button>`).join('')}
      <div class="foot">Demonstration build<br>${esc(a ? a.role : d.name)}</div>
    </aside>
    <div class="main">
      <header class="top">
        <div class="who"><b>${esc(a ? a.name : d.name)}</b><span>${esc(scopeLabel())} · ${esc(a ? a.duty : d.who)}</span></div>
        <div class="top-actions">
          ${S.desk === 'command' || S.desk === 'tangedco' ? `<select class="chip" data-district aria-label="District"><option value="ALL" ${S.mapLevel === 'state' ? 'selected' : ''}>All</option>${IBF.districts().map((x) => `<option value="${x.code}" ${S.mapLevel === 'district' && x.code === S.district ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>` : ''}
          <button class="chip" data-lang>${S.lang === 'en' ? 'தமிழ்' : 'English'}</button>
          <button class="chip helpbtn" data-help aria-label="Help for this page">Help</button>
          <button class="chip" data-home>Sign out</button>
        </div>
      </header>
      <div class="page" id="main">${inner}</div>
    </div>
  </div>`;
}

function viewAlert() {
  const list = visibleRows();
  return list.length ? worst(list).alert : 'Green';
}
function alertPlaceCode() {
  if (S.desk === 'local' || S.desk === 'public') return S.district + '-' + IBF.placeCode(unitName());
  if (viewingDistrict()) return S.district;
  return 'TN';
}
function alertBar() {
  const a = viewAlert();
  const id = IBF.alertCode(S.hazard);
  const tip = `${hz().name} incident · Tamil Nadu · 2026 · 24 Dec`;
  return `<div class="alertbar ${a}"><div><span class="pulse"></span><b>${esc(hz().name)}</b> <span class="alertbadge">${esc(a)}</span><div>${esc(IBF.ALERTS[a].label)} · valid ${esc(IBF.EVENT.valid)}</div></div><div class="small alertid" title="${esc(tip)}">${esc(id)}</div></div>`;
}
function alertCounts(list) {
  const counts = { Red: 0, Orange: 0, Yellow: 0, Green: 0 };
  list.forEach((r) => { counts[r.alert] = (counts[r.alert] || 0) + 1; });
  return counts;
}
function pastPanel() {
  const past = activePast();
  const rows = viewingDistrict() || S.desk === 'ddma' || S.desk === 'local' ? liveUnitRows(S.district) : liveDistrictRows();
  const hit = rows.filter((r) => r.alert === 'Red' || r.alert === 'Orange' || (r.kind === 'district' && (past.zones || []).indexOf(r.code) >= 0));
  const people = rows.reduce((s, r) => s + r.people, 0);
  const camps = rows.reduce((s, r) => s + r.camps, 0);
  const place = viewingDistrict() || S.desk === 'ddma' || S.desk === 'local' ? districtName(S.district) : 'Tamil Nadu';
  return `<article class="card">
    <div class="card-h"><h3>${past.year} ${esc(past.name)}</h3><span class="muted small">${esc(place)}</span></div>
    <div class="card-b">
      <p>${esc(past.note)}</p>
      <p class="muted small">Affected</p>
      <dl class="detail">
        <dt>People affected</dt><dd>${fmt(people)}</dd>
        <dt>Places hit</dt><dd>${hit.length}</dd>
        <dt>Rain in that spell</dt><dd>${past.rain} mm</dd>
      </dl>
      <div class="actionlist">${hit.slice(0, 12).map((r) => `<button type="button" data-pick="${r.id}"><span class="pill ${r.alert}">${r.alert}</span> ${esc(r.name)}</button>`).join('')}</div>
      <p class="muted small">Relief</p>
      <dl class="detail">
        <dt>Relief camps opened</dt><dd>${fmt(camps)}</dd>
        <dt>Impact window</dt><dd>${past.hours} h</dd>
        <dt>Reported loss</dt><dd>₹ ${fmt(past.lossCr)} crore</dd>
      </dl>
      <button type="button" class="btn" data-clearpast>Back to current forecast</button>
    </div>
  </article>`;
}
function statePanel(analog) {
  if (activePast()) return pastPanel();
  const rows = liveDistrictRows().slice().sort((a, b) => b.score - a.score);
  const counts = alertCounts(rows);
  const people = rows.reduce((s, r) => s + r.people, 0);
  const hit = rows.reduce((s, r) => s + r.wardsHit, 0);
  const camps = rows.reduce((s, r) => s + r.camps, 0);
  const action = rows.filter((r) => r.alert === 'Red' || r.alert === 'Orange');
  return `<article class="card">
    <div class="card-h"><h3>What this means for Tamil Nadu</h3><span class="muted small">38 districts</span></div>
    <div class="card-b">
      <p>Statewide impact for every district. Open a district on the map to see its taluks.</p>
      <div class="countrow">${['Red', 'Orange', 'Yellow', 'Green'].map((k) => `<span class="pill ${k}">${k} ${counts[k]}</span>`).join('')}</div>
      <dl class="detail">
        <dt>People likely affected</dt><dd>${fmt(people)}</dd>
        <dt>Districts needing action</dt><dd>${action.length}</dd>
        <dt>Taluks / zones at risk</dt><dd>${fmt(hit)}</dd>
        <dt>Relief camps to ready</dt><dd>${fmt(camps)}</dd>
      </dl>
      <p class="muted small">Districts needing action</p>
      <div class="actionlist">${action.map((r) => `<button type="button" data-open-district="${r.code}"><span class="pill ${r.alert}">${r.alert}</span> ${esc(r.name)}</button>`).join('') || '<span class="muted small">No district is on Orange or Red.</span>'}</div>
      ${analogNote(analog)}
      <button class="btn primary" data-page="forecast">Open full impact forecast</button>
    </div>
  </article>`;
}
function districtPanel(analog) {
  if (activePast()) return pastPanel();
  const units = liveUnitRows(S.district).slice().sort((a, b) => b.score - a.score);
  const dist = liveDistrictRows().find((r) => r.code === S.district) || units[0];
  const sel = units.find((u) => u.id === S.selected) || null;
  const counts = alertCounts(units);
  const people = units.reduce((s, u) => s + u.people, 0);
  const unitWord = S.district === 'CHN' ? 'zones' : 'taluks';
  return `<article class="card">
    <div class="card-h"><h3>What this means for ${esc(districtName(S.district))}</h3><span class="pill ${dist.alert}">${dist.alert}</span></div>
    <div class="card-b">
      <p>${esc(dist.action)}</p>
      <div class="countrow">${['Red', 'Orange', 'Yellow', 'Green'].map((k) => `<span class="pill ${k}">${k} ${counts[k]}</span>`).join('')}</div>
      <dl class="detail">
        <dt>People likely affected</dt><dd>${fmt(people)}</dd>
        <dt>${unitWord === 'zones' ? 'Zones' : 'Taluks'} at risk</dt><dd>${units.filter((u) => u.alert === 'Orange' || u.alert === 'Red').length}</dd>
        <dt>Relief camps to ready</dt><dd>${fmt(units.reduce((s, u) => s + u.camps, 0))}</dd>
      </dl>
      ${sel ? `<p><span class="pill ${sel.alert}">${sel.alert}</span> <b>${esc(sel.name)}</b></p><p>${esc(sel.action)}</p>
        <dl class="detail"><dt>People in this ${sel.kind === 'zone' ? 'zone' : 'taluk'}</dt><dd>${fmt(sel.people)}</dd><dt>Likely water depth</dt><dd>${sel.depth ? sel.depth + ' cm' : 'Not a flood metric'}</dd></dl>`
        : `<p class="muted small">Select a ${unitWord === 'zones' ? 'zone' : 'taluk'} on the map for the local action.</p>`}
      <p class="muted small">${unitWord === 'zones' ? 'Zones' : 'Taluks'} in this district</p>
      <div class="actionlist">${units.map((u) => `<button type="button" data-pick="${u.id}"><span class="pill ${u.alert}">${u.alert}</span> ${esc(u.name)}</button>`).join('')}</div>
      ${analogNote(analog)}
      <button class="btn primary" data-page="forecast">Open full impact forecast</button>
    </div>
  </article>`;
}
function localPanel(analog) {
  if (activePast()) return pastPanel();
  const sel = liveUnitRows(S.district).find((u) => u.id === S.unit) || liveUnitRows(S.district)[0];
  return `<article class="card">
    <div class="card-h"><h3>What this means for ${esc(sel.name)}</h3><span class="pill ${sel.alert}">${sel.alert}</span></div>
    <div class="card-b">
      <p>${esc(sel.action)}</p>
      <dl class="detail">
        <dt>People likely affected</dt><dd>${fmt(sel.people)}</dd>
        <dt>Local units likely hit</dt><dd>${sel.wardsHit}</dd>
        <dt>Likely water depth</dt><dd>${sel.depth ? sel.depth + ' cm' : 'Not a flood metric'}</dd>
        <dt>Power consumers at risk</dt><dd>${fmt(sel.power)}</dd>
      </dl>
      ${analogNote(analog)}
      <button class="btn primary" data-page="forecast">Open full impact forecast</button>
    </div>
  </article>`;
}
function meaningPanel(analog) {
  if (S.desk === 'local') return localPanel(analog);
  if (!viewingDistrict()) return statePanel(analog);
  return districtPanel(analog);
}
function kpiRow(list) {
  const people = list.reduce((s, z) => s + z.people, 0);
  const hit = list.reduce((s, z) => s + z.wardsHit, 0);
  const camps = list.reduce((s, z) => s + z.camps, 0);
  const red = list.filter((z) => z.alert === 'Red' || z.alert === 'Orange').length;
  const unitWord = viewingDistrict() || S.desk === 'ddma' || S.desk === 'local' ? 'Taluks / zones' : 'Districts';
  return `<div class="kpis">
    <div class="kpi"><span>${unitWord} needing action</span><b>${red}</b><small>Orange or Red impact</small></div>
    <div class="kpi"><span>People likely affected</span><b>${fmt(people)}</b><small>From exposure × forecast</small></div>
    <div class="kpi"><span>${viewingDistrict() || S.desk === 'ddma' ? 'Local units hit' : 'Taluks / zones at risk'}</span><b>${fmt(hit)}</b><small>Impact, not rainfall alone</small></div>
    <div class="kpi"><span>Relief camps to ready</span><b>${fmt(camps)}</b><small>Suggested for this horizon</small></div>
  </div>`;
}
function hazardTools() {
  return `<div class="toolbar">
    <div class="seg">${IBF.HAZARDS.map((h) => `<button class="${S.hazard === h.id ? 'on' : ''}" data-hazard="${h.id}">${esc(h.name)}</button>`).join('')}</div>
    <div class="seg">${series().map((p, i) => `<button class="${S.horizon === i ? 'on' : ''}" data-horizon="${i}">${esc(p.h)}</button>`).join('')}</div>
  </div>`;
}
function mapTitle(title) {
  const past = activePast();
  return past ? `${past.year} ${past.name} · ${title}` : title;
}
function pageMapBlock() {
  const pt = series()[S.horizon];
  const analog = IBF.analogues(S.hazard, S.hazard === 'heat' ? 0 : pt.rain)[0];
  const title = S.mapLevel === 'state' && S.desk !== 'ddma' && S.desk !== 'local' ? 'Tamil Nadu' : districtName(S.district);
  return `<div class="grid2 mapblock">${mapCard(mapTitle(title))}${meaningPanel(analog)}</div>`;
}
function mapCard(title) {
  const dist = districtName(S.district);
  return `<article class="card">
    <div class="card-h"><h3>${esc(title)}</h3>
      <div class="crumb">
        <button data-maplevel="state">Tamil Nadu</button>
        ${S.mapLevel === 'district' ? ` › <button data-maplevel="district">${esc(dist)}</button>` : ''}
      </div>
    </div>
    <div class="mapwrap" id="map"></div>
    <div class="legend">${Object.keys(IBF.ALERTS).map((k) => `<span><i style="background:${IBF.ALERTS[k].color}"></i>${k} · ${IBF.ALERTS[k].label}</span>`).join('')}</div>
  </article>`;
}
function canOpenDistrict(dc) {
  if (S.desk === 'command' || S.desk === 'tangedco' || S.desk === 'public') return true;
  return dc === S.district;
}
function paintMap() {
  const el = $('map');
  if (!el) return;
  const df = {};
  liveDistrictRows().forEach((r) => { df[r.code] = r; });
  const uf = S.mapLevel === 'district' ? liveUnitRows(S.district) : [];
  IBF.Map.render(el, {
    level: S.mapLevel === 'district' ? 'zones' : 'state',
    district: S.district,
    selected: S.selected,
    info: (f) => {
      if (f.kind === 'd') {
        const d = df[f.code] || { alert: 'Green' };
        const open = canOpenDistrict(f.code);
        return { alert: open ? d.alert : 'Green', color: open ? null : '#e6edf3', text: open ? `${d.alert} impact` : 'Outside this desk' };
      }
      const z = uf.find((x) => x.id === f.code);
      if (!z) return { alert: 'Green', text: f.name };
      const mine = S.desk !== 'local' || f.code === S.unit;
      return { alert: mine ? z.alert : 'Green', color: mine ? null : '#e6edf3', text: mine ? `${z.alert} · ${fmt(z.people)} people` : 'Outside this desk' };
    },
  });
}

function dashboard() {
  const list = visibleRows();
  const top = worst(list);
  const pt = series()[S.horizon];
  const analog = IBF.analogues(S.hazard, pt.rain)[0];
  const impactLine = !viewingDistrict()
    ? `${list.filter((z) => z.alert === 'Red' || z.alert === 'Orange').length} districts need action`
    : S.desk === 'local'
      ? `${top.alert} in ${esc(top.name)}`
      : `${list.filter((z) => z.alert === 'Red' || z.alert === 'Orange').length} taluks / zones need action`;
  return `${alertBar()}
    <h2>Command dashboard</h2>
    <p class="lead">One screen for the duty officer. Impact forecast first, then the Tamil Nadu map, then the action for <b>${esc(scopeLabel())}</b>.</p>
    <p class="note">${esc(IBF.DEMO_NOTE)}</p>
    ${hazardTools()}
    ${kpiRow(list)}
    <div class="chain">
      <div><span>1 · Hazard forecast</span><b>${S.hazard === 'heat' ? pt.temp + ' °C' : S.hazard === 'cyclone' ? pt.wind + ' km/h' : pt.rain + ' mm'} · ${esc(pt.h)}</b></div>
      <div><span>2 · Exposure</span><b>${fmt(list.reduce((s, z) => s + z.pop, 0))} people in view</b></div>
      <div><span>3 · Likely impact</span><b>${impactLine}</b></div>
      <div><span>4 · Action</span><b>${esc(IBF.ALERTS[viewAlert()].label)}</b></div>
    </div>
    <div class="grid2">
      ${mapCard(mapTitle(S.mapLevel === 'state' ? 'Tamil Nadu impact map' : districtName(S.district) + ' taluks / zones'))}
      ${meaningPanel(analog)}
    </div>`;
}

function forecastReading(z) {
  const observed = z.observed || 0;
  if (observed > z.wardsHit) return 'Observed higher than forecast';
  if (observed < z.wardsHit) return 'Forecast still ahead of observation';
  return 'In line';
}
function forecastPage() {
  const list = visibleRows().slice().sort((a, b) => b.score - a.score);
  const sel = list.find((z) => z.id === S.selected) || null;
  const people = list.reduce((s, z) => s + z.people, 0);
  const action = list.filter((z) => z.alert === 'Red' || z.alert === 'Orange').length;
  const sheet = sel ? `<article class="card">
        <div class="card-h"><h3>${esc(sel.name)} impact sheet</h3><span class="pill ${sel.alert}">${sel.alert}</span></div>
        <div class="card-b">
          <p>${esc(sel.ta || '')}</p>
          <p>${esc(sel.action)}</p>
          <dl class="detail">
            <dt>Population</dt><dd>${fmt(sel.pop)}</dd>
            <dt>People likely affected</dt><dd>${fmt(sel.people)}</dd>
            <dt>Roads likely disrupted</dt><dd>${sel.roads}</dd>
            <dt>Consumers at power risk</dt><dd>${fmt(sel.power)}</dd>
            <dt>Relief camps suggested</dt><dd>${sel.camps}</dd>
            <dt>Observed DURING reports</dt><dd>${sel.observed || 0}</dd>
            <dt>Forecast and observation</dt><dd>${esc(forecastReading(sel))}</dd>
          </dl>
          ${sel.kind === 'district' && (S.desk === 'command' || S.desk === 'tangedco') ? `<button class="btn" data-open-district="${sel.code}">Open ${esc(sel.name)} taluks</button>` : ''}
        </div>
      </article>` : `<article class="card">
        <div class="card-h"><h3>${viewingDistrict() ? esc(districtName(S.district)) + ' impact sheet' : 'Tamil Nadu impact sheet'}</h3></div>
        <div class="card-b">
          <p>${viewingDistrict() ? `Figures below cover every taluk and zone in ${esc(districtName(S.district))}. Select a row for one place.` : 'Figures below cover all 38 districts. Select a district row, or open it, to see taluks.'}</p>
          <dl class="detail">
            <dt>People likely affected</dt><dd>${fmt(people)}</dd>
            <dt>${viewingDistrict() ? 'Taluks / zones needing action' : 'Districts needing action'}</dt><dd>${action}</dd>
            <dt>Places in this view</dt><dd>${list.length}</dd>
          </dl>
        </div>
      </article>`;
  const page = pageSlice(list, 'forecast');
  return `${alertBar()}
    <h2>Impact forecast</h2>
    <p class="lead">${viewingDistrict() ? `Map, division impacts and the hazard chart for ${esc(districtName(S.district))}.` : 'Map, district impacts and the hazard chart for Tamil Nadu. Open a district to see its taluks.'}</p>
    ${hazardTools()}
    ${pageMapBlock()}
    <article class="card" style="margin-top:14px">
      <div class="card-h"><h3>${viewingDistrict() ? 'Taluk / zone divisions' : 'District divisions'}</h3><span class="muted small">Select a row</span></div>
      <div class="tscroll"><table class="data">
        <thead><tr><th>Division</th><th>Alert</th><th>People</th><th>At risk</th><th>Observed</th><th>Depth</th><th>Camps</th><th>Reading</th></tr></thead>
        <tbody>${page.rows.map((z) => `<tr data-pick="${z.id}" class="${S.selected === z.id ? 'on' : ''}"><td><b>${esc(z.code)}</b> ${esc(z.name)}${z.ta ? `<div class="muted small">${esc(z.ta)}</div>` : ''}</td><td><span class="pill ${z.alert}">${z.alert}</span></td><td>${fmt(z.people)}</td><td>${z.wardsHit}</td><td>${z.observed || 0}</td><td>${z.depth ? z.depth + ' cm' : '—'}</td><td>${z.camps}</td><td>${esc(forecastReading(z))}</td></tr>`).join('')}</tbody>
      </table></div>
      ${pager('forecast', page)}
    </article>
    <div class="grid2" style="margin-top:14px">
      ${sheet}
      <article class="card"><div class="card-h"><h3>Hazard forecast, ${esc(hz().unit)}</h3></div><div class="card-b">${sparkSvg()}</div></article>
    </div>`;
}

function statusPill(status) {
  const tone = status === 'Verified' || status === 'Received' ? 'Green'
    : status === 'Returned' ? 'Red'
    : status === 'Submitted' || status === 'Delayed' || status === 'Pending' ? 'Orange' : 'grey';
  return `<span class="pill ${tone}">${esc(status)}</span>`;
}
function collectPlace() {
  const dc = S.collectDistrict || S.district;
  const units = IBF.unitsOf(dc);
  if (S.desk === 'local') return { dc: S.district, unit: unitName() || (units[0] && units[0].name) || '' };
  const unit = S.collectUnit || 'Whole district';
  return { dc, unit };
}
function reportVisible(r) {
  if (S.desk === 'command' || S.desk === 'tangedco') return true;
  if (r.district !== S.district) return false;
  if (S.desk === 'local') return r.desk === 'local' && (!r.unit || r.unit === unitName() || r.from.indexOf(unitName()) >= 0);
  return true;
}
function canVerify(r) {
  if (r.status !== 'Submitted') return false;
  if (S.desk === 'ddma') return r.district === S.district && (r.desk === 'local' || r.desk === 'tangedco');
  if (S.desk === 'command') return r.desk === 'ddma' || r.desk === 'tangedco' || r.desk === 'command';
  return false;
}
function captureDraft() {
  const form = $('collectForm');
  if (!form) return;
  form.querySelectorAll('[name]').forEach((el) => { S.draft[el.name] = el.value; });
  if ($('collectDistrict')) S.collectDistrict = $('collectDistrict').value;
  if ($('collectUnit')) S.collectUnit = $('collectUnit').value;
}
function draftVal(name, fallback) {
  return S.draft[name] != null ? S.draft[name] : (fallback || '');
}
function fieldSummary(fields) {
  const labels = [].concat(IBF.FORM_FIELDS.pre, IBF.FORM_FIELDS.during, IBF.FORM_FIELDS.post);
  return Object.keys(fields || {}).map((k) => {
    const f = labels.find((x) => x.k === k);
    return `${f ? f.label : k}: ${fields[k]}`;
  }).join('. ');
}
function collectFormHtml() {
  const locked = S.phase === 'post' && !S.postOpen;
  const place = collectPlace();
  const dc = place.dc;
  const units = IBF.unitsOf(dc);
  const fmtMeta = IBF.FORMATS.find((f) => f.id === S.collectFormat) || IBF.FORMATS[0];
  const districtPick = (S.desk === 'command' || S.desk === 'tangedco')
    ? `<div class="field"><label for="collectDistrict">District</label><select id="collectDistrict" name="district">${IBF.districts().map((d) => `<option value="${d.code}" ${d.code === dc ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select></div>`
    : `<div class="field"><label>District</label><input value="${esc(districtName(S.district))}" disabled></div>`;
  const unitPick = S.desk === 'local'
    ? `<div class="field"><label>Taluk or zone</label><input value="${esc(place.unit)}" disabled></div>`
    : `<div class="field"><label for="collectUnit">Taluk or zone</label><select id="collectUnit" name="unit"><option value="Whole district" ${place.unit === 'Whole district' ? 'selected' : ''}>Whole district</option>${units.map((u) => `<option value="${esc(u.name)}" ${u.name === place.unit ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select></div>`;

  let body = '';
  if (S.collectFormat === 'form') {
    body = (IBF.FORM_FIELDS[S.phase] || []).map((f) => `<div class="field"><label for="f_${f.k}">${esc(f.label)} <span class="muted">(${esc(f.unit)})</span></label><input id="f_${f.k}" name="${f.k}" inputmode="numeric" value="${esc(draftVal(f.k))}"></div>`).join('')
      + `<div class="field wide"><label for="f_note">Note</label><textarea id="f_note" name="note">${esc(draftVal('note'))}</textarea></div>`;
  } else if (S.collectFormat === 'csv') {
    body = `<div class="field wide"><label for="csvText">Paste CSV</label><textarea id="csvText" name="csv">${esc(draftVal('csv'))}</textarea>
      <div class="sample">${esc(IBF.CSV_HEADER)}\nduring,CUD,Cuddalore,420,6,3,Water in low streets</div>
      <p><button type="button" class="btn" data-sample="csv">Fill sample CSV</button></p></div>
      <div class="field wide"><label for="csvFile">Or upload a CSV file</label><input id="csvFile" type="file" accept=".csv,text/csv"></div>`;
  } else if (S.collectFormat === 'json') {
    body = `<div class="field wide"><label for="jsonText">Paste JSON</label><textarea id="jsonText" name="json">${esc(draftVal('json'))}</textarea>
      <div class="sample">{"phase":"during","district":"MDU","taluk":"Madurai South","people":180,"places":3,"camps":2,"note":"Camp count from taluk"}</div>
      <p><button type="button" class="btn" data-sample="json">Fill sample JSON</button></p></div>
      <div class="field wide"><label for="jsonFile">Or upload a JSON file</label><input id="jsonFile" type="file" accept=".json,application/json"></div>`;
  } else if (S.collectFormat === 'text') {
    body = `<div class="field wide"><label for="textBody">Situation text</label><textarea id="textBody" name="text">${esc(draftVal('text'))}</textarea></div>`;
  } else if (S.collectFormat === 'file') {
    body = `<div class="field wide"><label for="reportFile">Photo or document</label><input id="reportFile" type="file" accept="image/*,.pdf,.doc,.docx,.xls,.xlsx">
      <p class="muted small">${S.draft.fileName ? 'Selected: ' + esc(S.draft.fileName) : 'The demonstration stores the file name with the report.'}</p></div>
      <div class="field wide"><label for="fileNote">What this file shows</label><textarea id="fileNote" name="fileNote">${esc(draftVal('fileNote'))}</textarea></div>`;
  } else {
    body = `<div class="field wide"><p>Automatic feeds arrive on their own. Officers do not type these figures.</p>
      <div class="tscroll"><table class="data"><thead><tr><th>Feed</th><th>Stage</th><th>Last</th><th>Health</th></tr></thead>
      <tbody>${IBF.FEEDS.map((f) => `<tr><td>${esc(f.name)}</td><td>${esc(f.phase)}</td><td>${esc(f.last)}</td><td>${esc(f.health)}</td></tr>`).join('')}</tbody></table></div></div>`;
  }

  return `<article class="card">
    <div class="card-h"><h3>Collect a ${esc(S.phase.toUpperCase())} report</h3><span class="muted small">${esc(fmtMeta.name)}</span></div>
    <div class="card-b">
      <p class="muted small">Choose the format the report arrived in. The figures stay in ${esc(S.phase.toUpperCase())} until a verifying officer accepts them.</p>
      <div class="formats">${IBF.FORMATS.map((f) => `<button type="button" class="${S.collectFormat === f.id ? 'on' : ''}" data-format="${f.id}"><b>${esc(f.name)}</b><small>${esc(f.hint)}</small></button>`).join('')}</div>
      ${locked ? `<p class="note">POST collection opens after State Command marks the event as receding.</p>${S.desk === 'command' ? '<p><button type="button" class="btn primary" data-openpost>Mark event receding and open POST</button></p>' : ''}` : `
      <form id="collectForm">
        <div class="formgrid">${districtPick}${unitPick}${body}</div>
        <p class="collect-err">${esc(S.collectErr)}</p>
        ${S.collectFormat === 'feed' ? '' : '<button class="btn primary" type="submit">Submit for verification</button>'}
      </form>`}
    </div>
  </article>`;
}
function verifyHtml() {
  const queue = REPORTS.filter((r) => r.phase === S.phase && reportVisible(r));
  const waiting = queue.filter((r) => r.status === 'Submitted');
  const canAct = S.desk === 'ddma' || S.desk === 'command';
  const page = pageSlice(queue, 'verify');
  return `<article class="card">
    <div class="card-h"><h3>Verify ${esc(S.phase.toUpperCase())} reports</h3><span class="muted small">${waiting.length} waiting</span></div>
    <div class="card-b">
      <p class="muted small">${S.desk === 'ddma' ? 'This district desk verifies taluk, zone and power reports for its own district.' : S.desk === 'command' ? 'State Command verifies district and TANGEDCO reports after the district check where one is required.' : 'This desk submits reports. Verification is done by the district DDMA or State Command.'}</p>
      <div class="tscroll"><table class="data">
        <thead><tr><th>ID</th><th>From</th><th>Format</th><th>Status</th><th>Report</th><th>${canAct ? 'Decision' : ''}</th></tr></thead>
        <tbody>${page.rows.map((r) => `<tr>
          <td>${esc(r.id)}<div class="muted small">${esc(r.time)}</div></td>
          <td>${esc(r.from)}<div class="muted small">${esc(districtName(r.district))} · ${esc(r.unit || '')}</div></td>
          <td>${esc((IBF.FORMATS.find((f) => f.id === r.format) || {}).name || r.format)}</td>
          <td>${statusPill(r.status)}${r.note ? `<div class="muted small">${esc(r.note)}</div>` : ''}</td>
          <td>${esc(r.text)}</td>
          <td>${canVerify(r) ? `<div class="row-actions"><button type="button" class="btn primary" data-verify="${esc(reportKey(r))}">Verify</button><button type="button" class="btn" data-return="${esc(reportKey(r))}">Return</button></div><input data-returnnote="${esc(reportKey(r))}" placeholder="Reason if returned" style="margin-top:6px;width:100%">` : '<span class="muted small">—</span>'}</td>
        </tr>`).join('') || '<tr><td colspan="6">No reports in this stage for this desk.</td></tr>'}</tbody>
      </table></div>
      ${pager('verify', page)}
    </div>
  </article>`;
}
function receivedHtml() {
  const rows = PACKETS[S.phase] || [];
  const mine = REPORTS.filter((r) => r.phase === S.phase && reportVisible(r));
  const register = mine.map((r) => ({ id: r.id, from: r.from, format: r.format, status: r.status, text: r.text }))
    .concat(rows.map((r) => ({ id: r.id, from: r.from, format: 'packet', status: r.status, text: r.text })));
  const page = pageSlice(register, 'register');
  const feeds = pageSlice(IBF.FEEDS, 'feeds');
  return `<div class="grid2">
    <article class="card">
      <div class="card-h"><h3>${S.phase.toUpperCase()} register</h3></div>
      <div class="tscroll"><table class="data">
        <thead><tr><th>ID</th><th>From</th><th>Format</th><th>Status</th><th>Report</th></tr></thead>
        <tbody>
          ${page.rows.map((r) => `<tr><td>${esc(r.id)}</td><td>${esc(r.from)}</td><td>${esc(r.format)}</td><td>${statusPill(r.status)}</td><td>${esc(r.text)}</td></tr>`).join('')}
        </tbody>
      </table></div>
      ${pager('register', page)}
    </article>
    <article class="card">
      <div class="card-h"><h3>Data feeds</h3></div>
      <div class="tscroll"><table class="data">
        <thead><tr><th>Feed</th><th>Stage</th><th>Last</th><th>Health</th></tr></thead>
        <tbody>${feeds.rows.map((f) => `<tr><td>${esc(f.name)}<div class="muted small">${esc(f.every)}</div></td><td>${esc(f.phase)}</td><td>${esc(f.last)}</td><td>${esc(f.health)}</td></tr>`).join('')}</tbody>
      </table></div>
      ${pager('feeds', feeds)}
    </article>
  </div>`;
}
function dataPage() {
  const waiting = REPORTS.filter((r) => reportVisible(r) && r.status === 'Submitted').length;
  const verified = REPORTS.filter((r) => reportVisible(r) && r.status === 'Verified').length;
  return `${alertBar()}
    <h2>Disaster data</h2>
    <p class="lead">Collect the report in the format it arrived, verify it at the right desk, then use the accepted figures. PRE, DURING and POST stay separate.</p>
    <div class="steps">
      <div><span>1 · Collect</span><b>Form, CSV, JSON, text, file or feed</b></div>
      <div><span>2 · Verify</span><b>${waiting} waiting for a decision</b></div>
      <div><span>3 · Use</span><b>${verified} verified reports on this desk</b></div>
    </div>
    <div class="phase">
      <button class="${S.phase === 'pre' ? 'on' : ''}" data-phase="pre"><b>PRE · Before</b><span>Are we ready?</span></button>
      <button class="${S.phase === 'during' ? 'on' : ''}" data-phase="during"><b>DURING · Now</b><span>What is happening?</span></button>
      <button class="${S.phase === 'post' ? 'on' : ''}" data-phase="post"><b>POST · After</b><span>What is restored?</span></button>
    </div>
    <div class="datatabs">
      <button class="${S.dataTab === 'collect' ? 'on' : ''}" data-datatab="collect">Collect</button>
      <button class="${S.dataTab === 'verify' ? 'on' : ''}" data-datatab="verify">Verify</button>
      <button class="${S.dataTab === 'received' ? 'on' : ''}" data-datatab="received">Received register</button>
      <button class="${S.dataTab === 'linedept' ? 'on' : ''}" data-datatab="linedept">Line departments</button>
    </div>
    ${pageMapBlock()}
    ${S.dataTab === 'linedept' ? ufOfficerHtml() : S.dataTab === 'verify' ? verifyHtml() : S.dataTab === 'received' ? receivedHtml() : collectFormHtml()}`;
}

function sparkSvg() {
  const pts = series();
  const key = S.hazard === 'heat' ? 'temp' : S.hazard === 'cyclone' ? 'wind' : 'rain';
  const vals = pts.map((p) => p[key]);
  const max = Math.max(...vals, 1);
  const W = 520, H = 160, pad = 18;
  const xy = vals.map((v, i) => [pad + i * ((W - pad * 2) / (vals.length - 1)), H - pad - (v / max) * (H - pad * 2)]);
  const d = xy.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="Forecast series">
    <path d="${d}" fill="none" stroke="#1f7a8c" stroke-width="3"/>
    ${xy.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#0d2340"/><text x="${p[0]}" y="${H - 4}" text-anchor="middle" font-size="11" fill="#5b6b80">${pts[i].h}</text>`).join('')}
  </svg>`;
}

function historyPage() {
  const pt = series()[S.horizon];
  const list = IBF.analogues(S.hazard, S.hazard === 'heat' ? 0 : pt.rain);
  const best = list[0];
  const shown = activePast() || best;
  const page = pageSlice(list, 'history');
  return `${alertBar()}
    <h2>Past impacts</h2>
    <p class="lead">Impact details for the current forecast are checked against earlier years of the same kind of disaster anywhere in Tamil Nadu. Open an event to see that time on the map.</p>
    ${hazardTools()}
    ${pageMapBlock()}
    ${shown ? `<article class="card" style="margin-bottom:14px"><div class="card-b">
      <div class="kicker" style="color:var(--gold)">${activePast() ? 'Open past event' : 'Closest analogue'}</div>
      <h3 style="margin:6px 0">${shown.year} · ${esc(shown.name)}</h3>
      ${analogNote(shown)}
      <div class="kpis" style="margin:12px 0 0">
        <div class="kpi"><span>Rain / intensity</span><b>${shown.rain}</b><small>mm in the reference spell</small></div>
        <div class="kpi"><span>People affected</span><b>${fmt(shown.people)}</b><small>reported in that event</small></div>
        <div class="kpi"><span>Camps</span><b>${fmt(shown.camps)}</b><small>relief opened</small></div>
        <div class="kpi"><span>Duration</span><b>${shown.hours} h</b><small>impact window</small></div>
      </div>
    </div></article>` : ''}
    <article class="card">
      <div class="card-h"><h3>Earlier events of this hazard</h3></div>
      <div class="tscroll"><table class="data">
        <thead><tr><th>Year</th><th>Event</th><th>Intensity</th><th>People</th><th>Camps</th><th>Districts most hit</th><th>What it teaches</th></tr></thead>
        <tbody>${page.rows.map((h) => `<tr data-past="${esc(IBF.pastKey(h))}" class="${S.pastKey === IBF.pastKey(h) ? 'on' : ''}"><td>${h.year}</td><td>${esc(h.name)}</td><td>${h.rain} mm · ${h.wind} km/h</td><td>${fmt(h.people)}</td><td>${fmt(h.camps)}</td><td>${h.zones.join(', ')}</td><td>${esc(h.note)}</td></tr>`).join('')}</tbody>
      </table></div>
      ${pager('history', page)}
    </article>`;
}

function publicAdvice(z) {
  const lines = {
    Red: `Impact is high in ${z.name}. Move away from low-lying areas if water rises, and follow local instructions.`,
    Orange: `Prepare in ${z.name}. Keep essentials ready and avoid flooded roads.`,
    Yellow: `Stay alert in ${z.name}. Watch local updates and keep a phone charged.`,
    Green: `No special impact expected in ${z.name}. Continue normal precautions.`,
  };
  return lines[z.alert];
}
function publicHtml() {
  const z = IBF.unitForecast(S.hazard, S.horizon, S.district).find((u) => u.id === S.unit) || unitRows(S.district)[0];
  const a = z.alert;
  return `<main class="public">
    <div class="top-actions" style="justify-content:space-between; margin-bottom:12px">
      <b>TN-SMART public advisory · Tamil Nadu</b>
      <div>
        <select class="chip" data-district>${IBF.districts().map((x) => `<option value="${x.code}" ${x.code === S.district ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>
        <select class="chip" data-unit>${unitRows(S.district).map((x) => `<option value="${x.id}" ${x.id === S.unit ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>
        <button class="chip helpbtn" data-help>Help</button>
        <button class="chip" data-home>Officer login</button>
      </div>
    </div>
    <section class="hero alertbar ${a}" style="display:block">
      <div class="kicker" style="color:#fff">${a} alert · ${esc(districtName(S.district))} · ${esc(z.name)}</div>
      <h1 style="margin:8px 0">${esc(IBF.ALERTS[a].label)}</h1>
      <p style="margin:0">${esc(publicAdvice(z))}</p>
    </section>
    <div class="grid2">
      ${mapCard('Your district')}
      <article class="card"><div class="card-b">
        <h3>${esc(z.name)}</h3>
        <p>Likely affected people in this demo: <b>${fmt(z.people)}</b>. This is an impact advisory for your area in Tamil Nadu.</p>
        <p class="muted small">Helplines: ${IBF.PUBLIC.helpline.map(esc).join(' · ')}</p>
      </div></article>
    </div>
    <div class="do" style="margin-top:14px">
      <article class="card"><div class="card-b"><h3>Do</h3><ul>${IBF.PUBLIC.dos.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></article>
      <article class="card"><div class="card-b"><h3>Do not</h3><ul>${IBF.PUBLIC.donts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></article>
    </div>
    <p class="note" style="margin-top:14px">${esc(IBF.DEMO_NOTE)}</p>
  </main>`;
}

function pageHtml() {
  let html = dashboard();
  if (S.page === 'forecast' || S.page === 'map' || S.page === 'analytics' || S.page === 'divisions') html = forecastPage();
  else if (S.page === 'data') html = dataPage();
  else if (S.page === 'history') html = historyPage();
  return pastBanner() + html;
}

function helpSteps() {
  const page = S.helpPage || (S.gate ? 'login' : S.desk === 'public' ? 'public' : S.page);
  const steps = {
    login: [
      { sel: '.login-brand', title: 'What this site is', text: 'TN-SMART shows what a hazard may do across Tamil Nadu, not only how much rain or wind is forecast.' },
      { sel: '#lu', title: 'Sign in', text: 'Enter a demonstration user ID. The desk and the district come from that account. Password is demo.' },
      { sel: '.demoacc', title: 'Try an account', text: 'Click a demonstration account to fill the form, then press Sign in. State Command starts on All districts.' },
      { sel: '[data-urbanlogin]', title: 'Urban flood login', text: 'Line departments use a separate urban-flood login to submit PRE, DURING and POST inputs.' },
      { sel: '[data-public]', title: 'Public advisory', text: 'Residents can open the public advisory without an officer account.' },
    ],
    uflogin: [
      { sel: '.login-brand', title: 'Urban flood inputs', text: 'This login is only for line departments that send urban-flood figures for PRE, DURING and POST.' },
      { sel: '#lu', title: 'Department account', text: 'Each department has its own user ID. The nodal desk reviews every department. Password is demo.' },
      { sel: '.uf-chips', title: 'Pick a department', text: 'Click a department account, then press Sign in. That department sees only its own sheet.' },
      { sel: '[data-officerlogin]', title: 'Officer login', text: 'Impact-forecast officers sign in on the separate officer login.' },
    ],
    ufcollect: [
      { sel: '.ufphase', title: 'Three stages', text: 'Choose PRE, DURING or POST. The fields follow that stage of the department sheet.' },
      { sel: '#ufForm', title: 'Department sheet', text: 'Enter the place, severity and the figures listed for this department.' },
      { sel: '#ufgeo', title: 'Location', text: 'Type latitude and longitude, click the map to take the point, or draw the inundation polygon.' },
      { sel: '[data-uffillform]', title: 'Demonstration figures', text: 'Fill demonstration figures copies sample values into this department sheet.' },
    ],
    ufnodal: [
      { sel: '.kpis', title: 'Inputs received', text: 'The nodal desk counts PRE, DURING and POST inputs from every line department.' },
      { sel: '[data-ufdept]', title: 'Filter', text: 'Show one department or one stage, then verify or return a submitted input.' },
      { sel: 'table.data', title: 'Review', text: 'Open an input to read it. Modify corrects the figures. Verify accepts it. Return sends it back to the line department.' },
    ],
    ufmine: [
      { sel: 'table.data', title: 'Submissions', text: 'Each row is one urban-flood input. Open a returned input to correct it and send it back for review.' },
    ],
    dashboard: [
      { sel: '.alertbar', title: 'Current alert', text: 'The banner names the hazard and shows the alert badge for the area now in view.' },
      { sel: '[data-district]', title: 'Start with All', text: 'All means the whole of Tamil Nadu. Choose one district only when you want that district and its taluks.' },
      { sel: '.toolbar', title: 'Hazard and time', text: 'Change the hazard or the time step. The map, figures and action update together.' },
      { sel: '#map', title: 'Map', text: 'On the Tamil Nadu map, click a district to open its taluks. Use Tamil Nadu or All to go back.' },
      { sel: '.grid2 .card:last-child', title: 'What this means', text: 'While the state map is open, this panel is about all districts. After a district opens, it is about that district and its taluks.' },
      { sel: '.analogbtn', title: 'Past event', text: 'Click the closest past event to see that year’s map, affected places and relief.' },
    ],
    forecast: [
      { sel: '#map', title: 'Impact map', text: 'Start with Tamil Nadu. Click a district to see taluks. In Chennai the same level shows GCC zones.' },
      { sel: '.legend', title: 'Colours', text: 'The legend explains the alert colours. The colour is the likely impact, not rainfall alone.' },
      { sel: 'table.data', title: 'Divisions', text: 'Each row is a district, taluk or zone, with the impact, observed reports and the Tamil name. Select a row to open its impact sheet.' },
      { sel: '.spark', title: 'Hazard chart', text: 'The line is the hazard forecast for the selected time steps.' },
      { sel: '.pager', title: 'Pages', text: 'Use Previous and Next when the table has more rows than one page.' },
    ],
    data: [
      { sel: '.phase', title: 'Three stages', text: 'PRE is readiness, DURING is what is happening now, and POST is restoration. Keep each report in its own stage.' },
      { sel: '.datatabs', title: 'Collect, verify, register', text: 'Collect a report, verify it at the right desk, then read the received register. Line departments holds the urban-flood inputs.' },
      { sel: '.formats', title: 'Report formats', text: 'A report can arrive as a field form, CSV, JSON, situation text, photo or document. Automatic feeds are received without typing.' },
      { sel: '#map', title: 'Map on this page', text: 'The map shows the same area as the rest of the desk, so a report can be read against the impact picture.' },
      { sel: '[data-datatab="linedept"]', title: 'Line departments', text: 'Open Line departments to see PRE, DURING and POST inputs from the urban-flood login. State Command can correct, verify or return them.' },
    ],
    history: [
      { sel: '#map', title: 'Past map', text: 'Open a past event to colour the map with that year’s affected districts.' },
      { sel: '.analogbtn', title: 'Open an event', text: 'Click the event note to load its affected areas and relief camps.' },
      { sel: 'table.data', title: 'Earlier events', text: 'Click a row to open that event. Use the page buttons if the list is long.' },
    ],
    public: [
      { sel: '[data-district]', title: 'Choose your area', text: 'Pick your district and then your taluk or zone. The advisory is only for that place.' },
      { sel: '.hero', title: 'Your alert', text: 'The colour and the sentence tell you what to do in your area now.' },
      { sel: '#map', title: 'Your district map', text: 'The map shows your district. Your taluk or zone is the one named in the advisory.' },
      { sel: '.do', title: 'Do and do not', text: 'Follow the Do list. Use 1070, 1077 or 1913 if someone needs help.' },
    ],
  };
  return steps[page] || steps.dashboard;
}
function helpHtml() {
  if (!S.helpOn) return '';
  const steps = helpSteps();
  const i = Math.min(S.helpStep, steps.length - 1);
  const step = steps[i];
  const last = i >= steps.length - 1;
  return `<div class="tour" role="dialog" aria-modal="true" aria-label="Page help">
    <div class="tour-hole" aria-hidden="true"></div>
    <div class="tour-card">
      <p class="kicker dark">Help · step ${i + 1} of ${steps.length}</p>
      <h3>${esc(step.title)}</h3>
      <p>${esc(step.text)}</p>
      <div class="tour-actions">
        <button type="button" class="btn" data-helskip>Skip</button>
        <button type="button" class="btn" data-helpback ${i === 0 ? 'disabled' : ''}>Back</button>
        <button type="button" class="btn primary" data-helpnext>${last ? 'Done' : 'Next'}</button>
      </div>
    </div>
  </div>`;
}
function placeHelpHole() {
  const hole = document.querySelector('.tour-hole');
  const el = document.querySelector('.help-on');
  if (!hole) return;
  if (!el) {
    hole.hidden = true;
    return;
  }
  const r = el.getBoundingClientRect();
  const pad = 6;
  const top = Math.max(8, r.top - pad);
  const left = Math.max(8, r.left - pad);
  const right = Math.min(window.innerWidth - 8, r.right + pad);
  const bottom = Math.min(window.innerHeight - 8, r.bottom + pad);
  hole.hidden = false;
  hole.style.top = top + 'px';
  hole.style.left = left + 'px';
  hole.style.width = Math.max(0, right - left) + 'px';
  hole.style.height = Math.max(0, bottom - top) + 'px';
}
function paintHelp() {
  document.querySelectorAll('.help-on').forEach((el) => el.classList.remove('help-on'));
  const old = document.querySelector('.tour');
  if (old) old.remove();
  if (!S.helpOn) return;
  document.body.insertAdjacentHTML('beforeend', helpHtml());
  const step = helpSteps()[Math.min(S.helpStep, helpSteps().length - 1)];
  const el = step && step.sel ? document.querySelector(step.sel) : null;
  if (el) {
    el.classList.add('help-on');
    el.scrollIntoView({ block: 'center', behavior: 'auto' });
  }
  placeHelpHole();
}
function startHelp() {
  S.helpOn = true;
  S.helpStep = 0;
  S.helpPage = S.ufGate ? 'uflogin' : S.gate ? 'login' : S.portal === 'urban' ? (S.desk === 'ufnodal' && S.ufPage !== 'mine' ? 'ufnodal' : S.ufPage === 'mine' ? 'ufmine' : 'ufcollect') : S.desk === 'public' ? 'public' : S.page;
  render();
}
function closeHelp() {
  S.helpOn = false;
  S.helpStep = 0;
  render();
}

function render() {
  const app = $('app');
  if (window.LoginFx) LoginFx.stop();
  if (S.ufGate) app.innerHTML = ufLoginHtml();
  else if (S.gate) app.innerHTML = loginHtml();
  else if (S.desk === 'public') app.innerHTML = publicHtml();
  else if (S.portal === 'urban') app.innerHTML = ufShell(ufPageHtml());
  else app.innerHTML = shell(pageHtml());
  paintMap();
  if (typeof paintUfGeo === 'function') paintUfGeo();
  paintHelp();
  if ((S.gate || S.ufGate) && window.LoginFx) LoginFx.start();
  tickLoginClock();
}

function tickLoginClock() {
  const clock = $('lgclock');
  if (!clock) return;
  const d = new Date();
  clock.textContent = d.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }) +
    ' · ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) + ' IST';
}
setInterval(tickLoginClock, 1000);

function loginFail(err, msg) {
  if (err) err.textContent = msg;
  const card = document.querySelector('.login-card');
  if (!card) return;
  card.classList.remove('shake');
  void card.offsetWidth;
  card.classList.add('shake');
}

function openDistrict(dc) {
  if (!canOpenDistrict(dc)) { toast('This district is outside the signed-in desk.'); return; }
  S.district = dc;
  S.mapLevel = 'district';
  const first = liveUnitRows(dc)[0];
  S.selected = S.desk === 'local' ? S.unit : (first ? first.id : dc);
  render();
}

function signIn() {
  const user = (($('lu') && $('lu').value) || '').trim().toLowerCase();
  const pass = ($('lp') && $('lp').value) || '';
  const err = $('lerr');
  S.loginUser = user;
  S.loginPass = pass;
  if (!user || !pass) { loginFail(err, !user ? 'Enter your user ID.' : 'Enter your password.'); return; }
  if (IBF.UF_ACCOUNTS[user]) { loginFail(err, 'That account belongs to the urban-flood line-department login.'); return; }
  if (!IBF.ACCOUNTS[user]) { loginFail(err, 'User ID not found. Use one of the demonstration accounts.'); return; }
  if (pass !== IBF.DEMO_PASSWORD) { loginFail(err, 'Password is not correct for this demonstration.'); return; }
  if (err) err.textContent = '';
  const go = () => {
    applyAccount(user);
    toast('Signed in as ' + IBF.ACCOUNTS[user].duty);
    render();
  };
  const btn = document.querySelector('#loginForm .lg-submit');
  if (!btn || matchMedia('(prefers-reduced-motion: reduce)').matches) { go(); return; }
  if (btn.classList.contains('busy')) return;
  btn.classList.add('busy');
  btn.setAttribute('aria-busy', 'true');
  btn.querySelector('span').textContent = 'Verifying…';
  setTimeout(() => {
    btn.classList.add('done');
    btn.querySelector('span').textContent = 'Signed in';
    setTimeout(go, 380);
  }, 720);
}

function nowStamp() {
  return new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}
function reportKey(row) { return row.key || row.id; }
function nextReportId(district, unit) {
  return IBF.reportCode(district, unit);
}
function nextReportKey(district, unit, phase) {
  return IBF.recordKey(IBF.reportCode(district, unit) + '-' + IBF.stageCode(phase), REPORTS.map((r) => reportKey(r)));
}
function reporterName() {
  const a = account();
  if (S.desk === 'local') return `${districtName(S.district)} · ${unitName()}`;
  return a ? a.duty : deskMeta().name;
}
function addReport(partial) {
  const place = collectPlace();
  const report = Object.assign({
    key: nextReportKey(place.dc, place.unit, S.phase),
    id: nextReportId(place.dc, place.unit),
    time: nowStamp(),
    phase: S.phase,
    format: S.collectFormat,
    desk: S.desk,
    district: place.dc,
    unit: place.unit,
    from: reporterName(),
    status: S.desk === 'command' ? 'Verified' : 'Submitted',
    verifier: S.desk === 'command' ? 'State Command' : '',
    note: '',
    fields: {},
    text: '',
  }, partial);
  REPORTS = [report].concat(REPORTS);
  saveReports(REPORTS);
  S.draft = {};
  S.collectErr = '';
  S.dataTab = report.status === 'Verified' ? 'received' : 'verify';
  toast(report.status === 'Verified' ? 'Report accepted by State Command.' : 'Report submitted for verification.');
  render();
}
function placeForRow(districtCode, talukName) {
  const dc = (S.desk === 'local' || S.desk === 'ddma') ? S.district : (districtCode || collectPlace().dc);
  if (S.desk === 'local') return { dc, unit: unitName() };
  const unit = talukName || collectPlace().unit || 'Whole district';
  if (unit === 'Whole district') return { dc, unit };
  const ok = IBF.unitsOf(dc).some((u) => u.name === unit);
  return ok ? { dc, unit } : null;
}
function readNumber(name) {
  const raw = String(S.draft[name] == null ? '' : S.draft[name]).trim();
  if (raw === '' || isNaN(+raw) || +raw < 0) return null;
  return +raw;
}
function submitReport() {
  captureDraft();
  if (S.phase === 'post' && !S.postOpen) { S.collectErr = 'POST opens after the event is marked as receding.'; render(); return; }
  if (S.collectFormat === 'feed') return;
  if (S.collectFormat === 'form') {
    const fields = {};
    for (const f of IBF.FORM_FIELDS[S.phase]) {
      const n = readNumber(f.k);
      if (n == null) { S.collectErr = 'Enter a number, zero or more, for ' + f.label + '.'; render(); return; }
      fields[f.k] = n;
    }
    addReport({ fields, text: fieldSummary(fields) + (S.draft.note ? '. ' + S.draft.note : '') });
    return;
  }
  if (S.collectFormat === 'csv') {
    const lines = String(S.draft.csv || '').trim().split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) { S.collectErr = 'CSV needs the header row and at least one data row.'; render(); return; }
    const header = lines[0].split(',').map((h) => h.trim().toLowerCase());
    if (IBF.CSV_HEADER.split(',').some((h) => header.indexOf(h) < 0)) { S.collectErr = 'CSV header must be ' + IBF.CSV_HEADER; render(); return; }
    const rows = lines.slice(1).map((line) => {
      const cols = line.split(',');
      const row = {};
      header.forEach((h, i) => { row[h] = (cols[i] || '').trim(); });
      return row;
    });
    const bad = rows.find((r) => r.phase && r.phase !== S.phase);
    if (bad) { S.collectErr = 'Every CSV row must use the open stage: ' + S.phase + '.'; render(); return; }
    const placed = rows.map((r) => ({ r, place: placeForRow(r.district, r.taluk) }));
    if (placed.some((x) => !x.place)) { S.collectErr = 'A CSV taluk is outside this desk or district.'; render(); return; }
    placed.forEach(({ r, place }) => {
      addReportQuiet({
        format: 'csv',
        district: place.dc,
        unit: place.unit,
        fields: { people: +r.people || 0, places: +r.places || 0, camps: +r.camps || 0 },
        text: `CSV: ${place.unit} · people ${r.people || 0} · places ${r.places || 0} · camps ${r.camps || 0}. ${r.note || ''}`.trim(),
      });
    });
    S.draft = {}; S.collectErr = ''; S.dataTab = 'verify';
    toast(rows.length + ' CSV row' + (rows.length === 1 ? '' : 's') + ' submitted for verification.');
    render();
    return;
  }
  if (S.collectFormat === 'json') {
    let obj;
    try { obj = JSON.parse(S.draft.json || ''); } catch (e) { S.collectErr = 'JSON could not be read. Check the brackets and quotes.'; render(); return; }
    const rows = Array.isArray(obj) ? obj : [obj];
    if (!rows.length || typeof rows[0] !== 'object') { S.collectErr = 'JSON must be one report object or a list of reports.'; render(); return; }
    if (rows.some((r) => r.phase && r.phase !== S.phase)) { S.collectErr = 'Every JSON report must use the open stage: ' + S.phase + '.'; render(); return; }
    const placed = rows.map((r) => ({ r, place: placeForRow(r.district, r.taluk) }));
    if (placed.some((x) => !x.place)) { S.collectErr = 'A JSON taluk is outside this desk or district.'; render(); return; }
    placed.forEach(({ r, place }) => {
      addReportQuiet({
        format: 'json',
        phase: r.phase || S.phase,
        district: place.dc,
        unit: place.unit,
        fields: { people: +r.people || 0, places: +r.places || 0, camps: +r.camps || 0 },
        text: `JSON: ${place.unit} · people ${r.people || 0} · places ${r.places || 0} · camps ${r.camps || 0}. ${r.note || ''}`.trim(),
      });
    });
    S.draft = {}; S.collectErr = ''; S.dataTab = 'verify';
    toast('JSON packet submitted for verification.');
    render();
    return;
  }
  if (S.collectFormat === 'text') {
    const text = String(S.draft.text || '').trim();
    if (text.length < 12) { S.collectErr = 'Write the situation in at least a short sentence.'; render(); return; }
    addReport({ text });
    return;
  }
  if (S.collectFormat === 'file') {
    if (!S.draft.fileName) { S.collectErr = 'Choose a photo or document.'; render(); return; }
    const note = String(S.draft.fileNote || '').trim();
    if (note.length < 8) { S.collectErr = 'Say what the file shows.'; render(); return; }
    addReport({ fileName: S.draft.fileName, text: note + ' · ' + S.draft.fileName });
  }
}
function addReportQuiet(partial) {
  const place = collectPlace();
  const report = Object.assign({
    key: nextReportKey(partial.district || place.dc, partial.unit || place.unit, partial.phase || S.phase),
    id: nextReportId(partial.district || place.dc, partial.unit || place.unit),
    time: nowStamp(),
    phase: partial.phase || S.phase,
    format: partial.format || S.collectFormat,
    desk: S.desk,
    district: partial.district || place.dc,
    unit: partial.unit || place.unit,
    from: reporterName(),
    status: S.desk === 'command' ? 'Verified' : 'Submitted',
    verifier: S.desk === 'command' ? 'State Command' : '',
    note: '',
    fields: {},
    text: '',
  }, partial);
  REPORTS = [report].concat(REPORTS);
  saveReports(REPORTS);
}
function decideReport(id, status) {
  const r = REPORTS.find((x) => reportKey(x) === id);
  if (!r || !canVerify(r)) { toast('This report is not waiting on this desk.'); return; }
  const noteEl = document.querySelector(`[data-returnnote="${id}"]`);
  const note = noteEl ? noteEl.value.trim() : '';
  if (status === 'Returned' && note.length < 6) { toast('Write a short reason before returning the report.'); return; }
  r.status = status;
  r.verifier = account() ? account().duty : deskMeta().name;
  r.note = status === 'Returned' ? note : (note || 'Verified for the impact picture.');
  r.verifyNote = r.note;
  saveReports(REPORTS);
  toast(status === 'Verified' ? r.id + ' verified.' : r.id + ' returned to the sender.');
  render();
}

function ingest() {
  if (S.phase === 'post') { toast('POST opens after the event recedes.'); return; }
  const from = S.desk === 'local' ? `${districtName(S.district)} · ${unitName()}` : `DDMA ${districtName(S.district)}`;
  const packet = {
    key: IBF.recordKey(IBF.packetCode(from) + '-' + IBF.stageCode(S.phase), (PACKETS[S.phase] || []).map((p) => p.key || p.id)),
    id: IBF.packetCode(from),
    time: '24 Dec 2026, 11:55',
    from: from,
    status: 'Received',
    text: S.phase === 'pre'
      ? `Dummy readiness packet for ${districtName(S.district)}.`
      : `Dummy situation packet for ${districtName(S.district)}.`,
  };
  PACKETS[S.phase] = [packet].concat(PACKETS[S.phase] || []);
  savePackets(PACKETS);
  toast('Dummy packet received and listed.');
  render();
}

document.addEventListener('click', (e) => {
  const geo = e.target.closest('#ufgeo');
  if (geo && typeof ufGeoClick === 'function' && ufGeoClick(e)) return;
  const t = e.target.closest('[data-page],[data-hazard],[data-horizon],[data-maplevel],[data-pick],[data-phase],[data-ingest],[data-home],[data-lang],[data-map],[data-fill],[data-public],[data-showpass],[data-open-district],[data-datatab],[data-format],[data-sample],[data-verify],[data-return],[data-openpost],[data-past],[data-clearpast],[data-pager],[data-help],[data-helpnext],[data-helpback],[data-helskip],[data-urbanlogin],[data-officerlogin],[data-uffill],[data-ufhome],[data-ufpage],[data-ufphase],[data-uffillform],[data-ufverify],[data-ufreturn],[data-ufopen],[data-ufedit],[data-ufclose],[data-ufgeomode],[data-ufmaplevel],[data-ufpolyclose],[data-ufpoluclear]');
  if (!t) return;
  if (t.dataset.urbanlogin != null) {
    S.ufGate = true; S.gate = false; S.signedIn = false; S.portal = 'urban';
    S.loginUser = IBF.UF_ACCOUNTS[S.loginUser] ? S.loginUser : 'uf_nodal';
    S.loginPass = ''; S.showPass = false; S.helpOn = false;
    render();
    return;
  }
  if (t.dataset.officerlogin != null) {
    S.ufGate = false; S.gate = true; S.signedIn = false; S.portal = 'officer';
    S.loginUser = IBF.ACCOUNTS[S.loginUser] ? S.loginUser : 'state_command';
    S.loginPass = ''; S.showPass = false; S.helpOn = false;
    render();
    return;
  }
  if (t.dataset.uffill) {
    S.loginUser = t.dataset.uffill;
    S.loginPass = IBF.UF_PASSWORD;
    render();
    return;
  }
  if (t.dataset.ufhome != null) {
    S.ufGate = true; S.gate = false; S.signedIn = false; S.user = ''; S.loginPass = ''; S.portal = 'urban';
    S.helpOn = false;
    try { sessionStorage.removeItem('ibf_session'); } catch (err) { /* ignore */ }
    render();
    return;
  }
  if (t.dataset.ufpage) { captureUfDraft(); S.ufPage = t.dataset.ufpage; S.ufOpen = ''; S.ufEdit = false; S.helpOn = false; render(); return; }
  if (t.dataset.ufphase) { captureUfDraft(); S.ufPhase = t.dataset.ufphase; S.ufErr = ''; render(); return; }
  if (t.dataset.uffillform != null) { fillUfDemo(); return; }
  if (t.dataset.ufverify) { decideUfReport(t.dataset.ufverify, 'Verified'); return; }
  if (t.dataset.ufreturn) {
    if (!document.querySelector(`[data-ufreturnnote="${t.dataset.ufreturn}"]`)) { openUfReport(t.dataset.ufreturn, false); return; }
    decideUfReport(t.dataset.ufreturn, 'Returned');
    return;
  }
  if (t.dataset.ufopen) { openUfReport(t.dataset.ufopen, false); return; }
  if (t.dataset.ufedit) { openUfReport(t.dataset.ufedit, true); return; }
  if (t.dataset.ufclose != null) { S.ufOpen = ''; S.ufEdit = false; S.ufErr = ''; render(); return; }
  if (t.dataset.ufgeomode) { captureUfDraft(); S.ufGeoMode = t.dataset.ufgeomode; render(); return; }
  if (t.dataset.ufmaplevel) { captureUfDraft(); S.ufMapLevel = t.dataset.ufmaplevel; render(); return; }
  if (t.dataset.ufpolyclose != null) { closeUfPolygon(); return; }
  if (t.dataset.ufpoluclear != null) { clearUfPolygon(); return; }
  if (t.dataset.help != null) { startHelp(); return; }
  if (t.dataset.helskip != null) { closeHelp(); return; }
  if (t.dataset.helpback != null) { S.helpStep = Math.max(0, S.helpStep - 1); render(); return; }
  if (t.dataset.helpnext != null) {
    if (S.helpStep >= helpSteps().length - 1) closeHelp();
    else { S.helpStep += 1; render(); }
    return;
  }
  if (t.dataset.past) { openPast(t.dataset.past); return; }
  if (t.dataset.clearpast != null) { S.pastKey = ''; render(); return; }
  if (t.dataset.pager) {
    const key = t.dataset.pager;
    S.pages[key] = Math.max(1, (S.pages[key] || 1) + (+t.dataset.dir || 0));
    render();
    return;
  }
  if (t.dataset.datatab) { captureDraft(); S.dataTab = t.dataset.datatab; S.collectErr = ''; S.ufOpen = ''; S.ufEdit = false; render(); return; }
  if (t.dataset.format) { captureDraft(); S.collectFormat = t.dataset.format; S.collectErr = ''; render(); return; }
  if (t.dataset.sample === 'csv') { S.draft.csv = IBF.CSV_HEADER + '\n' + S.phase + ',CUD,Cuddalore,420,6,3,Water in low streets'; S.collectFormat = 'csv'; render(); return; }
  if (t.dataset.sample === 'json') { S.draft.json = '{"phase":"' + S.phase + '","district":"MDU","taluk":"Madurai South","people":180,"places":3,"camps":2,"note":"Camp count from taluk"}'; S.collectFormat = 'json'; render(); return; }
  if (t.dataset.verify) { decideReport(t.dataset.verify, 'Verified'); return; }
  if (t.dataset.return) { decideReport(t.dataset.return, 'Returned'); return; }
  if (t.dataset.openpost != null) { S.postOpen = true; toast('POST is open. Restoration reports can now be collected.'); render(); return; }
  if (t.dataset.fill) {
    S.loginUser = t.dataset.fill;
    S.loginPass = IBF.DEMO_PASSWORD;
    render();
    return;
  }
  if (t.dataset.showpass != null) {
    S.loginUser = ($('lu') && $('lu').value) || S.loginUser;
    S.loginPass = ($('lp') && $('lp').value) || '';
    S.showPass = !S.showPass;
    render();
    return;
  }
  if (t.dataset.public != null) {
    S.gate = false; S.desk = 'public'; S.signedIn = false; S.district = 'CHN';
    S.unit = (IBF.unitsOf('CHN').find((u) => u.code === 'Z15') || IBF.unitsOf('CHN')[0] || {}).id || '';
    S.mapLevel = 'district'; S.selected = S.unit; saveSession(); render(); return;
  }
  if (t.dataset.home != null) {
    S.gate = true; S.ufGate = false; S.portal = 'officer'; S.signedIn = false; S.user = ''; S.loginPass = '';
    try { sessionStorage.removeItem('ibf_session'); } catch (err) { /* ignore */ }
    render();
    return;
  }
  if (t.dataset.openDistrict) { openDistrict(t.dataset.openDistrict); return; }
  if (t.dataset.lang != null) { S.lang = S.lang === 'en' ? 'ta' : 'en'; render(); return; }
  if (t.dataset.page) {
    const page = t.dataset.page;
    S.page = page === 'map' || page === 'analytics' || page === 'divisions' ? 'forecast' : page;
    S.ufOpen = '';
    S.ufEdit = false;
    S.helpOn = false;
    render();
    return;
  }
  if (t.dataset.hazard) { S.hazard = t.dataset.hazard; S.pastKey = ''; render(); return; }
  if (t.dataset.horizon) { S.horizon = +t.dataset.horizon; render(); return; }
  if (t.dataset.maplevel) {
    if (t.dataset.maplevel === 'state') {
      if (S.desk === 'ddma' || S.desk === 'local') { toast('This desk stays inside its district.'); return; }
      S.mapLevel = 'state'; S.selected = '';
    } else openDistrict(S.district);
    render();
    return;
  }
  if (t.dataset.phase) { captureDraft(); S.phase = t.dataset.phase; S.collectErr = ''; render(); return; }
  if (t.dataset.ingest != null) { ingest(); return; }
  if (t.dataset.pick) {
    const id = t.dataset.pick;
    S.selected = id;
    if (id.indexOf('|') < 0 && (S.desk === 'command' || S.desk === 'tangedco')) S.district = id;
    if (id.indexOf('|') > 0 && S.desk === 'public') S.unit = id;
    render();
    return;
  }
  if (t.dataset.map) {
    if (t.dataset.map === 'd') openDistrict(t.dataset.code);
    else {
      if (S.desk === 'local' && t.dataset.code !== S.unit) { toast('This taluk or zone is outside the signed-in desk.'); return; }
      S.selected = t.dataset.code;
      if (S.desk === 'public' || S.desk === 'local') S.unit = t.dataset.code;
      render();
    }
  }
});

document.addEventListener('submit', (e) => {
  if (e.target && e.target.id === 'loginForm') { e.preventDefault(); signIn(); }
  if (e.target && e.target.id === 'ufLoginForm') { e.preventDefault(); ufSignIn(); }
  if (e.target && e.target.id === 'collectForm') { e.preventDefault(); submitReport(); }
  if (e.target && e.target.id === 'ufForm') { e.preventDefault(); submitUfReport(); }
});
document.addEventListener('input', (e) => {
  if (e.target && e.target.id === 'lu') {
    const id = e.target.value.trim().toLowerCase();
    const a = S.ufGate ? IBF.UF_ACCOUNTS[id] : IBF.ACCOUNTS[id];
    const desk = $('ldesk'); const duty = $('lduty');
    if (desk) desk.textContent = a ? a.role : '—';
    const known = document.querySelector('.login-known');
    if (known) known.classList.toggle('ok', !!a);
    if (duty) duty.textContent = a ? a.duty : (S.ufGate ? 'Enter an urban-flood user ID' : 'Enter a demonstration user ID');
  }
});
document.addEventListener('change', (e) => {
  if (e.target.matches('[data-district]')) {
    const dc = e.target.value;
    if (S.desk === 'public') {
      S.district = dc;
      S.unit = (IBF.unitsOf(dc)[0] || {}).id;
      S.selected = S.unit;
      S.mapLevel = 'district';
      saveSession();
      render();
      return;
    }
    if (dc === 'ALL') {
      S.mapLevel = 'state';
      S.selected = '';
      render();
      return;
    }
    openDistrict(dc);
  }
  if (e.target.matches('[data-unit]')) {
    S.unit = e.target.value; S.selected = S.unit; saveSession(); render();
  }
  if (e.target.id === 'collectDistrict' || e.target.id === 'collectUnit') {
    captureDraft();
    if (e.target.id === 'collectDistrict') S.collectUnit = 'Whole district';
    render();
    return;
  }
  if (e.target.id === 'uf_district') {
    captureUfDraft();
    const units = IBF.unitsOf(S.ufDraft.district || 'CHN');
    S.ufDraft.taluk = (units[0] && units[0].name) || '';
    S.ufMapLevel = 'district';
    render();
    return;
  }
  if (e.target.id === 'uf_lat' || e.target.id === 'uf_lon' || e.target.id === 'uf_polygon') {
    captureUfDraft();
    if (e.target.id === 'uf_polygon') {
      const parsed = ufParsePolygon(S.ufDraft.polygonText || '');
      if (parsed) S.ufPoly = parsed;
    }
    render();
    return;
  }
  if (e.target.matches('[data-ufdept]')) { S.ufDept = e.target.value; S.pages.ufreports = 1; render(); return; }
  if (e.target.matches('[data-ufphasefilter]')) { S.ufPhaseFilter = e.target.value; S.pages.ufreports = 1; render(); return; }
  if (e.target.id === 'uf_photo' && e.target.files && e.target.files[0]) {
    captureUfDraft();
    S.ufPhoto = e.target.files[0].name;
    render();
    return;
  }
  if (e.target.id === 'uf_file' && e.target.files && e.target.files[0]) {
    captureUfDraft();
    S.ufFile = e.target.files[0].name;
    render();
    return;
  }
  if (e.target.id === 'reportFile' && e.target.files && e.target.files[0]) {
    captureDraft();
    S.draft.fileName = e.target.files[0].name;
    render();
    return;
  }
  if ((e.target.id === 'csvFile' || e.target.id === 'jsonFile') && e.target.files && e.target.files[0]) {
    const kind = e.target.id === 'csvFile' ? 'csv' : 'json';
    const reader = new FileReader();
    reader.onload = () => { S.draft[kind] = String(reader.result || ''); S.collectFormat = kind; render(); };
    reader.readAsText(e.target.files[0]);
  }
});
window.addEventListener('resize', () => { if (S.helpOn) placeHelpHole(); });
window.addEventListener('scroll', () => { if (S.helpOn) placeHelpHole(); }, true);
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const t = e.target.closest('[data-map]');
  if (!t) return;
  e.preventDefault();
  t.dispatchEvent(new MouseEvent('click', { bubbles: true }));
});

loadSession();
render();
