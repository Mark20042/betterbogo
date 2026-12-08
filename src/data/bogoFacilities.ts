export type FacilityCategorySlug =
  | 'education'
  | 'health'
  | 'social-welfare'
  | 'protective-services'
  | 'sports-and-recreation';

export interface FacilityCategoryMeta {
  slug: FacilityCategorySlug;
  title: string;
  shortTitle: string;
  headlineMetric: string;
  summary: string;
  sourceUrl: string;
}

export const FACILITY_CATEGORIES: FacilityCategoryMeta[] = [
  {
    slug: 'health',
    title: 'Hospitals & Health Clinics',
    shortTitle: 'Health',
    headlineMetric: '1 hospital · 2 centers · 16 barangay stations',
    summary:
      '100-bed provincial hospital in Taytayan, two main health centers, barangay health stations, private clinics, and 7 rescue units.',
    sourceUrl: 'https://cityofbogocebu.gov.ph/residents/facilities/health/',
  },
  {
    slug: 'education',
    title: 'Schools & Skills Training',
    shortTitle: 'Education',
    headlineMetric: '47 schools · BogoLiTeS training center',
    summary:
      '23 public and 4 private elementary schools, 11 public and 5 private high schools, 4 private colleges, and the BogoLiTeS skills center.',
    sourceUrl: 'https://cityofbogocebu.gov.ph/residents/facilities/education/',
  },
  {
    slug: 'social-welfare',
    title: 'Day Care & Community Support',
    shortTitle: 'Social Welfare',
    headlineMetric: '27 day care centers · 5 care offices & homes',
    summary:
      '27 city day care centers with 30 workers, the Senior Citizen’s Office, 4Ps center, youth drop-in center, and two church-run care homes.',
    sourceUrl:
      'https://cityofbogocebu.gov.ph/residents/facilities/social-welfare/',
  },
  {
    slug: 'protective-services',
    title: 'Police & Public Safety',
    shortTitle: 'Protective Services',
    headlineMetric: 'HQ · 4 sub stations · 1 precinct',
    summary:
      'Police headquarters in Taytayan, four sub stations across busy areas, a community precinct in Dakit, patrol vehicles, and radios.',
    sourceUrl:
      'https://cityofbogocebu.gov.ph/residents/facilities/protective-services/',
  },
  {
    slug: 'sports-and-recreation',
    title: 'Sports & Community Venues',
    shortTitle: 'Sports & Recreation',
    headlineMetric: '4 city venues · 27 barangay courts',
    summary:
      'Bogo City Plaza, Don Celestino Martinez Sr. Sports and Cultural Center, tennis court, cockpit arena, and 27 barangay basketball courts.',
    sourceUrl:
      'https://cityofbogocebu.gov.ph/residents/facilities/sports-and-recreation/',
  },
];

export type SchoolLevel =
  | 'Public Elementary'
  | 'Private Elementary'
  | 'Public High School'
  | 'Private High School'
  | 'Private College';

export interface SchoolEntry {
  name: string;
  level: SchoolLevel;
  barangay?: string;
}

export const SCHOOL_COUNTS: { level: SchoolLevel; publishedTotal: number }[] = [
  { level: 'Public Elementary', publishedTotal: 23 },
  { level: 'Private Elementary', publishedTotal: 4 },
  { level: 'Public High School', publishedTotal: 11 },
  { level: 'Private High School', publishedTotal: 5 },
  { level: 'Private College', publishedTotal: 4 },
];

