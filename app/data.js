// Nusantara Data — figures for Indonesia, 2024.
// Sources: Badan Pusat Statistik (BPS) and the World Bank (WDI).
// Population and labour figures are BPS; GDP in US dollars is World Bank WDI.
// All figures are 2024 unless a year is stated.

export const INDICATORS = [
  { key: 'population', label: 'Population', value: '281.6M', note: 'BPS, mid-2024', change: '+0.82% on 2023' },
  { key: 'gdp', label: 'GDP (nominal)', value: '$1,396B', note: 'World Bank, 2024', change: 'Rp 22,139 trillion' },
  { key: 'gdpCapita', label: 'GDP per capita', value: '$4,958', note: 'World Bank, 2024', change: '+4.2% on 2023' },
  { key: 'growth', label: 'GDP growth', value: '5.03%', note: 'BPS, 2024', change: '5.05% in 2023' },
  { key: 'inflation', label: 'Inflation (Dec, yoy)', value: '1.57%', note: 'BPS, Dec 2024', change: '2.61% in Dec 2023' },
  { key: 'unemployment', label: 'Open unemployment', value: '4.91%', note: 'BPS, Aug 2024', change: '7.47M people' },
  { key: 'poverty', label: 'Poverty rate', value: '9.03%', note: 'BPS, Mar 2024', change: '25.22M people' },
  { key: 'workforce', label: 'Labour force', value: '152.1M', note: 'BPS, Aug 2024', change: '215.4M working-age' },
];

// Real GDP growth, % year on year (BPS).
export const GROWTH = [
  { year: 2015, v: 4.88 }, { year: 2016, v: 5.03 }, { year: 2017, v: 5.07 },
  { year: 2018, v: 5.17 }, { year: 2019, v: 5.02 }, { year: 2020, v: -2.07 },
  { year: 2021, v: 3.70 }, { year: 2022, v: 5.31 }, { year: 2023, v: 5.05 },
  { year: 2024, v: 5.03 },
];

// Consumer price inflation, % year on year, December (BPS).
export const INFLATION = [
  { year: 2015, v: 3.35 }, { year: 2016, v: 3.02 }, { year: 2017, v: 3.61 },
  { year: 2018, v: 3.13 }, { year: 2019, v: 2.72 }, { year: 2020, v: 1.68 },
  { year: 2021, v: 1.87 }, { year: 2022, v: 5.51 }, { year: 2023, v: 2.61 },
  { year: 2024, v: 1.57 },
];

// Share of GDP by sector, % (BPS, 2024, current prices).
export const SECTORS = [
  { name: 'Manufacturing', v: 18.7 },
  { name: 'Wholesale & retail trade', v: 13.0 },
  { name: 'Agriculture, forestry & fishing', v: 12.5 },
  { name: 'Construction', v: 10.0 },
  { name: 'Mining & quarrying', v: 8.5 },
  { name: 'Information & communication', v: 7.4 },
  { name: 'Transport & storage', v: 5.9 },
  { name: 'Finance & insurance', v: 4.5 },
  { name: 'Public admin & defence', v: 3.9 },
  { name: 'Other services', v: 15.6 },
];

