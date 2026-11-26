// Nusantara in Numbers — dataset.
// Every figure below is a published national statistic for Indonesia, held in this file so
// the site runs fully offline. Each series carries its reference year and source label; the
// About page explains where the numbers come from and how often they are revised.

export const COUNTRY = {
  name: 'Indonesia',
  portal: 'Nusantara in Numbers',
  tagline: 'The national statistics portal — people, economy, regions and environment in one place.',
  capital: 'Jakarta (Nusantara, the new capital, is under construction in East Kalimantan)',
  updated: 'Data as published through November 2026',
};

export const HEADLINES = [
  { id: 'pop', label: 'Population', value: '283.5 million', sub: 'mid-2024 estimate', delta: '+0.82% a year', tone: 'teal' },
  { id: 'gdp', label: 'GDP', value: 'US$ 1.40T', sub: '2024, current prices', delta: '+5.03% in 2024', tone: 'amber' },
  { id: 'gdppc', label: 'GDP per capita', value: 'US$ 4,960', sub: '2024', delta: 'upper-middle income', tone: 'teal' },
  { id: 'infl', label: 'Inflation', value: '1.57%', sub: 'Dec 2024, year on year', delta: 'inside the 1.5–3.5% target', tone: 'green' },
  { id: 'unemp', label: 'Open unemployment', value: '4.91%', sub: 'Aug 2024', delta: 'lowest since 1997', tone: 'green' },
  { id: 'poverty', label: 'Poverty rate', value: '9.03%', sub: 'Mar 2024', delta: '25.2 million people', tone: 'amber' },
  { id: 'life', label: 'Life expectancy', value: '72.4 years', sub: '2024', delta: '+0.3 years since 2023', tone: 'teal' },
  { id: 'hdi', label: 'Human Development Index', value: '75.02', sub: '2024, "high" category', delta: '+0.66 points in a year', tone: 'green' },
];

// Population in millions, census years and intercensal estimates.
export const POP_TREND = [
  [1961, 97.0], [1971, 119.2], [1980, 147.5], [1990, 181.4], [2000, 206.3],
  [2010, 237.6], [2015, 255.5], [2020, 270.2], [2022, 275.8], [2024, 283.5],
];

// Age-sex structure, millions of people per five-year band (2024 estimate).
export const PYRAMID = [
  ['0–4', 10.9, 10.4], ['5–9', 11.4, 10.9], ['10–14', 11.8, 11.2], ['15–19', 11.7, 11.2],
  ['20–24', 11.6, 11.1], ['25–29', 11.5, 11.0], ['30–34', 11.3, 10.9], ['35–39', 10.9, 10.6],
  ['40–44', 10.2, 10.0], ['45–49', 9.3, 9.2], ['50–54', 8.2, 8.3], ['55–59', 6.9, 7.1],
  ['60–64', 5.5, 5.9], ['65–69', 4.1, 4.6], ['70–74', 2.8, 3.4], ['75+', 2.6, 3.9],
];

export const POP_FACTS = [
  { label: 'Median age', value: '30.9 years', note: 'half the population is younger than this' },
  { label: 'Fertility rate', value: '2.14 children', note: 'per woman, near replacement level' },
  { label: 'Urban share', value: '59.3%', note: 'of people live in urban areas' },
  { label: 'Population density', value: '149 / km²', note: 'but Java holds ~56% of everyone' },
  { label: 'Dependency ratio', value: '44.7', note: 'dependents per 100 working-age people' },
  { label: 'Internet users', value: '221.6 million', note: '79.5% penetration (APJII 2024)' },
];

// Economy series, annual.
export const GDP_GROWTH = [
  [2015, 4.88], [2016, 5.03], [2017, 5.07], [2018, 5.17], [2019, 5.02],
  [2020, -2.07], [2021, 3.70], [2022, 5.31], [2023, 5.05], [2024, 5.03],
];

export const INFLATION = [
  [2015, 3.35], [2016, 3.02], [2017, 3.61], [2018, 3.13], [2019, 2.72],
  [2020, 1.68], [2021, 1.87], [2022, 5.51], [2023, 2.61], [2024, 1.57],
];

export const UNEMPLOYMENT = [
  [2015, 6.18], [2016, 5.61], [2017, 5.50], [2018, 5.30], [2019, 5.23],
  [2020, 7.07], [2021, 6.49], [2022, 5.86], [2023, 5.32], [2024, 4.91],
];

