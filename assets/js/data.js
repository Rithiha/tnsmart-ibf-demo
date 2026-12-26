/* ============================================================
   data.js — demonstration data for TN-SMART Impact-Based Forecasting
   All figures are dummy values for the demonstration. They are not
   official IMD, GCC or DDMA observations.
   ============================================================ */
'use strict';

window.IBF = window.IBF || {};

IBF.DEMO_NOTE = 'Demonstration data only. Figures are dummy values for this prototype.';

IBF.HAZARDS = [
  { id: 'flood',  name: 'Flood',           ta: 'வெள்ளம்',           unit: 'mm rain / 24 h',  icon: 'waves' },
  { id: 'cyclone',name: 'Cyclone',         ta: 'புயல்',              unit: 'km/h wind',       icon: 'wind' },
  { id: 'rain',   name: 'Heavy Rain',      ta: 'கனமழை',            unit: 'mm rain / 24 h',  icon: 'drop' },
  { id: 'heat',   name: 'Heat Wave',       ta: 'வெப்ப அலை',        unit: '°C maximum',      icon: 'sun' },
  { id: 'slide',  name: 'Landslide',       ta: 'நிலச்சரிவு',         unit: 'mm rain / 24 h',  icon: 'alert' },
];

IBF.ALERTS = {
  Green:  { rank: 0, color: '#1f8a4c', soft: '#e5f6ec', label: 'No significant impact' },
  Yellow: { rank: 1, color: '#c9a227', soft: '#fbf4d8', label: 'Be aware' },
  Orange: { rank: 2, color: '#d97706', soft: '#ffefd9', label: 'Be prepared' },
  Red:    { rank: 3, color: '#c81e1e', soft: '#fde8e8', label: 'Take action' },
};

/* GCC zones. Coordinates are approximate centres used only to place map labels. */
IBF.ZONES = [
  { code: 'Z01', name: 'Thiruvottiyur',     ta: 'திருவொற்றியூர்',     wards: 14, pop: 268000, low: 0.62, ll: [13.177, 80.295] },
  { code: 'Z02', name: 'Manali',            ta: 'மணலி',              wards: 7,  pop: 142000, low: 0.58, ll: [13.191, 80.256] },
  { code: 'Z03', name: 'Madhavaram',        ta: 'மாதவரம்',           wards: 15, pop: 312000, low: 0.44, ll: [13.149, 80.215] },
  { code: 'Z04', name: 'Tondiarpet',        ta: 'தண்டையார்பேட்டை', wards: 14, pop: 355000, low: 0.55, ll: [13.128, 80.268] },
  { code: 'Z05', name: 'Royapuram',         ta: 'ராயபுரம்',           wards: 14, pop: 298000, low: 0.48, ll: [13.086, 80.273] },
  { code: 'Z06', name: 'Thiru. Vi. Ka. Nagar', ta: 'திரு. வி. க. நகர்', wards: 18, pop: 410000, low: 0.36, ll: [13.111, 80.241] },
  { code: 'Z07', name: 'Ambattur',          ta: 'அம்பத்தூர்',         wards: 15, pop: 385000, low: 0.50, ll: [13.105, 80.172] },
  { code: 'Z08', name: 'Anna Nagar',        ta: 'அண்ணா நகர்',        wards: 15, pop: 372000, low: 0.28, ll: [13.081, 80.229] },
  { code: 'Z09', name: 'Teynampet',         ta: 'தேனாம்பேட்டை',    wards: 15, pop: 340000, low: 0.40, ll: [13.052, 80.252] },
  { code: 'Z10', name: 'Kodambakkam',       ta: 'கோடம்பாக்கம்',     wards: 15, pop: 368000, low: 0.42, ll: [13.047, 80.211] },
  { code: 'Z11', name: 'Valasaravakkam',    ta: 'வளசரவாக்கம்',     wards: 11, pop: 246000, low: 0.38, ll: [13.048, 80.164] },
  { code: 'Z12', name: 'Alandur',           ta: 'ஆலந்தூர்',          wards: 12, pop: 255000, low: 0.46, ll: [13.003, 80.182] },
  { code: 'Z13', name: 'Adyar',             ta: 'அடையாறு',          wards: 18, pop: 392000, low: 0.64, ll: [13.003, 80.234] },
  { code: 'Z14', name: 'Perungudi',         ta: 'பெருங்குடி',        wards: 12, pop: 278000, low: 0.70, ll: [12.958, 80.214] },
  { code: 'Z15', name: 'Sholinganallur',    ta: 'சோழிங்கநல்லூர்',  wards: 15, pop: 365000, low: 0.74, ll: [12.915, 80.233] },
];

IBF.zoneByCode = (c) => IBF.ZONES.find((z) => z.code === c);

/* Department desks. Each desk sees its own impact language. */
/* Demonstration accounts. Password for every officer account is `demo`. */
IBF.ACCOUNTS = {
  state_command:  { desk: 'command', name: 'State EOC Duty Officer', role: 'State Command', duty: 'Tamil Nadu Emergency Operations Centre' },
  ddma_chennai:   { desk: 'ddma', district: 'CHN', name: 'DDMA Chennai', role: 'District Collector / DDMA', duty: 'Chennai District' },
  ddma_cuddalore: { desk: 'ddma', district: 'CUD', name: 'DDMA Cuddalore', role: 'District Collector / DDMA', duty: 'Cuddalore District' },
  ddma_nilgiris:  { desk: 'ddma', district: 'NLG', name: 'DDMA Nilgiris', role: 'District Collector / DDMA', duty: 'Nilgiris District' },
  ddma_madurai:   { desk: 'ddma', district: 'MDU', name: 'DDMA Madurai', role: 'District Collector / DDMA', duty: 'Madurai District' },
  gcc_zone15:     { desk: 'local', district: 'CHN', unitCode: 'Z15', name: 'R. Karthikeyan', role: 'Zonal Officer', duty: 'GCC Zone 15 · Sholinganallur' },
  taluk_cuddalore:{ desk: 'local', district: 'CUD', unitCode: 'CUD', name: 'S. Kavitha', role: 'Taluk Officer', duty: 'Cuddalore Taluk' },
  tangedco_state: { desk: 'tangedco', name: 'TANGEDCO State Desk', role: 'Power duty engineer', duty: 'Tamil Nadu distribution' },
};
IBF.DEMO_PASSWORD = 'demo';

