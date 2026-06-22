// ============ FLAW CALCULATION ============
function toInches(h) {
  const [f, i] = h.split('-').map(Number);
  return f * 12 + i;
}
function inchesToFtIn(v) {
  const t = Math.round(v);
  return Math.floor(t / 12) + "'" + (t % 12) + '"';
}
function ageMultiplier(a) {
  if (a < 19) return 1.19;
  if (a < 20) return 1.14;
  if (a < 21) return 1.09;
  if (a < 22) return 1.03;
  if (a < 23) return 0.97;
  if (a < 24) return 0.88;
  return 0.67;
}

function computeFlaw(p) {
  if (p.bpm === null || p.bpm === undefined) {
    return { raw: null, adj: null, stocks: null, phys: null, wsDisplay: null, mult: ageMultiplier(p.age) };
  }
  const heightIn = toInches(p.height);
  const wsIn = p.wsIn || heightIn;
  const phys = (wsIn - heightIn) / 10;
  const stocks = (p.spg || 0) + (p.bpg || 0);
  const rapm = (p.rapm !== null && p.rapm !== undefined) ? p.rapm : 5.0;
  const raw =
    p.bpm * 0.23 +
    rapm * 0.16 +
    stocks * 0.13 +
    p.dreb * 0.04 +
    p.oreb * 0.04 +
    p.ast * 0.04 +
    p.efg * 0.06 +
    p.ppg * 0.03 +
    p.ftr * 0.07 +
    p.tpr * 0.11 +
    p.ctov * (-0.10) +
    phys;
  const mult = ageMultiplier(p.age);
  const adj = raw * mult;
  return {
    raw: parseFloat(raw.toFixed(2)),
    adj: parseFloat(adj.toFixed(2)),
    stocks,
    phys,
    wsDisplay: inchesToFtIn(wsIn),
    mult,
    rapmUsed: rapm,
    rapmIsDefault: (p.rapm === null || p.rapm === undefined)
  };
}

// Enrich all players with computed FLAW data once
PLAYERS.forEach(p => {
  const c = computeFlaw(p);
  p._raw = c.raw;
  p._adj = c.adj;
  p._stocks = c.stocks;
  p._phys = c.phys;
  p._wsDisplay = c.wsDisplay || (p.height ? '—' : '—');
  p._mult = c.mult;
  p._rapmUsed = c.rapmUsed;
  p._rapmIsDefault = c.rapmIsDefault;
});

function tierInfo(tierId) {
  return TIERS.find(t => t.id === tierId);
}

function flawClass(v) {
  if (v === null) return '';
  if (v >= 13) return 'flaw-high';
  if (v >= 10) return 'flaw-mid';
  return 'flaw-low';
}

