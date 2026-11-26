// NusaStat data: every figure is a real published statistic.
// Sources are listed in SOURCES and on the Sources page (#/sources).
// Figures come from BPS (Statistics Indonesia) official releases unless
// another publisher is named. Years are the reference year of each figure.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'Indonesia in numbers',
  capital: 'Jakarta',
  capitalNote: 'Nusantara is being built as the new capital.',
  currency: 'Indonesian rupiah (IDR)',
  landAreaKm2: 1890180,
  islands: '17,000+',
  timeZones: ['WIB (UTC+7)', 'WITA (UTC+8)', 'WIT (UTC+9)'],
  provinces: 38,
  regenciesCities: 514,
};

// Headline indicators shown on the home page. Each carries its value,
// unit, reference year, publisher and a one-line note for the reader.
export const HEADLINE = [
  {
    id: 'population',
    label: 'Population',
    value: 284.4,
    display: '284.4m',
    unit: 'people',
    year: 2025,
    source: 'BPS, mid-2025 estimate',
    note: '4th most populous country in the world.',
    page: '#/population',
  },
  {
    id: 'gdp',
    label: 'GDP',
    value: 23821.1,
    display: 'Rp23,821T',
    unit: 'trillion rupiah',
    year: 2025,
    source: 'BPS, Feb 2026',
    note: 'Nominal GDP at current prices.',
    page: '#/economy',
  },
  {
    id: 'growth',
    label: 'Economic growth',
    value: 5.11,
    display: '5.11%',
    unit: 'year on year',
    year: 2025,
    source: 'BPS, Feb 2026',
    note: 'Fastest annual pace since 2022.',
    page: '#/economy',
  },
  {
    id: 'gdpPerCapita',
    label: 'GDP per capita',
    value: 83.7,
    display: 'Rp83.7m',
    unit: 'rupiah (US$5,083)',
    year: 2025,
    source: 'BPS, Feb 2026',
    note: 'Up from Rp78.6m in 2024.',
    page: '#/economy',
  },
  {
    id: 'inflation',
    label: 'Inflation',
    value: 2.92,
    display: '2.92%',
    unit: 'per year',
    year: 2025,
    source: 'BPS',
    note: 'Inside Bank Indonesia’s 1.5–3.5% target range.',
    page: '#/prices',
  },
  {
    id: 'unemployment',
    label: 'Unemployment rate',
    value: 4.76,
    display: '4.76%',
    unit: 'of the labour force',
    year: 'Feb 2025',
    source: 'BPS Sakernas',
    note: 'Lowest since 1997; 4.85% in August 2025.',
    page: '#/labour',
  },
  {
    id: 'poverty',
    label: 'Poverty rate',
    value: 8.47,
    display: '8.47%',
    unit: 'of the population',
    year: 'Mar 2025',
    source: 'BPS Susenas',
    note: '23.85 million people; 8.25% by September 2025.',
    page: '#/welfare',
  },
  {
    id: 'hdi',
    label: 'Human Development Index',
    value: 75.9,
    display: '75.90',
    unit: 'index, 0–100',
    year: 2025,
    source: 'BPS, Nov 2025',
    note: 'Up 0.88 points on 2024; “high” human development.',
    page: '#/welfare',
  },
];

// Population in millions. 2010 and 2020 are census counts; later years
// are BPS estimates. Source: BPS Population Census 2010/2020 and
// BPS mid-year estimates via Profil Kesehatan Indonesia 2025.
export const POPULATION_SERIES = [
  { year: 2010, value: 237.6 },
  { year: 2020, value: 270.2 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
  { year: 2025, value: 284.4 },
];

// Age structure 2024, percent of population. Source: UN World
// Population Prospects 2024.
export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 24.6, note: 'Children' },
  { group: '15–64 years', share: 68.1, note: 'Working age' },
  { group: '65+ years', share: 7.3, note: 'Older people' },
];

