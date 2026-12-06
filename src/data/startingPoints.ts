export type StartingPointIcon =
  | 'peso'
  | 'certificate'
  | 'office'
  | 'building'
  | 'blueprint'
  | 'records'
  | 'tax'
  | 'heart'
  | 'welfare';

export interface StartingPoint {
  id: string;
  title: string;
  description: string;
  action: string;
  href: string;
  external?: boolean;
  online?: boolean;
  icon: StartingPointIcon;
}

/** Official City of Bogo online Business Permits and Licensing System. */
export const BPLO_ONLINE_PORTAL =
  'https://www.cityofbogocebu-bplo.com.ph/#/login';

/**
 * The three headline shortcuts shown in the landing page "Start here" band.
 */
export const popularStartingPoints: StartingPoint[] = [
  {
    id: 'business-permits',
    title: 'Business permits & payments',
    description:
      'Apply for or renew a business permit and settle business taxes online through the official City BPLO portal.',
    action: 'Go to Bogo online BPLS',
    href: BPLO_ONLINE_PORTAL,
    external: true,
    online: true,
    icon: 'peso',
  },
  {
    id: 'certificates-city-services',
    title: 'Certificates & city services',
    description:
      'Find help with civil records, health, social welfare, building permits, and more — every entry opens a step-by-step Bogo guide.',
    action: 'Find a service',
    href: '/services',
    icon: 'certificate',
  },
  {
    id: 'city-office-directory',
    title: 'City office directory',
    description:
      'Look up city departments, offices, and the 29 barangays, with Citizen’s Charter and contact details.',
    action: 'Find a city office',
    href: '/government/departments',
    icon: 'office',
  },
];
