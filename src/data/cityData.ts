export interface CityStat {
  value: string;
  label: string;
  labelKey: string;
  when: string;
  source: string;
}

export const CITY_STATS: CityStat[] = [
  {
    value: '90,187',
    label: 'Population',
    labelKey: 'cityData.stats.population',
    when: '1 July 2024',
    source: 'PSA 2024 POPCEN',
  },
  {
    value: '29',
    label: 'Barangays',
    labelKey: 'cityData.stats.barangays',
    when: '31 July 2025',
    source: 'PSA PSGC',
  },
  {
    value: '103.52 km²',
    label: 'Land area',
    labelKey: 'cityData.stats.landArea',
    when: '2024',
    source: 'PSA',
  },
  {
    value: '871/km²',
    label: 'Population density',
    labelKey: 'cityData.stats.density',
    when: '2024',
    source: 'PSA',
  },
  {
    value: '23,260',
    label: 'Households',
    labelKey: 'cityData.stats.households',
    when: '2024',
    source: 'PSA',
  },
  {
    value: '4th class',
    label: 'Income class',
    labelKey: 'cityData.stats.incomeClass',
    when: '2025',
    source: 'PSA PSGC',
  },
  {
    value: '₱835.2M',
    label: 'City revenue',
    labelKey: 'cityData.stats.revenue',
    when: '2024',
    source: 'Wikipedia / PSA',
  },
  {
    value: '₱2.592B',
    label: 'City assets',
    labelKey: 'cityData.stats.assets',
    when: '2024',
    source: 'Wikipedia / PSA',
  },
  {
    value: '20.44%',
    label: 'Poverty incidence',
    labelKey: 'cityData.stats.poverty',
    when: '2023',
    source: 'PSA',
  },
  {
    value: '57,046',
    label: 'Registered voters',
    labelKey: 'cityData.stats.voters',
    when: '2025',
    source: 'COMELEC',
  },
];

export const CITY_POPULATION: { year: string; pop: string; change: string }[] =
  [
    { year: '2010', pop: '69,911', change: '—' },
    { year: '2015', pop: '78,120', change: '+8,209' },
    { year: '2020', pop: '88,867', change: '+10,747' },
    { year: '2024', pop: '90,187', change: '+1,320' },
  ];