export const DEMOGRAPHY = {
  medianAge: 30.1,
  medianAgeYear: 2024,
  urbanShare: 59.0,
  urbanYear: 2024,
  density: 150,
  densityNote: 'people per km², mid-2025 (284.4m over 1,890,180 km²)',
  javaShare: 55.6,
  javaShareYear: 2025,
  growthRate: 0.79,
  growthRateYear: 2025,
};

// Island-group populations, mid-2025 (BPS via Wikipedia).
export const ISLAND_GROUPS = [
  { name: 'Java', population: 158079100, share: 55.6 },
  { name: 'Sumatra', population: 62259500, share: 21.9 },
  { name: 'Sulawesi', population: 21044800, share: 7.4 },
  { name: 'Kalimantan', population: 17951300, share: 6.3 },
  { name: 'Nusa Tenggara', population: 15935000, share: 5.6 },
  { name: 'Papua', population: 5824500, share: 2.0 },
  { name: 'Maluku', population: 3344200, share: 1.2 },
];

// GDP growth, percent per year, 2020–2025. Source: BPS.
export const GDP_GROWTH = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.69 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// GDP per capita, million rupiah. Source: BPS.
export const GDP_PER_CAPITA = [
  { year: 2022, value: 71.0 },
  { year: 2023, value: 75.0 },
  { year: 2024, value: 78.6 },
  { year: 2025, value: 83.7 },
];

// Shares of GDP at current prices, 2025, percent. Source: BPS,
// Official Statistics News No. 18/02/Th. XXIX, 5 February 2026.
export const GDP_SECTORS = [
  { name: 'Manufacturing', share: 19.07, growth: 5.3 },
  { name: 'Wholesale & retail trade', share: 13.17, growth: 5.49 },
  { name: 'Agriculture, forestry & fishing', share: 13.1, growth: 0.67 },
  { name: 'Construction', share: 9.83, growth: 7.02 },
  { name: 'Mining & quarrying', share: 8.75, growth: -0.66 },
  { name: 'All other industries', share: 36.08, growth: null },
];

export const ECONOMY_NOTES = [
  'Q4 2025 grew 5.39% year on year, the strongest quarter of the year.',
  'Other services grew fastest in 2025 at 9.93%, then business activities at 9.10% and transport & storage at 8.78%.',
  'Mining and quarrying was the only industry to contract in 2025, down 0.66%.',
  'The five largest industries together make up 63.92% of GDP.',
];

// Consumer price inflation, percent per year. Source: BPS.
export const INFLATION_SERIES = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
  { year: 2025, value: 2.92 },
];

export const PRICES_NOTES = [
  'Inflation peaked at 5.51% in 2022 after the fuel-subsidy adjustment, then fell back inside Bank Indonesia’s target range.',
  'Bank Indonesia targets inflation of 2.5% ± 1 point (1.5–3.5%).',
  'Food is the most sensitive part of the basket for low-income households: the food poverty line was Rp454,299 per person per month in March 2025.',
];

// Open unemployment rate, percent of labour force, August survey.
// Source: BPS Sakernas. February 2025: 4.76% (men 4.98%, women 4.41%).
export const UNEMPLOYMENT_SERIES = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
  { year: 2025, value: 4.85 },
];

export const LABOUR = {
  feb2025: 4.76,
  maleFeb2025: 4.98,
  femaleFeb2025: 4.41,
  informalShare: 57.8,
  informalYear: 'Aug 2025',
  partTimeShare: 24.77,
  underemployedShare: 7.91,
  underemployedMillion: 11.6,
  avgWageRp: 3330000,
  avgWageNote: 'Average monthly wage of employees, Aug 2025 (BPS Sakernas).',
};

// Poverty rate, percent of population, September survey. Source: BPS.
export const POVERTY_SERIES = [
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
  { year: 2025, value: 8.25 },
];