function initials(name) {
  return name.split(' ').filter(w => !/jr\.|sr\.|ii|iii/i.test(w)).map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

// ============ NAVIGATION ============
function showPage(page) {
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-tab').forEach(el => el.classList.toggle('active', el.dataset.page === page));
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (page === 'rankings') renderRankings();
  if (page === 'bigboard') { renderWriteups(); renderCards(); }
}

// ============ FLAW RANKINGS PAGE ============
let rankSortKey = 'adj';
let rankSortDir = -1;
let rankStatKey = null;

function setRankSort(key) {
  rankStatKey = null;
  document.getElementById('rankStatSort').value = '';
  rankSortKey = key;
  rankSortDir = -1;
  document.getElementById('rankBtnAdj').classList.toggle('active', key === 'adj');
  document.getElementById('rankBtnRaw').classList.toggle('active', key === 'raw');
  document.getElementById('th-adj').classList.toggle('active-sort', key === 'adj');
  document.getElementById('th-raw').classList.toggle('active-sort', key === 'raw');
  renderRankings();
}

function rankStatSortChange() {
  const v = document.getElementById('rankStatSort').value;
  if (!v) return;
  rankStatKey = v;
  rankSortKey = null;
  document.getElementById('rankBtnAdj').classList.remove('active');
  document.getElementById('rankBtnRaw').classList.remove('active');
  document.getElementById('th-adj').classList.remove('active-sort');
  document.getElementById('th-raw').classList.remove('active-sort');
  renderRankings();
}

function thRankSort(key) {
  if (rankSortKey === key) rankSortDir *= -1;
  else { rankSortKey = key; rankSortDir = -1; }
  rankStatKey = null;
  document.getElementById('rankStatSort').value = '';
  document.getElementById('th-adj').classList.toggle('active-sort', key === 'adj');
  document.getElementById('th-raw').classList.toggle('active-sort', key === 'raw');
  renderRankings();
}

const statAccessors = {
  bpm: p => p.bpm, rapm: p => p._rapmUsed, stocks: p => p._stocks,
  ppg: p => p.ppg, efg: p => p.efg, dreb: p => p.dreb, oreb: p => p.oreb,
  ast: p => p.ast, ftr: p => p.ftr, tpr: p => p.tpr, ctov: p => p.ctov, age: p => p.age
};

function getRankVal(p, key) {
  if (key === 'adj') return p._adj;
  if (key === 'raw') return p._raw;
  if (key === 'name') return p.name;
  if (key === 'age') return p.age;
  if (key in statAccessors) return statAccessors[key](p);
  return 0;
}

function renderRankings() {
  const q = document.getElementById('rankSearch').value.toLowerCase();
  let data = PLAYERS.filter(p => p.name.toLowerCase().includes(q) && p._adj !== null);
  const sk = rankStatKey || rankSortKey;
  if (sk) {
    const lowerIsBetter = (sk === 'ctov');
    data.sort((a, b) => {
      let av = getRankVal(a, sk), bv = getRankVal(b, sk);
      if (typeof av === 'string') return av.localeCompare(bv) * (rankSortDir === -1 ? 1 : -1);
      const diff = lowerIsBetter ? (av - bv) : (bv - av);
      return rankSortDir === -1 ? diff : -diff;
    });
  }
  document.getElementById('rankingsBody').innerHTML = data.map((p, i) => `
    <tr onclick="openPlayerModal('${encodeURIComponent(p.name)}')">
      <td class="rank-cell">${i + 1}</td>
      <td class="name-cell">${p.name}<span class="pos-pill">${p.pos}</span></td>
      <td>${p.age}</td>
      <td class="flaw-score ${flawClass(p._raw)}">${p._raw.toFixed(2)}</td>
      <td class="flaw-score ${flawClass(p._adj)}">${p._adj.toFixed(2)}</td>
      <td>${p.bpm.toFixed(1)}</td>
      <td>${p._rapmUsed.toFixed(1)}${p._rapmIsDefault ? '*' : ''}</td>
      <td>${p._stocks.toFixed(1)}</td>
      <td>${p.efg.toFixed(1)}%</td>
      <td>${p.ppg.toFixed(1)}</td>
      <td>${p.ast.toFixed(1)}%</td>
    </tr>`).join('');
}

// ============ BIG BOARD — WRITEUPS VIEW ============
function setBoardView(view) {
  document.querySelectorAll('.subnav-btn').forEach(el => el.classList.toggle('active', el.dataset.view === view));
  document.getElementById('boardWriteups').style.display = view === 'writeups' ? 'block' : 'none';
  document.getElementById('boardCards').style.display = view === 'cards' ? 'block' : 'none';
}

function moveArrow(move) {
  if (!move) return '';
  const dir = move.startsWith('up') ? 'up' : 'down';
  const num = move.replace('up', '').replace('down', '');
  const cls = dir === 'up' ? 'move-up' : 'move-down';
  const arrow = dir === 'up' ? '&#8593;' : '&#8595;';
  return ` <span class="${cls}">${arrow}${num}</span>`;
}

function renderWriteups() {
  const sorted = [...PLAYERS].sort((a, b) => a.rank - b.rank);
  let html = '';
  TIERS.forEach(tier => {
    const tierPlayers = sorted.filter(p => p.tier === tier.id);
    if (tierPlayers.length === 0) return;
    html += `<div class="tier-group">
      <div class="tier-label" style="background:var(--tier-${tier.id}-bg);color:var(--tier-${tier.id})">${tier.name}</div>`;
    tierPlayers.forEach(p => {
      const consensusText = p.consensus ? `Consensus: #${p.consensus}${moveArrow(p.move)}` : 'Consensus: N/A';
      const flawText = p._adj !== null
        ? `FLAW: Age-Adj ${p._adj.toFixed(2)} | Raw ${p._raw.toFixed(2)}`
        : 'No FLAW Score';
      html += `<div class="writeup-card">
        <div class="writeup-head">
          <div class="writeup-name">${p.rank}. ${p.name} — ${p.school}, ${p.pos}</div>
        </div>
        <div class="writeup-meta">${flawText} | ${consensusText} | Age: ${p.age} ${p._wsDisplay && p._wsDisplay !== '—' ? '| Wingspan: ' + p._wsDisplay : ''}</div>
        <div class="writeup-body">${p.writeup.split('\n\n').map(para => `<p>${para}</p>`).join('')}</div>
      </div>`;
    });
    html += `</div>`;
  });
  document.getElementById('boardWriteups').innerHTML = html;
}

// ============ BIG BOARD — CARD VIEW ============
function populateTierFilter() {
  const sel = document.getElementById('cardTierFilter');
  if (sel.options.length > 1) return;
  TIERS.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = t.name;
    sel.appendChild(opt);
  });
}

