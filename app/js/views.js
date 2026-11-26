// NusaStat views: one render function per page. Each page is plain HTML
// built from data.js and charts.js; the router swaps it into <main>.
// Every figure carries its source and year next to it.
import {
  COUNTRY, HEADLINE, POPULATION_SERIES, AGE_STRUCTURE, DEMOGRAPHY,
  ISLAND_GROUPS, GDP_GROWTH, GDP_PER_CAPITA, GDP_SECTORS, ECONOMY_NOTES,
  INFLATION_SERIES, PRICES_NOTES, UNEMPLOYMENT_SERIES, LABOUR,
  POVERTY_SERIES, POVERTY, HDI_SERIES, HDI_COMPONENTS, LIFE_EXPECTANCY,
  PROVINCES, RELEASES, SOURCES, METHODS,
} from './data.js';
import { lineChart, barChart, donutChart, formatNumber } from './charts.js';

const ISLAND_COLORS = {
  Java: '#b45309',
  Sumatra: '#1d4ed8',
  Sulawesi: '#047857',
  Kalimantan: '#7c3aed',
  'Nusa Tenggara': '#be185d',
  Papua: '#92400e',
  Maluku: '#0e7490',
};

function sourceLine(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function kpiCard(item) {
  return `<a class="kpi" href="${item.page}">
    <span class="kpi-label">${item.label}</span>
    <span class="kpi-value">${item.display}</span>
    <span class="kpi-meta">${item.unit} · ${item.year}</span>
    <span class="kpi-note">${item.note}</span>
    <span class="kpi-source">${item.source}</span>
  </a>`;
}

function pageHead(title, intro) {
  return `<header class="page-head"><h1>${title}</h1><p class="lede">${intro}</p></header>`;
}

function chartCard(title, chartHtml, source) {
  return `<section class="card chart-card"><h2>${title}</h2>${chartHtml}${sourceLine(source)}</section>`;
}

function homePage() {
  const kpis = HEADLINE.map(kpiCard).join('');
  const popChart = lineChart(
    POPULATION_SERIES.map((p) => ({ x: p.year, y: p.value })),
    { format: (v) => `${v.toFixed(1)}m`, color: '#1d4ed8', yLabel: 'Population of Indonesia, millions' },
  );
  const growthChart = lineChart(
    GDP_GROWTH.map((p) => ({ x: p.year, y: p.value })),
    { format: (v) => `${v.toFixed(2)}%`, color: '#b45309', yLabel: 'GDP growth, percent per year' },
  );
  const islandDonut = donutChart(
    ISLAND_GROUPS.map((g) => ({ label: g.name, value: g.population, color: ISLAND_COLORS[g.name] })),
    { centerTop: '284.4m', centerBottom: 'people, 2025' },
  );
  const islandLegend = ISLAND_GROUPS.map((g) => `<li><span class="swatch" style="background:${ISLAND_COLORS[g.name]}"></span>${g.name} — <strong>${g.share}%</strong> (${formatNumber(g.population)})</li>`).join('');
  const releases = RELEASES.map((r) => `<li><a href="${r.page}"><time>${r.date}</time><span>${r.title}</span><em>${r.publisher}</em></a></li>`).join('');
  return `${pageHead('Indonesia in numbers',
    'The population, economy, prices, jobs and wellbeing of the world’s fourth most populous country — every figure with its source and year. Built from the published releases of BPS (Statistics Indonesia), the United Nations and the Ministry of Health.')}
  <section class="hero-facts">
    <div><strong>${COUNTRY.provinces}</strong><span>provinces</span></div>
    <div><strong>${formatNumber(COUNTRY.landAreaKm2)} km²</strong><span>land area</span></div>
    <div><strong>${COUNTRY.islands}</strong><span>islands</span></div>
    <div><strong>3</strong><span>time zones</span></div>
    <div><strong>${COUNTRY.capital}</strong><span>capital</span></div>
  </section>
  <section class="kpi-grid">${kpis}</section>
  <div class="two-col">
    ${chartCard('Population, 2010–2025', popChart, 'BPS Population Census 2010 & 2020; BPS mid-year estimates 2023–2025.')}
    ${chartCard('Economic growth, 2020–2025', growthChart, 'BPS, Official Statistics News, Feb 2025 & Feb 2026.')}
  </div>
  <div class="two-col">
    <section class="card"><h2>Where people live</h2>
      <div class="donut-wrap">${islandDonut}<ul class="legend">${islandLegend}</ul></div>
      ${sourceLine('BPS mid-2025 island-group populations. Java holds 55.6% of all Indonesians.')}
    </section>
    <section class="card"><h2>Latest releases</h2>
      <ul class="releases">${releases}</ul>
      ${sourceLine('All releases are BPS Official Statistics News unless noted.')}
    </section>
  </div>`;
}

function populationPage() {
  const top10 = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 10);
  const topChart = barChart(
    top10.map((p) => ({ label: p.name, value: p.population / 1000000, note: '' })),
    { format: (v) => `${v.toFixed(1)}m`, color: '#1d4ed8', labelWidth: 150 },
  );
  const ageBars = barChart(
    AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })),
    { format: (v) => `${v.toFixed(1)}%`, color: '#047857', labelWidth: 150 },
  );
  const trend = lineChart(
    POPULATION_SERIES.map((p) => ({ x: p.year, y: p.value })),
    { format: (v) => `${v.toFixed(1)}m`, color: '#1d4ed8', yLabel: 'Population, millions' },
  );
  return `${pageHead('Population & demography',
    '284.4 million people at mid-2025, growing 0.79% a year — the world’s fourth largest population, young and still urbanising.')}
  <section class="kpi-grid">
    <div class="kpi static"><span class="kpi-label">Population, mid-2025</span><span class="kpi-value">284.4m</span><span class="kpi-meta">BPS mid-year estimate</span><span class="kpi-note">UN World Population Prospects puts it at 285.7m.</span></div>
    <div class="kpi static"><span class="kpi-label">Median age</span><span class="kpi-value">${DEMOGRAPHY.medianAge} years</span><span class="kpi-meta">2024 · UN</span><span class="kpi-note">A young country: a quarter of people are under 15.</span></div>
    <div class="kpi static"><span class="kpi-label">Urban population</span><span class="kpi-value">${DEMOGRAPHY.urbanShare}%</span><span class="kpi-meta">2024 · UN</span><span class="kpi-note">59.0% live in towns and cities.</span></div>
    <div class="kpi static"><span class="kpi-label">Density</span><span class="kpi-value">${DEMOGRAPHY.density} / km²</span><span class="kpi-meta">mid-2025 · BPS</span><span class="kpi-note">Jakarta reaches 16,155 per km²; South Papua just 5.</span></div>
  </section>
  <div class="two-col">
    ${chartCard('Population, 2010–2025 (million)', trend, 'BPS Population Census 2010 & 2020; BPS estimates 2023–2025.')}
    ${chartCard('Age structure, 2024 (% of population)', ageBars, 'UN World Population Prospects 2024.')}
  </div>
  ${chartCard('Largest provinces by population, mid-2025 (million)', topChart, 'BPS mid-2025, via Profil Kesehatan Indonesia 2025. West Java alone has 50.8 million people — more than Spain.')}
  <section class="card"><h2>Reading the numbers</h2>
    <p>More than half of Indonesians — 55.6% — live on Java, an island about the size of England and Wales that holds six provinces and the capital. The three Javanese provinces of West, Central and East Java are each larger than most countries: together they hold 131 million people. At the other end, the six Papuan provinces together hold 5.8 million across a land area larger than Java and Sumatra combined.</p>
    <p>Growth has slowed steadily: the population rose 0.79% in 2025, down from above 1% a decade ago, as fertility fell to 2.10 children per woman (UN, 2025).</p>
  </section>`;
}

