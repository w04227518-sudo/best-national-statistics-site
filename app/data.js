// Korea in Numbers — all figures verified against the sources named in
// Sources & Methods. Nothing here is estimated by us: every number below
// comes from one of those official releases. Figures are rounded for
// display; the rounded value is what the page shows, the source value is
// what the footnote cites.

// Annual series, 2019-2024 (World Bank WDI unless noted).
const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

const SERIES = {
  // Total population, mid-year (World Bank WDI SP.POP.TOTL).
  population: { label: 'Population', unit: 'persons', values: [51764822, 51836239, 51769539, 51672569, 51712619, 51751065], source: 'World Bank WDI' },
  // Total fertility rate, births per woman (World Bank WDI SP.DYN.TFRT.IN;
  // 2024 cross-checked with KOSTAT Birth Statistics in 2024, 2025-08-27).
  tfr: { label: 'Total fertility rate', unit: 'children per woman', values: [0.92, 0.84, 0.81, 0.78, 0.72, 0.75], source: 'World Bank WDI; KOSTAT / OECD' },
  // GDP, current US$ (World Bank WDI NY.GDP.MKTP.CD).
  gdpUsd: { label: 'GDP, current prices', unit: 'US$', values: [1751045752055, 1744070276373, 1942313560966, 1799363116867, 1844800934392, 1875388209407], source: 'World Bank WDI' },
  // GDP per capita, current US$ (World Bank WDI NY.GDP.PCAP.CD).
  gdpPc: { label: 'GDP per capita', unit: 'US$', values: [33827, 33646, 37518, 34822, 35674, 36239], source: 'World Bank WDI' },
  // Real GDP growth, % (Bank of Korea, National Accounts, chained 2020 prices).
  gdpGrowth: { label: 'Real GDP growth', unit: '% per year', values: [2.2, -0.7, 4.3, 2.6, 1.4, 2.0], source: 'Bank of Korea' },
  // Consumer price inflation, annual % (World Bank WDI FP.CPI.TOTL.ZG).
  cpi: { label: 'Consumer price inflation', unit: '% per year', values: [0.38, 0.54, 2.50, 5.09, 3.60, 2.32], source: 'World Bank WDI' },
  // Population aged 65 and over, % of total (World Bank WDI SP.POP.65UP.TO.ZS).
  aged65: { label: 'Population aged 65 and over', unit: '% of total', values: [15.06, 15.82, 16.66, 17.48, 18.34, 19.27], source: 'World Bank WDI' },
  // Population aged 0-14, % of total (World Bank WDI SP.POP.0014.TO.ZS).
  under15: { label: 'Population aged 0-14', unit: '% of total', values: [12.41, 12.11, 11.80, 11.41, 10.97, 10.57], source: 'World Bank WDI' },
  // Population aged 15-64, % of total (World Bank WDI SP.POP.1564.TO.ZS).
  workingAge: { label: 'Population aged 15-64', unit: '% of total', values: [72.53, 72.06, 71.54, 71.10, 70.69, 70.16], source: 'World Bank WDI' },
  // Exports of goods and services, current US$ (World Bank WDI NE.EXP.GNFS.CD).
  exportsGs: { label: 'Exports of goods and services', unit: 'US$', values: [648610576583, 603713417774, 764083221346, 815019022384, 762299062736, 831889172091], source: 'World Bank WDI' },
  // Imports of goods and services, current US$ (World Bank WDI NE.IMP.GNFS.CD).
  importsGs: { label: 'Imports of goods and services', unit: 'US$', values: [602460189255, 539436709934, 698601348291, 814936711591, 755197457230, 755486201522], source: 'World Bank WDI' },
  // Services value added, % of GDP (World Bank WDI NV.SRV.TOTL.ZS).
  servicesShare: { label: 'Services, value added', unit: '% of GDP', values: [56.94, 56.92, 56.90, 58.07, 58.88, 57.50], source: 'World Bank WDI' },
  // Industry (incl. construction) value added, % of GDP (WDI NV.IND.TOTL.ZS).
  industryShare: { label: 'Industry, value added', unit: '% of GDP', values: [33.65, 33.36, 33.15, 32.51, 32.52, 33.90], source: 'World Bank WDI' },
  // Agriculture, forestry and fishing value added, % of GDP (WDI NV.AGR.TOTL.ZS).
  agriShare: { label: 'Agriculture, forestry and fishing, value added', unit: '% of GDP', values: [1.51, 1.58, 1.67, 1.45, 1.45, 1.46], source: 'World Bank WDI' },
  // Unemployment, total, % of labour force (World Bank WDI SL.UEM.TOTL.NE.ZS,
  // national estimate). Headline card uses the Destatis 2024 figure instead.
  unempWb: { label: 'Unemployment, total (national estimate)', unit: '% of labour force', values: [3.75, 3.93, 3.64, 2.86, 2.67, 2.78], source: 'World Bank WDI' },
};