export const POVERTY = {
  mar2025: 8.47,
  mar2025Million: 23.85,
  urbanMar2025: 6.73,
  ruralMar2025: 11.03,
  povertyLineRp: 609160,
  povertyLineNote: 'per person per month, March 2025 (food Rp454,299 + non-food Rp154,861)',
  extremeMar2025: 0.85,
  extremeMillion: 2.38,
};

// Human Development Index, 0–100. Source: BPS.
export const HDI_SERIES = [
  { year: 2020, value: 72.81 },
  { year: 2021, value: 73.16 },
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.9 },
];

// HDI components, 2025. Source: BPS, Nov 2025.
export const HDI_COMPONENTS = [
  { name: 'Life expectancy at birth', value: '74.47 years', change: '+0.32 years on 2024' },
  { name: 'Expected years of schooling', value: '13.30 years', change: '+0.09 years on 2024' },
  { name: 'Mean years of schooling', value: '9.07 years', change: '+0.22 years on 2024' },
  { name: 'Adjusted real expenditure per capita', value: 'Rp12,802,000 / year', change: '+Rp461,000 on 2024' },
];

export const LIFE_EXPECTANCY = [
  { year: 2020, value: 73.37 },
  { year: 2021, value: 73.46 },
  { year: 2022, value: 73.7 },
  { year: 2023, value: 73.93 },
  { year: 2024, value: 74.15 },
  { year: 2025, value: 74.47 },
];

