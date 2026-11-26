// NusaStat views: one function per page, each returning an HTML string.
// Every figure comes from data.js (BPS / UN, as published). The provinces
// page is interactive: search, island chips, sortable columns, row detail.

import {
  AGE_STRUCTURE,
  COUNTRY,
  DEMOGRAPHY,
  ECONOMY_NOTES,
  GDP_GROWTH,
  GDP_PER_CAPITA,
  GDP_SECTORS,
  HDI_COMPONENTS,
  HDI_SERIES,
  HEADLINE,
  INFLATION_SERIES,
  ISLAND_GROUPS,
  LABOUR,
  LIFE_EXPECTANCY,
  METHODS,
  POPULATION_SERIES,
  POVERTY,
  POVERTY_SERIES,
  PRICES_NOTES,
  PROVINCES,
  RELEASES,
  SOURCES,
  UNEMPLOYMENT_SERIES,
} from './data.js';
import { columnChart, esc, fmtCompact, fmtInt, lineChart, shareBars } from './charts.js';

const pct1 = (v) => `${v.toFixed(1)}%`;
const pct2 = (v) => `${v.toFixed(2)}%`;

function srcLine(text) {
  return `<p class="src-note">Source: ${esc(text)}</p>`;
}

function statCards() {
  return `<div class="stat-grid">${HEADLINE.map(
    (h) => `<a class="stat-card" href="${h.page}"><span class="label">${esc(h.label)}</span>`
      + `<span class="value num">${esc(h.display)}</span>`
      + `<span class="unit">${esc(h.unit)} · ${esc(String(h.year))}</span>`
      + `<span class="note">${esc(h.note)}</span></a>`,
  ).join('')}</div>`;
}

function releaseList() {
  return `<ul class="release-list">${RELEASES.map(
    (r) => `<li><span class="date">${esc(r.date)}</span><a href="${r.page}">${esc(r.title)}</a> <span class="fine">— ${esc(r.publisher)}</span></li>`,
  ).join('')}</ul>`;
}

export function viewHome() {
  return `
  <section class="hero">
    <p class="kicker">National statistics · ${esc(COUNTRY.name)}</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">One small, fast site for the figures people actually look up: how many
    people live here, how the economy is doing, what things cost, who works,
    who is poor — and how every one of the ${COUNTRY.provinces} provinces compares.</p>
    <ul class="fact-strip">
      <li>Capital: <b>${esc(COUNTRY.capital)}</b></li>
      <li>Provinces: <b>${COUNTRY.provinces}</b></li>
      <li>Regencies &amp; cities: <b>${COUNTRY.regenciesCities}</b></li>
      <li>Islands: <b>${esc(COUNTRY.islands)}</b></li>
      <li>Land area: <b class="num">${fmtInt(COUNTRY.landAreaKm2)} km²</b></li>
      <li>Currency: <b>${esc(COUNTRY.currency)}</b></li>
      <li>Time zones: <b>${COUNTRY.timeZones.map(esc).join(' · ')}</b></li>
    </ul>
  </section>
  ${statCards()}
  <div class="two-col">
    <section>
      <div class="section-head"><h2>Where people live</h2><a href="#/population">Population →</a></div>
      <p>More than half the country — 55.6% — lives on Java. The other six
      island groups share the rest.</p>
      ${shareBars(ISLAND_GROUPS.map((g) => ({
        label: g.name,
        value: g.share,
        display: `${g.share.toFixed(1)}%`,
        hot: g.name === 'Java',
      })), 100)}
      ${srcLine('BPS, mid-2025 island-group populations.')}
    </section>
    <section>
      <div class="section-head"><h2>Latest releases</h2><a href="#/sources">All sources →</a></div>
      ${releaseList()}
    </section>
  </div>`;
}