export const SCHOOLS: SchoolEntry[] = [
  // Public Elementary (21 named on city page; published total is 23)
  {
    name: 'Anonang Norte Elementary School',
    level: 'Public Elementary',
    barangay: 'Anonang Norte',
  },
  {
    name: 'Anonang Sur Elementary School',
    level: 'Public Elementary',
    barangay: 'Anonang Sur',
  },
  {
    name: 'Banban Elementary School',
    level: 'Public Elementary',
    barangay: 'Banban',
  },
  { name: 'Bogo Central School (BCS) I', level: 'Public Elementary' },
  { name: 'Bogo Central School (BCS) II', level: 'Public Elementary' },
  {
    name: 'Bogo Central School (BCS) III Elementary School',
    level: 'Public Elementary',
  },
  { name: 'Bung-aw Elementary School', level: 'Public Elementary' },
  {
    name: 'Cayang Elementary School',
    level: 'Public Elementary',
    barangay: 'Cayang',
  },
  {
    name: 'City of Bogo Science and Arts Academy (CBSAA)',
    level: 'Public Elementary',
  },
  { name: 'Combado Elementary School', level: 'Public Elementary' },
  {
    name: 'Dakit Elementary School',
    level: 'Public Elementary',
    barangay: 'Dakit',
  },
  {
    name: 'Don Pedro Elementary School',
    level: 'Public Elementary',
    barangay: 'Don Pedro',
  },
  {
    name: 'Guadalupe Elementary School',
    level: 'Public Elementary',
    barangay: 'Guadalupe',
  },
  {
    name: 'La Paz Elementary School',
    level: 'Public Elementary',
    barangay: 'La Paz',
  },
  {
    name: 'Libertad Elementary School',
    level: 'Public Elementary',
    barangay: 'Libertad',
  },
  {
    name: 'Malingin Elementary School',
    level: 'Public Elementary',
    barangay: 'Malingin',
  },
  {
    name: 'Marangog Elementary School',
    level: 'Public Elementary',
    barangay: 'Marangog',
  },
  {
    name: 'Nailon Elementary School',
    level: 'Public Elementary',
    barangay: 'Nailon',
  },
  {
    name: 'Odlot Elementary School',
    level: 'Public Elementary',
    barangay: 'Odlot',
  },
  {
    name: 'Polambato Elementary School',
    level: 'Public Elementary',
    barangay: 'Polambato',
  },
  {
    name: 'Siocon Elementary School',
    level: 'Public Elementary',
    barangay: 'Siocon',
  },

  // Private Elementary (4)
  {
    name: 'Araneta Learning Center for Child Development',
    level: 'Private Elementary',
  },
  {
    name: 'Bogo Christian Learning & Development School',
    level: 'Private Elementary',
  },
  {
    name: 'Felipe R. Verallo Memorial Foundation College',
    level: 'Private Elementary',
  },
  {
    name: 'San Roque Child Development School (SRCDS)',
    level: 'Private Elementary',
  },

  // Public High Schools (11)
  {
    name: 'Anonang Sur National High School (NHS)',
    level: 'Public High School',
    barangay: 'Anonang Sur',
  },
  {
    name: 'Banban National High School (NHS) Bogo City',
    level: 'Public High School',
    barangay: 'Banban',
  },
  {
    name: 'Bartolome C. Piañar Memorial NHS',
    level: 'Public High School',
  },
  { name: 'Binabag NHS', level: 'Public High School', barangay: 'Binabag' },
  { name: 'Cayang NHS', level: 'Public High School', barangay: 'Cayang' },
  {
    name: 'City of Bogo Science and Arts Academy (CBSAA)',
    level: 'Public High School',
  },
  {
    name: 'Don Potenciano Catarata Memorial High School',
    level: 'Public High School',
  },
  {
    name: 'Jovencio Masong National Science High School',
    level: 'Public High School',
  },
  { name: 'La Paz NHS', level: 'Public High School', barangay: 'La Paz' },
  { name: 'Libertad NHS', level: 'Public High School', barangay: 'Libertad' },
  { name: 'Odlot NHS', level: 'Public High School', barangay: 'Odlot' },

  // Private High Schools (5)
  {
    name: 'Cebu Roosevelt Memorial College (CRMC)',
    level: 'Private High School',
  },
  {
    name: 'Felipe Verallo Foundation College',
    level: 'Private High School',
  },
  { name: 'Northern Cebu College', level: 'Private High School' },
  {
    name: 'Saint Louise de Marillac College of Bogo',
    level: 'Private High School',
  },
  { name: 'San Roque College De Cebu', level: 'Private High School' },

  // Private Colleges (4)
  { name: 'Cebu Roosevelt Memorial College', level: 'Private College' },
  {
    name: 'Felipe Verallo Foundation College (FVFC)',
    level: 'Private College',
  },
  { name: 'Northern Cebu College', level: 'Private College' },
  {
    name: 'Saint Louise de Marillac College of Bogo',
    level: 'Private College',
  },
];