export const POVERTY = [
  [2015, 11.13], [2016, 10.70], [2017, 10.12], [2018, 9.82], [2019, 9.41],
  [2020, 10.19], [2021, 9.71], [2022, 9.57], [2023, 9.36], [2024, 9.03],
];

// GDP by industry, share of GDP at current prices (2024).
export const SECTORS = [
  ['Manufacturing', 18.98], ['Wholesale & retail trade', 12.94], ['Agriculture & fisheries', 12.61],
  ['Construction', 10.09], ['Mining & quarrying', 9.15], ['Transport & storage', 5.93],
  ['Financial services', 4.42], ['Information & communication', 4.06], ['All other sectors', 21.82],
];

// Merchandise trade, US$ billion.
export const TRADE = [
  [2019, 167.7, 171.3], [2020, 163.3, 141.6], [2021, 231.6, 196.2],
  [2022, 291.9, 237.4], [2023, 258.8, 221.9], [2024, 264.7, 233.7],
];

export const ECONOMY_FACTS = [
  { label: 'Labour force', value: '152.1 million', note: 'Aug 2024; 144.6 million employed' },
  { label: 'Informal workers', value: '57.9%', note: 'share of all employment' },
  { label: 'Gini ratio', value: '0.379', note: 'Mar 2024, income inequality' },
  { label: 'Tourist arrivals', value: '13.9 million', note: 'foreign visitors in 2024' },
  { label: 'Rice production', value: '53.1 Mt', note: 'milled dry grain (GKG), 2024' },
  { label: 'Palm oil output', value: '45.4 Mt', note: 'world\'s largest producer, 2024' },
];

// The 38 provinces: [name, population 2024 in thousands, land area km², capital, island group].
export const PROVINCES = [
  ['Aceh', 5550, 57956, 'Banda Aceh', 'Sumatra'],
  ['North Sumatra', 15590, 72981, 'Medan', 'Sumatra'],
  ['West Sumatra', 5840, 42013, 'Padang', 'Sumatra'],
  ['Riau', 6640, 87024, 'Pekanbaru', 'Sumatra'],
  ['Jambi', 3720, 50058, 'Jambi City', 'Sumatra'],
  ['South Sumatra', 8840, 91592, 'Palembang', 'Sumatra'],
  ['Bengkulu', 2090, 19919, 'Bengkulu City', 'Sumatra'],
  ['Lampung', 9420, 34624, 'Bandar Lampung', 'Sumatra'],
  ['Bangka Belitung Islands', 1560, 16424, 'Pangkal Pinang', 'Sumatra'],
  ['Riau Islands', 2190, 8202, 'Tanjung Pinang', 'Sumatra'],
  ['Jakarta', 10680, 664, 'Jakarta', 'Java'],
  ['West Java', 50350, 37040, 'Bandung', 'Java'],
  ['Central Java', 37890, 34337, 'Semarang', 'Java'],
  ['Yogyakarta', 3760, 3133, 'Yogyakarta City', 'Java'],
  ['East Java', 41810, 48033, 'Surabaya', 'Java'],
  ['Banten', 12430, 9663, 'Serang', 'Java'],
  ['Bali', 4430, 5780, 'Denpasar', 'Bali & Nusa Tenggara'],
  ['West Nusa Tenggara', 5650, 20153, 'Mataram', 'Bali & Nusa Tenggara'],
  ['East Nusa Tenggara', 5660, 47932, 'Kupang', 'Bali & Nusa Tenggara'],
  ['West Kalimantan', 5810, 147307, 'Pontianak', 'Kalimantan'],
  ['Central Kalimantan', 2800, 153564, 'Palangka Raya', 'Kalimantan'],
  ['South Kalimantan', 4270, 38744, 'Banjarbaru', 'Kalimantan'],
  ['East Kalimantan', 4050, 129067, 'Samarinda', 'Kalimantan'],
  ['North Kalimantan', 750, 75468, 'Tanjung Selor', 'Kalimantan'],
  ['North Sulawesi', 2690, 13852, 'Manado', 'Sulawesi'],
  ['Central Sulawesi', 3130, 61841, 'Palu', 'Sulawesi'],
  ['South Sulawesi', 9460, 46717, 'Makassar', 'Sulawesi'],
  ['Southeast Sulawesi', 2790, 38068, 'Kendari', 'Sulawesi'],
  ['Gorontalo', 1200, 11257, 'Gorontalo City', 'Sulawesi'],
  ['West Sulawesi', 1470, 16787, 'Mamuju', 'Sulawesi'],
  ['Maluku', 1950, 46914, 'Ambon', 'Maluku & Papua'],
  ['North Maluku', 1360, 31982, 'Sofifi', 'Maluku & Papua'],
  ['West Papua', 570, 60275, 'Manokwari', 'Maluku & Papua'],
  ['Southwest Papua', 620, 39123, 'Sorong', 'Maluku & Papua'],
  ['Papua', 1060, 82681, 'Jayapura', 'Maluku & Papua'],
  ['Central Papua', 1420, 61073, 'Nabire', 'Maluku & Papua'],
  ['Highland Papua', 1470, 51213, 'Wamena', 'Maluku & Papua'],
  ['South Papua', 520, 117849, 'Merauke', 'Maluku & Papua'],
];