// Provinces, 2024. Population in millions (BPS estimates), area in km2, capital.
// Density is people per km2, computed from the two.
export const PROVINCES = [
  { name: 'West Java', pop: 49.94, area: 35378, capital: 'Bandung', region: 'Java' },
  { name: 'East Java', pop: 41.81, area: 47803, capital: 'Surabaya', region: 'Java' },
  { name: 'Central Java', pop: 37.89, area: 32801, capital: 'Semarang', region: 'Java' },
  { name: 'North Sumatra', pop: 15.59, area: 72981, capital: 'Medan', region: 'Sumatra' },
  { name: 'Banten', pop: 12.43, area: 9663, capital: 'Serang', region: 'Java' },
  { name: 'Jakarta', pop: 10.56, area: 664, capital: 'Jakarta', region: 'Java' },
  { name: 'South Sulawesi', pop: 9.48, area: 46717, capital: 'Makassar', region: 'Sulawesi' },
  { name: 'Lampung', pop: 9.36, area: 34624, capital: 'Bandar Lampung', region: 'Sumatra' },
  { name: 'South Sumatra', pop: 8.99, area: 91592, capital: 'Palembang', region: 'Sumatra' },
  { name: 'Riau', pop: 6.94, area: 87024, capital: 'Pekanbaru', region: 'Sumatra' },
  { name: 'West Kalimantan', pop: 5.99, area: 147307, capital: 'Pontianak', region: 'Kalimantan' },
  { name: 'West Sumatra', pop: 5.76, area: 42013, capital: 'Padang', region: 'Sumatra' },
  { name: 'East Nusa Tenggara', pop: 5.66, area: 47931, capital: 'Kupang', region: 'Nusa Tenggara' },
  { name: 'West Nusa Tenggara', pop: 5.60, area: 18572, capital: 'Mataram', region: 'Nusa Tenggara' },
  { name: 'Aceh', pop: 5.57, area: 57956, capital: 'Banda Aceh', region: 'Sumatra' },
  { name: 'Bali', pop: 4.34, area: 5780, capital: 'Denpasar', region: 'Nusa Tenggara' },
  { name: 'South Kalimantan', pop: 4.22, area: 38744, capital: 'Banjarmasin', region: 'Kalimantan' },
  { name: 'East Kalimantan', pop: 3.99, area: 129067, capital: 'Samarinda', region: 'Kalimantan' },
  { name: 'Yogyakarta', pop: 3.76, area: 3133, capital: 'Yogyakarta', region: 'Java' },
  { name: 'Jambi', pop: 3.68, area: 50058, capital: 'Jambi', region: 'Sumatra' },
  { name: 'Central Sulawesi', pop: 3.16, area: 61841, capital: 'Palu', region: 'Sulawesi' },
  { name: 'Southeast Sulawesi', pop: 2.79, area: 38140, capital: 'Kendari', region: 'Sulawesi' },
  { name: 'Central Kalimantan', pop: 2.75, area: 153564, capital: 'Palangka Raya', region: 'Kalimantan' },
  { name: 'North Sulawesi', pop: 2.73, area: 13892, capital: 'Manado', region: 'Sulawesi' },
  { name: 'Riau Islands', pop: 2.27, area: 8201, capital: 'Tanjung Pinang', region: 'Sumatra' },
  { name: 'Bengkulu', pop: 2.06, area: 19919, capital: 'Bengkulu', region: 'Sumatra' },
  { name: 'Maluku', pop: 1.98, area: 46914, capital: 'Ambon', region: 'Maluku' },
  { name: 'West Sulawesi', pop: 1.59, area: 16787, capital: 'Mamuju', region: 'Sulawesi' },
  { name: 'Bangka Belitung', pop: 1.50, area: 16424, capital: 'Pangkal Pinang', region: 'Sumatra' },
  { name: 'Central Papua', pop: 1.35, area: 61073, capital: 'Nabire', region: 'Papua' },
  { name: 'Highland Papua', pop: 1.43, area: 51213, capital: 'Wamena', region: 'Papua' },
  { name: 'North Maluku', pop: 1.41, area: 31983, capital: 'Sofifi', region: 'Maluku' },
  { name: 'Gorontalo', pop: 1.25, area: 11257, capital: 'Gorontalo', region: 'Sulawesi' },
  { name: 'Papua', pop: 1.07, area: 319036, capital: 'Jayapura', region: 'Papua' },
  { name: 'North Kalimantan', pop: 0.73, area: 75467, capital: 'Tanjung Selor', region: 'Kalimantan' },
  { name: 'Southwest Papua', pop: 0.62, area: 39167, capital: 'Sorong', region: 'Papua' },
  { name: 'West Papua', pop: 0.57, area: 99671, capital: 'Manokwari', region: 'Papua' },
  { name: 'South Papua', pop: 0.53, area: 117849, capital: 'Merauke', region: 'Papua' },
];

export const REGIONS = ['Java', 'Sumatra', 'Kalimantan', 'Sulawesi', 'Nusa Tenggara', 'Maluku', 'Papua'];

// Latest releases (BPS release calendar, 2024).
export const RELEASES = [
  { date: '5 Nov 2024', title: 'Labour force situation, August 2024', detail: 'Open unemployment 4.91%; labour force 152.1 million.' },
  { date: '1 Nov 2024', title: 'Consumer prices, October 2024', detail: 'Monthly inflation 0.08%; calendar-year inflation 0.82%.' },
  { date: '5 Feb 2025', title: 'Economic growth, full year 2024', detail: 'GDP grew 5.03% in 2024; nominal GDP Rp 22,139 trillion.' },
  { date: '15 Jul 2024', title: 'Poverty profile, March 2024', detail: 'Poverty 9.03%, down from 9.36% in March 2023.' },
  { date: '2 Sep 2024', title: 'Exports and imports, July 2024', detail: 'Exports $20.6B; trade surplus $0.47B.' },
  { date: '28 Jun 2024', title: 'Population projection, 2024', detail: 'Mid-year population 281.6 million; 56% live on Java.' },
];

export function density(p) {
  return Math.round((p.pop * 1e6) / p.area);
}

export function fmtPop(millions) {
  return millions >= 10 ? millions.toFixed(1) + 'M' : millions.toFixed(2) + 'M';
}