function renderCards() {
  populateTierFilter();
  const q = document.getElementById('cardSearch').value.toLowerCase();
  const tierFilter = document.getElementById('cardTierFilter').value;
  let data = [...PLAYERS].sort((a, b) => a.rank - b.rank);
  data = data.filter(p => p.name.toLowerCase().includes(q));
  if (tierFilter) data = data.filter(p => p.tier === parseInt(tierFilter));

  document.getElementById('boardGrid').innerHTML = data.map(p => {
    const tier = tierInfo(p.tier);
    return `<div class="player-card" style="--tier-color:var(--tier-${p.tier})" onclick="openPlayerModal('${encodeURIComponent(p.name)}')">
      <div class="card-top">
        <div class="card-avatar">${initials(p.name)}</div>
        <div>
          <div class="card-rank">#${p.rank}</div>
          <div class="card-name">${p.name}</div>
          <div class="card-sub">${p.pos} · ${p.height} · ${p.school}</div>
        </div>
      </div>
      <div class="card-bottom">
        <span class="card-tier-tag" style="color:var(--tier-${p.tier})">Tier ${p.tier}</span>
        <span>${p._adj !== null ? p._adj.toFixed(2) + ' FLAW' : 'N/A'}</span>
      </div>
    </div>`;
  }).join('');
}