// The 38 provinces. Population and land area are BPS mid-2025 figures
// (via Wikipedia “Provinces of Indonesia”, which cites BPS); density is
// population over land area as published there.
export const PROVINCES = [
  { name: 'Aceh', id: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', population: 5626000, area: 56835.02, density: 99 },
  { name: 'North Sumatra', id: 'Sumatera Utara', capital: 'Medan', island: 'Sumatra', population: 15785800, area: 72437.76, density: 218 },
  { name: 'West Sumatra', id: 'Sumatera Barat', capital: 'Padang', island: 'Sumatra', population: 5914300, area: 42107.67, density: 140 },
  { name: 'Riau', id: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', population: 6811200, area: 89900.78, density: 76 },
  { name: 'Jambi', id: 'Jambi', capital: 'Jambi', island: 'Sumatra', population: 3768500, area: 49023.04, density: 77 },
  { name: 'South Sumatra', id: 'Sumatera Selatan', capital: 'Palembang', island: 'Sumatra', population: 8928500, area: 86771.92, density: 103 },
  { name: 'Bengkulu', id: 'Bengkulu', capital: 'Bengkulu', island: 'Sumatra', population: 2138000, area: 20122.21, density: 106 },
  { name: 'Lampung', id: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', population: 9522900, area: 33570.76, density: 284 },
  { name: 'Bangka Belitung Islands', id: 'Kepulauan Bangka Belitung', capital: 'Pangkal Pinang', island: 'Sumatra', population: 1550800, area: 16690.23, density: 93 },
  { name: 'Riau Islands', id: 'Kepulauan Riau', capital: 'Tanjung Pinang', island: 'Sumatra', population: 2213500, area: 8170.38, density: 268 },
  { name: 'Jakarta', id: 'DKI Jakarta', capital: 'Jakarta', island: 'Java', population: 10678000, area: 661.53, density: 16155 },
  { name: 'West Java', id: 'Jawa Barat', capital: 'Bandung', island: 'Java', population: 50759000, area: 37053.33, density: 1370 },
  { name: 'Central Java', id: 'Jawa Tengah', capital: 'Semarang', island: 'Java', population: 38233900, area: 34347.43, density: 1113 },
  { name: 'Yogyakarta', id: 'DI Yogyakarta', capital: 'Yogyakarta', island: 'Java', population: 3781500, area: 3170.36, density: 1193 },
  { name: 'East Java', id: 'Jawa Timur', capital: 'Surabaya', island: 'Java', population: 42089300, area: 48055.88, density: 876 },
  { name: 'Banten', id: 'Banten', capital: 'Serang', island: 'Java', population: 12537400, area: 9355.88, density: 1341 },
  { name: 'Bali', id: 'Bali', capital: 'Denpasar', island: 'Nusa Tenggara', population: 4461300, area: 5582.83, density: 798 },
  { name: 'West Nusa Tenggara', id: 'Nusa Tenggara Barat', capital: 'Mataram', island: 'Nusa Tenggara', population: 5731100, area: 19631.99, density: 291 },
  { name: 'East Nusa Tenggara', id: 'Nusa Tenggara Timur', capital: 'Kupang', island: 'Nusa Tenggara', population: 5742600, area: 46378.11, density: 124 },
  { name: 'West Kalimantan', id: 'Kalimantan Barat', capital: 'Pontianak', island: 'Kalimantan', population: 5766000, area: 147018.06, density: 39 },
  { name: 'Central Kalimantan', id: 'Kalimantan Tengah', capital: 'Palangka Raya', island: 'Kalimantan', population: 2845000, area: 153430.36, density: 19 },
  { name: 'South Kalimantan', id: 'Kalimantan Selatan', capital: 'Banjarbaru', island: 'Kalimantan', population: 4323300, area: 37125.43, density: 116 },
  { name: 'East Kalimantan', id: 'Kalimantan Timur', capital: 'Samarinda', island: 'Kalimantan', population: 4267600, area: 126951.76, density: 34 },
  { name: 'North Kalimantan', id: 'Kalimantan Utara', capital: 'Tanjung Selor', island: 'Kalimantan', population: 749400, area: 69900.89, density: 11 },
  { name: 'North Sulawesi', id: 'Sulawesi Utara', capital: 'Manado', island: 'Sulawesi', population: 2721400, area: 14488.43, density: 188 },
  { name: 'Central Sulawesi', id: 'Sulawesi Tengah', capital: 'Palu', island: 'Sulawesi', population: 3156100, area: 61496.98, density: 51 },
  { name: 'South Sulawesi', id: 'Sulawesi Selatan', capital: 'Makassar', island: 'Sulawesi', population: 9563100, area: 45323.98, density: 211 },
  { name: 'Southeast Sulawesi', id: 'Sulawesi Tenggara', capital: 'Kendari', island: 'Sulawesi', population: 2836700, area: 36139.3, density: 78 },
  { name: 'Gorontalo', id: 'Gorontalo', capital: 'Gorontalo', island: 'Sulawesi', population: 1242200, area: 12024.98, density: 103 },
  { name: 'West Sulawesi', id: 'Sulawesi Barat', capital: 'Mamuju', island: 'Sulawesi', population: 1525300, area: 16590.67, density: 92 },
  { name: 'Maluku', id: 'Maluku', capital: 'Ambon', island: 'Maluku', population: 1970600, area: 46133.83, density: 43 },
  { name: 'North Maluku', id: 'Maluku Utara', capital: 'Sofifi', island: 'Maluku', population: 1373800, area: 31465.98, density: 42 },
  { name: 'Papua', id: 'Papua', capital: 'Jayapura', island: 'Papua', population: 1073600, area: 81383.32, density: 13 },
  { name: 'West Papua', id: 'Papua Barat', capital: 'Manokwari', island: 'Papua', population: 587600, area: 60308.59, density: 10 },
  { name: 'South Papua', id: 'Papua Selatan', capital: 'Merauke', island: 'Papua', population: 549700, area: 117858.97, density: 5 },
  { name: 'Central Papua', id: 'Papua Tengah', capital: 'Nabire', island: 'Papua', population: 1492300, area: 61079.59, density: 24 },
  { name: 'Highland Papua', id: 'Papua Pegunungan', capital: 'Wamena', island: 'Papua', population: 1484900, area: 52508.66, density: 29 },
  { name: 'Southwest Papua', id: 'Papua Barat Daya', capital: 'Sorong', island: 'Papua', population: 636400, area: 39103.06, density: 16 },
];

// Latest releases: what was published, when, and where to read it.
export const RELEASES = [
  { date: '5 Feb 2026', title: 'Economic Growth, Q4 2025: 5.11% for the year', publisher: 'BPS', page: '#/economy' },
  { date: '5 Nov 2025', title: 'Human Development Index 2025: 75.90', publisher: 'BPS', page: '#/welfare' },
  { date: '25 Jul 2025', title: 'Poverty Profile, March 2025: 8.47%', publisher: 'BPS', page: '#/welfare' },
  { date: '5 May 2025', title: 'Labour Situation, February 2025: unemployment 4.76%', publisher: 'BPS', page: '#/labour' },
  { date: '15 Nov 2024', title: 'Human Development Index 2024: 75.02', publisher: 'BPS', page: '#/welfare' },
  { date: '5 Feb 2025', title: 'Economic Growth, Q4 2024: 5.03% for the year', publisher: 'BPS', page: '#/economy' },
];

export const SOURCES = [
  {
    publisher: 'BPS — Statistics Indonesia',
    items: [
      'Economic Growth Q4 2025, Official Statistics News No. 18/02/Th. XXIX, 5 February 2026 — GDP, growth, sector shares, GDP per capita.',
      'Economic Growth Q4 2024, Official Statistics News No. 17/02/Th. XXVIII, 5 February 2025 — GDP 2024 and sector shares.',
      'Poverty Profile March 2025, Official Statistics News No. 63/07/Th. XXVIII, 25 July 2025 — poverty rate, poverty line, extreme poverty.',
      'Labour Situation February 2025, Official Statistics News No. 44/05/Th. XXVIII, 5 May 2025 — unemployment rate by sex.',
      'Human Development Index 2025, Official Statistics News No. 104/11/Th. XXVIII, 5 November 2025 — HDI and its components.',
      'Human Development Index 2024, Official Statistics News No. 85/11/Th. XXVII, 15 November 2024 — HDI 2024.',
      'National Labour Force Survey (Sakernas), August 2025 — informal work, part-time work, underemployment, average wage.',
      'National Socio-Economic Survey (Susenas), March and September 2025 — poverty series.',
      'Consumer Price Index releases, 2020–2025 — annual inflation.',
    ],
  },
  {
    publisher: 'United Nations',
    items: [
      'World Population Prospects 2024 — population 2024–2025, age structure, median age, urban share.',
    ],
  },
  {
    publisher: 'Ministry of Health of Indonesia',
    items: [
      'Profil Kesehatan Indonesia 2025 — province populations, mid-2025 (BPS-based).',
    ],
  },
  {
    publisher: 'Wikipedia — “Provinces of Indonesia”',
    items: [
      'Province populations, land areas and densities, mid-2025, as compiled from BPS; island-group totals.',
    ],
  },
];

export const METHODS = [
  'Population figures for 2010 and 2020 are census counts; later years are BPS mid-year estimates. The 2025 total (284.4 million) is the BPS mid-year estimate; the UN World Population Prospects 2024 medium variant puts it at 285.7 million.',
  'GDP is at current market prices unless a growth rate is given, in which case it is at constant 2010 prices. GDP per capita divides GDP by the mid-year population.',
  'The unemployment rate is the open unemployment rate (TPT) from the National Labour Force Survey (Sakernas): people with no work at all in the survey week, as a share of the labour force.',
  'The poverty rate counts people whose monthly per-capita expenditure falls below the poverty line (food plus non-food minimums). The line is set separately for urban and rural areas.',
  'The Human Development Index combines life expectancy, schooling (expected and mean years) and adjusted real expenditure per capita, on a 0–100 scale.',
  'Province densities are population divided by land area. Jakarta’s density (16,155 people per km²) is the highest in the country; South Papua’s (5) is the lowest.',
  'Figures are rounded as published; shares may not sum to 100% because of rounding.',
];
