export interface OfficialRecord {
  slug: string;
  name: string;
  role: string;
  branch:
    | 'Executive'
    | 'Executive / Legislative'
    | 'Legislative'
    | 'Legislative (Ex-Officio)';
  term: string;
  committees: string[];
  mandates?: string[];
  image: string;
}

export type DepartmentCluster =
  | 'Executive & Administration'
  | 'Finance & Economic Enterprise'
  | 'Engineering, Planning & Infrastructure'
  | 'Health, Social Welfare & Agriculture'
  | 'Public Safety, Traffic & Operations';

export interface DepartmentHeadRecord {
  slug: string;
  name: string;
  office: string;
  cluster: DepartmentCluster;
  contacts: string[];
  image: string;
}

export const CITIZENS_CHARTER_SOURCE = {
  label: "City Government of Bogo — Citizen's Charter",
  url: 'https://cityofbogocebu.gov.ph/citizens-charter/',
  posters: {
    officials:
      '/images/citizens-charter/posters/city-of-bogo-officials-2025.jpg',
    departmentHeads1:
      '/images/citizens-charter/posters/department-and-office-heads-1.jpg',
    departmentHeads2:
      '/images/citizens-charter/posters/department-and-office-heads-2.jpg',
    charter2026: '/images/citizens-charter/posters/citizens-charter-2026.png',
  },
} as const;

export const EXECUTIVE_OFFICIALS: OfficialRecord[] = [
  {
    slug: 'maria-cielo-martinez',
    name: 'Hon. Maria Cielo A. Martinez',
    role: 'City Mayor',
    branch: 'Executive',
    term: '2025–2028',
    committees: [],
    mandates: [
      'Implements local development plans, executive orders, and ordinances enacted by the 8th Sangguniang Panlungsod',
      'Oversees City Hall departments and delivery of basic public services across all 29 barangays',
      'Coordinates disaster risk reduction, emergency response, and public safety initiatives',
      'Represents the City of Bogo in provincial, regional, and national partnerships',
    ],
    image: '/images/citizens-charter/officials/maria-cielo-martinez.png',
  },
  {
    slug: 'carlo-jose-martinez',
    name: 'Hon. Atty. Carlo Jose A. Martinez',
    role: 'City Vice Mayor',
    branch: 'Executive / Legislative',
    term: '2025–2028',
    committees: [],
    mandates: [
      'Serves as Presiding Officer of the 8th Sangguniang Panlungsod (City Council)',
      'Signs all warrants drawn on the city treasury for expenditures appropriated for the Sangguniang Panlungsod',
      'Assumes the duties of Acting Mayor when the City Mayor is temporarily unable to perform official functions, under the Local Government Code',
    ],
    image: '/images/citizens-charter/officials/carlo-jose-martinez.png',
  },
];

export const PRESIDING_OFFICER: OfficialRecord = EXECUTIVE_OFFICIALS[1];