function economyPage() {
  const growth = lineChart(
    GDP_GROWTH.map((p) => ({ x: p.year, y: p.value })),
    { format: (v) => `${v.toFixed(2)}%`, color: '#b45309', yLabel: 'GDP growth, percent' },
  );
  const perCapita = barChart(
    GDP_PER_CAPITA.map((p) => ({ label: String(p.year), value: p.value })),
    { format: (v) => `Rp${v.toFixed(1)}m`, color: '#047857', labelWidth: 60 },
  );
  const sectorDonut = donutChart(
    GDP_SECTORS.map((s, i) => ({ label: s.name, value: s.share, color: ['#b45309', '#1d4ed8', '#047857', '#7c3aed', '#be185d', '#94a3b8'][i] })),
    { centerTop: 'Rp23,821T', centerBottom: 'GDP, 2025' },
  );
  const sectorRows = GDP_SECTORS.map((s) => `<tr><td>${s.name}</td><td>${s.share.toFixed(2)}%</td><td>${s.growth === null ? '—' : `${s.growth > 0 ? '+' : ''}${s.growth.toFixed(2)}%`}</td></tr>`).join('');
  const notes = ECONOMY_NOTES.map((n) => `<li>${n}</li>`).join('');
  return `${pageHead('Economy',
    'A US$1.5 trillion economy that grew 5.11% in 2025 — its fastest pace since 2022 — on household spending and investment.')}
  <section class="kpi-grid">
    <div class="kpi static"><span class="kpi-label">GDP, 2025</span><span class="kpi-value">Rp23,821T</span><span class="kpi-meta">current prices · BPS</span><span class="kpi-note">About US$1.5 trillion at market exchange rates.</span></div>
    <div class="kpi static"><span class="kpi-label">Growth, 2025</span><span class="kpi-value">5.11%</span><span class="kpi-meta">year on year · BPS</span><span class="kpi-note">Q4 2025 grew 5.39% year on year.</span></div>
    <div class="kpi static"><span class="kpi-label">GDP per capita, 2025</span><span class="kpi-value">Rp83.7m</span><span class="kpi-meta">US$5,083 · BPS</span><span class="kpi-note">Up from Rp78.6m (US$4,960) in 2024.</span></div>
    <div class="kpi static"><span class="kpi-label">Largest industry</span><span class="kpi-value">19.07%</span><span class="kpi-meta">manufacturing share · 2025</span><span class="kpi-note">Manufacturing is still the economy’s backbone.</span></div>
  </section>
  <div class="two-col">
    ${chartCard('GDP growth, 2020–2025 (%)', growth, 'BPS. The 2020 contraction (−2.07%) was the pandemic year.')}
    ${chartCard('GDP per capita, 2022–2025 (Rp million)', perCapita, 'BPS, Official Statistics News, Feb 2025 & Feb 2026.')}
  </div>
  <div class="two-col">
    <section class="card"><h2>What the economy is made of</h2>
      <div class="donut-wrap">${sectorDonut}</div>
      ${sourceLine('BPS, Official Statistics News No. 18/02/Th. XXIX, 5 Feb 2026. Shares at current prices.')}
    </section>
    <section class="card"><h2>Sectors, share and growth in 2025</h2>
      <table class="data-table"><thead><tr><th>Industry</th><th>Share of GDP</th><th>Growth</th></tr></thead>
      <tbody>${sectorRows}</tbody></table>
      ${sourceLine('BPS. Growth at constant 2010 prices.')}
    </section>
  </div>
  <section class="card"><h2>What drove 2025</h2><ul class="bullets">${notes}</ul></section>`;
}