export function viewPopulation() {
  return `
  <p class="kicker">Population</p>
  <h1>284.4 million people</h1>
  <p class="lede">Indonesia is the world's fourth most populous country. Growth has slowed
  to 0.79% a year, and the population is still young: the median age is 30.1.</p>
  <div class="chart"><h3>Population, 2010–2025</h3>
    ${lineChart(POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), (v) => `${v.toFixed(1)}m`)}
    ${srcLine('BPS census counts for 2010 and 2020; BPS mid-year estimates after that.')}
  </div>
  <ul class="kpi-list">
    <li><span class="kpi-value num">${DEMOGRAPHY.medianAge}</span><span class="kpi-label">Median age, years (${DEMOGRAPHY.medianAgeYear})</span></li>
    <li><span class="kpi-value num">${DEMOGRAPHY.urbanShare.toFixed(1)}%</span><span class="kpi-label">Living in towns and cities (${DEMOGRAPHY.urbanYear})</span></li>
    <li><span class="kpi-value num">${DEMOGRAPHY.density}</span><span class="kpi-label">People per km², mid-2025</span></li>
    <li><span class="kpi-value num">${DEMOGRAPHY.javaShare.toFixed(1)}%</span><span class="kpi-label">Living on Java (${DEMOGRAPHY.javaShareYear})</span></li>
    <li><span class="kpi-value num">${DEMOGRAPHY.growthRate.toFixed(2)}%</span><span class="kpi-label">Population growth (${DEMOGRAPHY.growthRateYear})</span></li>
    <li><span class="kpi-value num">${COUNTRY.regenciesCities}</span><span class="kpi-label">Regencies and cities</span></li>
  </ul>
  <h2>Age structure, 2024</h2>
  <p>Two in three Indonesians are of working age. Children are a quarter of the
  population; older people are still a small share, but growing.</p>
  ${shareBars(AGE_STRUCTURE.map((a) => ({
    label: `${a.group} — ${a.note}`,
    value: a.share,
    display: `${a.share.toFixed(1)}%`,
    hot: a.group.startsWith('15'),
  })), 100)}
  ${srcLine('UN World Population Prospects 2024.')}
  <h2>Population by island group, mid-2025</h2>
  <table class="data-table">
    <thead><tr><th>Island group</th><th class="num">Population</th><th class="num">Share</th></tr></thead>
    <tbody>${ISLAND_GROUPS.map(
      (g) => `<tr><td>${esc(g.name)}</td><td class="num">${fmtInt(g.population)}</td><td class="num">${g.share.toFixed(1)}%</td></tr>`,
    ).join('')}</tbody>
  </table>
  ${srcLine('BPS via Wikipedia “Provinces of Indonesia”, mid-2025.')}
  <p class="fine">${esc(COUNTRY.capitalNote)}</p>`;
}

export function viewEconomy() {
  return `
  <p class="kicker">Economy</p>
  <h1>An economy of Rp23,821 trillion</h1>
  <p class="lede">GDP grew 5.11% in 2025 — the fastest annual pace since 2022 — and GDP per
  person reached Rp83.7 million (US$5,083).</p>
  <ul class="kpi-list">
    <li><span class="kpi-value num">Rp23,821T</span><span class="kpi-label">Nominal GDP, 2025 (BPS)</span></li>
    <li><span class="kpi-value num">5.11%</span><span class="kpi-label">Growth, 2025, year on year</span></li>
    <li><span class="kpi-value num">Rp83.7m</span><span class="kpi-label">GDP per capita, 2025</span></li>
    <li><span class="kpi-value num">5.39%</span><span class="kpi-label">Q4 2025 growth, strongest quarter</span></li>
  </ul>
  <div class="chart"><h3>GDP growth, % per year</h3>
    ${lineChart(GDP_GROWTH.map((p) => ({ label: String(p.year), value: p.value })), pct2)}
    ${srcLine('BPS, constant 2010 prices. 2020 was the pandemic contraction.')}
  </div>
  <div class="chart"><h3>GDP per capita, million rupiah</h3>
    ${columnChart(GDP_PER_CAPITA.map((p) => ({ label: String(p.year), value: p.value })), (v) => `Rp${v.toFixed(1)}m`)}
    ${srcLine('BPS. Up from Rp78.6m in 2024.')}
  </div>
  <h2>What the economy is made of, 2025</h2>
  <table class="data-table">
    <thead><tr><th>Industry</th><th class="num">Share of GDP</th><th class="num">Growth</th></tr></thead>
    <tbody>${GDP_SECTORS.map(
      (s) => `<tr><td>${esc(s.name)}</td><td class="num">${s.share.toFixed(2)}%</td><td class="num">${s.growth === null ? '—' : `${s.growth.toFixed(2)}%`}</td></tr>`,
    ).join('')}</tbody>
  </table>
  ${srcLine('BPS, Official Statistics News No. 18/02/Th. XXIX, 5 February 2026.')}
  <h2>Reading the year</h2>
  <ul class="note-list">${ECONOMY_NOTES.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>`;
}

