import { bogoBarangays, type BarangayMapEntry } from './bogoBarangays';
import {
  BARANGAY_HEALTH_STATIONS,
  BARANGAYS_WITHOUT_DAYCARE,
} from './bogoFacilities';

export interface BarangayProfile extends BarangayMapEntry {
  population2024: number;
  urbanRural: 'Urban' | 'Rural';
  nearestPolicePost: string;
  hasHealthStation: boolean;
  hasDayCare: boolean;
  populationRank: number;
}

/**
 * Verified 2024 PSA POPCEN population, urban/rural classification (PSGC as of
 * 31 July 2025), and nearest published Bogo police post for all 29 barangays.
 */
const BARANGAY_DETAILS: Record<
  string,
  {
    population2024: number;
    urbanRural: 'Urban' | 'Rural';
    nearestPolicePost: string;
  }
> = {
  'Anonang Norte': {
    population2024: 1492,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Sub-station, Banban',
  },
  'Anonang Sur': {
    population2024: 2278,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Sub-station, Banban',
  },
  Banban: {
    population2024: 4093,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Sub-station, Banban',
  },
  Binabag: {
    population2024: 2510,
    urbanRural: 'Rural',
    nearestPolicePost: 'City PNP HQ coverage (Taytayan)',
  },
  Bungtod: {
    population2024: 2338,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Sub-stations, Public Plaza / Public Market',
  },
  Carbon: {
    population2024: 185,
    urbanRural: 'Urban',
    nearestPolicePost: 'PNP Sub-stations, Public Plaza / Public Market',
  },
  Cayang: {
    population2024: 5384,
    urbanRural: 'Urban',
    nearestPolicePost: 'PNP Headquarters, Taytayan',
  },
  Cogon: {
    population2024: 3207,
    urbanRural: 'Urban',
    nearestPolicePost: 'PNP Sub-stations, Public Plaza / Public Market',
  },
  Dakit: {
    population2024: 7320,
    urbanRural: 'Urban',
    nearestPolicePost: 'PNP Community Precinct, Dakit',
  },
  'Don Pedro Rodriguez': {
    population2024: 3954,
    urbanRural: 'Urban',
    nearestPolicePost: 'City PNP HQ coverage (Taytayan)',
  },
  Gairan: {
    population2024: 10354,
    urbanRural: 'Urban',
    nearestPolicePost: 'PNP Sub-stations, Public Plaza / Public Market',
  },
  Guadalupe: {
    population2024: 4505,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Community Precinct, Dakit',
  },
  'La Paz': {
    population2024: 4167,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Community Precinct, Dakit',
  },
  'La Purisima Concepcion': {
    population2024: 710,
    urbanRural: 'Urban',
    nearestPolicePost: 'PNP Sub-stations, Public Plaza / Public Market',
  },
  Libertad: {
    population2024: 4840,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Community Precinct, Dakit',
  },
  Lourdes: {
    population2024: 268,
    urbanRural: 'Urban',
    nearestPolicePost: 'PNP Sub-stations, Public Plaza / Public Market',
  },
  Malingin: {
    population2024: 3505,
    urbanRural: 'Urban',
    nearestPolicePost: 'PNP Sub-station, Banban',
  },
  Marangog: {
    population2024: 2285,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Sub-station, Odlot',
  },
  Nailon: {
    population2024: 6810,
    urbanRural: 'Urban',
    nearestPolicePost: 'City PNP HQ coverage (Taytayan)',
  },
  Odlot: {
    population2024: 2874,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Sub-station, Odlot',
  },
  Pandan: {
    population2024: 1873,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Sub-stations, Public Plaza / Public Market',
  },
  Polambato: {
    population2024: 4315,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Headquarters, Taytayan',
  },
  Sambag: {
    population2024: 1325,
    urbanRural: 'Urban',
    nearestPolicePost: 'PNP Sub-stations, Public Plaza / Public Market',
  },
  'San Vicente': {
    population2024: 329,
    urbanRural: 'Urban',
    nearestPolicePost: 'PNP Sub-stations, Public Plaza / Public Market',
  },
  'Santo Niño': {
    population2024: 678,
    urbanRural: 'Urban',
    nearestPolicePost: 'PNP Sub-stations, Public Plaza / Public Market',
  },
  'Santo Rosario': {
    population2024: 1062,
    urbanRural: 'Urban',
    nearestPolicePost: 'PNP Sub-stations, Public Plaza / Public Market',
  },
  Siocon: {
    population2024: 2250,
    urbanRural: 'Rural',
    nearestPolicePost: 'City PNP HQ coverage (Taytayan)',
  },
  Sudlonon: {
    population2024: 768,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Sub-stations, Public Plaza / Public Market',
  },
  Taytayan: {
    population2024: 4508,
    urbanRural: 'Rural',
    nearestPolicePost: 'PNP Headquarters, Taytayan',
  },
};

function normalizeMatch(name: string): string {
  return name
    .toLowerCase()
    .replace(/\bsto\./g, 'santo')
    .replace(/\bdon pedro\b/g, 'don pedro rodriguez')
    .trim();
}

const healthStationSet = new Set(BARANGAY_HEALTH_STATIONS.map(normalizeMatch));
const noDaycareSet = new Set(BARANGAYS_WITHOUT_DAYCARE.map(normalizeMatch));

const rankedOrder = [...bogoBarangays]
  .map(b => ({
    name: b.name,
    pop: BARANGAY_DETAILS[b.name]?.population2024 ?? 0,
  }))
  .sort((a, b) => b.pop - a.pop);

const rankByName = new Map(
  rankedOrder.map((item, idx) => [item.name, idx + 1])
);

export const BARANGAY_PROFILES: BarangayProfile[] = bogoBarangays.map(entry => {
  const detail = BARANGAY_DETAILS[entry.name];
  const normalized = normalizeMatch(entry.name);
  return {
    ...entry,
    population2024: detail?.population2024 ?? 0,
    urbanRural: detail?.urbanRural ?? 'Rural',
    nearestPolicePost:
      detail?.nearestPolicePost ?? 'City PNP HQ coverage (Taytayan)',
    hasHealthStation: healthStationSet.has(normalized),
    hasDayCare: !noDaycareSet.has(normalized),
    populationRank: rankByName.get(entry.name) ?? 29,
  };
});

export const BARANGAYS_TOTAL_POPULATION = BARANGAY_PROFILES.reduce(
  (sum, b) => sum + b.population2024,
  0
);
