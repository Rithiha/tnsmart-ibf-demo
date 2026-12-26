/* Urban flood line-department collection. Separate from the officer impact desks. */
'use strict';

IBF.UF_PASSWORD = 'demo';
IBF.UF_ACCOUNTS = { uf_nodal: { desk: 'ufnodal', dept: '', name: 'Urban Flood Nodal Desk', role: 'Urban flood nodal officer', duty: 'All line departments · urban flood' } };
Object.keys(IBF.UF_FORMS).forEach((id) => {
  const d = IBF.UF_FORMS[id];
  IBF.UF_ACCOUNTS[d.user] = { desk: 'ufldept', dept: id, name: d.name, role: d.short + ' nodal officer', duty: d.name };
});

const UF_KEY = 'ibf_urban_flood_v1';
const UF_PHASES = [
  { id: 'pre', name: 'PRE', hint: 'Preparedness and mitigation' },
  { id: 'during', name: 'DURING', hint: 'Response and emergency management' },
  { id: 'post', name: 'POST', hint: 'Recovery and rehabilitation' },
];
const UF_TYPES = ['Urban Flood', 'Pluvial Flash Flood', 'Storm Water Overflow', 'Drain Backflow Flood', 'Waterlogging'];
const UF_SEVERITY = ['Low', 'Moderate', 'Severe', 'Extreme', 'Catastrophic'];