function pricesPage() {
  const chart = lineChart(
    INFLATION_SERIES.map((p) => ({ x: p.year, y: p.value })),
    { format: (v) => `${v.toFixed(2)}%`, color: '#be185d', yLabel: 'Inflation, percent per year' },
  );
  const rows = INFLATION_SERIES.map((p) => {
    const prev = INFLATION_SERIES.find((q) => q.year === p.year - 1);
    const change = prev ? `${p.value > prev.value ? '+' : ''}${(p.value - prev.value).toFixed(2)} pts` : '—';
    return `<tr><td>${p.year}</td><td>${p.value.toFixed(2)}%</td><td>${change}</td><td>${p.value >= 1.5 && p.value <= 3.5 ? 'Inside target' : 'Outside target'}</td></tr>`;
  }).join('');
  const notes = PRICES_NOTES.map((n) => `<li>${n}</li>`).join('');
  return `${pageHead('Prices & inflation',
    'Consumer prices rose 2.92% in 2025 — inside Bank Indonesia’s target range after the 2022 spike.')}
  <section class="kpi-grid">
    <div class="kpi static"><span class="kpi-label">Inflation, 2025</span><span class="kpi-value">2.92%</span><span class="kpi-meta">per year · BPS</span><span class="kpi-note">Up from 1.57% in 2024 as food and administered prices rose.</span></div>
    <div class="kpi static"><span class="kpi-label">Target range</span><span class="kpi-value">1.5–3.5%</span><span class="kpi-meta">Bank Indonesia</span><span class="kpi-note">The target is 2.5% ± 1 point.</span></div>
    <div class="kpi static"><span class="kpi-label">Peak, recent years</span><span class="kpi-value">5.51%</span><span class="kpi-meta">2022 · BPS</span><span class="kpi-note">The fuel-subsidy adjustment year.</span></div>
    <div class="kpi static"><span class="kpi-label">Food poverty line</span><span class="kpi-value">Rp454,299</span><span class="kpi-meta">per person / month · Mar 2025</span><span class="kpi-note">74.58% of the poverty line is food.</span></div>
  </section>
  <div class="two-col">
    ${chartCard('Consumer price inflation, 2020–2025 (%)', chart, 'BPS Consumer Price Index, annual change.')}
    <section class="card"><h2>Inflation by year</h2>
      <table class="data-table"><thead><tr><th>Year</th><th>Inflation</th><th>Change</th><th>vs target</th></tr></thead>
      <tbody>${rows}</tbody></table>
      ${sourceLine('BPS. Target range 1.5–3.5% (Bank Indonesia).')}
    </section>
  </div>
  <section class="card"><h2>What moves prices</h2><ul class="bullets">${notes}</ul></section>`;
}

