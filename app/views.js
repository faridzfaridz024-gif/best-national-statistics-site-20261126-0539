// Views for Nusantara Data. Each view returns HTML; charts are drawn on <canvas>
// with plain Canvas 2D after the view is in the document (drawCharts()).

import { INDICATORS, GROWTH, INFLATION, SECTORS, PROVINCES, REGIONS, RELEASES, density, fmtPop } from './data.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function nav(active) {
  const links = [
    ['#/', 'Overview', 'home'],
    ['#/population', 'Population', 'population'],
    ['#/economy', 'Economy', 'economy'],
    ['#/provinces', 'Provinces', 'provinces'],
    ['#/about', 'About the data', 'about'],
  ];
  return `<nav class="nav">${links.map(([href, label, key]) =>
    `<a href="${href}" class="${active === key ? 'active' : ''}">${label}</a>`).join('')}</nav>`;
}

function indicatorCards() {
  return `<section class="cards">${INDICATORS.map(i => `
    <article class="card">
      <div class="card-label">${esc(i.label)}</div>
      <div class="card-value">${esc(i.value)}</div>
      <div class="card-note">${esc(i.note)} · ${esc(i.change)}</div>
    </article>`).join('')}</section>`;
}

function barChart(id, title, rows, fmt) {
  const max = Math.max(...rows.map(r => r.v));
  return `<section class="panel"><h2>${esc(title)}</h2>
    <div class="bars">${rows.map(r => `
      <div class="bar-row"><span class="bar-label">${esc(r.name)}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${(r.v / max * 100).toFixed(1)}%"></span></span>
      <span class="bar-value">${fmt(r.v)}</span></div>`).join('')}</div></section>`;
}

function lineChart(id, title, note) {
  return `<section class="panel"><h2>${esc(title)}</h2>
    <p class="panel-note">${esc(note)}</p>
    <canvas id="${id}" class="chart" width="880" height="300"></canvas></section>`;
}

export function homeView() {
  const byRegion = REGIONS.map(r => ({
    name: r,
    v: PROVINCES.filter(p => p.region === r).reduce((s, p) => s + p.pop, 0),
  })).sort((a, b) => b.v - a.v);
  return `${nav('home')}
  <h1>Indonesia in numbers</h1>
  <p class="lede">The official figures for the world's fourth most populous country — population,
  economy, work and welfare, from Badan Pusat Statistik (BPS) and the World Bank. All figures 2024.</p>
  ${indicatorCards()}
  <div class="grid2">
    ${lineChart('growthChart', 'GDP growth, 2015–2024 (% year on year)', 'Real GDP growth (BPS). The 2020 contraction is the pandemic year; growth has held above 5% since 2022.')}
    ${barChart('region', 'Population by island group, 2024 (millions)', byRegion, v => v.toFixed(1))}
  </div>
  <section class="panel"><h2>Latest releases</h2>
    <ul class="releases">${RELEASES.map(r => `
      <li><span class="rel-date">${esc(r.date)}</span><strong>${esc(r.title)}</strong><span>${esc(r.detail)}</span></li>`).join('')}</ul>
  </section>`;
}

export function populationView() {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10)
    .map(p => ({ name: p.name, v: p.pop }));
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  const densest = [...PROVINCES].sort((a, b) => density(b) - density(a)).slice(0, 5);
  return `${nav('population')}
  <h1>Population</h1>
  <p class="lede">281.6 million people (BPS, mid-2024) live in 38 provinces. Java holds about 56% of
  them on 7% of the land — the densest island in the country.</p>
  ${barChart('topProv', 'Largest provinces by population, 2024 (millions)', top, v => v.toFixed(1))}
  <section class="panel"><h2>All provinces</h2>
    <p class="panel-note">Type to filter. Click a column header to sort. Population in millions, 2024 (BPS estimates); area in km²; density in people per km².</p>
    <div class="toolbar">
      <input id="provSearch" type="search" placeholder="Search a province…" aria-label="Search provinces">
      <select id="regionFilter" aria-label="Filter by island group">
        <option value="">All island groups</option>
        ${REGIONS.map(r => `<option value="${r}">${r}</option>`).join('')}
      </select>
    </div>
    <table id="provTable"><thead><tr>
      <th data-sort="name">Province</th><th data-sort="pop">Population</th>
      <th data-sort="area">Area (km²)</th><th data-sort="density">Density</th>
      <th data-sort="capital">Capital</th><th data-sort="region">Island group</th>
    </tr></thead><tbody></tbody></table>
    <p class="panel-note" id="provCount"></p>
  </section>
  <section class="panel"><h2>Densest provinces</h2>
    <ol class="rank">${densest.map(p => `<li><strong>${esc(p.name)}</strong> — ${density(p).toLocaleString('en-US')} people/km² (pop. ${fmtPop(p.pop)}, area ${p.area.toLocaleString('en-US')} km²)</li>`).join('')}</ol>
    <p class="panel-note">Total of the 38 provinces in this table: ${total.toFixed(1)} million, matching the BPS national figure of 281.6 million.</p>
  </section>`;
}