function ufAccount() { return IBF.UF_ACCOUNTS[S.user] || null; }
function ufForm() {
  const a = ufAccount();
  return a && a.dept ? IBF.UF_FORMS[a.dept] : null;
}
function ufDemoPoly(lat, lon) {
  return [
    [lat + 0.028, lon - 0.028],
    [lat + 0.028, lon + 0.028],
    [lat - 0.028, lon + 0.028],
    [lat - 0.028, lon - 0.028],
  ];
}
function ufSeedReports() {
  return [
    {
      key: 'UF-DUR-GCC-CHN-SHO', id: 'UF-GCC-CHN-SHO-20262412', time: '24 Dec 2026, 08:10', phase: 'during', dept: 'gcc', from: 'Greater Chennai Corporation (GCC)',
      district: 'CHN', taluk: 'Sholinganallur', firka: 'Sholinganallur', village: 'Sholinganallur',
      type: 'Urban Flood', severity: 'Severe', rain: '86', depth: '0.6',
      lat: '12.9150', lon: '80.2330', ward: 'Sholinganallur',
      polygon: ufDemoPoly(12.915, 80.233),
      status: 'Submitted', officer: 'GCC zonal nodal officer',
      fields: { gcc_zones_affected: '4', gcc_wards_inundated: '18', streets_inundated: '42', subways_closed_due_to_flooding: '3' },
      note: 'Demonstration DURING figures for GCC.',
    },
    {
      key: 'UF-PST-GCC-CHN-ADY', id: 'UF-GCC-CHN-ADY-20262412', time: '24 Dec 2026, 09:20', phase: 'post', dept: 'gcc', from: 'Greater Chennai Corporation (GCC)',
      district: 'CHN', taluk: 'Adyar', firka: 'Adyar', village: 'Adyar',
      type: 'Urban Flood', severity: 'Moderate', rain: '42', depth: '0.2',
      lat: '13.0030', lon: '80.2340', ward: 'Adyar',
      polygon: ufDemoPoly(13.003, 80.234),
      status: 'Verified', verifier: 'Urban flood nodal officer', officer: 'GCC nodal officer',
      fields: {
        gcc_zones_affected: '2', gcc_wards_inundated: '9', streets_inundated: '16', subways_closed_due_to_flooding: '1',
        bus_route_roads_damaged: '3.4', interior_roads_damaged: '5.1', storm_water_drains_choked_damaged: '2.2',
        trees_fallen: '7', gcc_schools_community_halls_flooded: '1', motor_pumps_super_suckers_deployed: '6',
        gcc_relief_centres_kitchens_active: '4', food_packets_distributed: '820', subways_drained_reopened: '1', fallen_trees_cleared: '7',
      },
      note: 'POST restoration figures for Adyar after water receded.',
    },
    {
      key: 'UF-PST-TNG-CHN-SHO', id: 'UF-TNG-CHN-SHO-20262412', time: '24 Dec 2026, 09:40', phase: 'post', dept: 'tangedco', from: 'TANGEDCO',
      district: 'CHN', taluk: 'Sholinganallur', firka: 'Sholinganallur', village: 'Sholinganallur',
      type: 'Urban Flood', severity: 'Moderate', rain: '38', depth: '0.1',
      lat: '12.9010', lon: '80.2279', ward: 'Sholinganallur',
      polygon: ufDemoPoly(12.901, 80.228),
      status: 'Submitted', officer: 'TANGEDCO nodal officer',
      fields: { distribution_transformers_damaged: '3', electric_poles_fallen: '11', relief_measures_taken: 'Damaged transformers replaced and supply restored on the listed feeders.' },
      note: 'POST power restoration figures for Sholinganallur.',
    },
    {
      key: 'UF-PST-PHD-MDU-MSO', id: 'UF-PHD-MDU-MSO-20262412', time: '24 Dec 2026, 10:05', phase: 'post', dept: 'health', from: 'Public Health Department',
      district: 'MDU', taluk: 'Madurai South', firka: 'Madurai South', village: 'Madurai',
      type: 'Urban Flood', severity: 'Moderate', rain: '36', depth: '0.2',
      lat: '9.9190', lon: '78.1190', ward: 'Madurai South',
      polygon: ufDemoPoly(9.919, 78.119),
      status: 'Submitted', officer: 'Public health nodal officer',
      fields: {
        urban_phcs_polyclinics_inundated: '1', government_hospitals_affected: '0', acute_diarrhoeal_disease_add_cases: '14',
        fever_dengue_malaria_cases: '9', pregnant_women_high_risk_tracked: '6',
        relief_measures_taken: 'Medical camps continued in the affected wards and fever surveillance is open.',
      },
      note: 'POST health figures for Madurai South.',
    },
    {
      key: 'UF-PST-FIR-CUD-CUD', id: 'UF-FIR-CUD-CUD-20262412', time: '24 Dec 2026, 10:25', phase: 'post', dept: 'fire', from: 'Fire and Rescue Services',
      district: 'CUD', taluk: 'Cuddalore', firka: 'Cuddalore', village: 'Cuddalore',
      type: 'Urban Flood', severity: 'Severe', rain: '54', depth: '0.3',
      lat: '11.7480', lon: '79.7710', ward: 'Cuddalore',
      polygon: ufDemoPoly(11.748, 79.771),
      status: 'Submitted', officer: 'Fire and Rescue nodal officer',
      fields: {
        fire_stations_inundated: '0', urban_flood_rescue_calls_received: '18', residents_stranded_in_buildings_basements: '7',
        building_compound_wall_collapses: '2', submerged_vehicles_rescued: '5',
        relief_measures_taken: 'Rescue teams closed the remaining basement calls and cleared the stranded vehicles.',
      },
      note: 'POST rescue figures for Cuddalore.',
    },
    {
      key: 'UF-PST-WRD-CHN-ADY', id: 'UF-WRD-CHN-ADY-20262412', time: '24 Dec 2026, 10:50', phase: 'post', dept: 'wrd', from: 'Water Resources Department',
      district: 'CHN', taluk: 'Adyar', firka: 'Adyar', village: 'Adyar',
      type: 'Urban Flood', severity: 'Moderate', rain: '40', depth: '0.2',
      lat: '13.0100', lon: '80.2500', ward: 'Adyar river mouth',
      polygon: ufDemoPoly(13.01, 80.25),
      status: 'Returned', officer: 'WRD nodal officer',
      reviewNote: 'Add the shutter inspection note before this POST input is verified.',
      fields: { regulators_shutters_damaged: '1', relief_measures_taken: 'One regulator shutter was inspected and temporary dewatering continued at the surplus course.' },
      note: 'POST WRD figures for the Adyar surplus course.',
    },
    {
      key: 'UF-PRE-GCC-CHN-ADY', id: 'UF-GCC-CHN-ADY-20262412', time: '23 Dec 2026, 17:10', phase: 'pre', dept: 'gcc', from: 'Greater Chennai Corporation (GCC)',
      district: 'CHN', taluk: 'Adyar', firka: 'Adyar', village: 'Adyar',
      type: 'Urban Flood', severity: 'Moderate', rain: '18', depth: '0.0',
      lat: '13.0060', lon: '80.2570', ward: 'Adyar',
      polygon: ufDemoPoly(13.006, 80.257),
      status: 'Verified', verifier: 'Urban flood nodal officer', officer: 'GCC nodal officer',
      fields: {
        gcc_zones_affected: '0', gcc_wards_inundated: '0', streets_inundated: '0', subways_closed_due_to_flooding: '0',
        bus_route_roads_damaged: '0', interior_roads_damaged: '0', storm_water_drains_choked_damaged: '4.6',
        trees_fallen: '0', gcc_schools_community_halls_flooded: '0',
        gcc_relief_centres_kitchens_active: '6', food_packets_distributed: '0', subways_drained_reopened: '0', fallen_trees_cleared: '0',
      },
      note: 'PRE readiness for Adyar. Drains checked and relief centres identified before the rain spell.',
    },
    {
      key: 'UF-PRE-REV-CHN-SHO', id: 'UF-REV-CHN-SHO-20262412', time: '23 Dec 2026, 17:35', phase: 'pre', dept: 'revenue', from: 'Revenue and Disaster Management Department',
      district: 'CHN', taluk: 'Sholinganallur', firka: 'Sholinganallur', village: 'Sholinganallur',
      type: 'Urban Flood', severity: 'Moderate', rain: '16', depth: '0.0',
      lat: '12.9150', lon: '80.2330', ward: 'Sholinganallur',
      polygon: ufDemoPoly(12.915, 80.233),
      status: 'Submitted', officer: 'Revenue nodal officer',
      fields: {
        habitations_wards_inundated: '0', low_lying_areas_marooned: '7', households_affected: '0', population_affected: '0',
        population_evacuated: '0', human_lives_lost: '0', persons_missing: '0', persons_injured: '0', livestock_cattle_lost: '0',
        pucca_houses_fully_damaged: '0', pucca_houses_severely_damaged: '0', kutcha_houses_huts_damaged: '0',
        relief_camps_opened: '5', inmates_in_relief_camps: '0',
      },
      note: 'PRE readiness for Sholinganallur. Low-lying pockets listed and camps identified.',
    },
    {
      key: 'UF-PRE-TNG-CHN-PER', id: 'UF-TNG-CHN-PER-20262412', time: '23 Dec 2026, 18:05', phase: 'pre', dept: 'tangedco', from: 'TANGEDCO',
      district: 'CHN', taluk: 'Perungudi', firka: 'Perungudi', village: 'Perungudi',
      type: 'Urban Flood', severity: 'Low', rain: '12', depth: '0.0',
      lat: '12.9580', lon: '80.2140', ward: 'Perungudi',
      polygon: ufDemoPoly(12.958, 80.214),
      status: 'Submitted', officer: 'TANGEDCO nodal officer',
      fields: { distribution_transformers_damaged: '0', electric_poles_fallen: '0', relief_measures_taken: 'Low-lying feeders inspected and standby gangs placed at the listed substations.' },
      note: 'PRE power preparedness for the Perungudi feeders.',
    },
    {
      key: 'UF-PRE-FIR-CUD-CUD', id: 'UF-FIR-CUD-CUD-20262412', time: '23 Dec 2026, 18:20', phase: 'pre', dept: 'fire', from: 'Fire and Rescue Services',
      district: 'CUD', taluk: 'Cuddalore', firka: 'Cuddalore', village: 'Cuddalore',
      type: 'Urban Flood', severity: 'Moderate', rain: '22', depth: '0.0',
      lat: '11.7480', lon: '79.7710', ward: 'Cuddalore',
      polygon: ufDemoPoly(11.748, 79.771),
      status: 'Submitted', officer: 'Fire and Rescue nodal officer',
      fields: {
        fire_stations_inundated: '0', urban_flood_rescue_calls_received: '0', residents_stranded_in_buildings_basements: '0',
        building_compound_wall_collapses: '0', submerged_vehicles_rescued: '0',
        relief_measures_taken: 'Boats, pumps and rescue teams kept ready at the coastal stations.',
      },
      note: 'PRE rescue readiness for Cuddalore.',
    },
    {
      key: 'UF-PRE-PHD-MDU-MSO', id: 'UF-PHD-MDU-MSO-20262412', time: '23 Dec 2026, 18:45', phase: 'pre', dept: 'health', from: 'Public Health Department',
      district: 'MDU', taluk: 'Madurai South', firka: 'Madurai South', village: 'Madurai',
      type: 'Urban Flood', severity: 'Low', rain: '14', depth: '0.0',
      lat: '9.9190', lon: '78.1190', ward: 'Madurai South',
      polygon: ufDemoPoly(9.919, 78.119),
      status: 'Returned', officer: 'Public health nodal officer',
      reviewNote: 'Name the medical camps kept ready for the low-lying wards.',
      fields: {
        urban_phcs_polyclinics_inundated: '0', government_hospitals_affected: '0', acute_diarrhoeal_disease_add_cases: '0',
        fever_dengue_malaria_cases: '2', pregnant_women_high_risk_tracked: '11',
        relief_measures_taken: 'Fever surveillance started. Camp list still to be attached.',
      },
      note: 'PRE health preparedness for Madurai South.',
    },
  ];
}
function ufRowKey(row) { return row.key || row.id; }
function remapUfReports(list) {
  const used = [];
  let changed = false;
  const next = list.map((row) => {
    const fresh = Object.assign({}, row);
    const id = IBF.ufReportCode(fresh.dept, fresh.district, fresh.taluk);
    if (!fresh.key) { fresh.key = fresh.id || IBF.recordKey(id, used); changed = true; }
    if (fresh.id !== id) { fresh.id = id; changed = true; }
    used.push(fresh.key);
    return fresh;
  });
  next.changed = changed;
  return next;
}
function loadUfReports() {
  let list = null;
  try {
    const raw = localStorage.getItem(UF_KEY);
    if (raw) list = JSON.parse(raw);
  } catch (e) { /* ignore */ }
  if (!Array.isArray(list) || !list.length) list = ufSeedReports().slice(0, 1);
  list = remapUfReports(list);
  let added = !!list.changed;
  ufSeedReports().forEach((seed) => {
    const have = list.find((r) => ufRowKey(r) === seed.key)
      || list.find((r) => r.dept === seed.dept && r.phase === seed.phase && r.district === seed.district && r.taluk === seed.taluk && r.time === seed.time);
    if (have && have.key !== seed.key) { have.key = seed.key; have.id = seed.id; added = true; }
    if (!have) { list.push(seed); added = true; }
    else if (!have.lat && seed.lat) {
      have.lat = seed.lat; have.lon = seed.lon; have.ward = seed.ward; have.polygon = seed.polygon; added = true;
    } else if (have.polygon && have.polygon.length === 4 && seed.polygon) {
      const span = Math.abs(+have.polygon[0][0] - +have.polygon[2][0]);
      if (span > 0 && span < 0.02) { have.polygon = seed.polygon; added = true; }
    }
  });
  if (added) {
    try { localStorage.setItem(UF_KEY, JSON.stringify(list)); } catch (e) { /* ignore */ }
  }
  return list;
}
let UF_REPORTS = loadUfReports();
function saveUfReports() {
  try { localStorage.setItem(UF_KEY, JSON.stringify(UF_REPORTS)); } catch (e) { /* ignore */ }
}
function ufPhaseMeta() { return UF_PHASES.find((p) => p.id === S.ufPhase) || UF_PHASES[1]; }
function ufDraft(name, fallback) { return S.ufDraft[name] != null ? S.ufDraft[name] : (fallback || ''); }
function captureUfDraft() {
  const form = $('ufForm');
  if (!form) return;
  form.querySelectorAll('[name]').forEach((el) => { S.ufDraft[el.name] = el.value; });
}
function ufDistrictName(code) {
  const d = IBF.districts().find((x) => x.code === code);
  return d ? d.name : code;
}

