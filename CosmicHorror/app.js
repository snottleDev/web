/* Cosmic Horror – Assembly Builder. Data lives in data.js (window.CH_DATA). */
(() => {
'use strict';
const VERSION = '1.3.1', UPDATED = '31 Dec 2026'; // raise both with every update, and the ?v= numbers in index.html
const D = window.CH_DATA;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);
const STORE = 'ch-assembly-lists-v1';
const NON_HUMAN = new Set(['deep-one', 'recruited-ghoul', 'the-unmade', 'corporal-hume', 'dog', 'cat']);
// portraits: monstrous Subjects get the classified stamp; some have a usual sex; some already have a name in the book
const MONSTROUS = new Set(['deep-one', 'recruited-ghoul', 'the-unmade']);
const USUAL_SEX = { 'nurse-evangeline-dross': 'f', 'the-heiress-of-the-deep': 'f', 'the-barrow-mother': 'f', 'witch-of-arkham': 'f', 'the-witch-of-walpurgis-street': 'f', 'dr-alton-graves': 'm', 'corporal-hume': 'm', 'the-terrible-old-man': 'm' };
const NAMED = new Set(['dr-alton-graves', 'nurse-evangeline-dross', 'corporal-hume']);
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
  if (asm === 'coterie') s.entries.push({ uid: uid(), kind: 'coterie', id: D.coteries[0].id, weapons: [], items: [], isNew: true });
  else s.entries.push({ uid: uid(), kind: 'core', id: ASM[asm].subjects.find(x => x.protagonist).id, weapons: [], items: [], isNew: true });
  return s;
}
function newEntry(kind, id) {
  const e = { uid: uid(), kind, id, weapons: [], items: [], isNew: true };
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

/* ---------- portraits ---------- */
const P9 = window.CHPortrait;
const plain = s => String(s || '').toLowerCase().replace(/[^a-z]/g, '');
const castFor = nick => nick && P9.cast.find(c => plain(c.name) === plain(nick));
const hash = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);
const takesName = e => e.kind !== 'animal' && e.portrait.sex !== 'x';
/* e.portrait holds the finished recipe, so a saved list keeps its faces even if new parts are drawn later. */
function setFace(e, sex, seed) {
  if (sex === 'x') { e.portrait = { sex: 'x' }; return; }
  const { name, ...spec } = P9.random({ sex, seed });
  e.portrait = spec;
}
function setName(e) { e.nick = e.autoNick = P9.random({ sex: e.portrait.sex }).name; }
const nameIsOurs = e => !e.nick || e.nick === e.autoNick;
/* Gives every entry a portrait. New entries also get a default name; lists saved before portraits existed keep blank names blank. */
function dress(e) {
  if (e.kind === 'animal') { delete e.isNew; return; }
  if (!e.portrait) {
    const c = castFor(e.nick);
    if (c) { const { id, name, role, ...spec } = c; e.portrait = { ...spec }; }
    else setFace(e, MONSTROUS.has(e.id) ? 'x' : USUAL_SEX[e.id], e.isNew ? undefined : hash(e.uid));
  }
  if (e.isNew && nameIsOurs(e)) {
    if (takesName(e) && e.kind !== 'coterie' && !NAMED.has(e.id) && !defOf(e).group) setName(e); else e.nick = '';
  }
  delete e.isNew;
}
function portraitSVG(e) {
  if (e.kind === 'animal') return P9.special[e.id]();
  return e.portrait.sex === 'x' ? P9.special.classified() : P9.svg(e.portrait);
}
function rasterise(svg) {
  return new Promise(res => {
    const img = new Image();
    img.onload = () => { try { const c = document.createElement('canvas'); c.width = 660; c.height = 810; c.getContext('2d').drawImage(img, 0, 0, 660, 810); res(c.toDataURL('image/png')); } catch (err) { res(null); } };
    img.onerror = () => res(null);
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg', '<svg width="1100" height="1350"'));
  });
}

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
  state.entries.forEach(dress);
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
  $('#rosterTools').innerHTML = `<button class="btn small" type="button" data-all="1">Collapse all</button> <button class="btn small" type="button" data-all="">Expand all</button>`;
  $('#roster').innerHTML = state.entries.map(e => e.collapsed ? lineHTML(e) : cardHTML(e)).join('');
  renderAdd();
}
function modelCount() { return state.entries.reduce((n, e) => n + (defOf(e).group ? Number(e.size) : 1) + (e.id === 'witch-of-arkham' ? 1 : 0), 0); }

