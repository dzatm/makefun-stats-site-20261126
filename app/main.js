// Nusantara in Numbers — application.
// A hash-routed single-page site: every section is reached by a link, every control on
// screen is wired to the data in data.js, and every chart is drawn by charts.js. The
// whole site is static files; nothing is fetched from the network.

import {
  COUNTRY, HEADLINES, POP_TREND, PYRAMID, POP_FACTS,
  GDP_GROWTH, INFLATION, UNEMPLOYMENT, POVERTY, SECTORS, TRADE, ECONOMY_FACTS,
  PROVINCES, LIFE_EXPECTANCY, HDI, SOCIAL_FACTS,
  FOREST, ENERGY_MIX, ENVIRONMENT_FACTS, SOURCES,
} from './data.js';
import { barChart, lineChart, hbarChart, donutChart, legend, pyramidChart, groupedBars, esc, fmt } from './charts.js';

const app = document.getElementById('app');

function card(title, note, body, source) {
  return `<section class="card"><h3>${esc(title)}</h3>${note ? `<p class="note">${esc(note)}</p>` : ''}${body}${source ? `<p class="source">Source: ${esc(source)}</p>` : ''}</section>`;
}

function factGrid(facts) {
  return '<div class="facts">' + facts.map((f) =>
    `<div class="fact"><div class="f-label">${esc(f.label)}</div><div class="f-value">${esc(f.value)}</div><div class="f-note">${esc(f.note)}</div></div>`,
  ).join('') + '</div>';
}

function head(eyebrow, title, intro) {
  return `<div class="page-head"><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1><p>${esc(intro)}</p></div>`;
}

const density = (p) => p[1] * 1000 / p[2];
const byPop = [...PROVINCES].sort((a, b) => b[1] - a[1]);

function overviewPage() {
  const kpis = HEADLINES.map((k) => {
    const target = { pop: '#/population', gdp: '#/economy', gdppc: '#/economy', infl: '#/economy', unemp: '#/economy', poverty: '#/economy', life: '#/social', hdi: '#/social' }[k.id];
    return `<div class="card kpi ${k.tone}"><a href="${target}"><div class="kpi-label">${esc(k.label)}</div><div class="kpi-value">${esc(k.value)}</div><div class="kpi-sub">${esc(k.sub)}</div><div class="kpi-delta">${esc(k.delta)}</div></a></div>`;
  }).join('');

  const topProvinces = byPop.slice(0, 8).map((p) => [p[0], p[1] / 1000]);

  return `
  <div class="hero">
    <h1>${esc(COUNTRY.portal)}</h1>
    <p>${esc(COUNTRY.tagline)} Explore how 283 million people live, work and learn across 38 provinces and more than 17,000 islands.</p>
    <div class="hero-stats">
      <div><strong>283.5 M</strong><span>people</span></div>
      <div><strong>38</strong><span>provinces</span></div>
      <div><strong>17,508</strong><span>islands</span></div>
      <div><strong>1.90 M km²</strong><span>land area</span></div>
      <div><strong>700+</strong><span>languages</span></div>
    </div>
  </div>
  <div class="grid kpis">${kpis}</div>
  <h2 class="section-title">The country at a glance</h2>
  <div class="grid two">
    ${card('Population, 1961–2024', 'Millions of people. Growth has slowed from 2.3% a year in the 1970s to 0.82% today.',
      lineChart(POP_TREND, { area: true, unit: ' M', height: 195 }), 'BPS censuses and intercensal estimates')}
    ${card('Economic growth', 'Real GDP growth, percent per year. The 2020 dip is the pandemic year.',
      barChart(GDP_GROWTH.map(([y, v]) => [String(y), v]), { unit: '%', height: 195 }), 'BPS national accounts')}
    ${card('Age structure, 2024', 'Millions per five-year age band. A wide working-age middle is the demographic bonus.',
      pyramidChart(PYRAMID), 'BPS population projections')}
    ${card('Most populous provinces', 'Millions of residents, 2024. Six of the eight largest are on Java.',
      hbarChart(topProvinces, { unit: ' M', labelWidth: 130 }), 'BPS provincial estimates')}
  </div>
  <h2 class="section-title">Start exploring</h2>
  <div class="grid three">
    ${card('Population', 'Pyramids, growth history and the facts behind 283 million people.', '<p><a href="#/population">Open the population section →</a></p>')}
    ${card('Economy', 'Growth, prices, jobs, poverty and trade — the numbers behind the world\'s 16th-largest economy.', '<p><a href="#/economy">Open the economy section →</a></p>')}
    ${card('Provinces', 'All 38 provinces with population, area and density — sort and search the full table.', '<p><a href="#/regions">Open the provinces section →</a></p>')}
    ${card('Education & Health', 'Schooling, literacy, life expectancy and child nutrition.', '<p><a href="#/social">Open education & health →</a></p>')}
    ${card('Environment', 'Forests, energy, emissions and the natural hazards of an archipelago on the Ring of Fire.', '<p><a href="#/environment">Open the environment section →</a></p>')}
    ${card('About & Sources', 'Where every figure comes from, and how official statistics are made.', '<p><a href="#/about">Read about the data →</a></p>')}
  </div>`;
}