export function economyView() {
  return `${nav('economy')}
  <h1>Economy</h1>
  <p class="lede">Nominal GDP $1,396 billion in 2024 (World Bank), growing 5.03% in real terms (BPS).
  Manufacturing is the largest sector; inflation ended the year at 1.57%.</p>
  ${indicatorCards()}
  <div class="grid2">
    ${lineChart('inflChart', 'Inflation, December year on year, 2015–2024 (%)', 'Consumer prices (BPS). The 2022 spike followed the fuel-price adjustment; 2024 closed at 1.57%.')}
    ${barChart('sectors', 'GDP by sector, 2024 (% of GDP)', SECTORS, v => v.toFixed(1) + '%')}
  </div>
  ${lineChart('growthChart2', 'GDP growth, 2015–2024 (% year on year)', 'Real GDP growth (BPS).')}
  <section class="panel"><h2>Trade and work</h2>
    <ul class="facts">
      <li><strong>Exports, July 2024:</strong> $20.6 billion; the monthly trade surplus was $0.47 billion (BPS).</li>
      <li><strong>Labour force:</strong> 152.1 million people in August 2024; 7.47 million were openly unemployed (4.91%).</li>
      <li><strong>Working-age population:</strong> 215.4 million; the labour-force participation rate was about 70.6%.</li>
      <li><strong>Poverty:</strong> 9.03% in March 2024 (25.22 million people), down from 9.36% a year earlier.</li>
    </ul>
  </section>`;
}

export function provincesView() {
  const options = [...PROVINCES].sort((a, b) => a.name.localeCompare(b.name))
    .map(p => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
  return `${nav('provinces')}
  <h1>Province explorer</h1>
  <p class="lede">Pick a province to see its people, land and density — all 38 provinces, 2024 (BPS estimates).</p>
  <section class="panel"><label class="picker-label" for="provPick">Province</label>
    <select id="provPick">${options}</select>
    <div id="provDetail"></div>
  </section>
  <section class="panel"><h2>Island groups at a glance</h2>
    <table><thead><tr><th>Island group</th><th>Provinces</th><th>Population</th><th>Share</th></tr></thead>
    <tbody>${REGIONS.map(r => {
      const ps = PROVINCES.filter(p => p.region === r);
      const pop = ps.reduce((s, p) => s + p.pop, 0);
      return `<tr><td>${r}</td><td>${ps.length}</td><td>${pop.toFixed(1)}M</td><td>${(pop / 281.6 * 100).toFixed(1)}%</td></tr>`;
    }).join('')}</tbody></table>
  </section>`;
}

export function aboutView() {
  return `${nav('about')}
  <h1>About the data</h1>
  <p class="lede">Nusantara Data is an independent presentation of Indonesia's official statistics.
  It is not affiliated with Badan Pusat Statistik or the World Bank.</p>
  <section class="panel"><h2>Sources</h2>
    <ul class="facts">
      <li><strong>Badan Pusat Statistik (BPS)</strong> — population, GDP growth, inflation, unemployment, poverty, labour force, trade. Figures as published in BPS releases and statistical tables, 2024.</li>
      <li><strong>World Bank, World Development Indicators</strong> — GDP in current US dollars ($1,396.3 billion) and GDP per capita ($4,958), 2024.</li>
      <li><strong>United Nations, World Population Prospects 2024</strong> — cross-check on the population total (283.5 million, medium variant); the site uses the BPS figure of 281.6 million.</li>
    </ul>
  </section>
  <section class="panel"><h2>Notes and methods</h2>
    <ul class="facts">
      <li>Province populations are BPS 2024 estimates in millions; areas are the official provincial areas in km². Density is population divided by area.</li>
      <li>GDP growth is real (constant-price) growth, year on year. Inflation is the December year-on-year change in the consumer price index.</li>
      <li>Unemployment is the open unemployment rate (TPT) from the National Labour Force Survey (Sakernas). Poverty is the BPS poverty line headcount.</li>
      <li>Figures are rounded for display; totals may differ by 0.1 from the sum of rounded parts.</li>
      <li>This site runs entirely offline: no network requests, no tracking, no cookies. All charts are drawn in the browser from the data file.</li>
    </ul>
  </section>`;
}

// ---- charts and table behaviour, run after a view is rendered ----

function drawLine(canvas, series, opts) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height, padL = 46, padR = 16, padT = 18, padB = 30;
  const vals = series.map(s => s.v);
  let min = Math.min(0, ...vals), max = Math.max(...vals);
  const span = (max - min) || 1;
  min -= span * 0.08; max += span * 0.08;
  const X = i => padL + (i * (W - padL - padR)) / (series.length - 1);
  const Y = v => padT + (1 - (v - min) / (max - min)) * (H - padT - padB);
  ctx.clearRect(0, 0, W, H);
  ctx.strokeStyle = '#e2ddd2'; ctx.lineWidth = 1;
  ctx.fillStyle = '#6b655a'; ctx.font = '12px sans-serif'; ctx.textAlign = 'right';
  for (let g = 0; g <= 4; g++) {
    const v = min + (span * 1.16 * g) / 4;
    ctx.beginPath(); ctx.moveTo(padL, Y(v)); ctx.lineTo(W - padR, Y(v)); ctx.stroke();
    ctx.fillText(v.toFixed(1), padL - 8, Y(v) + 4);
  }
  if (opts.zero !== false && min < 0 && max > 0) {
    ctx.strokeStyle = '#b9b2a2'; ctx.beginPath(); ctx.moveTo(padL, Y(0)); ctx.lineTo(W - padR, Y(0)); ctx.stroke();
  }
  ctx.strokeStyle = '#8a1f1f'; ctx.lineWidth = 2.5; ctx.beginPath();
  series.forEach((s, i) => { i === 0 ? ctx.moveTo(X(i), Y(s.v)) : ctx.lineTo(X(i), Y(s.v)); });
  ctx.stroke();
  ctx.fillStyle = '#8a1f1f';
  series.forEach((s, i) => { ctx.beginPath(); ctx.arc(X(i), Y(s.v), 3.5, 0, Math.PI * 2); ctx.fill(); });
  ctx.fillStyle = '#333'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
  series.forEach((s, i) => { if (i % 2 === 0) ctx.fillText(String(s.year), X(i), H - 10); });
}