export const TECHNICAL_CENTER = {
  name: 'Bogo Livelihood and Technical Skills Center (BogoLiTeS)',
  location: 'Barangay La Paz',
  description:
    'Hands-on technical and vocational skills training aligned with hotel jobs in Cebu City, Mactan Export Processing Zone companies, and overseas careers.',
};

export interface PublicHealthFacility {
  name: string;
  location: string;
  highlight: string;
  note: string;
  phone?: { label: string; tel: string };
}

export const PUBLIC_HEALTH_FACILITIES: PublicHealthFacility[] = [
  {
    name: 'Cebu Provincial Hospital – Bogo City',
    location: 'Barangay Taytayan',
    highlight: '100-bed District Hospital',
    note: 'Formerly Severo Verallo Memorial District Hospital — main emergency and confinement hospital serving Bogo and northern Cebu.',
    phone: { label: '(032) 434-7204', tel: '+63324347204' },
  },
  {
    name: 'Main Health Center I',
    location: 'Barangay Gairan',
    highlight: 'City Health Center',
    note: 'Outpatient check-ups, maternal care, vaccinations, and primary public health programs.',
  },
  {
    name: 'Main Health Center II',
    location: 'Barangay La Paz',
    highlight: 'City Health Center',
    note: 'Primary city clinic offering free consultations, immunizations, and community health services.',
  },
];

export const HEALTH_COUNTS = [
  { label: 'Hospital Beds', value: '100' },
  { label: 'Main Health Centers', value: '2' },
  { label: 'Barangay Health Stations', value: '15 (16 listed)' },
  { label: 'Rescue / Ambulance Units', value: '7' },
  { label: 'Private Medical Clinics', value: '7' },
  { label: 'Private Dental Clinics', value: '4' },
];

export const BARANGAY_HEALTH_STATIONS: string[] = [
  'Gairan',
  'Nailon',
  'Libertad',
  'Odlot',
  'Dakit',
  'Guadalupe',
  'Binabag',
  'Anonang Norte',
  'Banban',
  'Malingin',
  'La Paz',
  'Taytayan',
  'Polambato',
  'Cayang',
  'Don Pedro',
  'Sto. Rosario',
];

export interface PrivateClinic {
  name: string;
  barangay: string;
  kind: 'Medical & Birthing' | 'Dental';
}

export const PRIVATE_CLINICS: PrivateClinic[] = [
  {
    name: 'San Lorenzo Ruiz Birthing',
    barangay: 'Taytayan',
    kind: 'Medical & Birthing',
  },
  {
    name: 'Mother and Child Clinic',
    barangay: 'Taytayan and Gairan',
    kind: 'Medical & Birthing',
  },
  { name: 'Albano Clinic', barangay: 'Taytayan', kind: 'Medical & Birthing' },
  {
    name: "Sister's Midwife Clinic",
    barangay: 'Sto. Niño',
    kind: 'Medical & Birthing',
  },
  {
    name: "Bogo Midwife's Clinic",
    barangay: 'Taytayan',
    kind: 'Medical & Birthing',
  },
  { name: "D' Kids Clinic", barangay: 'Sambag', kind: 'Medical & Birthing' },
  { name: 'Dok Alternatibo', barangay: 'Sambag', kind: 'Medical & Birthing' },
  {
    name: 'Brigada Healthline Clinic',
    barangay: 'Gairan',
    kind: 'Medical & Birthing',
  },
  { name: 'Pablo Dental Clinic', barangay: 'Sto. Rosario', kind: 'Dental' },
  { name: 'Luna Dental Clinic', barangay: 'Lourdes', kind: 'Dental' },
  {
    name: 'Ortho-dental Clinic',
    barangay: 'La Purisima Concepcion (LPC)',
    kind: 'Dental',
  },
  {
    name: "Josephine's Dental Clinic",
    barangay: 'Bungtod',
    kind: 'Dental',
  },
  {
    name: 'Mother & Child Maternity Clinic',
    barangay: 'Cogon',
    kind: 'Medical & Birthing',
  },
];

