/* Cosmic Horror – Assembly Builder. Data lives in data.js (window.CH_DATA). */
(() => {
'use strict';
const D = window.CH_DATA;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);
const STORE = 'ch-assembly-lists-v1';
const NON_HUMAN = new Set(['deep-one', 'recruited-ghoul', 'the-unmade', 'corporal-hume', 'dog', 'cat']);
const PENALTY = { 1: 'Fractured Purpose: all Subjects start with 1 Disruption', 2: 'Increased Exposure: Cosmic Horror starts +1', 3: 'Strained Authority: your opponent builds the whole Mythos Deck' };

const ASM = Object.fromEntries(D.assemblies.map(a => [a.id, a]));
const UNAL = Object.fromEntries(D.unaligned.map(u => [u.id, u]));
const ANIM = Object.fromEntries(D.animals.map(u => [u.id, u]));
const COT = Object.fromEntries(D.coteries.map(c => [c.id, c]));
const WALIAS = D.weapons.aliases;
const WPROF = {};
D.weapons.ranged.forEach(r => WPROF[r[0]] = { kind: 'Ranged', short: r[1], long: r[2], leth: r[3], special: r[4] });
D.weapons.melee.forEach(r => WPROF[r[0]] = Object.assign(WPROF[r[0]] || {}, { melee: { mod: r[1], reach: r[2], leth: r[3], special: r[4] } }));
D.weapons.light.forEach(r => WPROF[r[0]] = Object.assign(WPROF[r[0]] || {}, { light: { range: r[1], shape: r[2], rule: r[3] } }));

let state = { assembly: 'fbst', entries: [] };
state = blank('fbst');

function blank(asm) {
  const s = { name: '', assembly: asm, deployCap: D.safeCapacity, strengths: [], kit: [], entries: [] };
  if (asm === 'coterie') s.entries.push({ uid: uid(), kind: 'coterie', id: D.coteries[0].id, weapons: [], items: [] });
  else s.entries.push({ uid: uid(), kind: 'core', id: ASM[asm].subjects.find(x => x.protagonist).id, weapons: [], items: [] });
  return s;
}
function newEntry(kind, id) {
  const e = { uid: uid(), kind, id, weapons: [], items: [] };
  const d = defOf(e);
  if (kind === 'unaligned' && d.group) { e.size = 1; e.packages = [d.packages?.[0] || '']; }
  else if (kind === 'unaligned' && d.packages) e.packages = [d.packages[0]];
  return e;
}
function defOf(e) {
  if (e.kind === 'core') return ASM[state.assembly].subjects.find(s => s.id === e.id);
  if (e.kind === 'unaligned') return UNAL[e.id];
  if (e.kind === 'animal') return ANIM[e.id];
  if (e.kind === 'coterie') return COT[e.id];
}
const asm = () => state.assembly === 'coterie' ? null : ASM[state.assembly];
const protag = () => state.entries[0];
const protagDef = () => defOf(protag());
const isProtag = e => e === state.entries[0];

/* ---------- capacity ---------- */
function capOf(e) {
  const d = defOf(e);
  if (isProtag(e) || d.entourage || d.celebrant) return 0;
  if (e.kind === 'animal') { const o = state.entries.find(x => x.uid === e.owner); return o && isProtag(o) ? 0 : 1; }
  let c;
  if (e.kind === 'unaligned' && d.group) c = d.group[String(e.size)] ?? 0;
  else if (typeof d.cap === 'object') {
    const same = state.entries.filter(x => x.kind === e.kind && x.id === e.id);
    c = same.indexOf(e) === 0 ? d.cap.first : d.cap.next;
  } else c = d.cap;
  if (e.favoured && state.assembly !== 'coterie' && (d.favoured || []).includes(state.assembly)) c = Math.max(0, c - 1);
  return c;
}
const totalCap = () => state.entries.reduce((n, e) => n + capOf(e), 0);

/* ---------- carry ---------- */
function weaponCost(e, name) { return (defOf(e).weapons || []).find(w => w.name === name)?.cc ?? 0; }
function itemDef(catId, name) {
  for (const a of D.assemblies) { const c = a.categories.find(c => c.id === catId); if (c) { const it = c.items.find(i => i.name === name); if (it) return { cat: c, item: it, asm: a }; } }
  return null;
}
function carryUsed(e) {
  return e.weapons.reduce((n, w) => n + weaponCost(e, w), 0) + e.items.reduce((n, i) => n + (itemDef(i.cat, i.name)?.item.cc ?? 0), 0);
}

/* ---------- validation ---------- */
function validate() {
  const out = []; const bad = t => out.push({ lvl: 'bad', t }); const warn = t => out.push({ lvl: 'warn', t });
  const A = asm(); const P = protag(); const PD = protagDef();
  const strengthsNeed = PD.strengths?.choose || 0;
  if (strengthsNeed && state.strengths.length !== strengthsNeed) bad(`Choose ${strengthsNeed === 1 ? 'one Strength' : 'two Unique Strengths'} for ${PD.name} (p.${PD.page}).`);
  if (state.assembly === 'coterie' && state.kit.length !== PD.kit.choose) bad(`${PD.name} must choose ${PD.kit.choose === 1 ? 'one' : 'two'} of the listed equipment options (p.${PD.page}).`);

  const cap = totalCap(), dep = Number(state.deployCap) || 0;
  if (cap > dep) { const over = cap - dep; warn(`Overextended by ${over}: ${PENALTY[Math.min(over, 3)]} (p.99).`); }

  const counts = {}; state.entries.forEach(e => { const k = e.kind + ':' + e.id; counts[k] = (counts[k] || 0) + 1; });
  const uniqueSeen = {}; const perAsm = {};
  state.entries.forEach(e => {
    const d = defOf(e); const who = e.nick ? `${e.nick} (${d.name})` : d.name;
    const used = carryUsed(e), lim = d.carry ?? 0;
    if ((e.kind === 'core' || e.kind === 'coterie') && used > lim) bad(`${who} carries ${used} but has Carry Capacity ${lim}.`);
    const zero = {}; const perCat = {};
    e.items.forEach(i => {
      const r = itemDef(i.cat, i.name); if (!r) return;
      if (r.item.cc === 0) { zero[i.name] = (zero[i.name] || 0) + 1; if (zero[i.name] === 2) bad(`${who} has more than one ${i.name}. Only one copy of each Carry Cost 0 item may be carried (p.98).`); }
      if (r.item.unique) { uniqueSeen[i.name] = (uniqueSeen[i.name] || 0) + 1; if (uniqueSeen[i.name] === 2) bad(`${i.name} is Unique and is taken more than once.`); }
      perCat[r.cat.id] = (perCat[r.cat.id] || 0) + 1; perAsm[r.cat.id] = (perAsm[r.cat.id] || 0) + 1;
      if (r.cat.perSubject && perCat[r.cat.id] === r.cat.perSubject + 1) bad(`${who} carries more than ${r.cat.perSubject} ${r.cat.name} item${r.cat.perSubject > 1 ? 's' : ''}.`);
    });
    if (e.kind === 'unaligned') {
      if (d.group && ![1, 2, 4].includes(Number(e.size))) bad(`${who}: groups come in 1, 2 or 4 models (p.293).`);
      if (d.cap === undefined && !d.group) {}
      if (d.stats.CR >= 5 && PD.stats.CR < 5) bad(`${who} have Corruption ${d.stats.CR}. Unaligned Subjects with Corruption 5+ need a Protagonist with Corruption 5+ (p.293).`);
      if (d.packageLimits) {
        const n = e.packages.length, use = {};
        e.packages.forEach(p => { const L = d.packageLimits[p]; if (!L) return; const k = L.pool || p; use[k] = (use[k] || 0) + 1;
          if (L.need && n < L.need) bad(`${who}: “${p}” needs a group of ${L.need}.`); });
        Object.entries(d.packageLimits).forEach(([p, L]) => { const k = L.pool || p; if ((use[k] || 0) > L.max) { bad(`${who}: only ${L.max} model may take “${p}”.`); use[k] = -99; } });
      }
      if (d.capAssumed) warn(`${who}: the book prints no Assembly Capacity for this profile (p.${d.page}). The builder assumes 1.`);
    }
    if (e.kind === 'animal') {
      const o = state.entries.find(x => x.uid === e.owner);
      if (!o) bad(`${who} must be assigned to a human Owner (p.304).`);
      else if (NON_HUMAN.has(o.id)) bad(`${who}'s Owner must be a human Subject (p.304).`);
    }
    if (d.entourage) {
      const p = state.entries.find(x => x.uid === e.patron);
      if (!p) bad(`${who} must be assigned to a Patron (p.188).`);
    }
  });
  // assembly-wide item caps
  const cats = A ? A.categories : [];
  cats.forEach(c => { if (c.perAssembly && (perAsm[c.id] || 0) > c.perAssembly) bad(`No more than ${c.perAssembly} ${c.name} items may be included (${A.short}).`); });

  // animals: one per owner
  const owners = {}; state.entries.filter(e => e.kind === 'animal' && e.owner).forEach(e => { owners[e.owner] = (owners[e.owner] || 0) + 1; if (owners[e.owner] === 2) bad('An Owner may have no more than one Animal Companion (p.304).'); });

  // favoured employment
  const fav = state.entries.filter(e => e.favoured);
  if (state.assembly === 'coterie' && fav.length) warn('Favoured Employment does not apply to a Coterie unless the scenario names a patron Assembly (p.293).');
  if (fav.length > 1) bad('Only one Unaligned selection may receive the Favoured Employment reduction (p.293).');

  if (state.assembly === 'coterie') {
    if (state.entries.some(e => e.kind === 'core')) bad('A Coterie is one Unaffiliated Protagonist plus Unaligned Subjects only (p.307).');
  }

  // Dreamtide entourage
  if (A?.entourage) {
    const byP = {};
    state.entries.filter(e => defOf(e).entourage && e.patron).forEach(e => byP[e.patron] = (byP[e.patron] || 0) + 1);
    Object.entries(byP).forEach(([pu, n]) => {
      const p = state.entries.find(x => x.uid === pu); if (!p) return;
      const max = isProtag(p) ? A.entourage.protagonist : A.entourage.patron;
      if (n > max) bad(`${defOf(p).name} may have ${max} Entourage at most (p.188); has ${n}.`);
    });
  }
  // Nine-Horn celebrants
  if (A?.celebrants) {
    const cel = state.entries.filter(e => e.kind === 'core' && defOf(e).celebrant).length;
    const others = state.entries.filter(e => e.kind === 'core' && !isProtag(e) && !defOf(e).celebrant).length;
    const allowed = Math.min(A.celebrants.max, A.celebrants.protagonist + others * A.celebrants.other);
    if (cel > allowed) bad(`${cel} Celebrants, but this Assembly allows ${allowed}: up to 3 for the Barrow-Mother, 1 for each other Nine-Horn Subject, 6 at most (p.228).`);
  }
  // Mini-assemblies
  if (A?.mini) {
    const others = state.entries.filter(e => e.kind === 'core' && !isProtag(e) && !defOf(e).ghoul);
    const [lo, hi] = A.mini.others;
    if (others.length < lo || others.length > hi) bad(`${A.name} must include ${lo} to ${hi} other ${A.short} Subjects besides ${PD.name} (p.${A.mini.page}); has ${others.length}.`);
    if (A.mini.uniqueSubjects) Object.entries(counts).forEach(([k, n]) => { if (k.startsWith('core:') && n > 1) bad(`Only one of each named Subject may be included (p.${A.mini.page}).`); });
    if (A.mini.ghoulMax !== undefined) { const g = state.entries.filter(e => defOf(e).ghoul).length; if (g > A.mini.ghoulMax) bad(`Up to ${A.mini.ghoulMax} recruited Ghoul may be included (p.${A.mini.page}).`); }
    if (Number(state.deployCap) > 6) warn(`${A.name} is intended for Deployment Capacity ${A.mini.deploy} (p.${A.mini.page}).`);
  }
  return out;
}

/* ---------- rendering ---------- */
function statTable(st) {
  return `<table class="stats"><tr>${['M', 'C', 'A', 'W', 'H', 'CR'].map(k => `<th>${k}</th>`).join('')}</tr><tr>${['M', 'C', 'A', 'W', 'H', 'CR'].map(k => `<td>${st[k]}</td>`).join('')}</tr></table>`;
}
function rulesLine(d) { return d.rules?.length ? `<div class="rules"><b>Special rules:</b> ${d.rules.map(esc).join(', ')} <span>(p.${d.page})</span></div>` : ''; }

function render() {
  $('#listName').value = state.name;
  $('#assembly').value = state.assembly;
  $('#deployCap').value = state.deployCap;
  const cap = totalCap(), dep = Number(state.deployCap) || 0;
  const A = asm();
  $('#summary').innerHTML = `<div><div class="meta">Assembly Capacity used</div><div class="big ${cap > dep ? 'over' : ''}">${cap} / ${dep}</div></div>
    <div><div class="meta">Models</div><div class="big">${modelCount()}</div></div>
    <div class="meta">${A ? esc(A.name) + ` (p.${A.page}) · Assembly rules: ${A.rules.map(esc).join(', ')}` : 'Coterie: one Unaffiliated Protagonist and Unaligned Subjects (p.306–307)'}</div>`;
  const W = validate();
  $('#warnings').innerHTML = W.length ? `<h2>Checks</h2><ul>${W.map(w => `<li class="${w.lvl}">${esc(w.t)}</li>`).join('')}</ul>` : `<p class="ok">✓ No problems found.</p>`;
  $('#roster').innerHTML = state.entries.map(cardHTML).join('');
  renderAdd();
}
function modelCount() { return state.entries.reduce((n, e) => n + (defOf(e).group ? Number(e.size) : 1) + (e.id === 'witch-of-arkham' ? 1 : 0), 0); }

function cardHTML(e) {
  const d = defOf(e); const P = isProtag(e); const A = asm();
  let h = `<article class="card ${P ? 'protag' : ''} ${e.kind === 'unaligned' || e.kind === 'animal' ? 'unal' : ''}" data-uid="${e.uid}">`;
  h += `<div class="head"><div><span class="name">${esc(d.name)}</span>${P ? '<span class="tag">Protagonist</span>' : ''}${e.kind === 'unaligned' ? '<span class="tag">Unaligned</span>' : ''}${d.entourage ? '<span class="tag">Entourage</span>' : ''}${d.celebrant ? '<span class="tag">Celebrant</span>' : ''}${e.kind === 'animal' ? '<span class="tag">Animal</span>' : ''}`;
  h += ` <span class="meta">p.${d.page}</span></div><div class="meta">Capacity ${capOf(e)}${(e.kind === 'core' || e.kind === 'coterie') ? ` · <span class="carry ${carryUsed(e) > d.carry ? 'over' : ''}">Carry ${carryUsed(e)}/${d.carry}</span>` : ''}`;
  if (!P) h += ` <button class="btn small" data-act="dup" type="button">Copy</button> <button class="btn small danger" data-act="del" type="button">Remove</button>`;
  h += `</div></div>`;
  h += `<div class="row"><label class="f nick">${d.group ? 'Group name' : 'Name'}<input type="text" data-act="nick" maxlength="60" placeholder="e.g. Agent Harlan Voss" value="${esc(e.nick || '')}"></label></div>`;
  if (P && e.kind === 'core') h += `<div class="row"><select data-act="swapProt">${A.subjects.filter(s => s.protagonist).map(s => `<option ${s.id === e.id ? 'selected' : ''} value="${s.id}">${esc(s.name)}</option>`).join('')}</select></div>`;
  if (P && e.kind === 'coterie') h += `<div class="row"><select data-act="swapCot">${D.coteries.map(s => `<option ${s.id === e.id ? 'selected' : ''} value="${s.id}">${esc(s.name)}</option>`).join('')}</select></div>`;
  h += statTable(d.stats);
  h += rulesLine(d);
  if (d.burden) h += `<div class="rules"><b>Burden:</b> ${esc(d.burden)} · <b>Personal Design:</b> ${esc(d.design)} · <b>Signature items:</b> ${esc(d.signature)}</div>`;
  if (d.note) h += `<div class="rules">${esc(d.note)}</div>`;
  if (d.strengths && P) {
    const multi = d.strengths.choose > 1;
    h += `<div class="sect"><h4>${multi ? 'Unique Strengths (choose two)' : 'Strength (choose one)'}</h4><div class="opts">${d.strengths.options.map(o => `<label><input type="${multi ? 'checkbox' : 'radio'}" name="str" data-act="str" value="${esc(o)}" ${state.strengths.includes(o) ? 'checked' : ''}> ${esc(o)}</label>`).join('')}</div></div>`;
  }
  if (d.kit) {
    const multi = d.kit.choose > 1;
    h += `<div class="sect"><h4>Equipment (choose ${multi ? 'two' : 'one'})</h4><div class="opts">${d.kit.options.map(o => `<label><input type="${multi ? 'checkbox' : 'radio'}" name="kit" data-act="kit" value="${esc(o)}" ${state.kit.includes(o) ? 'checked' : ''}> ${esc(o)}</label>`).join('')}</div></div>`;
  }
  if (d.weapons?.length) {
    h += `<div class="sect"><h4>Weapons and lights (Carry Cost)</h4><div class="opts">${d.weapons.map(w => `<label><input type="checkbox" data-act="weapon" value="${esc(w.name)}" ${e.weapons.includes(w.name) ? 'checked' : ''}> ${esc(w.name)} (${w.cc})</label>`).join('')}</div></div>`;
  }
  if (d.fixed) h += `<div class="rules"><b>Always carries:</b> ${d.fixed.map(esc).join(', ')}</div>`;
  if (d.cats?.length && A) {
    const cats = A.categories.filter(c => d.cats.includes(c.id));
    h += `<div class="sect"><h4>Equipment</h4><div class="items">${e.items.map((i, ix) => { const r = itemDef(i.cat, i.name); return `<span class="chip">${esc(i.name)} (${r?.item.cc ?? '?'})<button data-act="rmItem" data-ix="${ix}" type="button" aria-label="Remove ${esc(i.name)}">×</button></span>`; }).join('') || '<span class="meta">None</span>'}</div>`;
    h += `<div class="row"><select data-act="addItem"><option value="">Add equipment…</option>${cats.map(c => `<optgroup label="${esc(c.name)}${c.perSubject ? ` (max ${c.perSubject} each)` : ''}${c.perAssembly ? ` (max ${c.perAssembly} per Assembly)` : ''}">${c.items.map(it => `<option value="${c.id}|${esc(it.name)}">${esc(it.name)} – Carry ${it.cc}${it.unique ? ', Unique' : ''}${it.use ? ', ' + esc(it.use) : ''}${it.equation ? ' – ' + esc(it.equation) : ''} (p.${it.page})</option>`).join('')}</optgroup>`).join('')}</select></div></div>`;
  }
  if (e.kind === 'unaligned') {
    if (d.group) h += `<div class="row"><label class="f">Models<select data-act="size">${[1, 2, 4].map(n => `<option ${Number(e.size) === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>`;
    if (d.packages) h += `<div class="sect"><h4>Equipment package${d.group ? ' per model' : ''}</h4>${e.packages.map((p, ix) => `<div class="row">${d.group ? `<span class="meta">Model ${ix + 1}</span>` : ''}<select data-act="pkg" data-ix="${ix}">${d.packages.map(o => `<option ${o === p ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></div>`).join('')}</div>`;
    if (d.fixedKit) h += `<div class="rules"><b>Carries:</b> ${esc(d.fixedKit)}</div>`;
    if (state.assembly !== 'coterie' && (d.favoured || []).includes(state.assembly)) h += `<div class="row"><label><input type="checkbox" data-act="fav" ${e.favoured ? 'checked' : ''}> Use Favoured Employment (−1 Capacity, once per list)</label></div>`;
    else if (d.favoured) h += `<div class="rules">Favoured Assemblies: ${d.favoured.map(f => esc(ASM[f].name)).join(', ')}</div>`;
  }
  if (e.kind === 'animal' || d.entourage) {
    const field = e.kind === 'animal' ? 'owner' : 'patron';
    const cands = state.entries.filter(x => x !== e && (e.kind === 'animal' ? (x.kind === 'core' || x.kind === 'coterie' || x.kind === 'unaligned') && !NON_HUMAN.has(x.id) : (x.kind === 'core' && !defOf(x).entourage)));
    h += `<div class="row"><label class="f">${e.kind === 'animal' ? 'Owner' : 'Patron'}<select data-act="${field}"><option value="">Choose…</option>${cands.map(x => `<option value="${x.uid}" ${e[field] === x.uid ? 'selected' : ''}>${esc(label(x))}${isProtag(x) ? ' (Protagonist)' : ''}</option>`).join('')}</select></label></div>`;
  }
  return h + `</article>`;
}

function renderAdd() {
  const A = asm(); let h = '';
  if (A) h += `<div class="grp"><h4>${esc(A.name)}</h4><div class="btns">${A.subjects.filter(s => !s.protagonist).map(s => `<button class="btn" type="button" data-add="core:${s.id}">+ ${esc(s.name)} <span class="meta">(${typeof s.cap === 'object' ? s.cap.first + '/' + s.cap.next : (s.entourage || s.celebrant) ? 0 : s.cap})</span></button>`).join('')}</div></div>`;
  h += `<div class="grp"><h4>Unaligned (p.292)</h4><div class="btns">${D.unaligned.map(s => `<button class="btn" type="button" data-add="unaligned:${s.id}">+ ${esc(s.name)} <span class="meta">(${s.group ? Object.values(s.group).join('/') : s.cap})</span></button>`).join('')}</div></div>`;
  h += `<div class="grp"><h4>Animal Companions (p.304)</h4><div class="btns">${D.animals.map(s => `<button class="btn" type="button" data-add="animal:${s.id}">+ ${esc(s.name)} <span class="meta">(0 with Protagonist, else 1)</span></button>`).join('')}</div></div>`;
  $('#addButtons').innerHTML = h;
}

/* ---------- events ---------- */
function setup() {
  $('#assembly').innerHTML = D.assemblies.map(a => `<option value="${a.id}">${esc(a.name)}</option>`).join('') + `<option value="coterie">Coterie (Unaffiliated Protagonist)</option>`;
  $('#assembly').addEventListener('change', ev => {
    const keep = { name: state.name, deployCap: state.deployCap };
    state = Object.assign(blank(ev.target.value), keep);
    if (ASM[state.assembly]?.mini && Number(state.deployCap) > 6) state.deployCap = 6;
    render();
  });
  $('#listName').addEventListener('input', ev => { state.name = ev.target.value; });
  $('#deployCap').addEventListener('change', ev => { state.deployCap = Number(ev.target.value) || 0; render(); });
  $('#addButtons').addEventListener('click', ev => {
    const b = ev.target.closest('[data-add]'); if (!b) return;
    const [kind, id] = b.dataset.add.split(':');
    const e = newEntry(kind, id);
    if (kind === 'animal') e.owner = protag().uid;
    if (defOf(e).entourage) e.patron = protag().uid;
    state.entries.push(e); render();
    document.querySelector(`[data-uid="${e.uid}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  $('#roster').addEventListener('click', ev => {
    const b = ev.target.closest('[data-act]'); if (!b || b.tagName === 'SELECT' || b.tagName === 'INPUT') return;
    const e = entryOf(b); if (!e) return;
    if (b.dataset.act === 'del') {
      state.entries = state.entries.filter(x => x !== e);
      state.entries.forEach(x => { if (x.owner === e.uid) x.owner = ''; if (x.patron === e.uid) x.patron = ''; });
    }
    if (b.dataset.act === 'dup') { const c = JSON.parse(JSON.stringify(e)); c.uid = uid(); c.favoured = false; c.nick = ''; state.entries.splice(state.entries.indexOf(e) + 1, 0, c); }
    if (b.dataset.act === 'rmItem') e.items.splice(Number(b.dataset.ix), 1);
    render();
  });
  $('#roster').addEventListener('input', ev => {
    const t = ev.target; if (t.dataset.act !== 'nick') return; const e = entryOf(t); if (e) e.nick = t.value;
  });
  $('#roster').addEventListener('change', ev => {
    if (ev.target.dataset.act === 'nick') return;
    const t = ev.target; const e = entryOf(t); if (!e) return; const act = t.dataset.act;
    if (act === 'weapon') e.weapons = t.checked ? [...e.weapons, t.value] : e.weapons.filter(w => w !== t.value);
    if (act === 'addItem' && t.value) { const [cat, ...n] = t.value.split('|'); e.items.push({ cat, name: n.join('|') }); }
    if (act === 'str') { const multi = protagDef().strengths.choose > 1; state.strengths = multi ? (t.checked ? [...state.strengths, t.value] : state.strengths.filter(s => s !== t.value)) : [t.value]; }
    if (act === 'kit') { const multi = protagDef().kit.choose > 1; state.kit = multi ? (t.checked ? [...state.kit, t.value] : state.kit.filter(s => s !== t.value)) : [t.value]; }
    if (act === 'swapProt' || act === 'swapCot') { e.id = t.value; e.weapons = []; e.items = []; state.strengths = []; state.kit = []; }
    if (act === 'size') { e.size = Number(t.value); const d = defOf(e); e.packages = Array.from({ length: e.size }, (_, i) => e.packages[i] || d.packages[0]); }
    if (act === 'pkg') e.packages[Number(t.dataset.ix)] = t.value;
    if (act === 'fav') { state.entries.forEach(x => x.favoured = false); e.favoured = t.checked; }
    if (act === 'owner') e.owner = t.value;
    if (act === 'patron') e.patron = t.value;
    render();
  });
  $('#btnNew').addEventListener('click', () => { state = blank(state.assembly); render(); });
  $('#btnSave').addEventListener('click', saveList);
  $('#savedLists').addEventListener('change', ev => { if (!ev.target.value) return; const all = loadAll(); const s = all[ev.target.value]; if (s) { state = JSON.parse(JSON.stringify(s)); render(); toast('Loaded “' + ev.target.value + '”.'); } ev.target.value = ''; });
  $('#btnPdf').addEventListener('click', makePdf);
  refreshSaved();
  const last = localStorage.getItem(STORE + '-current');
  if (last) { try { const s = JSON.parse(last); if (s.assembly === 'coterie' || ASM[s.assembly]) state = s; } catch (e) {} }
  render();
  setInterval(() => localStorage.setItem(STORE + '-current', JSON.stringify(state)), 2000);
}
function label(e) { return e.nick ? `${e.nick} (${defOf(e).name})` : defOf(e).name; }
function entryOf(el) { const c = el.closest('[data-uid]'); return c && state.entries.find(e => e.uid === c.dataset.uid); }
function loadAll() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } }
function refreshSaved() { const all = loadAll(); $('#savedLists').innerHTML = `<option value="">Load saved…</option>` + Object.keys(all).sort().map(k => `<option>${esc(k)}</option>`).join(''); }
function saveList() {
  const name = (state.name || '').trim() || 'Untitled Assembly'; state.name = name;
  const all = loadAll(); all[name] = state; localStorage.setItem(STORE, JSON.stringify(all)); refreshSaved(); render(); toast('Saved “' + name + '” in this browser.');
}
function toast(msg, err) { const t = $('#toast'); t.textContent = msg; t.className = 'toast show' + (err ? ' err' : ''); clearTimeout(toast.h); toast.h = setTimeout(() => t.className = 'toast', 2600); }

/* ---------- PDF ---------- */
const ascii = s => String(s ?? '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/×/g, 'x').replace(/°/g, ' deg').replace(/✓/g, '');
function weaponProfileFor(name) { const n = WALIAS[name] || name; return { n, p: WPROF[n] }; }

function makePdf() {
  if (!window.jspdf) { toast('The PDF tool did not load. Check your connection and reload.', true); return; }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  const M = 14, W = 210 - 2 * M, BOTTOM = 297 - 14;
  let y = M;
  const A = asm(); const PD = protagDef();
  const font = (style, size) => { doc.setFont('helvetica', style); doc.setFontSize(size); };
  const need = h => { if (y + h > BOTTOM) { doc.addPage(); y = M; } };
  const text = (s, x, opts = {}) => { const lines = doc.splitTextToSize(ascii(s), opts.w || W - (x - M)); need(lines.length * (opts.lh || 4.2)); doc.text(lines, x, y + 3.2); y += lines.length * (opts.lh || 4.2); };

  font('bold', 18); doc.text(ascii(state.name || 'Untitled Assembly'), M, y + 6); y += 9;
  font('normal', 10.5); doc.setTextColor(60);
  text(`${A ? A.name : 'Coterie - ' + PD.name}   |   Assembly Capacity ${totalCap()} / ${state.deployCap}   |   ${modelCount()} models`, M);
  if (A) text(`Assembly-wide rules (p.${A.page}): ${A.rules.join(', ')}`, M);
  doc.setTextColor(0); y += 2;
  doc.setDrawColor(120); doc.line(M, y, M + W, y); y += 3;

  const usedWeapons = new Set();
  state.entries.forEach(e => {
    const d = defOf(e); const P = isProtag(e);
    const lines = [];
    const tags = [P ? 'Protagonist' : null, e.kind === 'unaligned' ? 'Unaligned' : null, d.entourage ? 'Entourage' : null, d.celebrant ? 'Celebrant' : null, e.kind === 'animal' ? 'Animal' : null].filter(Boolean);
    if (P && state.strengths.length) lines.push(['Strength' + (state.strengths.length > 1 ? 's' : ''), state.strengths.join(', ')]);
    if (d.burden) lines.push(['Burden / Design', `${d.burden} / ${d.design}`], ['Signature', `${d.rules[0]}; carries ${d.signature}`]);
    const wps = [...e.weapons, ...(P && state.kit.length ? state.kit : [])];
    if (e.kind === 'unaligned' && d.packages) lines.push(['Equipment', d.group ? e.packages.map((p, i) => `#${i + 1}: ${p}`).join('; ') : e.packages[0]]);
    if (d.fixedKit) lines.push(['Carries', d.fixedKit]);
    if (wps.length) lines.push(['Weapons', wps.map(w => { usedWeapons.add(w); const cc = weaponCost(e, w); return d.weapons?.some(x => x.name === w) ? `${w} (${cc})` : w; }).join(', ')]);
    if (e.items.length) lines.push(['Equipment', e.items.map(i => { const r = itemDef(i.cat, i.name); return `${i.name} (${r?.item.cc ?? '?'}${r?.item.use ? ', 1/Incident' : ''}${r?.item.equation ? ', ' + r.item.equation : ''}; p.${r?.item.page ?? '?'})`; }).join('; ')]);
    if (d.fixed) lines.push(['Always carries', d.fixed.join(', ')]);
    if (d.rules?.length && !d.burden) lines.push(['Special rules', d.rules.join(', ') + ` (p.${d.page})`]);
    if (e.kind === 'animal' || d.entourage) { const o = state.entries.find(x => x.uid === (e.owner || e.patron)); lines.push([e.kind === 'animal' ? 'Owner' : 'Patron', o ? label(o) : '-']); }
    if (e.favoured) lines.push(['Note', 'Favoured Employment (-1 Capacity)']);

    // estimate height
    font('normal', 9.5);
    let h = 16; lines.forEach(([k, v]) => h += doc.splitTextToSize(ascii(v), W - 32).length * 4.1 + 0.6);
    need(h + 4);
    const top = y;
    font('bold', 12.5); const ttl = (e.nick ? e.nick : d.name) + (d.group ? ` x${e.size}` : ''); doc.text(ascii(ttl), M + 2, y + 5);
    if (e.nick) { const tw = doc.getTextWidth(ascii(ttl)); font('normal', 9.5); doc.setTextColor(90); doc.text(ascii(d.name), M + 4 + tw, y + 5); doc.setTextColor(0); }
    font('normal', 8.5); doc.setTextColor(90);
    const right = `${tags.join(' / ')}${tags.length ? '   ' : ''}Capacity ${capOf(e)}${(e.kind === 'core' || e.kind === 'coterie') ? `   Carry ${carryUsed(e)}/${d.carry}` : ''}   p.${d.page}`;
    doc.text(ascii(right), M + W - 2, y + 5, { align: 'right' }); doc.setTextColor(0);
    y += 8;
    // stats boxes
    const keys = ['M', 'C', 'A', 'W', 'H', 'CR']; const bw = 11;
    keys.forEach((k, i) => {
      const x = M + 2 + i * bw;
      doc.setFillColor(235, 235, 230); doc.rect(x, y, bw, 4, 'F'); doc.rect(x, y, bw, 8.5);
      font('bold', 7.5); doc.text(k, x + bw / 2, y + 3, { align: 'center' });
      font('normal', 10); doc.text(String(d.stats[k]), x + bw / 2, y + 7.6, { align: 'center' });
    });
    y += 11;
    lines.forEach(([k, v]) => {
      font('bold', 9); doc.text(ascii(k), M + 2, y + 3.2);
      font('normal', 9.5); const L = doc.splitTextToSize(ascii(v), W - 32); doc.text(L, M + 30, y + 3.2); y += L.length * 4.1 + 0.6;
    });
    y += 1.5;
    doc.setDrawColor(170); doc.roundedRect(M, top, W, y - top, 1.5, 1.5); y += 3;
  });

  // Weapon reference
  const rows = [];
  [...usedWeapons].forEach(w => { const { n, p } = weaponProfileFor(w); if (!p) return;
    if (p.kind) rows.push([n, 'Ranged', `${p.short} / ${p.long}`, p.leth, p.special]);
    if (p.melee) rows.push([n, 'Melee', `${p.melee.mod}, reach ${p.melee.reach}`, p.melee.leth, p.melee.special]);
    if (p.light) rows.push([n, 'Light', `${p.light.range}, ${p.light.shape}`, '-', p.light.rule]);
  });
  const seen = new Set(); const uniq = rows.filter(r => { const k = r.join('|'); if (seen.has(k)) return false; seen.add(k); return true; });
  if (uniq.length) {
    need(14); y += 2; font('bold', 12); doc.text('Weapons and lights (p.396-397)', M, y + 4); y += 7;
    const cols = [42, 18, 46, 18, W - 124];
    const row = (r, bold) => { font(bold ? 'bold' : 'normal', 8.8); const L = r.map((c, i) => doc.splitTextToSize(ascii(c), cols[i] - 2)); const h = Math.max(...L.map(l => l.length)) * 3.8 + 1.2; need(h); let x = M; L.forEach((l, i) => { doc.text(l, x + 1, y + 3.1); x += cols[i]; }); y += h; doc.setDrawColor(210); doc.line(M, y, M + W, y); };
    row(['Weapon', 'Type', 'Range / Mod', 'Lethality', 'Special'], true);
    uniq.sort((a, b) => a[0].localeCompare(b[0])).forEach(r => row(r));
  }
  const unk = [...usedWeapons].filter(w => !weaponProfileFor(w).p);
  if (unk.length) { y += 2; font('italic', 8.5); text(`No Armoury profile in the rulebook for: ${unk.join(', ')}.`, M); }

  const Wn = validate();
  if (Wn.length) { y += 3; need(10); font('bold', 11); doc.setTextColor(170, 60, 40); doc.text('Checks', M, y + 4); y += 6; font('normal', 9); Wn.forEach(w => text('- ' + w.t, M)); doc.setTextColor(0); }

  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) { doc.setPage(i); font('normal', 7.5); doc.setTextColor(130); doc.text(ascii(`${state.name || 'Untitled Assembly'} - Cosmic Horror Assembly Builder (unofficial) - page ${i}/${pages}`), 105, 292, { align: 'center' }); }
  const fn = (state.name || 'assembly').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'assembly';
  doc.save(fn + '.pdf');
  toast('PDF downloaded.');
}

document.addEventListener('DOMContentLoaded', setup);
})();