export function viewPrices() {
  return `
  <p class="kicker">Prices</p>
  <h1>Inflation: 2.92% in 2025</h1>
  <p class="lede">Consumer prices rose 2.92% in 2025, inside Bank Indonesia's 1.5–3.5%
  target range — after the 5.51% spike of 2022 that followed the fuel-subsidy adjustment.</p>
  <div class="chart"><h3>Consumer price inflation, % per year</h3>
    ${lineChart(INFLATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), pct2)}
    ${srcLine('BPS Consumer Price Index releases, 2020–2025.')}
  </div>
  <h2>What to know</h2>
  <ul class="note-list">${PRICES_NOTES.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
  <p>Bank Indonesia targets inflation of 2.5% ± 1 point. Food is the most sensitive
  part of the basket for low-income households: the food poverty line was
  Rp454,299 per person per month in March 2025.</p>`;
}

export function viewLabour() {
  return `
  <p class="kicker">Labour</p>
  <h1>Unemployment at its lowest since 1997</h1>
  <p class="lede">The open unemployment rate was 4.76% in February 2025 — 4.98% for men,
  4.41% for women — and 4.85% in the August 2025 survey.</p>
  <div class="chart"><h3>Open unemployment rate, % of labour force (August survey)</h3>
    ${lineChart(UNEMPLOYMENT_SERIES.map((p) => ({ label: String(p.year), value: p.value })), pct2)}
    ${srcLine('BPS National Labour Force Survey (Sakernas).')}
  </div>
  <ul class="kpi-list">
    <li><span class="kpi-value num">${LABOUR.feb2025.toFixed(2)}%</span><span class="kpi-label">Unemployment, February 2025</span></li>
    <li><span class="kpi-value num">${LABOUR.maleFeb2025.toFixed(2)}% / ${LABOUR.femaleFeb2025.toFixed(2)}%</span><span class="kpi-label">Men / women, February 2025</span></li>
    <li><span class="kpi-value num">${LABOUR.informalShare.toFixed(1)}%</span><span class="kpi-label">Working informally (${LABOUR.informalYear})</span></li>
    <li><span class="kpi-value num">${LABOUR.partTimeShare.toFixed(2)}%</span><span class="kpi-label">Working part time, Aug 2025</span></li>
    <li><span class="kpi-value num">${LABOUR.underemployedShare.toFixed(2)}%</span><span class="kpi-label">Underemployed — ${LABOUR.underemployedMillion.toFixed(1)}m people</span></li>
    <li><span class="kpi-value num">Rp${fmtInt(LABOUR.avgWageRp)}</span><span class="kpi-label">Average monthly wage, Aug 2025</span></li>
  </ul>
  <p>${esc(LABOUR.avgWageNote)} Most workers — ${LABOUR.informalShare.toFixed(1)}% — are in
  informal work, without a formal contract or social protection.</p>`;
}