// Headline KPI cards on the Overview page. value is the display string;
// spark is the 2019-2024 series drawn as a mini line (see SERIES above).
const KPI = [
  { id: 'population', label: 'Population', value: '51.8M', sub: '+0.1% on 2023 · 1 Nov 2024', spark: 'population', sparkNote: 'millions, 2019–2024', source: '2024 Population and Housing Census, 2025-07-29', target: 'people', targetChart: 'popChart' },
  { id: 'tfr', label: 'Total fertility rate', value: '0.72', sub: 'children per woman · 2023, lowest in the world', spark: 'tfr', sparkNote: 'children per woman, 2019–2024', source: 'KOSTAT / OECD, 2023', target: 'people', targetChart: 'tfrChart' },
  { id: 'aged65', label: 'Aged 65 and over', value: '19.3%', sub: 'of the population · under-15s are 10.6%', spark: 'aged65', sparkNote: '% of population, 2019–2024', source: 'Destatis basic indicators, 2024', target: 'people', targetChart: 'ageChart' },
  { id: 'gdp', label: 'GDP', value: '$1,875.4B', sub: 'current prices · $36,239 per person', spark: 'gdpUsd', sparkNote: '$bn, 2019–2024', source: 'Destatis / World Bank, 2024', target: 'economy', targetChart: 'growthChart' },
  { id: 'growth', label: 'GDP growth', value: '2.0%', sub: 'real, 2024 · 1.4% in 2023', spark: 'gdpGrowth', sparkNote: '% per year, 2019–2024', source: 'Bank of Korea, 2024', target: 'economy', targetChart: 'growthChart' },
  { id: 'unemp', label: 'Unemployment rate', value: '2.6%', sub: '2024 · youth (15–29) 5.9%', spark: 'unempWb', sparkNote: 'World Bank national estimate, 2019–2024', source: 'Destatis basic indicators, 2024', target: 'economy', targetChart: 'tradeChart' },
  { id: 'cpi', label: 'Consumer price inflation', value: '2.3%', sub: '2024 · 3.6% in 2023', spark: 'cpi', sparkNote: '% per year, 2019–2024', source: 'Destatis / World Bank, 2024', target: 'economy', targetChart: 'tradeChart' },
  { id: 'exports', label: 'Goods exports', value: '$683.8B', sub: '2024, all-time high · imports $632.0B', spark: 'exportsGs', sparkNote: 'goods & services, $bn, 2019–2024', source: 'MOTIE, 2025-01-01', target: 'economy', targetChart: 'tradeChart' },
];

// Long population series for the Overview chart (World Bank WDI SP.POP.TOTL,
// mid-year estimates; 2024 census count on 1 Nov was 51.81M).
const POP_HISTORY = [
  { year: 1960, value: 25.0 }, { year: 1980, value: 38.1 },
  { year: 2000, value: 47.0 }, { year: 2010, value: 49.6 },
  { year: 2020, value: 51.8 }, { year: 2024, value: 51.8 },
];

// Fertility series for the People chart (World Bank WDI SP.DYN.TFRT.IN).
const TFR_HISTORY = [
  { year: 2015, value: 1.24 }, { year: 2018, value: 0.98 },
  { year: 2020, value: 0.84 }, { year: 2022, value: 0.78 },
  { year: 2023, value: 0.72 }, { year: 2024, value: 0.75 },
];

// Age structure, 2024 Population and Housing Census (1 Nov 2024, register
// census). Note: Destatis/World Bank mid-year basis gives 10.6 / 70.2 / 19.3;
// the census register count gives 10.5 / 70.0 / 19.5. Both are shown with
// their basis in Sources & Methods.
const AGE_STRUCTURE = [
  { group: 'Aged 0–14', share: 10.5, persons: '5.42M' },
  { group: 'Aged 15–64', share: 70.0, persons: '36.26M' },
  { group: 'Aged 65+', share: 19.5, persons: '10.12M' },
];

// Industry structure, 2023 (Destatis basic indicators: gross value added).
const INDUSTRY = [
  { sector: 'Services', share: 58.4 },
  { sector: 'Industry', share: 31.6 },
  { sector: 'Agriculture', share: 1.6 },
];

// Regions: population is resident registration, Ministry of the Interior and
// Safety, Dec 2024 (Daegu figure as published by Daegu Metropolitan City).
// GRDP growth is real, chained 2020 prices, Preliminary Results of Regional
// Income in 2024 (Ministry of Data and Statistics, released 2025-12-23).
const REGIONS = [
  { name: 'Gyeonggi-do', population: 13694685, grdpGrowth: 3.6, grdp: '651.4T won' },
  { name: 'Seoul', population: 9331828, grdpGrowth: 1.0, grdp: '—' },
  { name: 'Busan', population: 3266598, grdpGrowth: 2.7, grdp: '—' },
  { name: 'Incheon', population: 3021010, grdpGrowth: 3.1, grdp: '—' },
  { name: 'Daegu', population: 2400339, grdpGrowth: -0.8, grdp: '—' },
  { name: 'Gwangju', population: 1408422, grdpGrowth: 2.4, grdp: '—' },
];