const kindClass = e => `${isProtag(e) ? 'protag' : ''} ${e.kind === 'unaligned' || e.kind === 'animal' ? 'unal' : ''}`;
/* What an entry carries, in one line, for the compact view. */
function gearLine(e) {
  const d = defOf(e), out = [];
  if (isProtag(e)) out.push(...state.strengths, ...state.kit);
  out.push(...e.weapons, ...e.items.map(i => i.name));
  if (e.packages) out.push(...e.packages.filter(Boolean));
  if (d.fixedKit) out.push(d.fixedKit);
  return out.join(', ');
}
function lineHTML(e) {
  const d = defOf(e), gear = gearLine(e), over = (e.kind === 'core' || e.kind === 'coterie') && carryUsed(e) > d.carry;
  return `<article class="card line ${kindClass(e)}" data-uid="${e.uid}"><div class="thumb" aria-hidden="true">${portraitSVG(e)}</div>
    <div class="lineMain"><div><span class="name">${esc(e.nick || d.name)}</span>${e.nick ? ` <span class="meta">${esc(d.name)}</span>` : ''}${d.group ? ` <span class="meta">×${e.size}</span>` : ''}</div>
    <div class="meta">${['M', 'C', 'A', 'W', 'H', 'CR'].map(k => `${k}&nbsp;<b>${d.stats[k]}</b>`).join(' · ')}</div>${gear ? `<div class="meta gear">${esc(gear)}</div>` : ''}</div>
    <div class="lineEnd"><span class="meta">Capacity ${capOf(e)}${(e.kind === 'core' || e.kind === 'coterie') ? ` · <span class="carry ${over ? 'over' : ''}">Carry ${carryUsed(e)}/${d.carry}</span>` : ''}</span>
    <button class="btn small" data-act="fold" type="button" aria-expanded="false">Expand</button></div></article>`;
}
function cardHTML(e) {
  const d = defOf(e); const P = isProtag(e); const A = asm();
  let h = `<article class="card ${P ? 'protag' : ''} ${e.kind === 'unaligned' || e.kind === 'animal' ? 'unal' : ''}" data-uid="${e.uid}">`;
  h += `<div class="head"><div><span class="name">${esc(d.name)}</span>${P ? '<span class="tag">Protagonist</span>' : ''}${e.kind === 'unaligned' ? '<span class="tag">Unaligned</span>' : ''}${d.entourage ? '<span class="tag">Entourage</span>' : ''}${d.celebrant ? '<span class="tag">Celebrant</span>' : ''}${e.kind === 'animal' ? '<span class="tag">Animal</span>' : ''}`;
  h += ` <span class="meta">p.${d.page}</span></div><div class="meta">Capacity ${capOf(e)}${(e.kind === 'core' || e.kind === 'coterie') ? ` · <span class="carry ${carryUsed(e) > d.carry ? 'over' : ''}">Carry ${carryUsed(e)}/${d.carry}</span>` : ''}`;
  h += ` <button class="btn small" data-act="fold" type="button" aria-expanded="true">Collapse</button>`;
  if (!P) h += ` <button class="btn small" data-act="dup" type="button">Copy</button> <button class="btn small danger" data-act="del" type="button">Remove</button>`;
  h += `</div></div>`;
  h += `<div class="who"><div class="photo" aria-hidden="true">${portraitSVG(e)}</div><div class="whom">`;
  h += `<div class="row"><label class="f nick">${d.group ? 'Group name' : 'Name'}<input type="text" data-act="nick" maxlength="60" placeholder="e.g. Agent Harlan Voss" value="${esc(e.nick || '')}"></label></div>`;
  if (e.kind !== 'animal') {
    const sx = e.portrait.sex;
    h += `<div class="row face"><span class="seg" role="group" aria-label="Portrait">${[['m', 'Male'], ['f', 'Female'], ['x', 'Classified']].map(([k, t]) => `<button class="btn small" type="button" data-act="sex" data-sex="${k}" aria-pressed="${sx === k}">${t}</button>`).join('')}</span>${sx === 'x' ? '' : '<button class="btn small" type="button" data-act="newface">New face</button> <button class="btn small" type="button" data-act="newname">New name</button>'}</div>`;
  }
  if (P && e.kind === 'core') h += `<div class="row"><select data-act="swapProt">${A.subjects.filter(s => s.protagonist).map(s => `<option ${s.id === e.id ? 'selected' : ''} value="${s.id}">${esc(s.name)}</option>`).join('')}</select></div>`;
  if (P && e.kind === 'coterie') h += `<div class="row"><select data-act="swapCot">${D.coteries.map(s => `<option ${s.id === e.id ? 'selected' : ''} value="${s.id}">${esc(s.name)}</option>`).join('')}</select></div>`;
  h += statTable(d.stats);
  h += rulesLine(d) + '</div></div>';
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
  $('#version').textContent = `Builder v${VERSION} · ${UPDATED}`;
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
    if (b.dataset.act === 'dup') { const c = JSON.parse(JSON.stringify(e)); c.uid = uid(); c.favoured = false; c.collapsed = false; c.nick = ''; if (c.portrait && c.portrait.sex !== 'x') setFace(c, c.portrait.sex); c.isNew = true; state.entries.splice(state.entries.indexOf(e) + 1, 0, c); }
    if (b.dataset.act === 'fold') {
      e.collapsed = !e.collapsed; render();
      document.querySelector(`[data-uid="${e.uid}"] [data-act=fold]`)?.focus({ preventScroll: true });
      return;
    }
    if (b.dataset.act === 'sex') {
      if (e.portrait.sex === b.dataset.sex && (e.nick || !takesName(e))) return;
      const ours = nameIsOurs(e); if (e.portrait.sex !== b.dataset.sex) setFace(e, b.dataset.sex);
      if (ours) { if (takesName(e)) setName(e); else e.nick = ''; }
    }
    if (b.dataset.act === 'newface') setFace(e, e.portrait.sex);
    if (b.dataset.act === 'newname') setName(e);
    if (b.dataset.act === 'rmItem') e.items.splice(Number(b.dataset.ix), 1);
    render();
  });
  $('#roster').addEventListener('input', ev => {
    const t = ev.target; if (t.dataset.act !== 'nick') return; const e = entryOf(t); if (e) e.nick = t.value;
  });
  $('#roster').addEventListener('change', ev => {
    if (ev.target.dataset.act === 'nick') { // a name from the Lyle Expedition brings its own portrait
      const e = entryOf(ev.target), c = e && e.kind !== 'animal' && castFor(e.nick); if (!c) return;
      const { id, name, role, ...spec } = c; e.portrait = { ...spec };
      ev.target.closest('.card').querySelector('.photo').innerHTML = portraitSVG(e);
      ev.target.closest('.card').querySelectorAll('[data-sex]').forEach(x => x.setAttribute('aria-pressed', x.dataset.sex === spec.sex));
      return;
    }
    const t = ev.target; const e = entryOf(t); if (!e) return; const act = t.dataset.act;
    if (act === 'weapon') e.weapons = t.checked ? [...e.weapons, t.value] : e.weapons.filter(w => w !== t.value);
    if (act === 'addItem' && t.value) { const [cat, ...n] = t.value.split('|'); e.items.push({ cat, name: n.join('|') }); }
    if (act === 'str') { const multi = protagDef().strengths.choose > 1; state.strengths = multi ? (t.checked ? [...state.strengths, t.value] : state.strengths.filter(s => s !== t.value)) : [t.value]; }
    if (act === 'kit') { const multi = protagDef().kit.choose > 1; state.kit = multi ? (t.checked ? [...state.kit, t.value] : state.kit.filter(s => s !== t.value)) : [t.value]; }
    if (act === 'swapProt' || act === 'swapCot') { if (nameIsOurs(e)) { delete e.portrait; e.isNew = true; } e.id = t.value; e.weapons = []; e.items = []; state.strengths = []; state.kit = []; }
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
  $('#rosterTools').addEventListener('click', ev => { const b = ev.target.closest('[data-all]'); if (!b) return; state.entries.forEach(e => { e.collapsed = !!b.dataset.all; }); render(); });
  $('#btnDelete').addEventListener('click', () => { drawDelete(); $('#deleteBox').showModal(); });
  $('#deleteBox').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.id === 'deleteClose') { $('#deleteBox').close(); return; }
    const name = b.closest('li').dataset.name;
    if (b.dataset.del === 'ask') { drawDelete(name); $('#deleteList [data-del=no]').focus(); }
    else if (b.dataset.del === 'no') drawDelete();
    else { const all = loadAll(); delete all[name]; localStorage.setItem(STORE, JSON.stringify(all)); refreshSaved(); drawDelete(); toast('Deleted “' + name + '”.'); $('#deleteClose').focus(); }
  });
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
function drawDelete(asking) {
  const names = Object.keys(loadAll()).sort();
  $('#deleteList').innerHTML = names.map(n => `<li data-name="${esc(n)}"><span>${esc(n)}</span>${n === asking
    ? '<span class="ask">Delete for good? <button class="btn small danger" type="button" data-del="yes">Yes, delete</button> <button class="btn small" type="button" data-del="no">Keep</button></span>'
    : `<button class="btn small danger" type="button" data-del="ask" aria-label="Delete ${esc(n)}">Delete</button>`}</li>`).join('') || '<li class="meta">No saved lists in this browser.</li>';
}
function saveList() {
  const name = (state.name || '').trim() || 'Untitled Assembly'; state.name = name;
  const all = loadAll(); all[name] = state; localStorage.setItem(STORE, JSON.stringify(all)); refreshSaved(); render(); toast('Saved “' + name + '” in this browser.');
}
function toast(msg, err) { const t = $('#toast'); t.textContent = msg; t.className = 'toast show' + (err ? ' err' : ''); clearTimeout(toast.h); toast.h = setTimeout(() => t.className = 'toast', 2600); }

