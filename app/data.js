// Aldoria in numbers: the single source of truth for every page of this site.
// Every figure below is invented for the fictional Republic of Aldoria and is
// published here as the National Statistics Office of Aldoria (NSOA) series.
// Nothing here claims to describe any real country. Series run 2019-2025 and
// are kept consistent with each other: regional populations add up to the
// national total, regional GDP adds up to national GDP, and sector shares add
// up to 100. Derived figures (GDP per head, inflation from the CPI index) are
// computed from these series at render time, never typed twice.

var NSO = {
  country: 'Aldoria',
  office: 'National Statistics Office of Aldoria',
  officeShort: 'NSOA',
  currency: 'aldor',
  currencyCode: 'ALD',
  years: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
  latestYear: 2025,

  // National series. Each array lines up with `years` above.
  series: {
    population: { label: 'Population', unit: 'million people', values: [8.42, 8.47, 8.52, 8.58, 8.63, 8.67, 8.71], decimals: 2, source: 'NSOA, Population Register, annual estimate at 1 July' },
    gdp: { label: 'Gross domestic product', unit: 'billion ALD, current prices', values: [412.6, 418.9, 436.2, 462.8, 481.5, 499.7, 518.3], decimals: 1, source: 'NSOA, National Accounts, September 2025 release' },
    gdpGrowth: { label: 'GDP growth', unit: '% change on previous year, volume', values: [2.1, 1.5, 4.1, 6.1, 4.0, 3.8, 3.7], decimals: 1, changeSuffix: 'points', source: 'NSOA, National Accounts, September 2025 release' },
    unemployment: { label: 'Unemployment rate', unit: '% of labour force, aged 15-64', values: [7.1, 8.4, 7.8, 6.3, 5.4, 4.9, 4.6], decimals: 1, changeSuffix: 'points', source: 'NSOA, Labour Force Survey, quarterly' },
    employment: { label: 'People in work', unit: 'million people', values: [3.94, 3.86, 3.95, 4.08, 4.17, 4.23, 4.28], decimals: 2, source: 'NSOA, Labour Force Survey, quarterly' },
    cpi: { label: 'Consumer prices index', unit: 'index, 2019 = 100', values: [100.0, 101.8, 104.6, 110.2, 115.9, 118.7, 121.4], decimals: 1, source: 'NSOA, Consumer Prices, monthly' },
    inflation: { label: 'Inflation', unit: '% change in CPI on a year earlier', values: [null, 1.8, 2.7, 5.4, 5.2, 2.4, 2.3], decimals: 1, changeSuffix: 'points', source: 'NSOA, Consumer Prices, monthly' },
    medianWage: { label: 'Median monthly wage', unit: 'ALD, gross, full-time employees', values: [3412, 3478, 3615, 3790, 3962, 4088, 4205], decimals: 0, source: 'NSOA, Earnings Survey, annual' },
    lifeExpectancy: { label: 'Life expectancy at birth', unit: 'years', values: [78.4, 78.1, 78.3, 78.9, 79.2, 79.4, 79.6], decimals: 1, changeSuffix: 'years', source: 'NSOA, Vital Statistics, annual' },
    hospitalBeds: { label: 'Hospital beds', unit: 'beds per 10,000 people', values: [41.2, 41.8, 42.5, 43.1, 43.9, 44.4, 44.8], decimals: 1, source: 'NSOA, Health Accounts, annual' },
    primaryEnrolment: { label: 'Primary school enrolment', unit: '% of children aged 6-11', values: [98.1, 98.3, 98.5, 98.7, 98.9, 99.0, 99.2], decimals: 1, source: 'NSOA, Education Statistics, annual' },
    tertiaryEnrolment: { label: 'Tertiary enrolment', unit: '% of people aged 18-24', values: [54.3, 55.1, 56.8, 58.4, 59.9, 60.7, 61.8], decimals: 1, source: 'NSOA, Education Statistics, annual' },
    exports: { label: 'Exports of goods', unit: 'billion ALD', values: [96.4, 88.7, 101.3, 112.8, 118.4, 123.1, 128.7], decimals: 1, source: 'NSOA, Trade in Goods, monthly' },
    imports: { label: 'Imports of goods', unit: 'billion ALD', values: [101.2, 94.5, 106.9, 117.6, 122.9, 127.4, 131.9], decimals: 1, source: 'NSOA, Trade in Goods, monthly' }
  },

  // Employment by sector, latest year. Shares add to 100.0.
  sectors2025: [
    { name: 'Services', share: 68.4, note: 'Shops, transport, health, schools and public services employ just over two in three workers.' },
    { name: 'Industry', share: 21.7, note: 'Food processing, timber, textiles and the port workshops of Eastmere.' },
    { name: 'Agriculture', share: 9.9, note: 'Grain, orchards and dairy across the Southridge plains.' }
  ],

  // Six regions. Populations add to 8.71 million and GDP adds to 518.3 billion
  // ALD in 2025, matching the national series above.
  regions: [
    { name: 'Northvale', pop: 2.31, gdp: 138.2, unemployment: 4.1, capital: 'Kestrel City', note: 'The capital region: government, finance and the university quarter.' },
    { name: 'Eastmere', pop: 1.84, gdp: 104.6, unemployment: 4.8, capital: 'Portmere', note: 'The port region: shipping, fish processing and the ferry yards.' },
    { name: 'Southridge', pop: 1.52, gdp: 82.4, unemployment: 4.4, capital: 'Halford', note: 'Grain plains and orchards; the breadbasket of Aldoria.' },
    { name: 'Westford', pop: 1.18, gdp: 71.9, unemployment: 5.2, capital: 'Dunmere', note: 'Timber, quarries and the hill farms of the west.' },
    { name: 'Central Aldoria', pop: 1.06, gdp: 68.5, unemployment: 4.9, capital: 'Aldor Falls', note: 'Market towns along the river Aldor.' },
    { name: 'Isles of Tarn', pop: 0.80, gdp: 52.7, unemployment: 5.6, capital: 'Tarnwick', note: 'Five inhabited islands; fishing, ferries and summer visitors.' }
  ],

  // What it costs to live: average prices the CPI basket tracks, 2025.
  basket2025: [
    { item: 'Loaf of rye bread, 800 g', price: 2.40 },
    { item: 'Litre of milk', price: 1.15 },
    { item: 'Dozen eggs', price: 3.85 },
    { item: 'Kilo of potatoes', price: 0.95 },
    { item: 'Kilo of apples', price: 2.60 },
    { item: 'Monthly bus pass, Kestrel City', price: 48.00 },
    { item: 'Litre of petrol', price: 1.72 },
    { item: 'Cinema ticket', price: 11.50 }
  ],

  // Latest releases and what comes next. Dates are the NSOA release calendar.
  releases: [
    { date: '2026-11-25', title: 'Consumer prices, October 2026: inflation eases to 2.1%', topic: 'Prices', page: 'prices.html' },
    { date: '2026-11-18', title: 'Labour Force Survey, third quarter 2026: unemployment holds at 4.5%', topic: 'Labour', page: 'labour.html' },
    { date: '2026-11-11', title: 'Population estimate, 1 July 2026: Aldoria passes 8.75 million', topic: 'Population', page: 'population.html' },
    { date: '2026-10-28', title: 'National accounts, third quarter 2026: economy grows 3.4% on a year earlier', topic: 'Economy', page: 'economy.html' },
    { date: '2026-10-14', title: 'Health accounts 2025: hospital beds reach 44.8 per 10,000 people', topic: 'Health', page: 'health.html' },
    { date: '2026-09-30', title: 'Education statistics 2025: tertiary enrolment reaches 61.8%', topic: 'Education', page: 'education.html' }
  ],
  upcoming: [
    { date: '2026-12-09', title: 'Consumer prices, November 2026', topic: 'Prices' },
    { date: '2026-12-16', title: 'Labour Force Survey, October 2026', topic: 'Labour' },
    { date: '2027-01-13', title: 'National accounts, fourth quarter 2026', topic: 'Economy' },
    { date: '2027-01-27', title: 'Population estimate, 1 January 2027', topic: 'Population' }
  ]
};

// Helpers the pages share. Derived figures are computed here so no page
// ever types a number that disagrees with the series above.
NSO.value = function (key, year) {
  var s = NSO.series[key];
  if (!s) return null;
  var i = NSO.years.indexOf(year);
  return i < 0 ? null : s.values[i];
};
NSO.gdpPerHead = function (year) {
  var gdp = NSO.value('gdp', year);
  var pop = NSO.value('population', year);
  if (gdp === null || pop === null) return null;
  return Math.round((gdp * 1000) / pop);
};
NSO.format = function (n, decimals) {
  if (n === null || n === undefined) return '—';
  return n.toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
};
NSO.change = function (key, year) {
  var i = NSO.years.indexOf(year);
  if (i <= 0) return null;
  var s = NSO.series[key];
  if (!s || s.values[i] === null || s.values[i - 1] === null) return null;
  return ((s.values[i] / s.values[i - 1]) - 1) * 100;
};
