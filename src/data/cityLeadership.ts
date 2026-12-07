export type CityLeaderRoleKey = 'mayor' | 'viceMayor' | 'representative';

export interface CityLeader {
  id: string;
  roleKey: CityLeaderRoleKey;
  name: string;
  /** Official portrait, extracted from the City's Citizen's Charter posters. */
  image?: string;
  /** CSS object-position, to keep the face in frame when a portrait is very tall. */
  imagePosition?: string;
  /** Monogram used when no official portrait is on file. */
  initials?: string;
}

/** City of Bogo elected officials, 2025–2028 term. */
export const cityLeadership: CityLeader[] = [
  {
    id: 'mayor',
    roleKey: 'mayor',
    name: 'Hon. Maria Cielo “Mayel” Martinez',
    image: '/images/citizens-charter/officials/maria-cielo-martinez.png',
  },
  {
    id: 'vice-mayor',
    roleKey: 'viceMayor',
    name: 'Hon. Atty. Carlo Jose Martinez',
    image: '/images/citizens-charter/officials/carlo-jose-martinez.png',
  },
  {
    id: 'representative',
    roleKey: 'representative',
    name: 'Hon. Sun J. Shimura',
    image: '/images/citizens-charter/officials/sun-j-shimura.webp',
    imagePosition: '50% 6%',
  },
];