export function viewWelfare() {
  return `
  <p class="kicker">Poverty &amp; wellbeing</p>
  <h1>Poverty 8.47%, HDI 75.90</h1>
  <p class="lede">Poverty keeps falling — 8.47% in March 2025, 8.25% by September — while
  human development reached 75.90 in 2025, the “high” band, up 0.88 points on 2024.</p>
  <div class="chart"><h3>Poverty rate, % of population (September survey)</h3>
    ${lineChart(POVERTY_SERIES.map((p) => ({ label: String(p.year), value: p.value })), pct2)}
    ${srcLine('BPS National Socio-Economic Survey (Susenas).')}
  </div>
  <ul class="kpi-list">
    <li><span class="kpi-value num">${POVERTY.mar2025.toFixed(2)}%</span><span class="kpi-label">Poverty, March 2025 — ${POVERTY.mar2025Million.toFixed(2)}m people</span></li>
    <li><span class="kpi-value num">${POVERTY.urbanMar2025.toFixed(2)}% / ${POVERTY.ruralMar2025.toFixed(2)}%</span><span class="kpi-label">Urban / rural poverty, March 2025</span></li>
    <li><span class="kpi-value num">Rp${fmtInt(POVERTY.povertyLineRp)}</span><span class="kpi-label">Poverty line, per person per month</span></li>
    <li><span class="kpi-value num">${POVERTY.extremeMar2025.toFixed(2)}%</span><span class="kpi-label">Extreme poverty — ${POVERTY.extremeMillion.toFixed(2)}m people</span></li>
  </ul>
  <p class="fine">${esc(POVERTY.povertyLineNote)}</p>
  <div class="chart"><h3>Human Development Index, 0–100</h3>
    ${lineChart(HDI_SERIES.map((p) => ({ label: String(p.year), value: p.value })), (v) => v.toFixed(2))}
    ${srcLine('BPS, November releases.')}
  </div>
  <h2>What makes up the HDI, 2025</h2>
  <table class="data-table">
    <thead><tr><th>Component</th><th>Value</th><th>Change on 2024</th></tr></thead>
    <tbody>${HDI_COMPONENTS.map(
      (c) => `<tr><td>${esc(c.name)}</td><td>${esc(c.value)}</td><td>${esc(c.change)}</td></tr>`,
    ).join('')}</tbody>
  </table>
  <div class="chart"><h3>Life expectancy at birth, years</h3>
    ${lineChart(LIFE_EXPECTANCY.map((p) => ({ label: String(p.year), value: p.value })), (v) => v.toFixed(2))}
    ${srcLine('BPS. 74.47 years in 2025, up 0.32 years on 2024.')}
  </div>`;
}

const ISLANDS = ['All', 'Sumatra', 'Java', 'Kalimantan', 'Sulawesi', 'Nusa Tenggara', 'Maluku', 'Papua'];

export function viewProvinces() {
  return `
  <p class="kicker">Provinces explorer</p>
  <h1>All 38 provinces</h1>
  <p class="lede">Search, filter by island, sort any column, and click a row for the detail.
  Populations and areas are BPS mid-2025 figures.</p>
  <div class="explorer-tools">
    <input type="search" id="province-search" placeholder="Search by province, capital or island…" aria-label="Search provinces">
    <div class="chips" role="group" aria-label="Filter by island">
      ${ISLANDS.map((is) => `<button type="button" class="chip" data-island="${esc(is)}" aria-pressed="${is === 'All'}">${esc(is)}</button>`).join('')}
    </div>
  </div>
  <p class="count-line" aria-live="polite"></p>
  <div class="provinces-wrap">
    <table class="data-table provinces">
      <thead><tr>
        <th><button type="button" data-sort="name">Province ↕</button></th>
        <th><button type="button" data-sort="capital">Capital ↕</button></th>
        <th><button type="button" data-sort="island">Island ↕</button></th>
        <th class="num"><button type="button" data-sort="population">Population ↕</button></th>
        <th class="num"><button type="button" data-sort="area">Area km² ↕</button></th>
        <th class="num"><button type="button" data-sort="density">Density ↕</button></th>
      </tr></thead>
      <tbody id="province-rows"></tbody>
    </table>
  </div>
  <section class="province-detail" aria-live="polite">
    <h2>Pick a province</h2>
    <p>Click any row in the table to see that province's capital, island,
    population, land area and density.</p>
  </section>
  ${srcLine('BPS mid-2025 province populations via Wikipedia “Provinces of Indonesia” and Kemenkes Profil Kesehatan Indonesia 2025.')}`;
}