IBF.DESKS = [
  { id: 'command', name: 'State Command',     short: 'TNSDMA',  who: 'State Emergency Operations Centre', scope: 'All 38 districts' },
  { id: 'ddma',    name: 'District DDMA',     short: 'DDMA',    who: 'District Collector / DDMA',         scope: 'One district' },
  { id: 'local',   name: 'Taluk / Zone desk', short: 'Local',   who: 'Taluk or GCC zone officer',         scope: 'One taluk or zone' },
  { id: 'tangedco',name: 'TANGEDCO',          short: 'TANGEDCO',who: 'Power duty engineer',               scope: 'Power impact, Tamil Nadu' },
  { id: 'public',  name: 'Public advisory',   short: 'Public',  who: 'Resident / visitor',                scope: 'My district and area' },
];

IBF.TANGEDCO = {
  PGD: { name: 'Chennai South – Perungudi Division', zones: ['Z14', 'Z15'] },
  ADY: { name: 'Chennai South – Adyar Division',     zones: ['Z09', 'Z10', 'Z12', 'Z13'] },
  TNP: { name: 'Chennai North – Tondiarpet Division', zones: ['Z01', 'Z02', 'Z03', 'Z04', 'Z05', 'Z06'] },
  WST: { name: 'Chennai West – Ambattur Division',   zones: ['Z07', 'Z08', 'Z11'] },
};