/* ---------- PDF ---------- */
const ascii = s => String(s ?? '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/×/g, 'x').replace(/°/g, ' deg').replace(/✓/g, '');
function weaponProfileFor(name) { const n = WALIAS[name] || name; return { n, p: WPROF[n] }; }

/* Letterheads: every faction gets its own dossier styling, Armitage first. */
const THEMES = {
  armitage: { top: 'MISKATONIC UNIVERSITY  ·  ARKHAM, MASSACHUSETTS', title: 'THE ARMITAGE SOCIETY', sub: 'Office of the Restricted Annex  —  Field Expedition Register', stamp: 'RESTRICTED', record: "FELLOW'S RECORD", leader: 'Leading Fellow', prefix: 'AS', foot: 'Property of the Restricted Annex. Not to be removed from the Library.', sign: ['Librarian, Restricted Annex', 'Senior Fellow'] },
  fbst: { top: 'UNITED STATES DEPARTMENT OF JUSTICE  ·  SPECIAL PROJECTS BRANCH', title: 'FEDERAL BUREAU OF SPECIAL THREATS', sub: 'Containment Operation  —  Personnel Assignment Sheet', stamp: 'CLASSIFIED', record: 'AGENT FILE', leader: 'Officer in Charge', prefix: 'FBST', foot: 'Form 27-B (Revised). Unauthorised disclosure is a federal offence.', sign: ['Esoteric Auditor', 'Records Clerk'] },
  afc: { top: 'CALHOUN FREIGHT & HAULAGE  ·  MISKATONIC RIVER DOCKS', title: 'THE ARKHAM FREIGHT COMPANY', sub: 'Bill of Lading  —  Crew Manifest', stamp: 'CONTENTS NOT INSPECTED', record: 'CREW MANIFEST', leader: 'Freight Boss', prefix: 'AFC', foot: 'Never open a sealed crate. Never ask about the destination.', sign: ['Freight Boss', 'Dispatcher'] },
  concord: { top: 'BOOKING OFFICE  ·  BACK ROOMS, BALLROOMS & REVIVAL TENTS', title: 'THE CONCORD OF THE SACRED RHYTHM', sub: 'Engagement Contract  —  Band Roster', stamp: 'ONE NIGHT ONLY', record: 'PLAYER', leader: 'Bandleader', prefix: 'CSR', foot: 'The band plays on until the house lights change.', sign: ['Bandleader', 'House Manager'] },
  order: { top: 'PAWTUXET  ·  PROVIDENCE  ·  SALEM', title: 'THE ORDER OF THE SALTED TONGUE', sub: 'Register of the Great Work  —  Adepts and Vessels', stamp: 'SEALED', record: 'ADEPT', leader: 'Resurrectionist', prefix: 'OST', foot: 'Do not call up that which you cannot put down.', sign: ['Resurrectionist', 'Archivist of Ash'] },
  dreamtide: { top: 'BY PRIVATE INVITATION  ·  THE SALON OF THE DEEP', title: 'THE DREAMTIDE OF CTHULHU', sub: 'Salon Guest List  —  Clinical Observations', stamp: 'PRIVATE', record: 'GUEST', leader: 'Patroness', prefix: 'DT', foot: 'That is not dead which can eternal lie.', sign: ['Hostess', 'Attending Somniatrist'] },
  church: { top: 'INNSMOUTH, MASSACHUSETTS  ·  NEW CHURCH GREEN', title: 'THE CHURCH OF THE ETERNAL BAPTISM', sub: 'Parish Register  —  Roll of the Faithful', stamp: 'OATH-BOUND', record: 'CONGREGANT', leader: 'Priest', prefix: 'CEB', foot: 'What is taken by the sea is returned by the sea.', sign: ['Priest of Dagon', 'Lamplighter'] },
  ninehorn: { top: 'THE HILLS BEYOND DUNWICH  ·  HARVEST NIGHT', title: 'THE NINE-HORN CIRCLE', sub: 'Festival Rolls  —  Those Who Dance', stamp: 'HARVEST', record: 'CIRCLE MEMBER', leader: 'Barrow-Mother', prefix: 'NHC', foot: 'The harvest accepts all.', sign: ['Barrow-Mother', 'Furrow-Keeper'] },
  reanimator: { top: 'ARKHAM  ·  BOLTON  ·  ST. ELOI', title: "THE REANIMATOR'S LEAGUE", sub: 'Clinical Case Notes  —  Staff Roster', stamp: 'SUPPRESSED', record: 'STAFF RECORD', leader: 'Physician in Charge', prefix: 'RL', foot: 'Freshness is everything.', sign: ['Physician in Charge', 'Theatre Nurse'] },
  pickman: { top: 'NORTH END, BOSTON  ·  BY APPOINTMENT', title: 'THE PICKMAN SOCIETY', sub: 'Exhibition Catalogue  —  Contributors', stamp: 'PRIVATE VIEWING', record: 'CONTRIBUTOR', leader: 'Curator', prefix: 'PS', foot: 'All studies taken from life.', sign: ['Curator', 'Hanging Committee'] },
  providence: { top: 'PROVIDENCE, RHODE ISLAND  ·  AMATEUR PRESS', title: 'THE PROVIDENCE CIRCLE', sub: 'The Lantern Below  —  List of Contributors', stamp: 'GALLEY PROOF', record: 'CONTRIBUTOR', leader: 'Corresponding Editor', prefix: 'PC', foot: 'Corrections must be returned before the next issue.', sign: ['Corresponding Editor', 'Proofreader'] },
  coterie: { top: 'UNAFFILIATED  ·  NO ORGANISATION ACKNOWLEDGED', title: 'PERSONAL PAPERS', sub: 'Associates and Retainers', stamp: 'PRIVATE', record: 'ASSOCIATE', leader: 'Principal', prefix: 'CO', foot: 'Found among the effects of the deceased.', sign: ['Principal', 'Executor'] },
};

async function makePdf() {
  if (!window.jspdf) { toast('The PDF tool did not load. Check your connection and reload.', true); return; }
  const { jsPDF } = window.jspdf;
  const photos = await Promise.all(state.entries.map(e => rasterise(portraitSVG(e))));
  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  const A = asm(); const PD = protagDef(); const P0 = protag();
  const T = THEMES[state.assembly] || THEMES.coterie;
  const PW = 210, PH = 297, M = 16, W = PW - 2 * M, BOTTOM = PH - 20;
  let y = M;
  const font = (f, style, size) => { doc.setFont(f, style); doc.setFontSize(size); };
  const B = () => { doc.setTextColor(0); doc.setDrawColor(0); doc.setFillColor(0); };
  const W1 = () => { doc.setTextColor(255); };
  const spaced = (t, x, yy, opt = {}) => {
    const cs = opt.charSpace ?? 0.6, str = ascii(t), w = doc.getTextWidth(str) + cs * Math.max(0, str.length - 1);
    const sx = opt.align === 'right' ? x - w : opt.align === 'center' ? x - w / 2 : x;
    doc.text(str, sx, yy, { charSpace: cs });
  };
  const fit = (str, maxW, size, min) => { let sz = size; doc.setFontSize(sz); while (sz > min && doc.getTextWidth(str) > maxW) { sz -= 0.5; doc.setFontSize(sz); } return sz; };
  const fileNo = T.prefix + '-' + (1920 + [...(state.name || 'x')].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7) % 19) + '/' + String([...(state.name || 'Untitled')].reduce((n, c) => (n * 17 + c.charCodeAt(0)) % 9973, 3)).padStart(4, '0');
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  function frame() {
    B(); doc.setLineWidth(0.8); doc.rect(8, 8, PW - 16, PH - 16); doc.setLineWidth(0.2); doc.rect(9.6, 9.6, PW - 19.2, PH - 19.2);
  }
  function runningHead() {
    font('courier', 'normal', 8); B();
    doc.text(ascii(`${T.title}  -  FILE ${fileNo}`), M, M - 2.5);
    doc.text(ascii(T.stamp), PW - M, M - 2.5, { align: 'right' });
    doc.setLineWidth(0.2); doc.line(M, M - 1, PW - M, M - 1);
  }
  function newPage() { doc.addPage(); frame(); runningHead(); y = M + 3; }
  const need = h => { if (y + h > BOTTOM) newPage(); };
  function stamp(text, cx, cy, ang) {
    font('times', 'bold', text.length > 12 ? 12 : 15); const tw = doc.getTextWidth(text); const w = tw + 9, h = 10;
    const r = ang * Math.PI / 180, dx = Math.cos(r), dy = -Math.sin(r), px = Math.sin(r), py = Math.cos(r);
    const box = (ww, hh) => { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [cx + dx * a * ww / 2 + px * b * hh / 2, cy + dy * a * ww / 2 + py * b * hh / 2]); for (let i = 0; i < 4; i++) doc.line(c[i][0], c[i][1], c[(i + 1) % 4][0], c[(i + 1) % 4][1]); };
    B(); doc.setLineWidth(0.9); box(w, h); doc.setLineWidth(0.3); box(w - 2.4, h - 2.4);
    doc.text(text, cx - dx * tw / 2 + px * 1.9, cy - dy * tw / 2 + py * 1.9, { angle: ang, charSpace: 0 });
  }
  function labelVal(label, val, x, yy, w) {
    font('helvetica', 'bold', 6.3); B(); spaced(label.toUpperCase(), x + 1.5, yy + 3, { charSpace: 0.4 });
    font('courier', 'bold', 10); const str = ascii(val || '-'); fit(str, w - 3, 10, 6.5); doc.text(doc.splitTextToSize(str, w - 3)[0], x + 1.5, yy + 8.2);
  }
  function grid(cells, x, yy, h) { // cells: [label, value, width]
    B(); doc.setLineWidth(0.3); let cx = x;
    cells.forEach(([l, v, w]) => { doc.rect(cx, yy, w, h); labelVal(l, v, cx, yy, w); cx += w; });
  }

  /* ---------- page 1: letterhead ---------- */
  frame();
  font('times', 'normal', 8.5); B(); spaced(T.top, PW / 2, y + 3, { align: 'center', charSpace: 0.9 });
  y += 6;
  doc.setLineWidth(0.6); doc.line(M, y, PW - M, y); doc.setLineWidth(0.2); doc.line(M, y + 1, PW - M, y + 1);
  y += 9;
  font('times', 'bold', 23); { let cs = 1.2, sz = 23; const tw = () => doc.getTextWidth(T.title) + cs * (T.title.length - 1); while (tw() > W && cs > 0.3) cs -= 0.1; while (tw() > W && sz > 14) { sz -= 0.5; doc.setFontSize(sz); } spaced(T.title, PW / 2, y, { align: 'center', charSpace: cs }); }
  y += 6.5;
  font('times', 'italic', 11); doc.text(ascii(T.sub), PW / 2, y, { align: 'center' });
  y += 3.5;
  doc.setLineWidth(0.2); doc.line(M, y, PW - M, y); doc.setLineWidth(0.6); doc.line(M, y + 1, PW - M, y + 1);
  y += 6;

  const leaderName = P0.nick ? `${P0.nick}` : PD.name;
  const strengths = state.strengths.join(', ') || 'None recorded';
  grid([['Designation', state.name || 'Untitled Assembly', W * 0.5], ['File No.', fileNo, W * 0.25], ['Date filed', today, W * 0.25]], M, y, 11); y += 11;
  grid([[T.leader, leaderName, W * 0.5], ['Capacity', `${totalCap()} of ${state.deployCap}`, W * 0.25], ['Personnel', String(modelCount()), W * 0.25]], M, y, 11); y += 11;
  grid([[PD.strengths?.choose > 1 ? 'Unique Strengths' : 'Strength', strengths, W * 0.5], ['Assembly', A ? A.short : 'Coterie', W * 0.25], ['Status', validate().length ? 'Irregular' : 'In order', W * 0.25]], M, y, 11); y += 11;

  if (A) {
    y += 4; font('helvetica', 'bold', 6.5); B(); spaced('STANDING PROTOCOLS  (p.' + A.page + ')', M, y + 2.5, { charSpace: 0.4 }); y += 4;
    font('courier', 'normal', 8.8); const L = doc.splitTextToSize(ascii(A.rules.join('  ·  ')), W); doc.text(L, M, y + 3); y += L.length * 3.8 + 1;
  }
  y += 8;
  font('times', 'bold', 12.5); spaced('I.  PERSONNEL', M, y + 4, { charSpace: 0.8 }); stamp(T.stamp, PW - M - 34, y + 2, 6); y += 6; doc.setLineWidth(0.3); doc.line(M, y, M + 60, y); y += 4;

  /* ---------- personnel records ---------- */
  const usedWeapons = new Set();
  state.entries.forEach((e, ix) => {
    const d = defOf(e); const P = isProtag(e);
    const fields = [];
    const role = d.name + (d.group ? `  (group of ${e.size})` : '');
    const tags = [P ? T.leader : null, e.kind === 'unaligned' ? 'Unaligned hire' : null, d.entourage ? 'Entourage' : null, d.celebrant ? 'Celebrant' : null, e.kind === 'animal' ? 'Animal companion' : null].filter(Boolean);
    if (P && state.strengths.length) fields.push([state.strengths.length > 1 ? 'Strengths' : 'Strength', state.strengths.join(', ')]);
    if (d.burden) fields.push(['Burden', d.burden], ['Personal design', d.design], ['Signature', `${d.rules[0]}; carries ${d.signature}`]);
    const wps = [...e.weapons, ...(P && state.kit.length ? state.kit : [])];
    if (e.kind === 'unaligned' && d.packages) fields.push(['Issued', d.group ? e.packages.map((p, i) => `#${i + 1} ${p}`).join('; ') : e.packages[0]]);
    if (d.fixedKit) fields.push(['Carries', d.fixedKit]);
    if (wps.length) fields.push(['Arms & lights', wps.map(w => { usedWeapons.add(w); return d.weapons?.some(x => x.name === w) ? `${w} (${weaponCost(e, w)})` : w; }).join(', ')]);
    if (e.items.length) fields.push(['Equipment', e.items.map(i => { const r = itemDef(i.cat, i.name); return `${i.name} (${r?.item.cc ?? '?'}${r?.item.use ? ', 1/Inc.' : ''}${r?.item.equation ? ', ' + r.item.equation : ''}; p.${r?.item.page ?? '?'})`; }).join('; ')]);
    if (d.fixed) fields.push(['Always carries', d.fixed.join(', ')]);
    if (d.rules?.length && !d.burden) fields.push(['Special rules', d.rules.join(', ') + `  (p.${d.page})`]);
    if (e.kind === 'animal' || d.entourage) { const o = state.entries.find(x => x.uid === (e.owner || e.patron)); fields.push([e.kind === 'animal' ? 'Owner' : 'Patron', o ? label(o) : '-']); }
    if (e.favoured) fields.push(['Note', 'Favoured Employment (-1 Capacity)']);

    const photoW = 22, photoH = 27, bodyX = M + photoW + 6, labW = 27, valW = W - (bodyX - M) - labW - 3;
    font('courier', 'normal', 8.6);
    const fh = fields.reduce((n, [, v]) => n + doc.splitTextToSize(ascii(v), valW).length * 3.7 + 1.2, 0);
    const h = 8 + Math.max(photoH + 4, 23 + fh) + 2;
    need(h + 3);
    const top = y;
    // header bar
    B(); doc.rect(M, y, W, 6.5, 'F'); W1();
    font('helvetica', 'bold', 7.5); spaced(`${T.record}  No. ${String(ix + 1).padStart(2, '0')}`, M + 2, y + 4.4, { charSpace: 0.6 });
    font('helvetica', 'bold', 7.5); spaced(`CAPACITY ${capOf(e)}${(e.kind === 'core' || e.kind === 'coterie') ? `   ·   CARRY ${carryUsed(e)}/${d.carry}` : ''}   ·   p.${d.page}`, PW - M - 2, y + 4.4, { align: 'right', charSpace: 0.4 });
    B(); y += 8;
    // photo box
    const px = M + 2, py = y;
    doc.setLineWidth(0.3); doc.rect(px, py, photoW, photoH);
    if (photos[ix]) doc.addImage(photos[ix], 'PNG', px, py, photoW, photoH, 'portrait' + ix, 'FAST'), doc.rect(px, py, photoW, photoH);
    else {
    doc.setLineDashPattern([0.8, 0.8], 0); doc.line(px, py, px + photoW, py + photoH); doc.line(px + photoW, py, px, py + photoH); doc.setLineDashPattern([], 0);
    doc.setFillColor(255); doc.rect(px + 2, py + photoH / 2 - 3.2, photoW - 4, 6.4, 'F'); B();
    font('helvetica', 'bold', 5); doc.text(['PHOTOGRAPH', 'ON FILE'], px + photoW / 2, py + photoH / 2 - 0.6, { align: 'center' });
    }
    // name and role
    font('courier', 'bold', 13); { const nm = ascii(e.nick || d.name); fit(nm, PW - M - 2 - 6 * 10.5 - bodyX - 3, 13, 8); doc.text(nm, bodyX, y + 4); }
    font('times', 'italic', 10); doc.text(ascii(e.nick ? role : (tags.join('  ·  ') || role)), bodyX, y + 9);
    if (e.nick && tags.length) { font('times', 'italic', 10); doc.text(ascii('  ·  ' + tags.join('  ·  ')), bodyX + doc.getTextWidth(ascii(role)), y + 9); }
    // stats
    const keys = ['M', 'C', 'A', 'W', 'H', 'CR'], sw = 10.5, sx = PW - M - 2 - keys.length * sw, sy = y;
    keys.forEach((k, i) => {
      const x = sx + i * sw; doc.setLineWidth(0.3); doc.rect(x, sy, sw, 9.5); doc.line(x, sy + 3.8, x + sw, sy + 3.8);
      font('helvetica', 'bold', 6.5); doc.text(k, x + sw / 2, sy + 2.9, { align: 'center' });
      font('courier', 'bold', 11); doc.text(String(d.stats[k]), x + sw / 2, sy + 8.4, { align: 'center' });
    });
    y += 14;
    doc.setLineWidth(0.15); doc.line(bodyX, y - 1.5, PW - M - 2, y - 1.5);
    fields.forEach(([k, v]) => {
      font('helvetica', 'bold', 6.3); spaced(k.toUpperCase(), bodyX, y + 2.6, { charSpace: 0.3 });
      font('courier', 'normal', 8.6); const L = doc.splitTextToSize(ascii(v), valW); doc.text(L, bodyX + labW, y + 2.8);
      y += L.length * 3.7 + 1.2;
    });
    y = Math.max(y, py + photoH + 2) + 2;
    doc.setLineWidth(0.4); doc.rect(M, top, W, y - top); y += 4;
  });

  /* ---------- armoury annex ---------- */
  const rows = [];
  [...usedWeapons].forEach(w => { const { n, p } = weaponProfileFor(w); if (!p) return;
    if (p.kind) rows.push([n, 'Ranged', `${p.short} / ${p.long}`, p.leth, p.special]);
    if (p.melee) rows.push([n, 'Melee', `${p.melee.mod}, reach ${p.melee.reach}`, p.melee.leth, p.melee.special]);
    if (p.light) rows.push([n, 'Light', `${p.light.range}, ${p.light.shape}`, '-', p.light.rule]);
  });
  const seen = new Set(); const uniq = rows.filter(r => { const k = r.join('|'); if (seen.has(k)) return false; seen.add(k); return true; }).sort((a, b) => a[0].localeCompare(b[0]));
  if (uniq.length) {
    need(24); y += 1;
    font('times', 'bold', 12.5); spaced('II.  ARMOURY ANNEX  (p.396-397)', M, y + 4, { charSpace: 0.8 }); y += 6; doc.setLineWidth(0.3); doc.line(M, y, M + 60, y); y += 4;
    const cols = [40, 16, 42, 17, W - 115];
    const row = (r, head) => {
      font(head ? 'helvetica' : 'courier', head ? 'bold' : 'normal', head ? 6.8 : 8.4);
      const L = r.map((c, i) => doc.splitTextToSize(ascii(head ? c.toUpperCase() : c), cols[i] - 3)); const h = Math.max(...L.map(l => l.length)) * 3.6 + 2.2; need(h);
      if (head) { B(); doc.rect(M, y, W, h, 'F'); W1(); } else B();
      let x = M; L.forEach((l, i) => { doc.text(l, x + 1.5, y + 3.3); x += cols[i]; });
      B(); doc.setLineWidth(0.2); doc.rect(M, y, W, h); x = M; cols.slice(0, -1).forEach(c => { x += c; doc.line(x, y, x, y + h); });
      y += h;
    };
    row(['Weapon', 'Type', 'Range / Mod', 'Lethality', 'Special'], true);
    uniq.forEach(r => row(r));
    y += 2;
  }
  const unk = [...usedWeapons].filter(w => !weaponProfileFor(w).p);
  if (unk.length) { need(6); font('times', 'italic', 8.5); doc.text(doc.splitTextToSize(ascii(`No Armoury profile in the rulebook for: ${unk.join(', ')}.`), W), M, y + 3); y += 6; }

  /* ---------- registrar's notes ---------- */
  const Wn = validate();
  y += 3;
  const noteLines = Wn.length ? Wn.map(w => '- ' + w.t) : ['No irregularities noted.'];
  font('courier', 'normal', 8.6);
  const nh = noteLines.reduce((n, t) => n + doc.splitTextToSize(ascii(t), W - 6).length * 3.7 + 0.8, 0) + 10;
  need(nh + 30);
  doc.setLineWidth(0.4); doc.rect(M, y, W, nh); doc.setLineWidth(0.15); doc.rect(M + 1, y + 1, W - 2, nh - 2);
  font('helvetica', 'bold', 7); spaced(Wn.length ? "REGISTRAR'S NOTES  -  IRREGULARITIES" : "REGISTRAR'S NOTES", M + 3, y + 5, { charSpace: 0.5 });
  let ny = y + 8; font('courier', 'normal', 8.6);
  noteLines.forEach(t => { const L = doc.splitTextToSize(ascii(t), W - 6); doc.text(L, M + 3, ny + 2.6); ny += L.length * 3.7 + 0.8; });
  y += nh + 12;
  // signatures
  const sw2 = (W - 10) / 2;
  T.sign.forEach((s, i) => { const x = M + i * (sw2 + 10); doc.setLineWidth(0.3); doc.line(x, y, x + sw2, y); font('times', 'italic', 9); doc.text(ascii(s), x, y + 4); font('helvetica', 'bold', 5.8); spaced('SIGNATURE', x + sw2, y + 4, { align: 'right', charSpace: 0.4 }); });
  y += 8;

  /* ---------- footer ---------- */
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i); B();
    doc.setLineWidth(0.2); doc.line(M, PH - 17, PW - M, PH - 17);
    font('times', 'italic', 8); doc.text(ascii(T.foot), M, PH - 13.3);
    font('courier', 'normal', 8); doc.text(`FOLIO ${i} OF ${pages}`, PW - M, PH - 13.3, { align: 'right' });
    font('helvetica', 'normal', 5.5); doc.text('Unofficial Cosmic Horror Assembly Builder. Rules by name and page only.', M, PH - 10.6);
  }
  const fn = (state.name || 'assembly').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'assembly';
  doc.save(fn + '.pdf');
  toast('PDF downloaded.');
}

document.addEventListener('DOMContentLoaded', setup);
})();