export function mountProvinces(root) {
  const state = { q: '', island: 'All', sort: 'population', dir: -1, selected: null };
  const rowsEl = root.querySelector('#province-rows');
  const countEl = root.querySelector('.count-line');
  const detailEl = root.querySelector('.province-detail');
  const searchEl = root.querySelector('#province-search');

  function visible() {
    const q = state.q.trim().toLowerCase();
    let list = PROVINCES.filter((p) => {
      if (state.island !== 'All' && p.island !== state.island) return false;
      if (!q) return true;
      return `${p.name} ${p.capital} ${p.island} ${p.id}`.toLowerCase().includes(q);
    });
    const key = state.sort;
    list = [...list].sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      if (typeof av === 'number') return (av - bv) * state.dir;
      return String(av).localeCompare(String(bv)) * state.dir;
    });
    return list;
  }

  function render() {
    const list = visible();
    countEl.textContent = `Showing ${list.length} of ${PROVINCES.length} provinces`;
    rowsEl.innerHTML = list.map(
      (p) => `<tr data-province="${esc(p.name)}" aria-selected="${state.selected === p.name}">`
        + `<td><strong>${esc(p.name)}</strong></td><td>${esc(p.capital)}</td><td>${esc(p.island)}</td>`
        + `<td class="num">${fmtInt(p.population)}</td><td class="num">${fmtInt(Math.round(p.area))}</td>`
        + `<td class="num">${fmtInt(p.density)}</td></tr>`,
    ).join('');
    root.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.island === state.island)));
  }

  function showDetail(name) {
    const p = PROVINCES.find((x) => x.name === name);
    if (!p) return;
    state.selected = name;
    const share = ((p.population / 284400000) * 100).toFixed(2);
    detailEl.innerHTML = `<h2>${esc(p.name)} <span class="fine">(${esc(p.id)})</span></h2>`
      + `<dl><div><dt>Capital</dt><dd>${esc(p.capital)}</dd></div>`
      + `<div><dt>Island</dt><dd>${esc(p.island)}</dd></div>`
      + `<div><dt>Population</dt><dd class="num">${fmtInt(p.population)}</dd></div>`
      + `<div><dt>Land area</dt><dd class="num">${fmtInt(Math.round(p.area))} km²</dd></div>`
      + `<div><dt>Density</dt><dd class="num">${fmtInt(p.density)} / km²</dd></div>`
      + `<div><dt>Share of Indonesia</dt><dd class="num">${share}%</dd></div></dl>`;
    render();
  }

  searchEl.addEventListener('input', () => { state.q = searchEl.value; render(); });
  root.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => {
    state.island = c.dataset.island;
    render();
  }));
  root.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
    const key = b.dataset.sort;
    if (state.sort === key) state.dir *= -1;
    else { state.sort = key; state.dir = key === 'name' || key === 'capital' || key === 'island' ? 1 : -1; }
    render();
  }));
  rowsEl.addEventListener('click', (e) => {
    const tr = e.target.closest('tr[data-province]');
    if (tr) showDetail(tr.dataset.province);
  });
  render();
}

export function viewSources() {
  return `
  <p class="kicker">Sources &amp; methods</p>
  <h1>Where every figure comes from</h1>
  <p class="lede">NusaStat shows published statistics only. Each page names its source and
  year next to the figure; this page lists them all, and how the numbers are defined.</p>
  ${SOURCES.map(
    (s) => `<h2>${esc(s.publisher)}</h2><ul class="note-list">${s.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`,
  ).join('')}
  <h2>Methods</h2>
  <ol class="note-list">${METHODS.map((m) => `<li>${esc(m)}</li>`).join('')}</ol>
  <h2>Latest releases</h2>
  <table class="data-table">
    <thead><tr><th>Date</th><th>Release</th><th>Publisher</th></tr></thead>
    <tbody>${RELEASES.map(
      (r) => `<tr><td>${esc(r.date)}</td><td><a href="${r.page}">${esc(r.title)}</a></td><td>${esc(r.publisher)}</td></tr>`,
    ).join('')}</tbody>
  </table>`;
}