export const ELECTED_COUNCILORS: OfficialRecord[] = [
  {
    slug: 'erwin-rosal',
    name: 'Hon. Erwin P. Rosal',
    role: 'Sangguniang Panlungsod Member',
    branch: 'Legislative',
    term: '2025–2028',
    committees: [
      'Games and Amusement, Trade, Commerce and Entrepreneurship',
      'Markets, Property and Enterprise Management',
    ],
    image: '/images/citizens-charter/officials/erwin-rosal.png',
  },
  {
    slug: 'luis-asierto-jr',
    name: 'Hon. Luis A. Asierto Jr.',
    role: 'Sangguniang Panlungsod Member',
    branch: 'Legislative',
    term: '2025–2028',
    committees: [
      'Labor, Employment, and Human Resource Development',
      'Transportation, Information and Communications Technology, Water, Power and Other Utilities',
    ],
    image: '/images/citizens-charter/officials/luis-asierto-jr.png',
  },
  {
    slug: 'elena-armenton-xie',
    name: 'Hon. Elena M. Armenton-Xie',
    role: 'Sangguniang Panlungsod Member',
    branch: 'Legislative',
    term: '2025–2028',
    committees: ['Health and Sanitation', 'Oversight and Accountability'],
    image: '/images/citizens-charter/officials/elena-armenton-xie.png',
  },
  {
    slug: 'vivian-canama',
    name: 'Hon. Vivian M. Canama',
    role: 'Sangguniang Panlungsod Member',
    branch: 'Legislative',
    term: '2025–2028',
    committees: [
      'Tourism, Local and International Relations, Arts, Culture and Heritage',
    ],
    image: '/images/citizens-charter/officials/vivian-canama.png',
  },
  {
    slug: 'jacinto-antonio-lepiten',
    name: 'Hon. Jacinto Antonio R. Lepiten',
    role: 'Sangguniang Panlungsod Member',
    branch: 'Legislative',
    term: '2025–2028',
    committees: [
      'Education, Science and Technology',
      'Energy, Environment, and Natural Resources',
    ],
    image: '/images/citizens-charter/officials/jacinto-antonio-lepiten.png',
  },
  {
    slug: 'lyndon-hee-acusar',
    name: 'Hon. Lyndon Hee C. Acusar',
    role: 'Sangguniang Panlungsod Member',
    branch: 'Legislative',
    term: '2025–2028',
    committees: ['Laws and Ordinances', 'Budget, Finance, Ways and Means'],
    image: '/images/citizens-charter/officials/lyndon-hee-acusar.png',
  },
  {
    slug: 'bienvenido-gulane-ii',
    name: 'Hon. Bienvenido O. Gulane II',
    role: 'Sangguniang Panlungsod Member',
    branch: 'Legislative',
    term: '2025–2028',
    committees: [
      'Urban Planning and Housing',
      'Women, Senior Citizen and Family Affairs',
    ],
    image: '/images/citizens-charter/officials/bienvenido-gulane-ii.png',
  },
  {
    slug: 'santiago-oliamot',
    name: 'Hon. Santiago M. Oliamot',
    role: 'Sangguniang Panlungsod Member',
    branch: 'Legislative',
    term: '2025–2028',
    committees: [
      'Agriculture, Fisheries, Cooperatives and Livelihood',
      'Disaster Management and Climate Change Adaptation',
    ],
    image: '/images/citizens-charter/officials/santiago-oliamot.png',
  },
  {
    slug: 'raul-ursal',
    name: 'Hon. Raul L. Ursal',
    role: 'Sangguniang Panlungsod Member',
    branch: 'Legislative',
    term: '2025–2028',
    committees: ['Public Order and Safety'],
    image: '/images/citizens-charter/officials/raul-ursal.png',
  },
  {
    slug: 'joseph-sevilla',
    name: 'Hon. Joseph R. Sevilla',
    role: 'Sangguniang Panlungsod Member',
    branch: 'Legislative',
    term: '2025–2028',
    committees: [
      "Public Information and People's Participation",
      'Infrastructure and Public Works',
    ],
    image: '/images/citizens-charter/officials/joseph-sevilla.png',
  },
];

export const EX_OFFICIO_COUNCILORS: OfficialRecord[] = [
  {
    slug: 'emily-juanillo',
    name: 'Hon. Emily J. Juanillo',
    role: 'ABC President (Ex-Officio Member)',
    branch: 'Legislative (Ex-Officio)',
    term: '2025–2028',
    committees: ['Barangay Affairs'],
    image: '/images/citizens-charter/officials/emily-juanillo.png',
  },
  {
    slug: 'ma-nevhell-francisco',
    name: 'Hon. Ma. Nevhell L. Francisco',
    role: 'SKF President (Ex-Officio Member)',
    branch: 'Legislative (Ex-Officio)',
    term: '2025–2028',
    committees: ['Youth and Sports Development'],
    image: '/images/citizens-charter/officials/ma-nevhell-francisco.png',
  },
];

export const DEPARTMENT_CLUSTERS: DepartmentCluster[] = [
  'Executive & Administration',
  'Finance & Economic Enterprise',
  'Engineering, Planning & Infrastructure',
  'Health, Social Welfare & Agriculture',
  'Public Safety, Traffic & Operations',
];