export interface SimpleFacilityItem {
  name: string;
  location: string;
  tag: string;
  description: string;
}

export const SOCIAL_WELFARE_OFFICES: SimpleFacilityItem[] = [
  {
    name: "Senior Citizen's Office",
    location: 'Barangay San Vicente',
    tag: 'City Support Office',
    description:
      'Senior citizen ID registration, social pension inquiries, and senior assistance.',
  },
  {
    name: 'Pantawid Pamilyang Pilipino (4Ps) Center',
    location: 'New Public Market, Gairan',
    tag: 'Family Assistance',
    description:
      'Coordination desk for 4Ps beneficiary families and cash grant updates.',
  },
  {
    name: 'Drop-in Center for Children (CICL)',
    location: 'New Public Market, Gairan',
    tag: 'Youth Protection',
    description:
      'Temporary shelter and care desk for children in conflict with the law managed with CSWDO.',
  },
];

export const CHURCH_RUN_HOMES: SimpleFacilityItem[] = [
  {
    name: 'Home for the Elderly',
    location: 'Barangay Anonang Sur',
    tag: 'City-Supported Care Home',
    description:
      'Managed by religious orders with funding and outreach support from the City Government.',
  },
  {
    name: 'Beato Tomaso Maria Fusco Home of Hope',
    location: 'Barangay Marangog',
    tag: 'Children’s Care Home',
    description:
      'Church-run home for abandoned children supported through the City Social Welfare Office.',
  },
];

export const BARANGAYS_WITHOUT_DAYCARE = [
  'San Vicente',
  'La Purisima Concepcion',
  'Carbon',
  'Sto. Rosario',
];

export const POLICE_STATIONS: SimpleFacilityItem[] = [
  {
    name: 'Bogo City Police Headquarters & Detention Cell',
    location: 'Barangay Taytayan',
    tag: 'Main Headquarters',
    description:
      'Central police station handling blotter reports, investigations, police clearances, and detention.',
  },
  {
    name: 'Police Sub Stations (4 areas)',
    location: 'Banban · Public Plaza · Public Market · Odlot',
    tag: 'Quick Response Posts',
    description:
      'Four strategic substations positioned in high-foot-traffic and highway areas for faster response.',
  },
  {
    name: 'Police Community Precinct',
    location: 'Barangay Dakit',
    tag: 'Community Precinct',
    description:
      'Neighborhood police precinct serving Dakit and surrounding northern barangays.',
  },
];

export const POLICE_EQUIPMENT = [
  {
    label: 'Patrol Fleet',
    value: '4 patrol vehicles · 3 motorcycles',
  },
  {
    label: 'Radio Network',
    value: '3 base radios · 4 hand-held units',
  },
];