function populationPage() {
  const javaPop = PROVINCES.filter((p) => p[4] === 'Java').reduce((s, p) => s + p[1], 0) / 1000;
  const groups = ['Sumatra', 'Java', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku & Papua']
    .map((g) => [g, PROVINCES.filter((p) => p[4] === g).reduce((s, p) => s + p[1], 0) / 1000]);
  return `
  ${head('Population', '283.5 million people', 'Indonesia is the world\'s fourth most populous country. Its growth is slowing, its cities are swelling, and its working-age share has never been higher.')}
  ${factGrid(POP_FACTS)}
  <h2 class="section-title">How the population is shaped</h2>
  <div class="grid two">
    ${card('Population pyramid, 2024', 'Millions per five-year band. The bulge aged 25–44 is the demographic bonus window, open until about 2036.',
      pyramidChart(PYRAMID), 'BPS population projections')}
    ${card('Where people live', 'Population by island group, millions. Java holds ' + fmt(javaPop, 1) + ' million people on 7% of the land.',
      hbarChart(groups.sort((a, b) => b[1] - a[1]), { unit: ' M', labelWidth: 160 }), 'BPS provincial estimates, 2024')}
    ${card('Six decades of growth', 'Millions of people. Family planning cut growth from 2.3% a year in the 1970s to 0.82% today.',
      lineChart(POP_TREND, { area: true, unit: ' M' }), 'BPS censuses 1961–2020, intercensal estimates')}
    ${card('Densest provinces', 'People per km², 2024. Jakarta is a city-province; West Java is the densest large province.',
      hbarChart([...PROVINCES].sort((a, b) => density(b) - density(a)).slice(0, 8).map((p) => [p[0], Math.round(density(p))]), { labelWidth: 150, digits: 0 }), 'BPS provincial estimates, 2024')}
  </div>
  <h2 class="section-title">What it means</h2>
  <div class="grid two">
    ${card('The demographic bonus', '', '<p>About 69% of Indonesians are of working age (15–64). Economists call this the demographic bonus: fewer dependents per worker means more capacity to save, invest and grow — if jobs and skills keep up. The window is expected to close around 2036 as the population ages.</p><p><a href="#/economy">See the jobs numbers →</a></p>')}
    ${card('An urban country now', '', '<p>59.3% of people live in urban areas, up from 42% in 2000. Greater Jakarta alone holds about 32 million people, among the largest urban agglomerations on Earth. Urbanisation drives demand for housing, transport, water and schools — all tracked in the <a href="#/social">education &amp; health</a> section.</p>')}
  </div>`;
}

function economyPage() {
  return `
  ${head('Economy', 'A US$1.4 trillion economy', 'Indonesia is Southeast Asia\'s largest economy and the world\'s 16th largest. Growth has held near 5% for a decade outside the pandemic year; the story now is jobs, prices and escaping the middle-income trap.')}
  ${factGrid(ECONOMY_FACTS)}
  <h2 class="section-title">Growth, prices and work</h2>
  <div class="grid two">
    ${card('Real GDP growth', 'Percent per year. 2020 is the pandemic contraction; the rebound since has been steady.',
      barChart(GDP_GROWTH.map(([y, v]) => [String(y), v]), { unit: '%', height: 195 }), 'BPS national accounts')}
    ${card('Inflation', 'Consumer prices, December year-on-year. The 2022 spike followed global energy prices and a fuel-price adjustment.',
      lineChart(INFLATION, { unit: '%', color: '#d97706', fromZero: false, height: 195 }), 'BPS consumer price index')}
    ${card('Open unemployment', 'Percent of the labour force, August each year. 2024 is the lowest rate since 1997.',
      lineChart(UNEMPLOYMENT, { unit: '%', color: '#7c3aed', fromZero: false, height: 195 }), 'BPS labour force survey (Sakernas)')}
    ${card('Poverty rate', 'Percent of people below the national poverty line, March each year.',
      lineChart(POVERTY, { unit: '%', color: '#db2777', fromZero: false, height: 195 }), 'BPS socioeconomic survey (Susenas)')}
  </div>
  <h2 class="section-title">What the economy makes and trades</h2>
  <div class="grid two">
    ${card('GDP by industry, 2024', 'Share of GDP at current prices. Manufacturing is the single largest sector.',
      `<div class="donut-wrap">${donutChart(SECTORS, { centerTop: '2024', centerBottom: 'share of GDP' })}${legend(SECTORS)}</div>`, 'BPS national accounts')}
    ${card('Merchandise trade', 'US$ billion. Indonesia has run a goods surplus since 2020, powered by coal, palm oil and nickel products.',
      groupedBars(TRADE, { labelA: 'Exports', labelB: 'Imports', unit: ' B' }), 'BPS trade statistics')}
  </div>
  <div class="grid two" style="margin-top:16px">
    ${card('Escaping the middle-income trap', '', '<p>At US$4,960 per person, Indonesia sits in the upper-middle-income band. The government\'s 2045 vision — the centenary of independence — targets high-income status, which needs growth nearer 6–7% sustained by downstream processing of nickel, copper and bauxite, plus a more skilled workforce.</p>')}
    ${card('The new capital', '', '<p>Nusantara, the future capital in East Kalimantan, is being built to move the seat of government out of congested Jakarta and spread growth beyond Java. Government functions are moving in stages through the late 2020s. See <a href="#/regions">East Kalimantan in the provinces table</a>.</p>')}
  </div>`;
}

function regionsPage() {
  const rows = PROVINCES.map((p) => ({ name: p[0], pop: p[1], area: p[2], capital: p[3], group: p[4], dens: density(p) }));
  const totalPop = rows.reduce((s, r) => s + r.pop, 0);
  const totalArea = rows.reduce((s, r) => s + r.area, 0);
  return `
  ${head('Provinces', '38 provinces, one archipelago', 'From Aceh in the west to South Papua in the east. Sort the table by any column, filter by island group, or search for a province or its capital.')}
  <div class="facts" style="margin-bottom:16px">
    <div class="fact"><div class="f-label">Provinces</div><div class="f-value">38</div><div class="f-note">the newest four were created in Papua in 2022</div></div>
    <div class="fact"><div class="f-label">Largest province</div><div class="f-value">West Java</div><div class="f-note">50.4 million people</div></div>
    <div class="fact"><div class="f-label">Widest province</div><div class="f-value">Central Kalimantan</div><div class="f-note">153,564 km² — bigger than Java</div></div>
    <div class="fact"><div class="f-label">Densest</div><div class="f-value">Jakarta</div><div class="f-note">about 16,100 people per km²</div></div>
  </div>
  <section class="card">
    <h3>All provinces, 2024</h3>
    <p class="note">Population in thousands; density in people per km². Click a column heading to sort.</p>
    <div class="table-tools">
      <input id="prov-search" type="search" placeholder="Search province or capital…" aria-label="Search provinces">
      <select id="prov-group" aria-label="Filter by island group">
        <option value="">All island groups</option>
        ${['Sumatra', 'Java', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku & Papua'].map((g) => `<option>${esc(g)}</option>`).join('')}
      </select>
      <span class="count" id="prov-count"></span>
    </div>
    <div class="table-scroll"><table id="prov-table">
      <thead><tr>
        <th class="sortable" data-key="name">Province</th>
        <th>Capital</th>
        <th>Island group</th>
        <th class="num sortable" data-key="pop">Population (000)</th>
        <th class="num sortable" data-key="area">Area (km²)</th>
        <th class="num sortable" data-key="dens">Density (/km²)</th>
        <th class="num sortable" data-key="share">Share of population</th>
      </tr></thead>
      <tbody></tbody>
      <tfoot><tr><th>Indonesia</th><th></th><th></th><th class="num">${fmt(totalPop, 0)}</th><th class="num">${fmt(totalArea, 0)}</th><th class="num">${fmt(totalPop * 1000 / totalArea, 0)}</th><th class="num">100.0%</th></tr></tfoot>
    </table></div>
    <p class="source">Source: BPS provincial population estimates, 2024; land areas from the national mapping agency (BIG).</p>
  </section>
  <h2 class="section-title">Regional contrasts</h2>
  <div class="grid two">
    ${card('Most populous', 'Millions of residents. West Java alone has more people than most countries.',
      hbarChart(byPop.slice(0, 8).map((p) => [p[0], p[1] / 1000]), { unit: ' M', labelWidth: 130 }), 'BPS, 2024')}
    ${card('Least dense', 'People per km². Papua\'s provinces are vast and sparsely settled.',
      hbarChart([...PROVINCES].sort((a, b) => density(a) - density(b)).slice(0, 8).map((p) => [p[0], density(p)]), { labelWidth: 150, digits: 1 }), 'BPS, 2024')}
  </div>`;
}

function wireRegions() {
  const rows = PROVINCES.map((p) => ({ name: p[0], pop: p[1], area: p[2], capital: p[3], group: p[4], dens: density(p), share: p[1] / PROVINCES.reduce((s, q) => s + q[1], 0) * 100 }));
  const tbody = document.querySelector('#prov-table tbody');
  const count = document.getElementById('prov-count');
  const search = document.getElementById('prov-search');
  const group = document.getElementById('prov-group');
  let sortKey = 'pop', sortDir = -1;
  function render() {
    const q = search.value.trim().toLowerCase();
    const g = group.value;
    let view = rows.filter((r) => (!g || r.group === g) && (!q || r.name.toLowerCase().includes(q) || r.capital.toLowerCase().includes(q)));
    view.sort((a, b) => (typeof a[sortKey] === 'string' ? a[sortKey].localeCompare(b[sortKey]) : a[sortKey] - b[sortKey]) * sortDir);
    tbody.innerHTML = view.length ? view.map((r) => `<tr><td><strong>${esc(r.name)}</strong></td><td>${esc(r.capital)}</td><td>${esc(r.group)}</td><td class="num">${fmt(r.pop, 0)}</td><td class="num">${fmt(r.area, 0)}</td><td class="num">${fmt(r.dens, r.dens < 10 ? 1 : 0)}</td><td class="num">${fmt(r.share, 1)}%</td></tr>`).join('')
      : '<tr><td colspan="7" class="empty">No province matches that search.</td></tr>';
    count.textContent = `${view.length} of ${rows.length} provinces`;
    document.querySelectorAll('#prov-table th.sortable').forEach((th) => {
      const base = th.textContent.replace(/ [▲▼]$/, '');
      th.textContent = base + (th.dataset.key === sortKey ? (sortDir === 1 ? ' ▲' : ' ▼') : '');
    });
  }
  search.addEventListener('input', render);
  group.addEventListener('change', render);
  document.querySelectorAll('#prov-table th.sortable').forEach((th) => {
    th.addEventListener('click', () => {
      if (sortKey === th.dataset.key) sortDir *= -1; else { sortKey = th.dataset.key; sortDir = th.dataset.key === 'name' ? 1 : -1; }
      render();
    });
  });
  render();
}

function socialPage() {
  return `
  ${head('Education & Health', 'Longer lives, longer schooling', 'Indonesians live about 72 years on average, nearly everyone can read, and child stunting — once above 37% — has fallen below 20%. The Human Development Index now sits in the "high" band.')}
  ${factGrid(SOCIAL_FACTS)}
  <h2 class="section-title">Progress over a decade</h2>
  <div class="grid two">
    ${card('Life expectancy at birth', 'Years. Gains slowed during the pandemic but did not reverse.',
      lineChart(LIFE_EXPECTANCY, { unit: ' yrs', color: '#0f766e', fromZero: false }), 'BPS, from Susenas and vital statistics')}
    ${card('Human Development Index', '0–100 scale combining health, education and income. 70+ is the "high" category.',
      lineChart(HDI, { color: '#d97706', fromZero: false }), 'BPS human development report')}
  </div>
  <div class="grid two" style="margin-top:16px">
    ${card('Schooling', '', '<p>Children can expect 13.2 years of schooling, and adults average 9.0 completed years — roughly junior-secondary level. Twelve years of compulsory education (through senior secondary) has been policy since 2015, and literacy among 15–24-year-olds is above 99%.</p><p>The remaining gaps are regional: mean schooling in Papua\'s highland provinces is under half the Jakarta figure, which is why education transfers are weighted toward the east.</p>')}
    ${card('Health', '', '<p>The national health insurance scheme (JKN) now covers 98.5% of the population, the largest single-payer system in the world by membership. Stunting fell from 37.2% (2013) to 19.8% (2024) after a decade of village-level nutrition programmes; the next target is below 14%.</p><p>Non-communicable diseases — stroke, heart disease, diabetes — now cause most deaths, replacing the infectious diseases that dominated a generation ago.</p>')}
  </div>`;
}

function environmentPage() {
  return `
  ${head('Environment', 'Forests, fire and the Ring of Fire', 'Indonesia holds the world\'s third-largest rainforest and sits where three tectonic plates meet. Its environmental statistics are a story of falling deforestation, a coal-heavy energy mix, and constant natural hazards.')}
  ${factGrid(ENVIRONMENT_FACTS)}
  <h2 class="section-title">Land and energy</h2>
  <div class="grid two">
    ${card('Forest cover', 'Percent of land area under forest. The decline has slowed as deforestation fell to record lows.',
      lineChart(FOREST, { unit: '%', color: '#16a34a', fromZero: false }), 'Ministry of Environment & Forestry')}
    ${card('Primary energy mix', 'Share of total primary energy supply, 2024. Coal still supplies two-fifths.',
      `<div class="donut-wrap">${donutChart(ENERGY_MIX, { centerTop: '2024', centerBottom: 'energy mix' })}${legend(ENERGY_MIX)}</div>`, 'Ministry of Energy & Mineral Resources')}
  </div>
  <div class="grid two" style="margin-top:16px">
    ${card('Deforestation is falling', '', '<p>Net deforestation dropped to about 175,400 hectares in 2024 — the lowest on record and roughly a quarter of the 2015 rate. A moratorium on new primary-forest concessions, peatland restoration and better fire prevention all played a part. Indonesia is one of the few tropical countries where the trend is consistently down.</p>')}
    ${card('Living with hazards', '', '<p>With 127 active volcanoes and three converging tectonic plates, Indonesia records thousands of earthquakes a year; BMKG logged over 7,800 felt or recorded events in 2024. The same geology gives the country some of the world\'s largest geothermal resources — about 40% of the global total — of which only a tenth is developed.</p>')}
  </div>`;
}

function aboutPage() {
  return `
  ${head('About & Sources', 'Where the numbers come from', 'Official statistics are a public good: counted by law, published on a schedule, and revised in the open. This portal republishes headline figures with their reference years so any reader can trace them back.')}
  <div class="grid two">
    <section class="card"><h3>Sources</h3>
      <div class="table-scroll"><table><thead><tr><th>Publisher</th><th>What it provides here</th></tr></thead>
      <tbody>${SOURCES.map(([a, b]) => `<tr><td><strong>${esc(a)}</strong></td><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div>
    </section>
    <section class="card"><h3>How to read these figures</h3>
      <p><strong>Censuses</strong> count everyone (2020 was the last full census). <strong>Surveys</strong> such as Susenas and Sakernas sample households and estimate the rest. <strong>Administrative records</strong> — births, trade, energy — come from the systems that run those services.</p>
      <p>Because of that, figures carry reference periods ("Aug 2024", "Mar 2024") and are sometimes revised when better data arrives. A rate without its year is only half a fact, so every chart here is dated.</p>
      <p><strong>Rounding:</strong> provincial populations are rounded to the nearest thousand, so shares may not sum to exactly 100%.</p>
    </section>
  </div>
  <div class="grid two" style="margin-top:16px">
    ${card('About this portal', '', `<p>${esc(COUNTRY.portal)} is an independent presentation of Indonesia's published statistics, built as a fully static site: open <code>app/index.html</code> in any browser, online or offline, and every page, chart and table works from the files beside it.</p><p>Capital note: ${esc(COUNTRY.capital)}.</p>`)}
    ${card('Keep exploring', '', '<p><a href="#/population">Population →</a><br><a href="#/economy">Economy →</a><br><a href="#/regions">Provinces →</a><br><a href="#/social">Education &amp; Health →</a><br><a href="#/environment">Environment →</a></p>')}
  </div>`;
}

// Search across indicators, sections and provinces.
const SEARCH_INDEX = [
  ...HEADLINES.map((k) => ({ title: k.label, detail: `${k.value} · ${k.sub}`, href: { pop: '#/population', gdp: '#/economy', gdppc: '#/economy', infl: '#/economy', unemp: '#/economy', poverty: '#/economy', life: '#/social', hdi: '#/social' }[k.id] })),
  ...POP_FACTS.map((f) => ({ title: f.label, detail: `${f.value} · ${f.note}`, href: '#/population' })),
  ...ECONOMY_FACTS.map((f) => ({ title: f.label, detail: `${f.value} · ${f.note}`, href: '#/economy' })),
  ...SOCIAL_FACTS.map((f) => ({ title: f.label, detail: `${f.value} · ${f.note}`, href: '#/social' })),
  ...ENVIRONMENT_FACTS.map((f) => ({ title: f.label, detail: `${f.value} · ${f.note}`, href: '#/environment' })),
  ...PROVINCES.map((p) => ({ title: p[0], detail: `Province · capital ${p[3]} · ${fmt(p[1] / 1000, 1)} million people`, href: '#/regions' })),
  { title: 'Population pyramid', detail: 'Age and sex structure, 2024', href: '#/population' },
  { title: 'GDP by industry', detail: 'Sector shares of GDP, 2024', href: '#/economy' },
  { title: 'Merchandise trade', detail: 'Exports and imports, US$ billion', href: '#/economy' },
  { title: 'Forest cover', detail: 'Percent of land area, 2015–2024', href: '#/environment' },
  { title: 'Energy mix', detail: 'Primary energy supply by source, 2024', href: '#/environment' },
  { title: 'Sources & methods', detail: 'Where every figure comes from', href: '#/about' },
];

function searchPage(query) {
  const q = query.trim().toLowerCase();
  const hits = q ? SEARCH_INDEX.filter((item) => (item.title + ' ' + item.detail).toLowerCase().includes(q)) : [];
  return `
  ${head('Search', q ? `Results for “${esc(query)}”` : 'Search the portal', 'Indicators, sections and all 38 provinces.')}
  ${hits.length
    ? hits.map((h) => `<a class="search-hit" href="${h.href}"><strong>${esc(h.title)}</strong><span>${esc(h.detail)}</span></a>`).join('')
    : `<div class="card empty">Nothing matches “${esc(query)}”. Try “inflation”, “stunting” or a province name such as “Bali”.</div>`}`;
}

const ROUTES = {
  overview: overviewPage,
  population: populationPage,
  economy: economyPage,
  regions: regionsPage,
  social: socialPage,
  environment: environmentPage,
  about: aboutPage,
};

function render() {
  const hash = location.hash.replace(/^#\/?/, '');
  const [route, param] = hash.split('/');
  let html, active = route || 'overview';
  if (route === 'search') {
    html = searchPage(decodeURIComponent(param ?? ''));
    active = '';
  } else if (ROUTES[route]) {
    html = ROUTES[route]();
  } else {
    html = ROUTES.overview();
    active = 'overview';
  }
  app.innerHTML = html;
  document.querySelectorAll('#nav-row a').forEach((a) => a.classList.toggle('active', a.dataset.route === active));
  if (route === 'regions') wireRegions();
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

document.getElementById('site-search').addEventListener('submit', (event) => {
  event.preventDefault();
  const value = document.getElementById('search-input').value.trim();
  if (value) location.hash = '#/search/' + encodeURIComponent(value);
});

window.addEventListener('hashchange', render);
render();
