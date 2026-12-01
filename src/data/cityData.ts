export interface CityStat {
  value: string;
  label: string;
  when: string;
  source: string;
}

export const CITY_STATS: CityStat[] = [
  {
    value: '90,187',
    label: 'Population',
    when: '1 July 2024',
    source: 'PSA 2024 POPCEN',
  },
  { value: '29', label: 'Barangays', when: '31 July 2025', source: 'PSA PSGC' },
  { value: '103.52 km²', label: 'Land area', when: '2024', source: 'PSA' },
  {
    value: '871/km²',
    label: 'Population density',
    when: '2024',
    source: 'PSA',
  },
  { value: '23,260', label: 'Households', when: '2024', source: 'PSA' },
  {
    value: '4th class',
    label: 'Income class',
    when: '2025',
    source: 'PSA PSGC',
  },
  {
    value: '₱835.2M',
    label: 'City revenue',
    when: '2024',
    source: 'Wikipedia / PSA',
  },
  {
    value: '₱2.592B',
    label: 'City assets',
    when: '2024',
    source: 'Wikipedia / PSA',
  },
  { value: '20.44%', label: 'Poverty incidence', when: '2023', source: 'PSA' },
  {
    value: '57,046',
    label: 'Registered voters',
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
