export type CityLeaderRoleKey = 'mayor' | 'viceMayor' | 'representative';

export interface CityLeader {
  id: string;
  roleKey: CityLeaderRoleKey;
  name: string;
}

/** City of Bogo elected officials, 2025–2028 term. */
export const cityLeadership: CityLeader[] = [
  {
    id: 'mayor',
    roleKey: 'mayor',
    name: 'Hon. Maria Cielo “Mayel” Martinez',
  },
  {
    id: 'vice-mayor',
    roleKey: 'viceMayor',
    name: 'Hon. Atty. Carlo Jose Martinez',
  },
  {
    id: 'representative',
    roleKey: 'representative',
    name: 'Hon. Sun J. Shimura',
  },
];
