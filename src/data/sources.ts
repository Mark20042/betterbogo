export interface DataSource {
  label: string;
  href: string;
}

/**
 * Public records behind the numbers shown on the portal.
 * Every figure in `cityData.ts` traces back to one of these.
 */
export const DATA_SOURCES: DataSource[] = [
  {
    label:
      'Philippine Statistics Authority: 2024 Census of Population (POPCEN) population counts',
    href: 'https://psa.gov.ph/content/2024-census-population-popcen-population-counts-declared-official-president',
  },
  {
    label:
      'Philippine Statistics Authority: Philippine Standard Geographic Code (PSGC)',
    href: 'https://psa.gov.ph/classification/psgc',
  },
  {
    label: 'Philippine Statistics Authority: population and housing statistics',
    href: 'https://psa.gov.ph/statistics/population-and-housing',
  },
  {
    label:
      'Philippine Statistics Authority: 2023 city and municipal poverty estimates',
    href: 'https://psa.gov.ph/statistics/poverty-sae',
  },
  {
    label:
      'Commission on Elections: 2025 National and Local Elections statistics',
    href: 'https://comelec.gov.ph/?r=2025NLE%2FStatistics',
  },
  {
    label: 'City Government of Bogo: official city website',
    href: 'https://cityofbogocebu.gov.ph/',
  },
  {
    label: 'Wikipedia: Bogo, Cebu — city profile and finances',
    href: 'https://en.wikipedia.org/wiki/Bogo,_Cebu',
  },
];