// Latest releases on the Overview page.
const RELEASES = [
  { title: '2024 Population and Housing Census (register-based)', date: '2025-07-29', note: 'Population 51.81M on 1 Nov 2024; capital area 26.31M, 50.8%.' },
  { title: 'Birth Statistics in 2024', date: '2025-08-27', note: '238.3 thousand births, +3.6% on 2023; Seoul fertility 0.58.' },
  { title: 'Korea’s annual exports reach new highs in 2024', date: '2025-01-01', note: 'Goods exports $683.8B, all-time high; imports $632.0B.' },
  { title: 'Preliminary Results of Regional Income in 2024', date: '2025-12-23', note: 'Real GRDP growth: Gyeonggi 3.6%, Ulsan 3.4%, Jeonnam 3.4%.' },
  { title: 'National Accounts in the Year 2024 (Preliminary)', date: '2025-06-05', note: 'Real GDP growth 2.0% in 2024; GDP $1,875.4B.' },
];

// Full source list for the Sources & Methods page.
const SOURCES = [
  { what: 'Population, total and by age; households; capital area', who: 'Ministry of Data and Statistics (formerly Statistics Korea)', pub: '2024 Population and Housing Census (register-based census), released 2025-07-29', note: 'Counts as of 1 Nov 2024: 51.81M people (+0.1% YoY); working age 36.26M (70.0%); capital area 26.31M (50.8%); 1–2 person households 65.1% of general households; average household size 2.19.' },
  { what: 'Births and fertility, 2024', who: 'Ministry of Data and Statistics', pub: 'Birth Statistics in 2024, released 2025-08-27', note: '238.3 thousand live births (+3.6% YoY, first rise in nine years); Seoul total fertility rate 0.58, lowest of all regions.' },
  { what: 'Population, GDP, fertility, age structure, trade and prices, 2019–2024', who: 'World Bank', pub: 'World Development Indicators (accessed Nov 2026)', note: 'Indicators SP.POP.TOTL, SP.DYN.TFRT.IN, NY.GDP.MKTP.CD, NY.GDP.PCAP.CD, FP.CPI.TOTL.ZG, SP.POP.65UP.TO.ZS, SP.POP.0014.TO.ZS, SP.POP.1564.TO.ZS, NE.EXP.GNFS.CD, NE.IMP.GNFS.CD, NV.SRV.TOTL.ZS, NV.IND.TOTL.ZS, NV.AGR.TOTL.ZS, SL.UEM.TOTL.NE.ZS. Mid-year estimates; may differ slightly from census counts.' },
  { what: 'GDP, GDP per capita, growth, inflation, unemployment, industry shares, age shares', who: 'Destatis (German Federal Statistical Office)', pub: 'Basic indicators: Korea, Republic of (international statistics)', note: 'GDP $1,875.4B and $36,239 per capita (2024); real growth 2.0% (2024); CPI 2.3% (2024); unemployment 2.6%, youth 5.9% (2024); services 58.4%, industry 31.6%, agriculture 1.6% of GDP (2023); aged 65+ 19.3%, under 15 10.6% (2024); fertility 0.72 (2023).' },
  { what: 'Real GDP growth, 2019–2024', who: 'Bank of Korea', pub: 'National Accounts (chained 2020 prices); National Accounts in the Year 2024 (preliminary), released 2025-06-05', note: 'Real GDP rose 2.0% in 2024, after 1.4% in 2023.' },
  { what: 'Goods exports and imports, 2024', who: 'Ministry of Trade, Industry and Energy (MOTIE)', pub: 'Korea’s annual exports reach new highs in 2024, released 2025-01-01', note: 'Goods exports $683.8B, an all-time high (previous high $683.6B in 2022); imports $632.0B; goods surplus $51.8B.' },
  { what: 'Fertility in international comparison', who: 'OECD', pub: 'Society at a Glance 2024, Korea country note (2024-06-27); OECD Economic Surveys: Korea 2026', note: '2023 total fertility rate 0.72, the lowest among OECD countries; OECD average 1.51. Population 51.8M, under-15 10.6%, over-65 19.3% (2024).' },
  { what: 'Regional population (resident registration, Dec 2024)', who: 'Ministry of the Interior and Safety; Daegu Metropolitan City', pub: 'Resident registration counts, Dec 2024', note: 'Gyeonggi 13,694,685; Seoul 9,331,828; Busan 3,266,598; Incheon 3,021,010; Daegu 2,400,339; Gwangju 1,408,422.' },
  { what: 'Regional GDP and growth, 2024', who: 'Ministry of Data and Statistics', pub: 'Preliminary Results of Regional Income in 2024, released 2025-12-23', note: 'National GRDP 2,561 trillion won (+6.2% nominal); real GRDP growth by region, chained 2020 prices: Gyeonggi 3.6%, Ulsan 3.4%, Jeonnam 3.4%, Seoul 1.0%, Busan 2.7%, Incheon 3.1%, Daegu −0.8%, Gwangju 2.4%.' },
];