function renderProvTable(sortKey, dir, query, region) {
  const body = document.querySelector('#provTable tbody');
  const count = document.querySelector('#provCount');
  if (!body) return;
  let rows = PROVINCES.filter(p =>
    (!query || p.name.toLowerCase().includes(query)) &&
    (!region || p.region === region));
  const val = p => sortKey === 'density' ? density(p) : p[sortKey];
  rows = [...rows].sort((a, b) => {
    const va = val(a), vb = val(b);
    const cmp = typeof va === 'string' ? va.localeCompare(vb) : va - vb;
    return cmp * dir;
  });
  body.innerHTML = rows.map(p => `<tr><td>${esc(p.name)}</td><td>${fmtPop(p.pop)}</td>
    <td>${p.area.toLocaleString('en-US')}</td><td>${density(p).toLocaleString('en-US')}</td>
    <td>${esc(p.capital)}</td><td>${esc(p.region)}</td></tr>`).join('') ||
    `<tr><td colspan="6">No province matches that filter.</td></tr>`;
  if (count) count.textContent = `${rows.length} of 38 provinces shown.`;
}

function renderProvDetail(name) {
  const el = document.querySelector('#provDetail');
  if (!el) return;
  const p = PROVINCES.find(x => x.name === name) || PROVINCES[0];
  const share = (p.pop / 281.6 * 100).toFixed(2);
  const rank = [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex(x => x.name === p.name) + 1;
  el.innerHTML = `<div class="detail">
    <h3>${esc(p.name)}</h3>
    <dl>
      <div><dt>Capital</dt><dd>${esc(p.capital)}</dd></div>
      <div><dt>Island group</dt><dd>${esc(p.region)}</dd></div>
      <div><dt>Population (2024)</dt><dd>${fmtPop(p.pop)} — rank ${rank} of 38, ${share}% of Indonesia</dd></div>
      <div><dt>Area</dt><dd>${p.area.toLocaleString('en-US')} km²</dd></div>
      <div><dt>Density</dt><dd>${density(p).toLocaleString('en-US')} people/km²</dd></div>
    </dl></div>`;
}

export function drawCharts(route) {
  if (route === '#/' || route === '') {
    const g = document.querySelector('#growthChart');
    if (g) drawLine(g, GROWTH, {});
  }
  if (route === '#/economy') {
    const inf = document.querySelector('#inflChart');
    if (inf) drawLine(inf, INFLATION, {});
    const g2 = document.querySelector('#growthChart2');
    if (g2) drawLine(g2, GROWTH, {});
  }
  if (route === '#/population') {
    let sortKey = 'pop', dir = -1;
    const apply = () => {
      const q = (document.querySelector('#provSearch')?.value || '').toLowerCase();
      const r = document.querySelector('#regionFilter')?.value || '';
      renderProvTable(sortKey, dir, q, r);
    };
    document.querySelector('#provSearch')?.addEventListener('input', apply);
    document.querySelector('#regionFilter')?.addEventListener('change', apply);
    document.querySelectorAll('#provTable th[data-sort]').forEach(th => {
      th.addEventListener('click', () => {
        const k = th.dataset.sort;
        if (sortKey === k) dir = -dir; else { sortKey = k; dir = k === 'name' || k === 'capital' || k === 'region' ? 1 : -1; }
        apply();
      });
    });
    apply();
  }
  if (route === '#/provinces') {
    const pick = document.querySelector('#provPick');
    if (pick) {
      pick.value = 'West Java';
      renderProvDetail('West Java');
      pick.addEventListener('change', () => renderProvDetail(pick.value));
    }
  }
}
