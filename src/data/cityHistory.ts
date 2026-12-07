export interface CityHistoryEntry {
  /** Translation key under `history.entries`. */
  id: 'settlement' | 'town' | 'charter' | 'affirmed';
  year: string;
}

/** Key moments in Bogo's civic history, oldest first. */
export const cityHistory: CityHistoryEntry[] = [
  { id: 'settlement', year: '1600' },
  { id: 'town', year: '1850' },
  { id: 'charter', year: '2007' },
  { id: 'affirmed', year: '2010–2011' },
];