function labourPage() {
  const chart = lineChart(
    UNEMPLOYMENT_SERIES.map((p) => ({ x: p.year, y: p.value })),
    { format: (v) => `${v.toFixed(2)}%`, color: '#047857', yLabel: 'Unemployment rate, percent' },
  );
  const genderBars = barChart([
    { label: 'Men', value: LABOUR.maleFeb2025 },
    { label: 'Women', value: LABOUR.femaleFeb2025 },
    { label: 'All workers', value: LABOUR.feb2025 },
  ], { format: (v) => `${v.toFixed(2)}%`, color: '#1d4ed8', labelWidth: 110 });
  const qualityBars = barChart([
    { label: 'Informal jobs', value: LABOUR.informalShare },
    { label: 'Part-time workers', value: LABOUR.partTimeShare },
    { label: 'Underemployed', value: LABOUR.underemployedShare },
  ], { format: (v) => `${v.toFixed(2)}%`, color: '#b45309', labelWidth: 150 });
  return `${pageHead('Labour',
    'Unemployment was 4.76% in February 2025 — the lowest since 1997 — but most jobs are still informal.')}
  <section class="kpi-grid">
    <div class="kpi static"><span class="kpi-label">Unemployment, Feb 2025</span><span class="kpi-value">4.76%</span><span class="kpi-meta">BPS Sakernas</span><span class="kpi-note">Down 0.06 points on February 2024.</span></div>
    <div class="kpi static"><span class="kpi-label">Unemployment, Aug 2025</span><span class="kpi-value">4.85%</span><span class="kpi-meta">BPS Sakernas</span><span class="kpi-note">7.46 million people out of work.</span></div>
    <div class="kpi static"><span class="kpi-label">Informal jobs</span><span class="kpi-value">${LABOUR.informalShare}%</span><span class="kpi-meta">Aug 2025 · BPS</span><span class="kpi-note">84.58 million workers without a contract or social protection.</span></div>
    <div class="kpi static"><span class="kpi-label">Average wage</span><span class="kpi-value">Rp3.33m</span><span class="kpi-meta">per month · Aug 2025</span><span class="kpi-note">Average monthly wage of employees (BPS Sakernas).</span></div>
  </section>
  <div class="two-col">
    ${chartCard('Unemployment rate, 2020–2025 (%)', chart, 'BPS Sakernas, August survey each year (2025: August).')}
    ${chartCard('Unemployment by sex, February 2025 (%)', genderBars, 'BPS Sakernas, February 2025.')}
  </div>
  ${chartCard('Job quality, August 2025 (% of workers)', qualityBars, 'BPS Sakernas, August 2025. Underemployed = working under 35 hours a week and wanting more work (11.6 million people).')}
  <section class="card"><h2>Reading the numbers</h2>
    <p>The headline rate keeps falling, but the rate alone flatters the picture: only 67.32% of employed Indonesians worked full-time in August 2025, and 24.77% worked part-time. The open unemployment rate counts only people with no paid work at all in the survey week — not even one hour.</p>
  </section>`;
}