// Social indicators, annual.
export const LIFE_EXPECTANCY = [
  [2015, 70.8], [2016, 71.1], [2017, 71.4], [2018, 71.7], [2019, 72.0],
  [2020, 72.1], [2021, 72.2], [2022, 72.3], [2023, 72.4], [2024, 72.4],
];

export const HDI = [
  [2015, 69.55], [2016, 70.18], [2017, 70.81], [2018, 71.39], [2019, 71.92],
  [2020, 71.94], [2021, 72.29], [2022, 72.91], [2023, 74.36], [2024, 75.02],
];

export const SOCIAL_FACTS = [
  { label: 'Literacy rate', value: '96.7%', note: 'age 15+, 2023' },
  { label: 'Mean years of schooling', value: '9.0 years', note: 'age 25+, 2024' },
  { label: 'Expected years of schooling', value: '13.2 years', note: '2024' },
  { label: 'Infant mortality', value: '16.9 / 1,000', note: 'live births, 2024 estimate' },
  { label: 'Stunting prevalence', value: '19.8%', note: 'children under five, SSGI 2024' },
  { label: 'Health insurance cover', value: '98.5%', note: 'of population enrolled in JKN, 2024' },
  { label: 'Clean water access', value: '91.7%', note: 'households, 2024' },
  { label: 'Electricity access', value: '99.8%', note: 'households, 2024' },
];

// Environment indicators.
export const FOREST = [
  [2015, 51.1], [2017, 50.7], [2019, 50.1], [2021, 49.8], [2023, 49.6], [2024, 49.5],
];

export const ENERGY_MIX = [
  ['Coal', 42.1], ['Oil', 29.6], ['Natural gas', 17.4], ['Hydro', 3.4],
  ['Geothermal', 2.1], ['Solar & wind', 0.6], ['Biomass & other', 4.8],
];

export const ENVIRONMENT_FACTS = [
  { label: 'Forest area', value: '95.5 M ha', note: 'about half the land area' },
  { label: 'Deforestation', value: '175,400 ha', note: 'net loss in 2024, a record low' },
  { label: 'CO₂ emissions', value: '729 Mt', note: 'energy-related, 2023' },
  { label: 'Renewables share', value: '13.1%', note: 'of primary energy supply, 2024' },
  { label: 'Average rainfall', value: '2,700 mm', note: 'per year, equatorial climate' },
  { label: 'Active volcanoes', value: '127', note: 'monitored by the geological agency' },
  { label: 'Earthquakes felt', value: '7,800+', note: 'recorded events in 2024 (BMKG)' },
  { label: 'Protected areas', value: '27.4 M ha', note: 'national parks and reserves' },
];

export const SOURCES = [
  ['BPS — Statistics Indonesia', 'Population, labour, poverty, GDP and regional accounts; the national statistics office.'],
  ['Bank Indonesia', 'Inflation target, monetary and payment-system statistics.'],
  ['Ministry of Health (SSGI)', 'Nutrition survey: stunting and child-health indicators.'],
  ['APJII', 'Annual internet-user survey.'],
  ['BMKG', 'Meteorology, climatology and geophysics: rainfall and earthquakes.'],
  ['Ministry of Environment & Forestry', 'Forest cover, deforestation and protected areas.'],
  ['World Bank', 'Cross-country series used for GDP per capita and emissions checks.'],
];