export const SPORTS_VENUES: SimpleFacilityItem[] = [
  {
    name: 'Don Celestino Martinez Sr. Sports and Cultural Center',
    location: 'Barangay Taytayan',
    tag: 'Main Sports Complex',
    description:
      'Bogo’s premier covered arena for citywide sports tournaments, graduations, and cultural events.',
  },
  {
    name: 'Bogo City Plaza',
    location: 'Barangay San Vicente',
    tag: 'Public Park & Gathering Space',
    description:
      'Central town plaza for evening walks, community gatherings, and city festivities.',
  },
  {
    name: 'Plaza Tennis Court',
    location: 'Barangay La Purisima Concepcion',
    tag: 'Public Court',
    description:
      'Public tennis court located right beside the Bogo City Plaza area.',
  },
  {
    name: 'Bogo City Cockpit Arena',
    location: 'Barangay Taytayan',
    tag: 'Local Venue',
    description: 'Licensed city cockpit arena located in Barangay Taytayan.',
  },
];

export interface SearchableFacility {
  id: string;
  name: string;
  location: string;
  category: FacilityCategorySlug;
  categoryLabel: string;
  tag: string;
  detail: string;
}

export const ALL_SEARCHABLE_FACILITIES: SearchableFacility[] = [
  ...PUBLIC_HEALTH_FACILITIES.map((item, i) => ({
    id: `pub-health-${i}`,
    name: item.name,
    location: item.location,
    category: 'health' as const,
    categoryLabel: 'Health',
    tag: item.highlight,
    detail: item.note,
  })),
  ...BARANGAY_HEALTH_STATIONS.map(brgy => ({
    id: `bhs-${brgy.toLowerCase().replace(/\s+/g, '-')}`,
    name: `${brgy} Barangay Health Station`,
    location: `Barangay ${brgy}`,
    category: 'health' as const,
    categoryLabel: 'Health',
    tag: 'Barangay Health Station',
    detail: 'Neighborhood public health station for check-ups and vaccines.',
  })),
  ...PRIVATE_CLINICS.map((item, i) => ({
    id: `clinic-${i}`,
    name: item.name,
    location: `Barangay ${item.barangay}`,
    category: 'health' as const,
    categoryLabel: 'Health',
    tag: item.kind,
    detail: `Private ${item.kind.toLowerCase()} clinic in ${item.barangay}.`,
  })),
  {
    id: 'tech-bogolites',
    name: TECHNICAL_CENTER.name,
    location: TECHNICAL_CENTER.location,
    category: 'education' as const,
    categoryLabel: 'Education',
    tag: 'Skills Training',
    detail: TECHNICAL_CENTER.description,
  },
  ...SCHOOLS.map((school, i) => ({
    id: `school-${i}`,
    name: school.name,
    location: school.barangay ? `Barangay ${school.barangay}` : 'Bogo City',
    category: 'education' as const,
    categoryLabel: 'Education',
    tag: school.level,
    detail: `${school.level} in the City of Bogo.`,
  })),
  ...SOCIAL_WELFARE_OFFICES.map((item, i) => ({
    id: `sw-office-${i}`,
    name: item.name,
    location: item.location,
    category: 'social-welfare' as const,
    categoryLabel: 'Social Welfare',
    tag: item.tag,
    detail: item.description,
  })),
  ...CHURCH_RUN_HOMES.map((item, i) => ({
    id: `sw-home-${i}`,
    name: item.name,
    location: item.location,
    category: 'social-welfare' as const,
    categoryLabel: 'Social Welfare',
    tag: item.tag,
    detail: item.description,
  })),
  ...POLICE_STATIONS.map((item, i) => ({
    id: `police-${i}`,
    name: item.name,
    location: item.location,
    category: 'protective-services' as const,
    categoryLabel: 'Protective Services',
    tag: item.tag,
    detail: item.description,
  })),
  ...SPORTS_VENUES.map((item, i) => ({
    id: `sports-${i}`,
    name: item.name,
    location: item.location,
    category: 'sports-and-recreation' as const,
    categoryLabel: 'Sports & Recreation',
    tag: item.tag,
    detail: item.description,
  })),
];

export const POPULAR_FACILITY_BARANGAYS = [
  'Taytayan',
  'Gairan',
  'La Paz',
  'San Vicente',
  'Dakit',
  'Cayang',
  'Odlot',
  'Banban',
];