function welfarePage() {
  const povertyChart = lineChart(
    POVERTY_SERIES.map((p) => ({ x: p.year, y: p.value })),
    { format: (v) => `${v.toFixed(2)}%`, color: '#047857', yLabel: 'Poverty rate, percent' },
  );
  const hdiChart = lineChart(
    HDI_SERIES.map((p) => ({ x: p.year, y: p.value })),
    { format: (v) => `${v.toFixed(2)}`, color: '#1d4ed8', yLabel: 'HDI, 0–100' },
  );
  const leChart = lineChart(
    LIFE_EXPECTANCY.map((p) => ({ x: p.year, y: p.value })),
    { format: (v) => `${v.toFixed(2)}`, color: '#be185d', yLabel: 'Life expectancy, years' },
  );
  const components = HDI_COMPONENTS.map((c) => `<tr><td>${c.name}</td><td>${c.value}</td><td>${c.change}</td></tr>`).join('');
  return `${pageHead('Poverty & wellbeing',
    'Poverty fell to 8.47% in March 2025 — the lowest in two decades — while human development reached 75.90.')}
  <section class="kpi-grid">
    <div class="kpi static"><span class="kpi-label">Poverty rate, Mar 2025</span><span class="kpi-value">${POVERTY.mar2025}%</span><span class="kpi-meta">BPS Susenas</span><span class="kpi-note">${POVERTY.mar2025Million} million people; 8.25% by September 2025.</span></div>
    <div class="kpi static"><span class="kpi-label">Poverty line</span><span class="kpi-value">Rp609,160</span><span class="kpi-meta">per person / month · Mar 2025</span><span class="kpi-note">About Rp20,305 a day. Rural poverty (11.03%) is far above urban (6.73%).</span></div>
    <div class="kpi static"><span class="kpi-label">Extreme poverty</span><span class="kpi-value">${POVERTY.extremeMar2025}%</span><span class="kpi-meta">Mar 2025 · BPS</span><span class="kpi-note">${POVERTY.extremeMillion} million people below US$2.15 a day (2017 PPP).</span></div>
    <div class="kpi static"><span class="kpi-label">Life expectancy</span><span class="kpi-value">74.47 years</span><span class="kpi-meta">2025 · BPS</span><span class="kpi-note">Up 0.32 years on 2024; 73.37 in 2020.</span></div>
  </section>
  <div class="two-col">
    ${chartCard('Poverty rate, 2021–2025 (%)', povertyChart, 'BPS Susenas, September survey each year.')}
    ${chartCard('Human Development Index, 2020–2025', hdiChart, 'BPS. HDI rose from 72.81 in 2020 to 75.90 in 2025.')}
  </div>
  <div class="two-col">
    ${chartCard('Life expectancy at birth, 2020–2025 (years)', leChart, 'BPS.')}
    <section class="card"><h2>What makes up the HDI, 2025</h2>
      <table class="data-table"><thead><tr><th>Component</th><th>Value</th><th>Change</th></tr></thead>
      <tbody>${components}</tbody></table>
      ${sourceLine('BPS, Official Statistics News No. 104/11/Th. XXVIII, 5 Nov 2025.')}
    </section>
  </div>`;
}