function ufLoginHtml() {
  const typed = (S.loginUser || '').trim().toLowerCase();
  const hint = IBF.UF_ACCOUNTS[typed];
  const depts = Object.keys(IBF.UF_FORMS);
  return `<main class="login" id="login">
    <canvas id="lgcv" aria-hidden="true"></canvas>
    <div class="lg-tip" id="lgtip" hidden></div>
    <div class="login-wrap">
      <section class="login-brand">
        <p class="kicker">Urban flood · Line departments</p>
        <h1>Collect PRE, DURING<br>and POST inputs</h1>
        <p>Each line department signs in here and submits the figures from its own urban-flood sheet. This login is separate from the impact-forecasting desks.</p>
        <div class="login-stats">
          <div><b>24</b><span>Line departments</span></div>
          <div><b>3</b><span>PRE · DURING · POST</span></div>
          <div><b>1</b><span>Nodal review desk</span></div>
        </div>
        <p class="login-help">The fields follow the urban-flood line-department Excel formats for each stage.</p>
      </section>
      <section class="login-card uf-login">
        <p class="kicker dark">Urban flood sign-in</p>
        <h2>நகர்ப்புற வெள்ளம்</h2>
        <p class="muted small">Use a line-department account, or the nodal desk that reviews every department.</p>
        <form id="ufLoginForm" novalidate>
          <label for="lu">User ID</label>
          <input id="lu" value="${esc(S.loginUser)}" autocomplete="username" spellcheck="false">
          <label for="lp">Password</label>
          <div class="passrow">
            <input id="lp" type="${S.showPass ? 'text' : 'password'}" value="${esc(S.loginPass)}" autocomplete="current-password">
            <button type="button" class="chip" data-showpass>${S.showPass ? 'Hide' : 'Show'}</button>
          </div>
          <div class="login-known">
            <span>Desk</span><b id="ldesk">${hint ? esc(hint.role) : '—'}</b>
            <span>Duty</span><b id="lduty">${hint ? esc(hint.duty) : 'Enter an urban-flood user ID'}</b>
          </div>
          <p class="login-err" id="lerr" role="alert"></p>
          <button class="btn primary big block" type="submit">Sign in</button>
        </form>
        <div class="demoacc">
          <p><b>Demonstration accounts</b> · password <span class="mono">demo</span></p>
          <button type="button" class="dchip ${typed === 'uf_nodal' ? 'on' : ''}" data-uffill="uf_nodal"><b>uf_nodal</b><small>Urban flood nodal desk · reviews every department</small></button>
          <div class="demo-chips uf-chips">
            ${depts.map((id) => {
              const d = IBF.UF_FORMS[id];
              return `<button type="button" class="dchip ${typed === d.user ? 'on' : ''}" data-uffill="${d.user}"><b>${esc(d.user)}</b><small>${esc(d.short)}</small></button>`;
            }).join('')}
          </div>
        </div>
        <button type="button" class="btn block" data-help>Help: urban flood sign-in</button>
        <button type="button" class="btn block" data-officerlogin>Officer impact-forecast login</button>
        <p class="note">${esc(IBF.DEMO_NOTE)} This sign-in is only for urban-flood line-department inputs.</p>
      </section>
    </div>
  </main>`;
}

function ufShell(inner) {
  const a = ufAccount();
  return `<div class="app">
    <aside class="side">
      <div class="brand"><b>Urban flood</b><span>Line department inputs</span></div>
      <button class="navbtn ${S.ufPage === 'collect' ? 'on' : ''}" data-ufpage="collect"><span>${S.desk === 'ufnodal' ? 'Received inputs' : 'Submit inputs'}</span><small>PRE · DURING · POST</small></button>
      <button class="navbtn ${S.ufPage === 'mine' ? 'on' : ''}" data-ufpage="mine"><span>${S.desk === 'ufnodal' ? 'By department' : 'My submissions'}</span><small>Status of each report</small></button>
      <div class="foot">Separate urban-flood login<br>${esc(a ? a.role : '')}</div>
    </aside>
    <div class="main">
      <header class="top">
        <div class="who"><b>${esc(a ? a.name : 'Urban flood')}</b><span>${esc(a ? a.duty : '')}</span></div>
        <div class="top-actions">
          <button class="chip helpbtn" data-help aria-label="Help for this page">Help</button>
          <button class="chip" data-ufhome>Sign out</button>
        </div>
      </header>
      <div class="page" id="main">${inner}</div>
    </div>
  </div>`;
}

function ufPhaseBar() {
  return `<div class="phase ufphase">${UF_PHASES.map((p) => `<button type="button" class="${S.ufPhase === p.id ? 'on' : ''}" data-ufphase="${p.id}"><b>${p.name}</b><span>${esc(p.hint)}</span></button>`).join('')}</div>`;
}