// ============ PLAYER MODAL ============
function openPlayerModal(encodedName) {
  const name = decodeURIComponent(encodedName);
  const p = PLAYERS.find(pl => pl.name === name);
  if (!p) return;
  const tier = tierInfo(p.tier);

  const flawSection = p._adj !== null
    ? `<div class="modal-flaw-row">
        <div class="modal-flaw-box">
          <div class="lbl">Age-Adj FLAW</div>
          <div class="val">${p._adj.toFixed(2)}</div>
          <div class="rk">Rank #${rankAmong(p, 'adj')} of ${flawCount()}</div>
        </div>
        <div class="modal-flaw-box">
          <div class="lbl">Raw FLAW</div>
          <div class="val">${p._raw.toFixed(2)}</div>
          <div class="rk">Rank #${rankAmong(p, 'raw')} of ${flawCount()}</div>
        </div>
      </div>`
    : `<div class="modal-flaw-row">
        <div class="modal-flaw-box">
          <div class="lbl">Age-Adj FLAW</div>
          <div class="val">N/A</div>
        </div>
        <div class="modal-flaw-box">
          <div class="lbl">Raw FLAW</div>
          <div class="val">N/A</div>
        </div>
      </div>`;

  const statsHtml = p._raw !== null ? `
    <div class="modal-section">
      <div class="modal-section-title">Stats</div>
      <div class="modal-grid">
        <div class="modal-stat-box"><div class="modal-stat-label">BPM</div><div class="modal-stat-value">${p.bpm}</div></div>
        <div class="modal-stat-box"><div class="modal-stat-label">RAPM</div><div class="modal-stat-value">${p._rapmIsDefault ? 'N/A' : p.rapm}</div></div>
        <div class="modal-stat-box"><div class="modal-stat-label">Stocks</div><div class="modal-stat-value">${p._stocks.toFixed(1)}</div></div>
        <div class="modal-stat-box"><div class="modal-stat-label">eFG%</div><div class="modal-stat-value">${p.efg}%</div></div>
        <div class="modal-stat-box"><div class="modal-stat-label">PPG</div><div class="modal-stat-value">${p.ppg}</div></div>
        <div class="modal-stat-box"><div class="modal-stat-label">AST%</div><div class="modal-stat-value">${p.ast}%</div></div>
        <div class="modal-stat-box"><div class="modal-stat-label">FT Rate</div><div class="modal-stat-value">${p.ftr}</div></div>
        <div class="modal-stat-box"><div class="modal-stat-label">3P Rate</div><div class="modal-stat-value">${p.tpr}</div></div>
        <div class="modal-stat-box"><div class="modal-stat-label">C:TOV</div><div class="modal-stat-value">${p.ctov}</div></div>
        <div class="modal-stat-box"><div class="modal-stat-label">OREB%</div><div class="modal-stat-value">${p.oreb}%</div></div>
        <div class="modal-stat-box"><div class="modal-stat-label">DREB%</div><div class="modal-stat-value">${p.dreb}%</div></div>
        <div class="modal-stat-box"><div class="modal-stat-label">Wingspan</div><div class="modal-stat-value">${p._wsDisplay}</div></div>
      </div>
    </div>` : `<div class="modal-section"><div class="modal-section-title">Stats</div><p style="color:var(--text-tertiary);font-size:14px">Limited data available — international or limited-sample prospect.</p></div>`;

  document.getElementById('modalBox').innerHTML = `
    <div class="modal-close" onclick="closeModal()">&#x2715;</div>
    <div class="modal-head">
      <div class="modal-avatar">${initials(p.name)}</div>
      <div>
        <div class="modal-name">${p.name}</div>
        <div class="modal-tagline">${p.pos} · ${p.height} · Age ${p.age} · ${p.school}${p.country !== 'USA' ? ' (' + p.country + ')' : ''}</div>
        <div class="modal-tier-badge" style="background:var(--tier-${p.tier}-bg);color:var(--tier-${p.tier})">${tier.name}</div>
      </div>
    </div>
    ${flawSection}
    ${statsHtml}
    <div class="modal-section">
      <div class="modal-section-title">Big Board</div>
      <div class="modal-grid" style="grid-template-columns: repeat(2,1fr)">
        <div class="modal-stat-box"><div class="modal-stat-label">ZeroJadyn Rank</div><div class="modal-stat-value">#${p.rank}</div></div>
        <div class="modal-stat-box"><div class="modal-stat-label">Consensus Rank</div><div class="modal-stat-value">${p.consensus ? '#' + p.consensus : 'N/A'}</div></div>
      </div>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('active');
}

function flawCount() {
  return PLAYERS.filter(p => p._adj !== null).length;
}

function rankAmong(player, key) {
  const valid = PLAYERS.filter(p => p._adj !== null);
  const sorted = [...valid].sort((a, b) => (key === 'adj' ? b._adj - a._adj : b._raw - a._raw));
  return sorted.findIndex(p => p.name === player.name) + 1;
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ============ INIT ============
renderRankings();
renderWriteups();
renderCards();