function provincesPage(state) {
  const islands = ['All', ...new Set(PROVINCES.map((p) => p.island))];
  const chips = islands.map((name) => `<button type="button" class="chip${state.island === name ? ' active' : ''}" data-island="${name}">${name}</button>`).join('');
  let rows = PROVINCES.filter((p) => (state.island === 'All' || p.island === state.island)
    && (state.query === '' || p.name.toLowerCase().includes(state.query) || p.id.toLowerCase().includes(state.query) || p.capital.toLowerCase().includes(state.query)));
  const keys = { population: (p) => p.population, area: (p) => p.area, density: (p) => p.density, name: (p) => p.name };
  rows = [...rows].sort((a, b) => {
    const ka = keys[state.sortKey](a);
    const kb = keys[state.sortKey](b);
    const cmp = typeof ka === 'string' ? ka.localeCompare(kb) : ka - kb;
    return state.sortDir === 'asc' ? cmp : -cmp;
  });
  const total = rows.reduce((sum, p) => sum + p.population, 0);
  const nationalTotal = PROVINCES.reduce((sum, p) => sum + p.population, 0);
  const sortArrow = (key) => (state.sortKey === key ? (state.sortDir === 'asc' ? ' ▲' : ' ▼') : '');
  const tableRows = rows.map((p, i) => `<tr data-province="${p.name}" class="${state.selected === p.name ? 'selected' : ''}">
    <td>${i + 1}</td><td><strong>${p.name}</strong><br><span class="sub">${p.id}</span></td>
    <td>${p.capital}</td><td>${p.island}</td>
    <td>${formatNumber(p.population)}</td><td>${formatNumber(Math.round(p.area))}</td>
    <td>${formatNumber(p.density)}</td><td>${((p.population / nationalTotal) * 100).toFixed(2)}%</td></tr>`).join('');
  const selected = PROVINCES.find((p) => p.name === state.selected);
  const detail = selected ? `<section class="card province-detail"><h2>${selected.name} <span class="sub">(${selected.id})</span></h2>
    <div class="detail-grid">
      <div><strong>${formatNumber(selected.population)}</strong><span>people, mid-2025</span></div>
      <div><strong>${((selected.population / nationalTotal) * 100).toFixed(2)}%</strong><span>of Indonesia</span></div>
      <div><strong>${formatNumber(Math.round(selected.area))} km²</strong><span>land area</span></div>
      <div><strong>${formatNumber(selected.density)} / km²</strong><span>density</span></div>
      <div><strong>${selected.capital}</strong><span>capital</span></div>
      <div><strong>${selected.island}</strong><span>island group</span></div>
    </div>
    <p>${selected.name === 'West Java' ? 'The most populous province in Indonesia — 50.8 million people, more than Spain — and the centre of the Jakarta–Bandung urban corridor.'
      : selected.name === 'Jakarta' ? 'The capital and the densest province by far: 16,155 people per km² on just 662 km² of land.'
        : selected.name === 'South Papua' ? 'The least populous province: 549,700 people across 117,859 km² — 5 people per km².'
          : `${selected.name} is home to ${formatNumber(selected.population)} people across ${formatNumber(Math.round(selected.area))} km² of ${selected.island}.`}</p>
    <p class="source">Source: BPS mid-2025, via Wikipedia “Provinces of Indonesia”.</p></section>` : '';
  return `${pageHead('Provinces explorer',
    'All 38 provinces, mid-2025. Search by name or capital, filter by island, sort any column — and tap a row to inspect a province.')}
  <section class="card controls-card">
    <div class="controls">
      <label class="search-box">Search provinces
        <input id="province-search" type="search" placeholder="Try “Java”, “Medan” or “Papua”…" value="${state.query.replace(/"/g, '&quot;')}" autocomplete="off">
      </label>
      <div class="chips" role="group" aria-label="Filter by island">${chips}</div>
    </div>
    <p class="count-line">Showing <strong>${rows.length}</strong> of 38 provinces · <strong>${formatNumber(total)}</strong> people in this selection · sorted by ${state.sortKey} ${state.sortDir === 'asc' ? 'ascending' : 'descending'}</p>
  </section>
  ${detail}
  <section class="card table-card"><div class="table-scroll"><table class="data-table provinces">
    <thead><tr><th>#</th>
      <th><button type="button" class="sort-btn" data-sort="name">Province${sortArrow('name')}</button></th>
      <th>Capital</th><th>Island</th>
      <th><button type="button" class="sort-btn" data-sort="population">Population${sortArrow('population')}</button></th>
      <th><button type="button" class="sort-btn" data-sort="area">Area (km²)${sortArrow('area')}</button></th>
      <th><button type="button" class="sort-btn" data-sort="density">Density / km²${sortArrow('density')}</button></th>
      <th>Share</th></tr></thead>
    <tbody>${tableRows || '<tr><td colspan="8">No provinces match that search.</td></tr>'}</tbody></table></div>
    ${sourceLine(`BPS mid-2025 populations, land areas and densities, via Wikipedia “Provinces of Indonesia”. Shares are of the national total of ${formatNumber(nationalTotal)} (the sum of the 38 provinces as published).`)}
  </section>`;
}