function ufCollectHtml() {
  const form = ufForm();
  const phase = form.phases[S.ufPhase];
  const dc = ufDraft('district', 'CHN');
  const units = IBF.unitsOf(dc);
  let section = '';
  const fields = phase.fields.map((f) => {
    const head = f.section !== section ? `<h3 class="ufsec">${esc(f.section)}</h3>` : '';
    section = f.section;
    const input = f.kind === 'text'
      ? `<textarea id="uf_${f.k}" name="${f.k}">${esc(ufDraft(f.k))}</textarea>`
      : `<input id="uf_${f.k}" name="${f.k}" inputmode="decimal" value="${esc(ufDraft(f.k))}">`;
    return `${head}<div class="field ${f.kind === 'text' ? 'wide' : ''}"><label for="uf_${f.k}">${esc(f.label)} <span class="muted">(${esc(f.unit)})</span>${f.ta ? `<span class="ta">${esc(f.ta)}</span>` : ''}</label>${input}<small class="muted">${esc(f.desc)}</small></div>`;
  }).join('');
  return `${ufBanner()}
    <h2>${esc(form.name)}</h2>
    <p class="lead">${esc(phase.title)}. Submit only this department’s figures for the stage that is open.</p>
    ${ufPhaseBar()}
    <p class="note">${esc(phase.roles || phase.indicators || 'Enter the figures listed on this department’s urban-flood sheet.')}</p>
    <article class="card"><div class="card-h"><h3>${esc(ufPhaseMeta().name)} urban-flood input</h3><span class="muted small">${esc(form.short)}</span></div>
    <div class="card-b">
      <form id="ufForm">
        <h3 class="ufsec">General incident information</h3>
        <div class="formgrid">
          <div class="field"><label>Report ID</label><input value="Assigned on submit" disabled></div>
          <div class="field"><label for="uf_type">Disaster type</label><select id="uf_type" name="type">${UF_TYPES.map((t) => `<option ${ufDraft('type', 'Urban Flood') === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
          <div class="field"><label for="uf_district">District</label><select id="uf_district" name="district">${IBF.districts().map((d) => `<option value="${d.code}" ${d.code === dc ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="uf_taluk">Taluk</label><select id="uf_taluk" name="taluk">${units.map((u) => `<option value="${esc(u.name)}" ${ufDraft('taluk', units[0] && units[0].name) === u.name ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="uf_firka">Firka</label><input id="uf_firka" name="firka" value="${esc(ufDraft('firka'))}"></div>
          <div class="field"><label for="uf_village">Revenue village</label><input id="uf_village" name="village" value="${esc(ufDraft('village'))}"></div>
          <div class="field"><label for="uf_severity">Flood severity</label><select id="uf_severity" name="severity">${UF_SEVERITY.map((t) => `<option ${ufDraft('severity', 'Moderate') === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
          <div class="field"><label for="uf_rain">24-hour rainfall (mm)</label><input id="uf_rain" name="rain" inputmode="decimal" value="${esc(ufDraft('rain'))}"></div>
          <div class="field"><label for="uf_depth">Water stagnation depth (m)</label><input id="uf_depth" name="depth" inputmode="decimal" value="${esc(ufDraft('depth'))}"></div>
        </div>
        <div class="formgrid">${fields}</div>
        ${ufGeoHtml(true)}
        <h3 class="ufsec">Evidence and reporting officer</h3>
        <div class="formgrid">
          <div class="field"><label for="uf_photo">Field inspection photo</label><input id="uf_photo" type="file" accept="image/*"></div>
          <div class="field"><label for="uf_file">Impact or damage report</label><input id="uf_file" type="file" accept=".pdf,.xls,.xlsx"></div>
          <div class="field"><label for="uf_officer">Nodal officer name</label><input id="uf_officer" name="officer" value="${esc(ufDraft('officer', form.short + ' nodal officer'))}"></div>
          <div class="field"><label for="uf_mobile">Official mobile</label><input id="uf_mobile" name="mobile" inputmode="numeric" value="${esc(ufDraft('mobile'))}"></div>
          <div class="field wide"><label for="uf_note">Remarks</label><textarea id="uf_note" name="note">${esc(ufDraft('note'))}</textarea></div>
        </div>
        <p class="muted small">${S.ufPhoto ? 'Photo: ' + esc(S.ufPhoto) + '. ' : ''}${S.ufFile ? 'Report file: ' + esc(S.ufFile) + '.' : 'Photo and report file names are stored with the demonstration submission.'}</p>
        <p class="collect-err">${esc(S.ufErr)}</p>
        <p class="uf-actions"><button type="button" class="btn" data-uffillform>Fill demonstration figures</button> <button class="btn primary" type="submit">Submit ${esc(ufPhaseMeta().name)} input</button></p>
      </form>
    </div></article>`;
}

function ufBanner() {
  const id = ['UF', 'TN', IBF.EVENT_STAMP].join('-');
  return `<div class="alertbar Orange"><div><span class="pulse"></span><b>Urban flood</b> <span class="alertbadge">Line departments</span><div>PRE, DURING and POST inputs stay on this desk.</div></div><div class="small alertid" title="Urban flood incident · Tamil Nadu · 2026 · 24 Dec">${esc(id)}</div></div>`;
}

function ufPolyText(poly) {
  return (poly || []).map((p) => Number(p[0]).toFixed(4) + ', ' + Number(p[1]).toFixed(4)).join('\n');
}
function ufParsePolygon(text) {
  const raw = String(text || '').trim();
  if (!raw) return [];
  if (raw[0] === '{' || raw[0] === '[') {
    try {
      let obj = JSON.parse(raw);
      if (obj.type === 'FeatureCollection') obj = (obj.features || [])[0] || {};
      if (obj.type === 'Feature') obj = obj.geometry || {};
      let ring = null;
      if (obj.type === 'Polygon') ring = (obj.coordinates || [])[0];
      else if (Array.isArray(obj) && Array.isArray(obj[0])) ring = obj;
      if (!ring || ring.length < 3) return null;
      return ring.map((p) => [+p[1], +p[0]]).filter((p) => isFinite(p[0]) && isFinite(p[1]));
    } catch (e) { return null; }
  }
  const pts = raw.split(/\n+/).map((line) => line.split(/[,\s]+/).filter(Boolean)).filter((p) => p.length >= 2).map((p) => [+p[0], +p[1]]);
  if (pts.length < 3 || pts.some((p) => !isFinite(p[0]) || !isFinite(p[1]))) return null;
  return pts;
}
function ufGeoError(d) {
  const lat = +d.lat;
  const lon = +d.lon;
  if (!isFinite(lat) || !isFinite(lon)) return 'Enter latitude and longitude, or click the map to take the point.';
  if (lat < 8 || lat > 13.7 || lon < 76 || lon > 80.5) return 'Latitude and longitude must fall inside Tamil Nadu.';
  if (d.polygonText && String(d.polygonText).trim()) {
    const parsed = ufParsePolygon(d.polygonText);
    if (!parsed) return 'Polygon could not be read. Use GeoJSON, or one latitude and longitude pair on each line.';
    S.ufPoly = parsed;
  }
  return '';
}
function ufGeoEditing() {
  if (S.ufOpen) return !!(S.ufEdit && ufCanModify(ufOpenReport()));
  return S.portal === 'urban' && S.desk !== 'ufnodal' && S.ufPage !== 'mine';
}
function ufGeoHtml(edit) {
  const mode = S.ufGeoMode || 'point';
  const poly = S.ufPoly || [];
  if (!ufDraft('polygonText') && poly.length) S.ufDraft.polygonText = ufPolyText(poly);
  return `<h3 class="ufsec">GIS and geospatial information</h3>
    <p class="note">Latitude and longitude can be typed, taken from a map click, or captured with an inundation polygon.</p>
    ${edit ? `<div class="top-actions ufgeomode">
      <button type="button" class="btn ${mode === 'point' ? 'primary' : ''}" data-ufgeomode="point">Map point</button>
      <button type="button" class="btn ${mode === 'polygon' ? 'primary' : ''}" data-ufgeomode="polygon">Draw polygon</button>
      <button type="button" class="btn" data-ufmaplevel="${S.ufMapLevel === 'state' ? 'district' : 'state'}">${S.ufMapLevel === 'state' ? 'Show district map' : 'Show Tamil Nadu map'}</button>
      ${mode === 'polygon' ? '<button type="button" class="btn" data-ufpolyclose>Close polygon</button> <button type="button" class="btn" data-ufpoluclear>Clear polygon</button>' : ''}
    </div>` : ''}
    <div class="mapwrap ufgeomap" id="ufgeo"></div>
    <p class="muted small">${edit ? (mode === 'polygon' ? 'Click the map to add polygon corners, then close the polygon.' : 'Click the map to take latitude and longitude.') : 'The marker is the reported point. The outline is the inundation polygon.'}</p>
    <div class="formgrid">
      <div class="field"><label for="uf_lat">Latitude</label><input id="uf_lat" name="lat" inputmode="decimal" value="${esc(ufDraft('lat'))}"></div>
      <div class="field"><label for="uf_lon">Longitude</label><input id="uf_lon" name="lon" inputmode="decimal" value="${esc(ufDraft('lon'))}"></div>
      <div class="field"><label for="uf_ward">Ward / locality</label><input id="uf_ward" name="ward" value="${esc(ufDraft('ward'))}"></div>
      <div class="field wide"><label for="uf_polygon">Inundation polygon</label><textarea id="uf_polygon" name="polygonText" placeholder="Paste GeoJSON, or one latitude, longitude pair on each line">${esc(ufDraft('polygonText'))}</textarea></div>
    </div>
    <p class="muted small">${poly.length ? poly.length + ' polygon points captured.' : 'No polygon captured yet. A polygon is optional.'}</p>`;
}
function ufGeoView(r) {
  return `<h3 class="ufsec">GIS and geospatial information</h3>
    <div class="mapwrap ufgeomap" id="ufgeo"></div>
    <p class="muted small">${r.lat && r.lon ? 'Point ' + esc(r.lat) + ', ' + esc(r.lon) + '.' : 'No point was recorded.'} ${(r.polygon && r.polygon.length) ? r.polygon.length + ' polygon points.' : 'No polygon was recorded.'}</p>`;
}
function paintUfGeo() {
  const el = document.getElementById('ufgeo');
  if (!el || !IBF.Map) return;
  const open = ufOpenReport();
  const editing = ufGeoEditing();
  const district = editing ? (S.ufDraft.district || (open && open.district) || 'CHN') : ((open && open.district) || 'CHN');
  const lat = editing ? +S.ufDraft.lat : +(open && open.lat);
  const lon = editing ? +S.ufDraft.lon : +(open && open.lon);
  const polygon = editing ? (S.ufPoly || []) : ((open && open.polygon) || []);
  IBF.Map.render(el, {
    level: S.ufMapLevel === 'state' ? 'state' : 'zones',
    district,
    pick: true,
    marker: isFinite(lat) && isFinite(lon) ? [lat, lon] : null,
    polygon,
    info: () => ({ alert: 'Green', color: '#d5e4ec', text: editing ? 'Click to take a location' : 'Reported area' }),
  });
}
function ufGeoClick(e) {
  if (!ufGeoEditing()) return false;
  const box = document.getElementById('ufgeo');
  if (!box) return false;
  captureUfDraft();
  const pt = IBF.Map.fromClient(box, e.clientX, e.clientY);
  if (!pt) return true;
  const lat = pt.lat.toFixed(4);
  const lon = pt.lon.toFixed(4);
  if ((S.ufGeoMode || 'point') === 'polygon') {
    S.ufPoly = (S.ufPoly || []).concat([[+lat, +lon]]);
    S.ufDraft.polygonText = ufPolyText(S.ufPoly);
    if (!S.ufDraft.lat || !S.ufDraft.lon) {
      S.ufDraft.lat = lat;
      S.ufDraft.lon = lon;
    }
  } else {
    S.ufDraft.lat = lat;
    S.ufDraft.lon = lon;
  }
  render();
  return true;
}
function closeUfPolygon() {
  captureUfDraft();
  if (!S.ufPoly || S.ufPoly.length < 3) {
    toast('Add at least three map points before closing the polygon.');
    return;
  }
  const first = S.ufPoly[0];
  const last = S.ufPoly[S.ufPoly.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) S.ufPoly = S.ufPoly.concat([[first[0], first[1]]]);
  S.ufDraft.polygonText = ufPolyText(S.ufPoly);
  toast('Polygon closed.');
  render();
}
function clearUfPolygon() {
  captureUfDraft();
  S.ufPoly = [];
  S.ufDraft.polygonText = '';
  render();
}

function ufReviewer() {
  return S.desk === 'ufnodal' || (S.portal !== 'urban' && S.desk === 'command');
}
function ufCanSee(r) {
  if (!r) return false;
  if (S.desk === 'ufnodal' || S.desk === 'command' || S.desk === 'tangedco') return true;
  if (S.portal === 'urban') {
    const a = ufAccount();
    return !!(a && r.dept === a.dept);
  }
  if (r.district !== S.district) return false;
  if (S.desk === 'local') return !r.taluk || r.taluk === unitName();
  return true;
}
function ufCanModify(r) {
  if (!ufCanSee(r)) return false;
  if (ufReviewer()) return true;
  const a = ufAccount();
  return !!(a && a.dept === r.dept && r.status === 'Returned');
}
function ufOpenReport() {
  return UF_REPORTS.find((r) => ufRowKey(r) === S.ufOpen) || null;
}
function ufLoadDraft(r) {
  S.ufPhase = r.phase;
  S.ufDraft = {
    type: r.type || 'Urban Flood',
    district: r.district,
    taluk: r.taluk || '',
    firka: r.firka || '',
    village: r.village || '',
    severity: r.severity || 'Moderate',
    rain: r.rain || '',
    depth: r.depth || '',
    lat: r.lat || '',
    lon: r.lon || '',
    ward: r.ward || '',
    polygonText: ufPolyText(r.polygon || []),
    officer: r.officer || '',
    mobile: r.mobile || '',
    note: r.note || '',
  };
  Object.keys(r.fields || {}).forEach((k) => { S.ufDraft[k] = r.fields[k]; });
  S.ufPhoto = r.photo || '';
  S.ufFile = r.file || '';
  S.ufPoly = (r.polygon || []).map((p) => [+p[0], +p[1]]);
  S.ufGeoMode = 'point';
  S.ufMapLevel = 'district';
  S.ufErr = '';
}
function ufVisibleReports() {
  return UF_REPORTS.filter((r) => ufCanSee(r) && (!S.ufDept || r.dept === S.ufDept) && (!S.ufPhaseFilter || r.phase === S.ufPhaseFilter));
}

function ufReportTable(list) {
  const page = pageSlice(list, 'ufreports');
  return `<div class="tscroll"><table class="data"><thead><tr><th>ID</th><th>Stage</th><th>Department</th><th>Place</th><th>Status</th><th></th></tr></thead>
    <tbody>${page.rows.map((r) => `<tr>
      <td>${esc(r.id)}<div class="muted small">${esc(r.time)}</div></td>
      <td>${esc(r.phase.toUpperCase())}</td>
      <td>${esc((IBF.UF_FORMS[r.dept] || {}).short || r.dept)}</td>
      <td>${esc(ufDistrictName(r.district))} · ${esc(r.taluk || '')}</td>
      <td>${statusPill(r.status)}</td>
      <td class="row-actions">
        <button type="button" class="btn" data-ufopen="${esc(ufRowKey(r))}">Open</button>
        ${ufCanModify(r) ? `<button type="button" class="btn" data-ufedit="${esc(ufRowKey(r))}">Modify</button>` : ''}
        ${ufReviewer() && r.status === 'Submitted' ? `<button type="button" class="btn primary" data-ufverify="${esc(ufRowKey(r))}">Verify</button> <button type="button" class="btn" data-ufreturn="${esc(ufRowKey(r))}">Return</button>` : ''}
      </td>
    </tr>`).join('') || '<tr><td colspan="6">No urban-flood inputs in this view.</td></tr>'}</tbody></table></div>${pager('ufreports', page)}`;
}

function ufFieldLines(r) {
  const form = IBF.UF_FORMS[r.dept];
  const phase = form && form.phases[r.phase];
  const fields = phase ? phase.fields : [];
  return `<dl class="detail">
    <dt>Stage</dt><dd>${esc(r.phase.toUpperCase())}</dd>
    <dt>Department</dt><dd>${esc(form ? form.name : r.dept)}</dd>
    <dt>Place</dt><dd>${esc(ufDistrictName(r.district))} · ${esc(r.taluk || '')}${r.firka ? ' · ' + esc(r.firka) : ''}${r.village ? ' · ' + esc(r.village) : ''}</dd>
    <dt>Severity</dt><dd>${esc(r.severity || '—')}</dd>
    <dt>Rainfall / depth</dt><dd>${esc(r.rain || '—')} mm · ${esc(r.depth || '—')} m</dd>
    <dt>Nodal officer</dt><dd>${esc(r.officer || '—')}</dd>
    <dt>Latitude / longitude</dt><dd>${esc(r.lat || '—')} , ${esc(r.lon || '—')}</dd>
    <dt>Ward / locality</dt><dd>${esc(r.ward || '—')}</dd>
    <dt>Inundation polygon</dt><dd>${(r.polygon && r.polygon.length) ? r.polygon.length + ' points' : '—'}</dd>
    ${fields.map((f) => `<dt>${esc(f.label)}</dt><dd>${esc((r.fields && r.fields[f.k]) || '—')} ${esc(f.unit)}</dd>`).join('')}
    <dt>Remarks</dt><dd>${esc(r.note || '—')}</dd>
    ${r.reviewNote ? `<dt>Review note</dt><dd>${esc(r.reviewNote)}</dd>` : ''}
    ${r.verifier ? `<dt>Verified by</dt><dd>${esc(r.verifier)}</dd>` : ''}
  </dl>`;
}

function ufReviewHtml() {
  const r = ufOpenReport();
  if (!r || !ufCanSee(r)) return '<p class="note">This line-department input is not available on this desk.</p>';
  if (S.ufEdit && ufCanModify(r)) return ufEditHtml(r);
  return `${S.portal === 'urban' ? ufBanner() : ''}
    <p><button type="button" class="btn" data-ufclose>Back to list</button></p>
    <article class="card"><div class="card-h"><h3>${esc(r.id)} · ${esc((IBF.UF_FORMS[r.dept] || {}).short || r.dept)}</h3>${statusPill(r.status)}</div>
    <div class="card-b">
      ${ufFieldLines(r)}
      ${ufGeoView(r)}
      <div class="row-actions" style="margin-top:12px">
        ${ufCanModify(r) ? `<button type="button" class="btn" data-ufedit="${esc(ufRowKey(r))}">Modify</button>` : ''}
        ${ufReviewer() && r.status === 'Submitted' ? `<button type="button" class="btn primary" data-ufverify="${esc(ufRowKey(r))}">Verify</button>` : ''}
      </div>
      ${ufReviewer() && r.status === 'Submitted' ? `<div class="field" style="margin-top:10px"><label for="ufReturnNote">Reason if returned</label><input id="ufReturnNote" data-ufreturnnote="${esc(ufRowKey(r))}" placeholder="Write why this input is returned"></div><p><button type="button" class="btn" data-ufreturn="${esc(ufRowKey(r))}">Return</button></p>` : ''}
    </div></article>`;
}

function ufEditHtml(r) {
  const form = IBF.UF_FORMS[r.dept];
  const phase = form.phases[r.phase];
  const dc = ufDraft('district', r.district);
  const units = IBF.unitsOf(dc);
  const talukNow = ufDraft('taluk', r.taluk);
  const talukOpts = units.map((u) => u.name);
  if (talukNow && talukOpts.indexOf(talukNow) < 0) talukOpts.unshift(talukNow);
  let section = '';
  const fields = phase.fields.map((f) => {
    const head = f.section !== section ? `<h3 class="ufsec">${esc(f.section)}</h3>` : '';
    section = f.section;
    const input = f.kind === 'text'
      ? `<textarea id="uf_${f.k}" name="${f.k}">${esc(ufDraft(f.k))}</textarea>`
      : `<input id="uf_${f.k}" name="${f.k}" inputmode="decimal" value="${esc(ufDraft(f.k))}">`;
    return `${head}<div class="field ${f.kind === 'text' ? 'wide' : ''}"><label for="uf_${f.k}">${esc(f.label)} <span class="muted">(${esc(f.unit)})</span></label>${input}</div>`;
  }).join('');
  return `${S.portal === 'urban' ? ufBanner() : ''}
    <p><button type="button" class="btn" data-ufclose>Back to list</button></p>
    <article class="card"><div class="card-h"><h3>Modify ${esc(r.id)}</h3><span class="muted small">${esc(form.short)} · ${esc(r.phase.toUpperCase())}</span></div>
    <div class="card-b">
      <form id="ufForm">
        <div class="formgrid">
          <div class="field"><label for="uf_district">District</label><select id="uf_district" name="district">${IBF.districts().map((d) => `<option value="${d.code}" ${d.code === dc ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="uf_taluk">Taluk</label><select id="uf_taluk" name="taluk">${talukOpts.map((name) => `<option value="${esc(name)}" ${talukNow === name ? 'selected' : ''}>${esc(name)}</option>`).join('')}</select></div>
          <div class="field"><label for="uf_severity">Flood severity</label><select id="uf_severity" name="severity">${UF_SEVERITY.map((t) => `<option ${ufDraft('severity', r.severity) === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
          <div class="field"><label for="uf_rain">24-hour rainfall (mm)</label><input id="uf_rain" name="rain" value="${esc(ufDraft('rain'))}"></div>
          <div class="field"><label for="uf_depth">Water stagnation depth (m)</label><input id="uf_depth" name="depth" value="${esc(ufDraft('depth'))}"></div>
          <div class="field"><label for="uf_officer">Nodal officer name</label><input id="uf_officer" name="officer" value="${esc(ufDraft('officer'))}"></div>
          <div class="field wide"><label for="uf_note">Remarks</label><textarea id="uf_note" name="note">${esc(ufDraft('note'))}</textarea></div>
        </div>
        <div class="formgrid">${fields}</div>
        ${ufGeoHtml(true)}
        <p class="collect-err">${esc(S.ufErr)}</p>
        <button class="btn primary" type="submit">${r.status === 'Returned' && S.portal === 'urban' && !ufReviewer() ? 'Save and resubmit' : 'Save changes'}</button>
      </form>
    </div></article>`;
}

function ufOfficerHtml() {
  if (S.ufOpen) return ufReviewHtml();
  const list = ufVisibleReports();
  const depts = Object.keys(IBF.UF_FORMS);
  const canAct = S.desk === 'command';
  return `<article class="card"><div class="card-h"><h3>Line-department urban-flood inputs</h3><span class="muted small">${list.length} reports</span></div>
    <div class="card-b">
      <p class="lead">${canAct ? 'State Command can see, correct, verify or return PRE, DURING and POST inputs sent from the line-department login.' : 'These PRE, DURING and POST inputs were sent from the line-department login. State Command and the urban-flood nodal officer verify them.'}</p>
      <div class="top-actions" style="margin-bottom:12px">
        <select class="chip" data-ufdept aria-label="Department"><option value="">All departments</option>${depts.map((id) => `<option value="${id}" ${S.ufDept === id ? 'selected' : ''}>${esc(IBF.UF_FORMS[id].short)}</option>`).join('')}</select>
        <select class="chip" data-ufphasefilter aria-label="Stage"><option value="">All stages</option>${UF_PHASES.map((p) => `<option value="${p.id}" ${S.ufPhaseFilter === p.id ? 'selected' : ''}>${p.name}</option>`).join('')}</select>
      </div>
      ${ufReportTable(list)}
    </div></article>`;
}

function ufMineHtml() {
  const list = ufVisibleReports();
  const depts = Object.keys(IBF.UF_FORMS);
  return `${ufBanner()}
    <h2>${S.desk === 'ufnodal' ? 'Inputs by department' : 'My submissions'}</h2>
    <p class="lead">${S.desk === 'ufnodal' ? 'Review PRE, DURING and POST inputs from each line department.' : 'These are the urban-flood inputs submitted from this department login.'}</p>
    ${S.desk === 'ufnodal' ? `<div class="top-actions" style="margin-bottom:12px">
      <select class="chip" data-ufdept aria-label="Department"><option value="">All departments</option>${depts.map((id) => `<option value="${id}" ${S.ufDept === id ? 'selected' : ''}>${esc(IBF.UF_FORMS[id].short)}</option>`).join('')}</select>
      <select class="chip" data-ufphasefilter aria-label="Stage"><option value="">All stages</option>${UF_PHASES.map((p) => `<option value="${p.id}" ${S.ufPhaseFilter === p.id ? 'selected' : ''}>${p.name}</option>`).join('')}</select>
    </div>` : ''}
    <article class="card"><div class="card-b">${ufReportTable(list)}</div></article>`;
}

function ufNodalHtml() {
  const counts = { pre: 0, during: 0, post: 0, waiting: 0 };
  UF_REPORTS.forEach((r) => { counts[r.phase] += 1; if (r.status === 'Submitted') counts.waiting += 1; });
  const list = ufVisibleReports();
  const depts = Object.keys(IBF.UF_FORMS);
  return `${ufBanner()}
    <h2>Urban flood nodal desk</h2>
    <p class="lead">Line departments submit their own PRE, DURING and POST sheets. Open an input to read it, correct it, verify it or return it.</p>
    <div class="kpis">
      <div class="kpi"><span>PRE</span><b>${counts.pre}</b><small>preparedness inputs</small></div>
      <div class="kpi"><span>DURING</span><b>${counts.during}</b><small>response inputs</small></div>
      <div class="kpi"><span>POST</span><b>${counts.post}</b><small>recovery inputs</small></div>
      <div class="kpi"><span>Waiting</span><b>${counts.waiting}</b><small>submitted, not yet verified</small></div>
    </div>
    <div class="top-actions" style="margin-bottom:12px">
      <select class="chip" data-ufdept aria-label="Department"><option value="">All departments</option>${depts.map((id) => `<option value="${id}" ${S.ufDept === id ? 'selected' : ''}>${esc(IBF.UF_FORMS[id].short)}</option>`).join('')}</select>
      <select class="chip" data-ufphasefilter aria-label="Stage"><option value="">All stages</option>${UF_PHASES.map((p) => `<option value="${p.id}" ${S.ufPhaseFilter === p.id ? 'selected' : ''}>${p.name}</option>`).join('')}</select>
    </div>
    <article class="card"><div class="card-h"><h3>Received line-department inputs</h3><span class="muted small">${list.length} reports</span></div><div class="card-b">${ufReportTable(list)}</div></article>`;
}

function ufPageHtml() {
  if (S.ufOpen) return ufReviewHtml();
  if (S.desk === 'ufnodal') return S.ufPage === 'mine' ? ufMineHtml() : ufNodalHtml();
  return S.ufPage === 'mine' ? ufMineHtml() : ufCollectHtml();
}

function applyUfAccount(user) {
  const a = IBF.UF_ACCOUNTS[user];
  if (!a) return;
  S.signedIn = true;
  S.gate = false;
  S.ufGate = false;
  S.portal = 'urban';
  S.user = user;
  S.desk = a.desk;
  S.ufPage = 'collect';
  S.ufPhase = 'during';
  S.ufDraft = {};
  S.ufErr = '';
  S.ufPhoto = '';
  S.ufFile = '';
  S.ufDept = '';
  S.ufPhaseFilter = '';
  S.ufOpen = '';
  S.ufEdit = false;
  S.ufGeoMode = 'point';
  S.ufMapLevel = 'district';
  S.ufPoly = [];
  S.helpOn = false;
  saveSession();
}

function ufSignIn() {
  const user = (($('lu') && $('lu').value) || '').trim().toLowerCase();
  const pass = ($('lp') && $('lp').value) || '';
  const err = $('lerr');
  S.loginUser = user;
  S.loginPass = pass;
  if (!user || !pass) { if (err) err.textContent = !user ? 'Enter your user ID.' : 'Enter your password.'; return; }
  if (IBF.ACCOUNTS[user]) { if (err) err.textContent = 'That account belongs to the officer impact-forecast login.'; return; }
  if (!IBF.UF_ACCOUNTS[user]) { if (err) err.textContent = 'User ID not found. Use an urban-flood demonstration account.'; return; }
  if (pass !== IBF.UF_PASSWORD) { if (err) err.textContent = 'Password is not correct for this demonstration.'; return; }
  applyUfAccount(user);
  toast('Signed in to urban flood as ' + IBF.UF_ACCOUNTS[user].duty);
  render();
}

function fillUfDemo() {
  captureUfDraft();
  const form = ufForm();
  if (!form) return;
  const phase = form.phases[S.ufPhase];
  S.ufDraft.type = 'Urban Flood';
  S.ufDraft.district = S.ufDraft.district || 'CHN';
  const units = IBF.unitsOf(S.ufDraft.district);
  S.ufDraft.taluk = S.ufDraft.taluk || (units[0] && units[0].name) || '';
  S.ufDraft.firka = S.ufDraft.firka || 'Demo firka';
  S.ufDraft.village = S.ufDraft.village || 'Demo village';
  S.ufDraft.severity = 'Severe';
  S.ufDraft.rain = '86';
  S.ufDraft.depth = '0.4';
  S.ufDraft.lat = '12.9010';
  S.ufDraft.lon = '80.2279';
  S.ufDraft.ward = S.ufDraft.taluk || 'Demo ward';
  S.ufPoly = ufDemoPoly(12.901, 80.228);
  S.ufDraft.polygonText = ufPolyText(S.ufPoly);
  S.ufDraft.officer = form.short + ' nodal officer';
  S.ufDraft.mobile = '9876543210';
  S.ufDraft.note = 'Demonstration ' + S.ufPhase.toUpperCase() + ' figures for ' + form.short + '.';
  phase.fields.forEach((f, i) => {
    S.ufDraft[f.k] = f.kind === 'text' ? 'Dewatering and relief teams are on the listed streets.' : String((i % 5) + 1);
  });
  S.ufPhoto = S.ufPhoto || 'field-inspection.jpg';
  S.ufFile = S.ufFile || 'urban-flood-report.pdf';
  render();
}

function saveUfEdit() {
  const r = ufOpenReport();
  if (!r || !ufCanModify(r)) return;
  captureUfDraft();
  const d = S.ufDraft;
  if (!d.district || !d.taluk || !d.severity || !d.officer) {
    S.ufErr = 'District, taluk, severity and nodal officer name are required.';
    render();
    return;
  }
  const geoErr = ufGeoError(d);
  if (geoErr) { S.ufErr = geoErr; render(); return; }
  const form = IBF.UF_FORMS[r.dept];
  const fields = {};
  form.phases[r.phase].fields.forEach((f) => { fields[f.k] = d[f.k] || ''; });
  r.district = d.district;
  r.taluk = d.taluk;
  r.severity = d.severity;
  r.rain = d.rain || '';
  r.depth = d.depth || '';
  r.officer = d.officer;
  r.note = d.note || '';
  r.lat = d.lat || '';
  r.lon = d.lon || '';
  r.ward = d.ward || '';
  r.polygon = (S.ufPoly || []).map((p) => [+p[0], +p[1]]);
  r.fields = fields;
  r.id = IBF.ufReportCode(r.dept, r.district, r.taluk);
  if (r.status === 'Returned' && S.portal === 'urban' && !ufReviewer()) {
    r.status = 'Submitted';
    r.reviewNote = '';
  }
  saveUfReports();
  S.ufEdit = false;
  S.ufErr = '';
  toast(r.id + ' updated.');
  render();
}

function submitUfReport() {
  if (S.ufEdit) { saveUfEdit(); return; }
  captureUfDraft();
  const form = ufForm();
  if (!form) return;
  const d = S.ufDraft;
  if (!d.district || !d.taluk || !d.severity || !d.officer) {
    S.ufErr = 'District, taluk, severity and nodal officer name are required.';
    render();
    return;
  }
  const geoErr = ufGeoError(d);
  if (geoErr) { S.ufErr = geoErr; render(); return; }
  const fields = {};
  form.phases[S.ufPhase].fields.forEach((f) => { fields[f.k] = d[f.k] || ''; });
  UF_REPORTS.unshift({
    key: IBF.recordKey(IBF.ufReportCode(form.id, d.district, d.taluk) + '-' + IBF.stageCode(S.ufPhase), UF_REPORTS.map((r) => ufRowKey(r))),
    id: IBF.ufReportCode(form.id, d.district, d.taluk),
    time: nowStamp(),
    phase: S.ufPhase,
    dept: form.id,
    from: form.name,
    district: d.district,
    taluk: d.taluk,
    firka: d.firka || '',
    village: d.village || '',
    type: d.type || 'Urban Flood',
    severity: d.severity,
    rain: d.rain || '',
    depth: d.depth || '',
    lat: d.lat || '',
    lon: d.lon || '',
    ward: d.ward || '',
    polygon: (S.ufPoly || []).map((p) => [+p[0], +p[1]]),
    officer: d.officer,
    mobile: d.mobile || '',
    photo: S.ufPhoto || '',
    file: S.ufFile || '',
    note: d.note || '',
    fields,
    status: 'Submitted',
  });
  saveUfReports();
  S.ufErr = '';
  S.ufPage = 'mine';
  toast(ufPhaseMeta().name + ' urban-flood input submitted for nodal review.');
  render();
}

function decideUfReport(id, status) {
  const r = UF_REPORTS.find((x) => ufRowKey(x) === id);
  if (!r || !ufReviewer() || !ufCanSee(r) || r.status !== 'Submitted') {
    toast('This line-department input is not waiting for a decision on this desk.');
    return;
  }
  const noteEl = document.querySelector(`[data-ufreturnnote="${id}"]`);
  const note = noteEl ? noteEl.value.trim() : '';
  if (status === 'Returned' && note.length < 6) {
    toast('Write a short reason before returning the input.');
    return;
  }
  r.status = status;
  r.verifier = status === 'Verified' ? (S.desk === 'command' ? 'State Command' : 'Urban flood nodal officer') : '';
  r.reviewNote = status === 'Returned' ? note : 'Verified for the urban-flood picture.';
  saveUfReports();
  toast(status === 'Verified' ? r.id + ' verified.' : r.id + ' returned to the line department.');
  render();
}

function openUfReport(id, edit) {
  const r = UF_REPORTS.find((x) => ufRowKey(x) === id);
  if (!r || !ufCanSee(r)) return;
  if (edit && !ufCanModify(r)) return;
  S.ufOpen = id;
  S.ufEdit = !!edit;
  if (edit) ufLoadDraft(r);
  render();
}