/* Active demonstration event */
/* Short codes used in demonstration IDs. Read left to right. */
IBF.HAZARD_CODE = { flood: 'FL', cyclone: 'CY', rain: 'RN', heat: 'HT', slide: 'LS' };
IBF.ALERT_CODE = { Green: 'GRN', Yellow: 'YEL', Orange: 'ORG', Red: 'RED' };
IBF.STAGE_CODE = { pre: 'PRE', during: 'DUR', post: 'PST' };
IBF.FORMAT_CODE = { form: 'FRM', csv: 'CSV', json: 'JSN', text: 'TXT', file: 'FIL', packet: 'PKT' };
IBF.HORIZON_CODE = ['NOW', 'H06', 'H12', 'H24', 'H48', 'H72'];
IBF.UF_DEPT_CODE = {
  revenue: 'REV', gcc: 'GCC', corp: 'MCO', muni: 'MUN', maws: 'MAW', cmwssb: 'CMB',
  wrd: 'WRD', highways: 'HWY', tangedco: 'TNG', health: 'PHD', fire: 'FIR', police: 'POL',
  tndrf: 'TDR', ndrf: 'NDR', twad: 'TWD', education: 'EDU', transport: 'TRN', mtc: 'MTC',
  cmrl: 'CMR', railways: 'RLY', pwd: 'PWD', housing: 'HSG', civil: 'CIV', welfare: 'SWD',
};
IBF.EVENT_DAY = '24DEC';
IBF.EVENT_STAMP = '20262412';
IBF.stageCode = function (phase) { return IBF.STAGE_CODE[phase] || 'DUR'; };
IBF.placeCode = function (name) {
  if (!name || name === 'Whole district') return 'DST';
  const words = String(name).replace(/[^A-Za-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  if (!words.length) return 'DST';
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return (words[0].slice(0, 1) + words[words.length - 1].slice(0, 2)).toUpperCase();
};
IBF.uniqueId = function (base, used) {
  const seen = {};
  (used || []).forEach((id) => { seen[id] = 1; });
  if (!seen[base]) return base;
  let n = 2;
  let id = base + '-' + String(n).padStart(2, '0');
  while (seen[id]) { n += 1; id = base + '-' + String(n).padStart(2, '0'); }
  return id;
};
IBF.alertCode = function (hazard) {
  return [IBF.HAZARD_CODE[hazard] || 'HZ', 'TN', IBF.EVENT_STAMP].join('-');
};
IBF.reportCode = function (district, unit) {
  return [district || 'TN', IBF.placeCode(unit), IBF.EVENT_STAMP].join('-');
};
IBF.ufReportCode = function (dept, district, taluk) {
  return ['UF', IBF.UF_DEPT_CODE[dept] || String(dept || 'DEP').slice(0, 3).toUpperCase(), district || 'TN', IBF.placeCode(taluk), IBF.EVENT_STAMP].join('-');
};
IBF.recordKey = function (prefix, used) {
  return IBF.uniqueId(prefix, used);
};
IBF.packetFromCode = function (from) {
  const text = String(from || '');
  if (/Zone\s*15/i.test(text)) return 'CHN-Z15';
  if (/TANGEDCO/i.test(text)) return 'TNG-TN';
  if (/State Command/i.test(text)) return 'EOC-TN';
  if (/IMD/i.test(text)) return 'IMD-TN';
  if (/System/i.test(text)) return 'SYS-TN';
  const dist = IBF.districts().find((d) => text.indexOf(d.name) >= 0);
  if (dist && text.indexOf('·') >= 0) return dist.code + '-' + IBF.placeCode(text.split('·').pop());
  if (dist) return dist.code + '-DDMA';
  return 'TN-PKT';
};
IBF.packetCode = function (from) {
  return IBF.packetFromCode(from) + '-' + IBF.EVENT_STAMP;
};

IBF.EVENT = {
  id: 'FL-TN-20262412',
  hazard: 'flood',
  title: 'Northeast monsoon flood watch — Tamil Nadu',
  stage: 'during',
  issued: '24 Dec 2026, 06:00 IST',
  valid: '24 Dec 2026, 06:00 to 26 Dec 2026, 06:00 IST',
  source: 'IMD / RMC rainfall forecast, value-added for this demo',
  summary: 'Heavy to very heavy rain is forecast over north coastal Tamil Nadu, the delta and parts of the south. The impact forecast shows what that rain may do in each district and taluk.',
};

/* Rainfall / intensity forecast by horizon for the active flood event */
IBF.FORECAST_SERIES = {
  flood: [
    { h: 'Now', rain: 42, wind: 28, temp: 27 },
    { h: '+6 h', rain: 68, wind: 32, temp: 26 },
    { h: '+12 h', rain: 94, wind: 36, temp: 26 },
    { h: '+24 h', rain: 186, wind: 34, temp: 25 },
    { h: '+48 h', rain: 142, wind: 26, temp: 26 },
    { h: '+72 h', rain: 48, wind: 18, temp: 27 },
  ],
  cyclone: [
    { h: 'Now', rain: 18, wind: 46, temp: 28 },
    { h: '+6 h', rain: 36, wind: 62, temp: 27 },
    { h: '+12 h', rain: 70, wind: 88, temp: 26 },
    { h: '+24 h', rain: 120, wind: 110, temp: 26 },
    { h: '+48 h', rain: 64, wind: 72, temp: 27 },
    { h: '+72 h', rain: 22, wind: 34, temp: 28 },
  ],
  rain: [
    { h: 'Now', rain: 16, wind: 18, temp: 28 },
    { h: '+6 h', rain: 28, wind: 20, temp: 27 },
    { h: '+12 h', rain: 46, wind: 22, temp: 27 },
    { h: '+24 h', rain: 78, wind: 20, temp: 26 },
    { h: '+48 h', rain: 40, wind: 16, temp: 27 },
    { h: '+72 h', rain: 18, wind: 14, temp: 28 },
  ],
  heat: [
    { h: 'Now', rain: 0, wind: 12, temp: 38 },
    { h: '+6 h', rain: 0, wind: 14, temp: 41 },
    { h: '+12 h', rain: 0, wind: 10, temp: 39 },
    { h: '+24 h', rain: 0, wind: 12, temp: 42 },
    { h: '+48 h', rain: 0, wind: 11, temp: 41 },
    { h: '+72 h', rain: 2, wind: 13, temp: 39 },
  ],
  slide: [
    { h: 'Now', rain: 22, wind: 16, temp: 18 },
    { h: '+6 h', rain: 40, wind: 18, temp: 17 },
    { h: '+12 h', rain: 66, wind: 20, temp: 17 },
    { h: '+24 h', rain: 110, wind: 18, temp: 16 },
    { h: '+48 h', rain: 54, wind: 14, temp: 17 },
    { h: '+72 h', rain: 20, wind: 12, temp: 18 },
  ],
};

function alertFromScore(score) {
  if (score >= 0.78) return 'Red';
  if (score >= 0.58) return 'Orange';
  if (score >= 0.36) return 'Yellow';
  return 'Green';
}

/* Zone impact forecast. Score blends hazard intensity, low-lying share and past flood memory. */
IBF.zoneForecast = function (hazard, horizonIdx) {
  const series = IBF.FORECAST_SERIES[hazard] || IBF.FORECAST_SERIES.flood;
  const pt = series[Math.max(0, Math.min(horizonIdx, series.length - 1))];
  return IBF.ZONES.map((z, i) => {
    let intensity = 0;
    if (hazard === 'heat') intensity = Math.min(1, (pt.temp - 36) / 7);
    else if (hazard === 'cyclone') intensity = Math.min(1, pt.wind / 120) * (0.72 + (z.ll[1] - 80.16) * 1.4);
    else if (hazard === 'slide') intensity = 0.12;
    else intensity = Math.min(1, pt.rain / 240);

    const memory = [0.55, 0.48, 0.40, 0.52, 0.46, 0.34, 0.50, 0.30, 0.44, 0.47, 0.36, 0.50, 0.72, 0.78, 0.82][i];
    const southBoost = (hazard === 'flood' || hazard === 'rain') && ['Z13', 'Z14', 'Z15', 'Z12'].includes(z.code) ? 0.12 : 0;
    const eastBoost = hazard === 'cyclone' && z.ll[1] > 80.24 ? 0.1 : 0;
    const score = Math.max(0, Math.min(1, intensity * 0.42 + z.low * 0.28 + memory * 0.24 + southBoost + eastBoost));
    const alert = alertFromScore(score);
    const people = Math.round(z.pop * z.low * score * (hazard === 'heat' ? 0.35 : 0.42));
    const wardsHit = Math.max(0, Math.round(z.wards * score * (hazard === 'heat' ? 0.4 : 0.85)));
    const depth = hazard === 'heat' ? 0 : Math.round(8 + score * 55);
    const roads = hazard === 'heat' ? 0 : Math.round(score * (4 + z.wards / 4));
    const power = Math.round(z.pop / 18 * score * (hazard === 'cyclone' ? 1.3 : hazard === 'heat' ? 0.5 : 0.7));
    const camps = alert === 'Red' ? 4 : alert === 'Orange' ? 2 : alert === 'Yellow' ? 1 : 0;
    return {
      code: z.code, name: z.name, ta: z.ta, wards: z.wards, pop: z.pop,
      score, alert, people, wardsHit, depth, roads, power, camps,
      rain: pt.rain, wind: pt.wind, temp: pt.temp,
      action: IBF.actionFor(hazard, alert, z.name),
    };
  });
};

IBF.actionFor = function (hazard, alert, place) {
  const table = {
    flood: {
      Red: `Evacuate low-lying areas in ${place}. Keep pumps, boats and relief camps ready.`,
      Orange: `Pre-position pumps and medical teams in ${place}. Warn residents near rivers, canals and lakes.`,
      Yellow: `Watch water levels in ${place}. Clear drains and check tanks before the peak.`,
      Green: `No flood action required in ${place}. Continue routine watch.`,
    },
    cyclone: {
      Red: `Move people from kutcha houses and the coast in ${place}. Secure hoardings and switch off at-risk feeders.`,
      Orange: `Open cyclone shelters for ${place}. Trim trees near power lines.`,
      Yellow: `Advise fisherfolk and coastal residents of ${place} to stay alert.`,
      Green: `No cyclone action required in ${place}.`,
    },
    rain: {
      Red: `Treat ${place} as a flood-risk area. Restrict movement on flooded roads.`,
      Orange: `Keep ${place} drainage and road crews on duty through the peak.`,
      Yellow: `Share the heavy-rain advisory for ${place}.`,
      Green: `Routine monitoring for ${place}.`,
    },
    heat: {
      Red: `Open cooling shelters in ${place}. Shift outdoor work. Watch elderly and outdoor workers.`,
      Orange: `Issue heat advisory for ${place}. Keep ORS and drinking water at bus stands.`,
      Yellow: `Remind ${place} residents to avoid afternoon sun.`,
      Green: `No heat action required in ${place}.`,
    },
    slide: {
      Red: `Close vulnerable hill roads in ${place}. Move people from unstable slopes.`,
      Orange: `Watch slopes and hill roads in ${place}. Keep rescue teams ready.`,
      Yellow: `Monitor rainfall on slopes in ${place}.`,
      Green: `No landslide impact expected in ${place}.`,
    },
  };
  return (table[hazard] || table.flood)[alert];
};

/* Past events used to explain likely impact */
IBF.HISTORY = [
  { year: 2015, hazard: 'flood', name: 'Tamil Nadu floods', rain: 494, wind: 30, zones: ['CHN', 'CUD', 'CGL', 'KPM', 'TLR'],
    people: 180000, wards: 168, camps: 420, lossCr: 15000, hours: 72,
    note: 'Very heavy rain flooded Chennai, Cuddalore and neighbouring districts. Relief camps stayed open for days.' },
  { year: 2016, hazard: 'cyclone', name: 'Cyclone Vardah', rain: 160, wind: 130, zones: ['CHN', 'TLR', 'CGL', 'KPM'],
    people: 16000, wards: 40, camps: 86, lossCr: 2200, hours: 18,
    note: 'Severe wind damage, fallen trees and long power cuts across north coastal districts.' },
  { year: 2018, hazard: 'cyclone', name: 'Cyclone Gaja', rain: 150, wind: 120, zones: ['NGP', 'TVR', 'TNJ', 'PDK', 'MYD'],
    people: 45000, wards: 0, camps: 210, lossCr: 5600, hours: 30,
    note: 'Delta districts saw house damage, crop loss and long power outages. Coastal taluks needed early evacuation.' },
  { year: 2020, hazard: 'cyclone', name: 'Cyclone Nivar', rain: 140, wind: 120, zones: ['CUD', 'CHN', 'CGL', 'VPM', 'PDK'],
    people: 22000, wards: 36, camps: 140, lossCr: 1800, hours: 20,
    note: 'Coastal Tamil Nadu impact. Power restoration took more than a day in several districts.' },
  { year: 2021, hazard: 'flood', name: 'Northeast monsoon floods', rain: 210, wind: 28, zones: ['CHN', 'CGL', 'TLR', 'CUD'],
    people: 38000, wards: 72, camps: 160, lossCr: 1400, hours: 36,
    note: 'Repeated spells flooded low-lying taluks in the north and the delta fringe.' },
  { year: 2023, hazard: 'flood', name: 'Cyclone Michaung rains', rain: 430, wind: 90, zones: ['CHN', 'CGL', 'TLR', 'KPM'],
    people: 52000, wards: 110, camps: 180, lossCr: 3500, hours: 48,
    note: 'North coastal districts saw deep waterlogging. Pumps and boats were needed before the peak.' },
  { year: 2019, hazard: 'heat', name: 'Summer heat wave', rain: 0, wind: 12, zones: ['MDU', 'TRY', 'VEL', 'SLM', 'TNJ'],
    people: 42000, wards: 0, camps: 64, lossCr: 40, hours: 96,
    note: 'Health impact concentrated on outdoor workers in inland districts. Cooling shelters reduced distress.' },
  { year: 2024, hazard: 'heat', name: 'May heat spell', rain: 0, wind: 14, zones: ['MDU', 'VPM', 'SLM', 'TRY', 'DGL'],
    people: 28000, wards: 0, camps: 48, lossCr: 28, hours: 72,
    note: 'Interior districts recorded the highest heat stress.' },
  { year: 2018, hazard: 'slide', name: 'Nilgiris landslides', rain: 180, wind: 20, zones: ['NLG', 'DGL', 'THN'],
    people: 2400, wards: 0, camps: 12, lossCr: 160, hours: 40,
    note: 'Hill-slope failures after continuous rain. Used as the analogue when the landslide layer is selected.' },
  { year: 2019, hazard: 'slide', name: 'Nilgiris rain spell', rain: 140, wind: 18, zones: ['NLG', 'CBE'],
    people: 1100, wards: 0, camps: 8, lossCr: 70, hours: 28,
    note: 'Ghat roads were closed after slope slips. Plain districts stayed on rainfall watch only.' },
  { year: 2022, hazard: 'rain', name: 'Heavy rain spell', rain: 96, wind: 22, zones: ['CHN', 'CUD', 'NGP', 'TUT'],
    people: 9000, wards: 22, camps: 36, lossCr: 180, hours: 18,
    note: 'Short intense rain flooded local roads in coastal taluks without a statewide flood.' },
];

IBF.analogues = function (hazard, rainNow) {
  const pool = IBF.HISTORY.filter((h) => h.hazard === hazard || (hazard === 'flood' && h.hazard === 'rain') || (hazard === 'rain' && h.hazard === 'flood'));
  return pool
    .map((h) => ({ ...h, gap: Math.abs((h.rain || 0) - rainNow) + (hazard === 'cyclone' ? Math.abs((h.wind || 0) - 110) / 4 : 0) }))
    .sort((a, b) => a.gap - b.gap);
};
IBF.pastKey = function (h) { return h.year + '|' + h.hazard + '|' + h.name; };
IBF.pastByKey = function (key) { return IBF.HISTORY.find((h) => IBF.pastKey(h) === key) || null; };

/* Dummy district and taluk picture for one earlier event. */
IBF.pastDistrictRows = function (event) {
  const hit = event.zones || [];
  const dists = IBF.districts();
  const hitPop = dists.filter((d) => hit.indexOf(d.code) >= 0).reduce((s, d) => s + d.pop, 0) || 1;
  const restPop = dists.filter((d) => hit.indexOf(d.code) < 0).reduce((s, d) => s + d.pop, 0) || 1;
  return dists.map((d) => {
    const rank = hit.indexOf(d.code);
    const on = rank >= 0;
    const score = on ? Math.max(0.4, 0.92 - rank * 0.07) : 0.14;
    const people = Math.round(event.people * (on ? 0.88 * d.pop / hitPop : 0.12 * d.pop / restPop));
    const camps = Math.max(0, Math.round(event.camps * (on ? 0.9 * d.pop / hitPop : 0.1 * d.pop / restPop)));
    const units = IBF.unitsOf(d.code);
    return {
      id: d.code, code: d.code, dc: d.code, name: d.name, ta: d.ta, kind: 'district',
      pop: d.pop, score, alert: alertFromScore(score), people, camps,
      wardsHit: on ? Math.max(1, Math.round(units.length * score)) : 0,
      depth: event.hazard === 'heat' || event.hazard === 'slide' ? 0 : Math.round(score * 42),
      roads: on ? Math.round(2 + score * 8) : 0,
      power: Math.round(people * 1.4),
      wards: units.length, units: units.length,
      action: on ? `${event.year} ${event.name} affected ${d.name}. Relief camps were opened.` : `${d.name} stayed on watch during ${event.name}.`,
      observed: on ? Math.round(units.length * score * 0.6) : 0,
    };
  });
};
IBF.pastUnitRows = function (event, dc) {
  const dist = IBF.pastDistrictRows(event).find((r) => r.code === dc);
  const units = IBF.unitsOf(dc);
  const raw = units.map((u, i) => ({ u, score: Math.max(0.08, Math.min(1, (dist ? dist.score : 0.2) * (0.72 + u.low * 0.28) + (i % 4) * 0.015)) }));
  const weight = raw.reduce((s, x) => s + x.score * x.u.pop, 0) || 1;
  return raw.map(({ u, score }) => {
    const people = Math.round((dist ? dist.people : 0) * (score * u.pop) / weight);
    const camps = score >= 0.58 ? Math.max(1, Math.round((dist ? dist.camps : 0) / Math.max(1, raw.filter((x) => x.score >= 0.58).length))) : 0;
    return {
      id: u.id, code: u.code, dc: u.dc, name: u.name, ta: u.ta, kind: u.kind,
      wards: u.wards, pop: u.pop, score, alert: alertFromScore(score), people,
      wardsHit: Math.round(u.wards * score),
      depth: event.hazard === 'heat' || event.hazard === 'slide' ? 0 : Math.round(6 + score * 40),
      roads: Math.round(score * 3), power: Math.round(people * 1.3), camps,
      action: `${event.year} ${event.name}: ${score >= 0.58 ? 'relief and access control were needed in ' + u.name : u.name + ' stayed on local watch'}.`,
      observed: Math.round(u.wards * score * 0.5),
    };
  });
};

/* PRE / DURING / POST dummy packets already received */
IBF.PACKETS = {
  pre: [
    { key: 'PRE-CHN-Z15', id: 'CHN-Z15-20262412', time: '23 Dec 2026, 18:10', from: 'GCC Zone 15', status: 'Received', text: '14 pumps tested, 3 relief camps identified, 6 low points listed as at risk.' },
    { key: 'PRE-CUD-DDMA', id: 'CUD-DDMA-20262412', time: '23 Dec 2026, 18:40', from: 'DDMA Cuddalore', status: 'Received', text: 'Coastal taluks checked. 22 camps identified. Boats placed at river mouths.' },
    { key: 'PRE-TNG-TN', id: 'TNG-TN-20262412', time: '23 Dec 2026, 19:05', from: 'TANGEDCO', status: 'Received', text: 'Tree-cutting completed on coastal feeders. 6 substations marked at risk.' },
    { key: 'PRE-NGP-DDMA', id: 'NGP-DDMA-20262412', time: '23 Dec 2026, 19:30', from: 'DDMA Nagapattinam', status: 'Delayed', text: 'Readiness report not yet received from the district desk.' },
    { key: 'PRE-IMD-TN', id: 'IMD-TN-20262412', time: '23 Dec 2026, 20:00', from: 'IMD / RMC', status: 'Received', text: 'Orange rainfall warning issued for north coastal and delta districts.' },
    { key: 'PRE-NLG-DDMA', id: 'NLG-DDMA-20262412', time: '23 Dec 2026, 20:20', from: 'DDMA Nilgiris', status: 'Received', text: 'Ghat roads inspected. Slope watch started in Coonoor and Kotagiri.' },
  ],
  during: [
    { key: 'DUR-CHN-Z15', id: 'CHN-Z15-20262412', time: '24 Dec 2026, 07:15', from: 'GCC Zone 15', status: 'Received', text: '9 wards with waterlogging. 640 people in camps.' },
    { key: 'DUR-CUD-DDMA', id: 'CUD-DDMA-20262412', time: '24 Dec 2026, 08:00', from: 'DDMA Cuddalore', status: 'Received', text: '4 taluks reporting inundation. 1,120 people in camps.' },
    { key: 'DUR-TNG-TN', id: 'TNG-TN-20262412', time: '24 Dec 2026, 08:20', from: 'TANGEDCO', status: 'Received', text: '18,400 consumers without power across coastal districts.' },
    { key: 'DUR-EOC-TN', id: 'EOC-TN-20262412', time: '24 Dec 2026, 09:10', from: 'State Command', status: 'Received', text: 'Stage: rising. Public advisory issued for north Tamil Nadu.' },
    { key: 'DUR-TLR-DDMA', id: 'TLR-DDMA-20262412', time: '24 Dec 2026, 10:40', from: 'DDMA Tiruvallur', status: 'Pending', text: 'Situation update due. Last confirmed report is from PRE.' },
    { key: 'DUR-NLG-DDMA', id: 'NLG-DDMA-20262412', time: '24 Dec 2026, 10:50', from: 'DDMA Nilgiris', status: 'Received', text: 'Two ghat stretches closed as a precaution. No major slide reported.' },
  ],
  post: [
    { key: 'PST-SYS-TN', id: 'SYS-TN-20262412', time: '—', from: 'System', status: 'Locked', text: 'POST reports open after DDMA marks the event as receding.' },
  ],
};

IBF.FEEDS = [
  { name: 'IMD / RMC rainfall forecast', phase: 'PRE', every: '3 hours', last: '24 Dec, 06:00', health: 'Live' },
  { name: 'District rain gauges, all 38 districts', phase: 'DURING', every: '15 min', last: '24 Dec, 11:30', health: 'Live' },
  { name: 'Reservoir and tank levels', phase: 'DURING', every: '1 hour', last: '24 Dec, 11:00', health: 'Live' },
  { name: 'INCOIS tide / surge', phase: 'PRE', every: '6 hours', last: '24 Dec, 05:30', health: 'Live' },
  { name: 'TANGEDCO outage desk', phase: 'DURING', every: 'On change', last: '24 Dec, 10:55', health: 'Live' },
  { name: 'DDMA and taluk field reports', phase: 'PRE / DURING / POST', every: 'As reported', last: '24 Dec, 10:50', health: 'Partial' },
  { name: 'Relief camp occupancy', phase: 'DURING', every: '2 hours', last: '24 Dec, 10:00', health: 'Live' },
  { name: 'Hill road and slope watch', phase: 'DURING', every: '1 hour', last: '24 Dec, 10:50', health: 'Live' },
  { name: 'Restoration closure reports', phase: 'POST', every: 'After recede', last: '—', health: 'Waiting' },
];

/* Observed DURING snapshot by zone (dummy) */
IBF.OBSERVED = {
  Z01: { water: 1, people: 40, power: 220, closed: 0 },
  Z02: { water: 1, people: 20, power: 180, closed: 0 },
  Z03: { water: 2, people: 60, power: 140, closed: 0 },
  Z04: { water: 2, people: 80, power: 260, closed: 1 },
  Z05: { water: 1, people: 30, power: 190, closed: 0 },
  Z06: { water: 1, people: 25, power: 90, closed: 0 },
  Z07: { water: 3, people: 120, power: 340, closed: 1 },
  Z08: { water: 0, people: 0, power: 40, closed: 0 },
  Z09: { water: 3, people: 150, power: 410, closed: 1 },
  Z10: { water: 4, people: 210, power: 380, closed: 1 },
  Z11: { water: 1, people: 20, power: 70, closed: 0 },
  Z12: { water: 4, people: 260, power: 520, closed: 2 },
  Z13: { water: 6, people: 480, power: 860, closed: 2 },
  Z14: { water: 7, people: 720, power: 1400, closed: 3 },
  Z15: { water: 9, people: 980, power: 1680, closed: 3 },
};

IBF.PUBLIC = {
  helpline: ['1070 State helpline', '1077 District helpline', '1913 local body helpline'],
  dos: [
    'Move to a safe building if water enters your street or village.',
    'Keep medicines, documents and a torch in a waterproof bag.',
    'Follow instructions from the taluk officer, local body and police.',
    'Use the helpline if someone is trapped.',
  ],
  donts: [
    'Do not walk or drive through flowing water.',
    'Do not touch fallen electric poles or open feeders.',
    'Do not spread unverified messages.',
    'Do not use closed roads or ghat roads.',
  ],
};

/* Statewide geography built from tn_map.js. Taluk codes can repeat, even inside
   one district, so every local unit id is district|index in the map list. */
IBF.COAST = { CHN: 1, CGL: 1, TLR: 1, CUD: 1, NGP: 1, MYD: 1, TVR: 1, RMD: 1, TUT: 1, KKM: 1, TNJ: 1, KPM: 1 };
IBF.HILL = { NLG: 1, DGL: 1, THN: 1, KGI: 1, CBE: 1 };
IBF.DELTA = { TNJ: 1, TVR: 1, NGP: 1, MYD: 1, CUD: 1 };
IBF.DIST_POP = {
  CHN: 7100000, CGL: 2600000, TLR: 3700000, KPM: 1200000, CUD: 2600000, NGP: 1600000, MYD: 900000,
  MDU: 3000000, CBE: 3500000, TRY: 2700000, SLM: 3500000, NLG: 700000, VEL: 1600000, TNV: 1600000,
};

IBF.districts = function () {
  const M = window.TN_MAP;
  if (!M) return [];
  return M.d.map((d) => ({ code: d.c, name: d.n, ta: d.ta, pop: IBF.DIST_POP[d.c] || 1400000 }));
};
IBF.districtByCode = function (code) {
  return IBF.districts().find((d) => d.code === code) || IBF.districts()[0];
};
IBF.unitsOf = function (dc) {
  const M = window.TN_MAP;
  if (!M) return [];
  const dist = IBF.districtByCode(dc);
  const list = M.t.filter((t) => t.dc === dc);
  const base = Math.round((dist.pop || 1400000) / Math.max(1, list.length));
  return list.map((t, i) => {
    const zone = dc === 'CHN' ? IBF.zoneByCode(t.c) : null;
    return {
      id: dc + '|' + i,
      dc, code: t.c, name: t.n, ta: t.ta,
      kind: dc === 'CHN' ? 'zone' : 'taluk',
      pop: zone ? zone.pop : Math.round(base * (0.82 + ((i * 17) % 9) / 20)),
      low: zone ? zone.low : (IBF.COAST[dc] ? 0.58 : IBF.DELTA[dc] ? 0.62 : IBF.HILL[dc] ? 0.34 : 0.4) + ((i % 5) * 0.03),
      wards: zone ? zone.wards : 8 + (i % 7),
    };
  });
};
IBF.unitById = function (id) {
  if (!id || id.indexOf('|') < 0) return null;
  const dc = id.split('|')[0];
  return IBF.unitsOf(dc).find((u) => u.id === id) || null;
};

IBF.unitForecast = function (hazard, horizonIdx, dc) {
  const series = IBF.FORECAST_SERIES[hazard] || IBF.FORECAST_SERIES.flood;
  const pt = series[Math.max(0, Math.min(horizonIdx, series.length - 1))];
  const distScore = (IBF.districtForecast(hazard)[dc] || { score: 0.3 }).score;
  return IBF.unitsOf(dc).map((u, i) => {
    let intensity = distScore;
    if (hazard === 'heat') intensity = Math.min(1, distScore * 0.92 + Math.max(0, (pt.temp || 36) - 41) / 16);
    if (hazard === 'slide') intensity = IBF.HILL[dc] ? distScore : 0.1;
    const score = Math.max(0, Math.min(1, intensity * 0.62 + u.low * 0.18 + ((i * 13) % 7) / 80));
    const alert = alertFromScore(score);
    const people = Math.round(u.pop * u.low * score * (hazard === 'heat' ? 0.28 : 0.36));
    const wardsHit = Math.max(0, Math.round(u.wards * score * (hazard === 'heat' ? 0.2 : 0.8)));
    const depth = hazard === 'heat' || hazard === 'slide' ? 0 : Math.round(6 + score * 50);
    const roads = hazard === 'heat' ? 0 : Math.round(score * (3 + u.wards / 5));
    const power = Math.round(u.pop / 20 * score * (hazard === 'cyclone' ? 1.25 : 0.7));
    const camps = alert === 'Red' ? 3 : alert === 'Orange' ? 2 : alert === 'Yellow' ? 1 : 0;
    return {
      id: u.id, code: u.code, dc: u.dc, name: u.name, ta: u.ta, kind: u.kind,
      wards: u.wards, pop: u.pop, score, alert, people, wardsHit, depth, roads, power, camps,
      rain: pt.rain, wind: pt.wind, temp: pt.temp,
      action: IBF.actionFor(hazard, alert, u.name),
      observed: Math.max(0, Math.round(wardsHit * (0.45 + ((i * 3) % 5) / 10))),
    };
  });
};

IBF.districtRows = function (hazard, horizonIdx) {
  return IBF.districts().map((d) => {
    const units = IBF.unitForecast(hazard, horizonIdx, d.code);
    const top = units.slice().sort((a, b) => b.score - a.score)[0] || { alert: 'Green', score: 0, action: '' };
    const score = units.reduce((s, u) => s + u.score, 0) / Math.max(1, units.length);
    const alert = alertFromScore(score);
    return {
      id: d.code, code: d.code, dc: d.code, name: d.name, ta: d.ta, kind: 'district',
      wards: units.length, pop: d.pop, score, alert,
      people: units.reduce((s, u) => s + u.people, 0),
      wardsHit: units.filter((u) => u.alert === 'Orange' || u.alert === 'Red').length,
      depth: Math.max(0, ...units.map((u) => u.depth)),
      roads: units.reduce((s, u) => s + u.roads, 0),
      power: units.reduce((s, u) => s + u.power, 0),
      camps: units.reduce((s, u) => s + u.camps, 0),
      action: IBF.actionFor(hazard, alert, d.name),
      observed: units.reduce((s, u) => s + u.observed, 0),
      units: units.length,
    };
  });
};

IBF.districtForecast = function (hazard) {
  const coastal = { CHN: 0.8, CGL: 0.68, TLR: 0.64, KPM: 0.5, CUD: 0.84, NGP: 0.62, MYD: 0.54, TVR: 0.5, TNJ: 0.44, TUT: 0.4, RMD: 0.46, KKM: 0.32 };
  const hills = { NLG: 0.7, DGL: 0.36, THN: 0.32, KGI: 0.28, CBE: 0.24 };
  const heat = { MDU: 0.86, TRY: 0.8, VEL: 0.76, SLM: 0.58, CBE: 0.34, CHN: 0.4, TNJ: 0.52, VPM: 0.48 };
  const out = {};
  IBF.districts().forEach((d, i) => {
    let s = 0.12 + ((i * 17) % 10) / 90;
    if (hazard === 'flood' || hazard === 'rain') s = coastal[d.code] != null ? coastal[d.code] * (hazard === 'rain' ? 0.82 : 1) : (IBF.DELTA[d.code] ? 0.42 : s);
    if (hazard === 'cyclone') s = coastal[d.code] != null ? Math.min(1, coastal[d.code] + 0.03) : s * 0.7;
    if (hazard === 'heat') s = heat[d.code] != null ? heat[d.code] : 0.14 + (i % 5) / 36;
    if (hazard === 'slide') s = hills[d.code] != null ? hills[d.code] : 0.08;
    out[d.code] = { score: s, alert: alertFromScore(s), name: d.name };
  });
  return out;
};

/* How disaster reports can be collected. Automatic feeds are received, not typed. */
IBF.FORMATS = [
  { id: 'form', name: 'Field form', hint: 'Officer types the figures for this stage' },
  { id: 'csv', name: 'CSV sheet', hint: 'Spreadsheet rows from a taluk or district file' },
  { id: 'json', name: 'JSON packet', hint: 'Structured packet from a district system' },
  { id: 'text', name: 'Situation text', hint: 'Phone, radio or control-room log' },
  { id: 'file', name: 'Photo or document', hint: 'Site photo, PDF checklist or scan' },
  { id: 'feed', name: 'Automatic feed', hint: 'Gauge, IMD and outage desk. Received, not typed' },
];

IBF.FORM_FIELDS = {
  pre: [
    { k: 'camps', label: 'Relief camps ready', unit: 'camps' },
    { k: 'pumps', label: 'Pumps or boats ready', unit: 'nos' },
    { k: 'teams', label: 'Response teams ready', unit: 'teams' },
    { k: 'points', label: 'Low points checked', unit: 'places' },
  ],
  during: [
    { k: 'people', label: 'People in relief camps', unit: 'persons' },
    { k: 'places', label: 'Places with water or damage', unit: 'places' },
    { k: 'roads', label: 'Roads closed', unit: 'roads' },
    { k: 'power', label: 'Consumers without power', unit: 'consumers' },
  ],
  post: [
    { k: 'returned', label: 'People returned home', unit: 'persons' },
    { k: 'closed', label: 'Camps closed', unit: 'camps' },
    { k: 'roads', label: 'Roads reopened', unit: 'roads' },
    { k: 'power', label: 'Consumers restored', unit: 'consumers' },
  ],
};

IBF.CSV_HEADER = 'phase,district,taluk,people,places,camps,note';

IBF.REPORTS = [
  { key: 'DUR-CUD-CUD-FRM', id: 'CUD-CUD-20262412', time: '24 Dec 2026, 07:40', phase: 'during', format: 'form', desk: 'local', district: 'CUD', unit: 'Cuddalore',
    from: 'Cuddalore Taluk', status: 'Submitted', text: 'People in camps 420. Places with water 6. Roads closed 2. Power consumers out 860.',
    fields: { people: 420, places: 6, roads: 2, power: 860 }, note: '' },
  { key: 'DUR-MDU-MSO-CSV', id: 'MDU-MSO-20262412', time: '24 Dec 2026, 08:05', phase: 'during', format: 'csv', desk: 'local', district: 'MDU', unit: 'Madurai South',
    from: 'Madurai South Taluk', status: 'Submitted', text: 'CSV row: 180 people in camps, 3 places affected.',
    fields: { people: 180, places: 3, camps: 2 }, note: '' },
  { key: 'DUR-NLG-DST-JSN', id: 'NLG-DST-20262412', time: '24 Dec 2026, 08:30', phase: 'during', format: 'json', desk: 'ddma', district: 'NLG', unit: 'Whole district',
    from: 'DDMA Nilgiris', status: 'Submitted', text: 'JSON packet: two ghat stretches closed, no major slide.',
    fields: { people: 0, places: 2, roads: 2, power: 40 }, note: '' },
  { key: 'PRE-CUD-DST-FRM', id: 'CUD-DST-20262412', time: '24 Dec 2026, 06:50', phase: 'pre', format: 'form', desk: 'ddma', district: 'CUD', unit: 'Whole district',
    from: 'DDMA Cuddalore', status: 'Verified', text: 'Camps ready 22. Boats ready 8. Teams ready 14. Low points checked 19.',
    fields: { camps: 22, pumps: 8, teams: 14, points: 19 }, verifier: 'State Command', verifyNote: 'Figures match the coastal readiness check.' },
  { key: 'DUR-CHN-SHO-TXT', id: 'CHN-SHO-20262412', time: '24 Dec 2026, 07:10', phase: 'during', format: 'text', desk: 'local', district: 'CHN', unit: 'Sholinganallur',
    from: 'GCC Zone 15', status: 'Returned', text: 'Water on OMR. Count of people in camps was left blank.',
    fields: {}, note: 'Add the number of people in camps, then submit again.', verifier: 'DDMA Chennai' },
  { key: 'DUR-CUD-DST-FIL', id: 'CUD-DST-20262412', time: '24 Dec 2026, 09:00', phase: 'during', format: 'file', desk: 'tangedco', district: 'CUD', unit: 'Whole district',
    from: 'TANGEDCO State Desk', status: 'Submitted', text: 'Feeder photo and outage note for Cuddalore coast.',
    fields: {}, fileName: 'cuddalore-feeder-outage.jpg', note: '' },
];