function sourcesPage() {
  const groups = SOURCES.map((g) => `<section class="card"><h2>${g.publisher}</h2><ul class="bullets">${g.items.map((item) => `<li>${item}</li>`).join('')}</ul></section>`).join('');
  const methods = METHODS.map((m) => `<li>${m}</li>`).join('');
  return `${pageHead('Sources & methods',
    'Every figure on this site comes from a published source. Here is each one, and how the figures are defined.')}
  ${groups}
  <section class="card"><h2>Methods & notes</h2><ul class="bullets">${methods}</ul></section>
  <section class="card"><h2>About NusaStat</h2>
    <p>NusaStat is an independent reader’s guide to Indonesia’s official statistics — not affiliated with BPS, the United Nations or the Ministry of Health. Figures are reproduced as published, with the publisher and reference year beside each one. Where publishers disagree (for example the BPS and UN population totals for 2025), both figures are shown and the difference is noted.</p>
    <p>This site works entirely offline: every page, chart and figure is in its own files, and it makes no network request. It was built for the make.fun “Make the best national statistics site” bounty.</p>
  </section>`;
}

export function renderPage(route, state) {
  switch (route) {
    case 'population': return { title: 'Population & demography', html: populationPage() };
    case 'economy': return { title: 'Economy', html: economyPage() };
    case 'prices': return { title: 'Prices & inflation', html: pricesPage() };
    case 'labour': return { title: 'Labour', html: labourPage() };
    case 'welfare': return { title: 'Poverty & wellbeing', html: welfarePage() };
    case 'provinces': return { title: 'Provinces explorer', html: provincesPage(state) };
    case 'sources': return { title: 'Sources & methods', html: sourcesPage() };
    default: return { title: 'Indonesia in numbers', html: homePage() };
  }
}