export const DEPARTMENT_HEADS: DepartmentHeadRecord[] = [
  {
    slug: 'antonieto-suico',
    name: 'Antonieto M. Suico',
    office: 'City Administrator',
    cluster: 'Executive & Administration',
    contacts: ['(032) 260-319 (local 217)'],
    image: '/images/citizens-charter/department-heads/antonieto-suico.png',
  },
  {
    slug: 'ahmad-clay-escolar',
    name: 'Atty. Ahmad Clay C. Escolar',
    office: 'City Legal Officer',
    cluster: 'Executive & Administration',
    contacts: ['(032) 260-5310 (local 219)'],
    image: '/images/citizens-charter/department-heads/ahmad-clay-escolar.png',
  },
  {
    slug: 'slavsky-ybanez',
    name: 'Slavsky S. Ybañez',
    office: 'Human Resource Management Head',
    cluster: 'Executive & Administration',
    contacts: ['(032) 260-5310 (local 218)'],
    image: '/images/citizens-charter/department-heads/slavsky-ybanez.png',
  },
  {
    slug: 'maita-labrado',
    name: 'Maita T. Labrado',
    office: 'SP Secretary',
    cluster: 'Executive & Administration',
    contacts: ['(032) 260-5183 (local 422)', '(032) 260-5310 (local 204)'],
    image: '/images/citizens-charter/department-heads/maita-labrado.png',
  },
  {
    slug: 'jeany-eve-ynot',
    name: 'Jeany Eve N. Ynot',
    office: 'OIC - City Public Information Officer',
    cluster: 'Executive & Administration',
    contacts: ['0921-239-8800', '(032) 260-5310 (local 217)'],
    image: '/images/citizens-charter/department-heads/jeany-eve-ynot.png',
  },
  {
    slug: 'sheila-orcullo',
    name: 'Sheila F. Orcullo',
    office: 'City Civil Registrar / Public Librarian',
    cluster: 'Executive & Administration',
    contacts: ['0977-839-9077', '(032) 260-5310'],
    image: '/images/citizens-charter/department-heads/sheila-orcullo.png',
  },
  {
    slug: 'roger-tonacao',
    name: 'Roger Tonacao',
    office: 'City IT Officer',
    cluster: 'Executive & Administration',
    contacts: ['(032) 260-5310 (local 109)'],
    image: '/images/citizens-charter/department-heads/roger-tonacao.png',
  },
  {
    slug: 'leonila-catadman',
    name: 'Leonila L. Catadman',
    office: 'Internal Auditor',
    cluster: 'Executive & Administration',
    contacts: ['0915-955-3983'],
    image: '/images/citizens-charter/department-heads/leonila-catadman.png',
  },
  {
    slug: 'samson-lepiten',
    name: 'Samson M. Lepiten',
    office: 'General Services Head',
    cluster: 'Executive & Administration',
    contacts: ['(032) 260-5197 (local 210)'],
    image: '/images/citizens-charter/department-heads/samson-lepiten.png',
  },
  {
    slug: 'alex-catadman',
    name: 'Alex Catadman',
    office: 'Barangay Affairs Head',
    cluster: 'Executive & Administration',
    contacts: [],
    image: '/images/citizens-charter/department-heads/alex-catadman.png',
  },
  {
    slug: 'elenita-ursal',
    name: 'Engr. Elenita Y. Ursal',
    office: 'Bogo LITES Center Administrator',
    cluster: 'Executive & Administration',
    contacts: ['0917-118-6638'],
    image: '/images/citizens-charter/department-heads/elenita-ursal.png',
  },
  {
    slug: 'julio-ursonal-jr',
    name: 'Julio S. Ursonal Jr., CPA',
    office: 'City Treasurer',
    cluster: 'Finance & Economic Enterprise',
    contacts: ['(032) 260-5310 (local 303)'],
    image: '/images/citizens-charter/department-heads/julio-ursonal-jr.png',
  },
  {
    slug: 'marieven-zemon',
    name: 'Marieven M. Zemon',
    office: 'Asst. City Treasurer',
    cluster: 'Finance & Economic Enterprise',
    contacts: ['(032) 260-5310 (local 303)'],
    image: '/images/citizens-charter/department-heads/marieven-zemon.png',
  },
  {
    slug: 'jose-neil-lumungsod',
    name: 'Atty. Jose Neil D. Lumungsod',
    office: 'City Accountant',
    cluster: 'Finance & Economic Enterprise',
    contacts: ['0926-150-2209', '(032) 260-5310 (local 112)'],
    image: '/images/citizens-charter/department-heads/jose-neil-lumungsod.png',
  },
  {
    slug: 'dante-mayor',
    name: 'Dante J. Mayor',
    office: 'City Budget Officer',
    cluster: 'Finance & Economic Enterprise',
    contacts: ['(032) 260-5183 (local 111)'],
    image: '/images/citizens-charter/department-heads/dante-mayor.png',
  },
  {
    slug: 'wenceslao-canete-jr',
    name: 'Engr. Wenceslao A. Cañete Jr.',
    office: 'City Assessor',
    cluster: 'Finance & Economic Enterprise',
    contacts: ['0917-727-4146'],
    image: '/images/citizens-charter/department-heads/wenceslao-canete-jr.png',
  },
  {
    slug: 'lucia-nailon',
    name: 'Lucia Nailon',
    office: 'Local Economic Development & Investment Promotions Officer',
    cluster: 'Finance & Economic Enterprise',
    contacts: ['(032) 260-5310'],
    image: '/images/citizens-charter/department-heads/lucia-nailon.png',
  },
  {
    slug: 'geronimo-almirante',
    name: 'Geronimo Almirante',
    office: 'Local Economic Enterprise and Monitoring Office - Head',
    cluster: 'Finance & Economic Enterprise',
    contacts: [],
    image: '/images/citizens-charter/department-heads/geronimo-almirante.png',
  },
  {
    slug: 'nelson-navares',
    name: 'Nelson Navares',
    office: 'OIC - City Cooperatives Officer',
    cluster: 'Finance & Economic Enterprise',
    contacts: ['(032) 260-5310 (local 109)'],
    image: '/images/citizens-charter/department-heads/nelson-navares.png',
  },
  {
    slug: 'jocelyn-tan',
    name: 'Jocelyn Tan',
    office: 'OIC - Tourism Officer',
    cluster: 'Finance & Economic Enterprise',
    contacts: ['0927-222-8063', '0920-135-4727'],
    image: '/images/citizens-charter/department-heads/jocelyn-tan.png',
  },
  {
    slug: 'elvira-cueva',
    name: 'Elvira Cueva',
    office: 'PESO Manager',
    cluster: 'Finance & Economic Enterprise',
    contacts: ['0906-464-6033'],
    image: '/images/citizens-charter/department-heads/elvira-cueva.png',
  },
  {
    slug: 'romeo-ursal',
    name: 'Romeo B. Ursal',
    office: 'Market Administrator',
    cluster: 'Finance & Economic Enterprise',
    contacts: [],
    image: '/images/citizens-charter/department-heads/romeo-ursal.png',
  },
  {
    slug: 'emmanuel-ngoho',
    name: 'Emmanuel Ngoho',
    office: 'BBQ Plaza Admin',
    cluster: 'Finance & Economic Enterprise',
    contacts: [],
    image: '/images/citizens-charter/department-heads/emmanuel-ngoho.png',
  },
  {
    slug: 'gelito-lequin',
    name: 'Gelito Lequin',
    office: 'Bogo City Central Terminal Administrator',
    cluster: 'Finance & Economic Enterprise',
    contacts: ['(032) 260-5310', '0906-790-2648', '0991-434-0952'],
    image: '/images/citizens-charter/department-heads/gelito-lequin.png',
  },
  {
    slug: 'roy-aranas',
    name: 'Roy Aranas',
    office: 'Polambato Port Manager',
    cluster: 'Finance & Economic Enterprise',
    contacts: ['0997-887-9611'],
    image: '/images/citizens-charter/department-heads/roy-aranas.png',
  },
  {
    slug: 'ramiro-lepon',
    name: 'Engr. Ramiro A. Lepon',
    office: 'City Engineer',
    cluster: 'Engineering, Planning & Infrastructure',
    contacts: ['(032) 260-5310 (local 325)'],
    image: '/images/citizens-charter/department-heads/ramiro-lepon.png',
  },
  {
    slug: 'carlo-fernando-logarta',
    name: 'Carlo Fernando G. Logarta, EMP',
    office: 'City Planning and Development Officer',
    cluster: 'Engineering, Planning & Infrastructure',
    contacts: ['(032) 260-5310 (local 215)'],
    image:
      '/images/citizens-charter/department-heads/carlo-fernando-logarta.png',
  },
  {
    slug: 'jurey-riveral',
    name: 'Engr. Jurey Riveral',
    office: 'OIC - Office of the Building Official',
    cluster: 'Engineering, Planning & Infrastructure',
    contacts: ['(032) 260-5310 (local 1027)'],
    image: '/images/citizens-charter/department-heads/jurey-riveral.png',
  },
  {
    slug: 'imelda-charito-ruiz-diano',
    name: 'Ar. Imelda Charito Ruiz-Diano',
    office: 'OIC - City Architect',
    cluster: 'Engineering, Planning & Infrastructure',
    contacts: ['0917-155-6931'],
    image:
      '/images/citizens-charter/department-heads/imelda-charito-ruiz-diano.png',
  },
  {
    slug: 'kenn-orat',
    name: 'Atty. Kenn O. Orat',
    office: 'City Environment & Natural Resources Officer',
    cluster: 'Engineering, Planning & Infrastructure',
    contacts: [],
    image: '/images/citizens-charter/department-heads/kenn-orat.png',
  },
  {
    slug: 'rene-galo-palay',
    name: 'Dr. Rene Galo M. Palay',
    office: 'City Health Officer',
    cluster: 'Health, Social Welfare & Agriculture',
    contacts: ['0917-549-6829'],
    image: '/images/citizens-charter/department-heads/rene-galo-palay.png',
  },
  {
    slug: 'sheila-faciol',
    name: 'Dr. Sheila C. Faciol',
    office: 'Asst. City Health Officer',
    cluster: 'Health, Social Welfare & Agriculture',
    contacts: ['0917-549-6829'],
    image: '/images/citizens-charter/department-heads/sheila-faciol.png',
  },
  {
    slug: 'amabelle-mayor',
    name: 'Amabelle A. Mayor, RN',
    office: 'OIC - City Social Welfare / City POPCOM Officer',
    cluster: 'Health, Social Welfare & Agriculture',
    contacts: ['(032) 260-5183 (local 206)'],
    image: '/images/citizens-charter/department-heads/amabelle-mayor.png',
  },
  {
    slug: 'ediosita-wagas',
    name: 'Ediosita T. Wagas',
    office: 'City Agriculturist',
    cluster: 'Health, Social Welfare & Agriculture',
    contacts: ['(032) 260-5183 (local 310)'],
    image: '/images/citizens-charter/department-heads/ediosita-wagas.png',
  },
  {
    slug: 'lalaine-anne-angeles',
    name: 'Dr. Lalaine Anne M. Angeles',
    office: 'City Veterinarian',
    cluster: 'Health, Social Welfare & Agriculture',
    contacts: ['(032) 260-5183 (local 110)'],
    image: '/images/citizens-charter/department-heads/lalaine-anne-angeles.png',
  },
  {
    slug: 'tj-marie-labastida',
    name: 'TJ Marie Labastida, LPT',
    office: 'Local Youth Development Officer',
    cluster: 'Health, Social Welfare & Agriculture',
    contacts: [],
    image: '/images/citizens-charter/department-heads/tj-marie-labastida.png',
  },
  {
    slug: 'rex-leoben-ygot',
    name: 'Rex Leoben A. Ygot',
    office: 'City of Bogo Disaster Risk Reduction and Management Office',
    cluster: 'Public Safety, Traffic & Operations',
    contacts: ['0945-685-2435', '0919-920-4635'],
    image: '/images/citizens-charter/department-heads/rex-leoben-ygot.png',
  },
  {
    slug: 'manuel-makiling',
    name: 'Manuel Makiling',
    office: 'Command Center Head',
    cluster: 'Public Safety, Traffic & Operations',
    contacts: [],
    image: '/images/citizens-charter/department-heads/manuel-makiling.png',
  },
  {
    slug: 'vincent-canama',
    name: 'PInsp. Vincent Canama (Ret. PNP)',
    office: 'City of Bogo Enforcement Division Chief',
    cluster: 'Public Safety, Traffic & Operations',
    contacts: ['0917-303-7346'],
    image: '/images/citizens-charter/department-heads/vincent-canama.png',
  },
  {
    slug: 'rogel-layson',
    name: 'Rogel Layson',
    office: 'Bogo Traffic Manager',
    cluster: 'Public Safety, Traffic & Operations',
    contacts: ['0953-277-2087'],
    image: '/images/citizens-charter/department-heads/rogel-layson.png',
  },
  {
    slug: 'joel-ylanan',
    name: 'Joel Ylanan',
    office: 'Bogo Traffic Admin',
    cluster: 'Public Safety, Traffic & Operations',
    contacts: ['0953-277-2087'],
    image: '/images/citizens-charter/department-heads/joel-ylanan.png',
  },
  {
    slug: 'rizalito-recongco',
    name: 'Rizalito M. Recongco',
    office: 'City of Bogo Barangay Peace Keeping Team Supervisor',
    cluster: 'Public Safety, Traffic & Operations',
    contacts: ['(032) 260-5310 (local 304)'],
    image: '/images/citizens-charter/department-heads/rizalito-recongco.png',
  },
  {
    slug: 'jojit-potot',
    name: 'Jojit Potot',
    office: 'Bantay Dagat Head',
    cluster: 'Public Safety, Traffic & Operations',
    contacts: [],
    image: '/images/citizens-charter/department-heads/jojit-potot.png',
  },
];
