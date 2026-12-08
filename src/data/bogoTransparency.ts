export type TransparencyCategory =
  | 'Budget & Grants'
  | 'Procurement / BAC'
  | 'Legislation'
  | 'Citizen’s Charter'
  | 'National Portals & Audits';

export const TRANSPARENCY_CATEGORIES: readonly TransparencyCategory[] = [
  'Budget & Grants',
  'Procurement / BAC',
  'Legislation',
  'Citizen’s Charter',
  'National Portals & Audits',
] as const;

export const BUDGET_PORTAL_URL = 'https://betterbogo-budget.vercel.app';

export interface BudgetPortalLink {
  id: string;
  eyebrow: string;
  title: string;
  metric: string;
  description: string;
  href: string;
}

export const BUDGET_PORTAL_LINKS: BudgetPortalLink[] = [
  {
    id: 'fy2027-projects',
    eyebrow: 'FY 2027 NEP vs. House Bill 10858',
    title: 'Proposed National Projects',
    metric: '₱174.7M · 3 NEP lines',
    description:
      'Compare proposed FY 2027 national infrastructure and farm-to-market road projects naming Bogo City, with Cebu 4th District totals, source PDF page references, and CSV downloads.',
    href: BUDGET_PORTAL_URL,
  },
  {
    id: 'enacted-gaa',
    eyebrow: 'Enacted National GAA · 2020–2026',
    title: '7-Year Enacted Budget History',
    metric: '85 programs · ₱1.49B in FY 2026',
    description:
      'Track every DPWH, DA, and national agency budget line naming Bogo City across seven enacted General Appropriations Acts (from ₱187.5M in 2020 to ₱1.49B in 2026).',
    href: `${BUDGET_PORTAL_URL}/gaa`,
  },
  {
    id: 'methodology',
    eyebrow: 'Auditability & Scope',
    title: 'Methodology & 35 Verified Exclusions',
    metric: '35 namesake exclusions logged',
    description:
      'Every project excluded by hand — such as Barangay Bogo in Argao, Bohol, and Southern Leyte or bridges in Daanbantayan and Medellin — is published with a verifiable reason.',
    href: `${BUDGET_PORTAL_URL}/about`,
  },
];

export interface LocalFiscalItem {
  label: string;
  value: string;
  period: string;
  source: string;
}

export const LOCAL_FISCAL_SNAPSHOT: LocalFiscalItem[] = [
  {
    label: 'City Revenue',
    value: '₱835.2M',
    period: 'FY 2024',
    source: 'PSA / City Profile',
  },
  {
    label: 'City Assets',
    value: '₱2.592B',
    period: 'FY 2024',
    source: 'PSA / City Profile',
  },
  {
    label: 'Income Classification',
    value: '4th Class',
    period: '2025',
    source: 'PSA PSGC (Component City)',
  },
];

export interface TransparencyDocument {
  id: string;
  title: string;
  category: TransparencyCategory;
  issuingOffice: string;
  latestVerified: string;
  coverage: string;
  format: string;
  description: string;
  href: string;
  external: boolean;
}

export const TRANSPARENCY_DOCUMENTS: TransparencyDocument[] = [
  // Budget & Grants
  {
    id: 'budget-portal',
    title: 'Bogo City National Budget Transparency Portal',
    category: 'Budget & Grants',
    issuingOffice: 'BetterBogo · BetterGov.ph Budget API',
    latestVerified: 'Verified Dec 2026',
    coverage: 'FY 2020–2027 (NEP, HB 10858, Enacted GAA)',
    format: 'Interactive Portal',
    description:
      'Dedicated budget tracker for national government funds allocated to Bogo City and Cebu 4th District, backed by the live BetterGov.ph Budget API with CSV exports and 35 verified namesake exclusions.',
    href: BUDGET_PORTAL_URL,
    external: true,
  },
  {
    id: 'lgsf-reports',
    title: 'Local Government Support Fund (LGSF) Utilization Reports',
    category: 'Budget & Grants',
    issuingOffice: 'City Government of Bogo',
    latestVerified: 'Through Q3 2026',
    coverage: '16 quarterly reports (ending Sept 30, 2026)',
    format: 'PDF Archive',
    description:
      'Quarterly fund utilization reports detailing national LGSF transfers, project implementation status, and disbursements on the official City of Bogo website.',
    href: 'https://cityofbogocebu.gov.ph/lgsf/',
    external: true,
  },
  {
    id: 'bayanihan-grant',
    title: 'Bayanihan Grant Utilization Reports',
    category: 'Budget & Grants',
    issuingOffice: 'City Government of Bogo',
    latestVerified: 'Archived 2020–2023',
    coverage: '13 utilization reports',
    format: 'PDF Archive',
    description:
      'Historical COVID-19 response and Bayanihan Grant to Cities and Municipalities (BGCM) fund utilization reports published by the City Government.',
    href: 'https://cityofbogocebu.gov.ph/bayanihan-grant-utilization/',
    external: true,
  },

  // Procurement / BAC
  {
    id: 'bac-hub',
    title: 'Bids and Awards Committee (BAC) Portal',
    category: 'Procurement / BAC',
    issuingOffice: 'Bids and Awards Committee (BAC)',
    latestVerified: 'Active Dec 2026',
    coverage: 'Procurement hub & official notices',
    format: 'Official Portal',
    description:
      'Central procurement disclosure page on cityofbogocebu.gov.ph aggregating Annual Procurement Plans, PMRs, public biddings, awards, and alternative modes.',
    href: 'https://cityofbogocebu.gov.ph/bac/',
    external: true,
  },
  {
    id: 'app-fy2026',
    title: 'Annual Procurement Plan (APP) & Updates',
    category: 'Procurement / BAC',
    issuingOffice: 'Bids and Awards Committee (BAC)',
    latestVerified: 'FY 2026 (Updated 1–3)',
    coverage: 'FY 2026 APP + Supplemental Updates',
    format: 'PDF Archive',
    description:
      'Approved FY 2026 Annual Procurement Plan along with Updated APP 1, 2, and 3 covering citywide goods, civil works, and services.',
    href: 'https://cityofbogocebu.gov.ph/app/',
    external: true,
  },
  {
    id: 'pmr-2026',
    title: 'Procurement Monitoring Report (PMR)',
    category: 'Procurement / BAC',
    issuingOffice: 'Bids and Awards Committee (BAC)',
    latestVerified: 'As of June 30, 2026',
    coverage: 'Semestral PMR + historical archive',
    format: 'PDF Archive',
    description:
      'Semestral procurement monitoring reports tracking actual procurement timelines, ABCs, and contract prices across city departments.',
    href: 'https://cityofbogocebu.gov.ph/pmr/',
    external: true,
  },
  {
    id: 'public-biddings',
    title: 'Public Biddings & Invitations to Bid',
    category: 'Procurement / BAC',
    issuingOffice: 'Bids and Awards Committee (BAC)',
    latestVerified: 'Through Dec 1, 2026',
    coverage: '250+ public bidding postings',
    format: 'Live Index',
    description:
      'Active and archived Invitations to Bid for public infrastructure, equipment, medical supplies, and city operations.',
    href: 'https://cityofbogocebu.gov.ph/bidding/',
    external: true,
  },
  {
    id: 'awards-notices',
    title: 'Notices of Award & Notices to Proceed',
    category: 'Procurement / BAC',
    issuingOffice: 'Bids and Awards Committee (BAC)',
    latestVerified: 'Active Dec 2026',
    coverage: '1,400+ published award & NTP entries',
    format: 'Live Index',
    description:
      'Published contract awards and notices to proceed covering road rehabilitation, surge water protection, barangay infrastructure, and supply contracts.',
    href: 'https://cityofbogocebu.gov.ph/awards-and-notices/',
    external: true,
  },
  {
    id: 'alternative-mode',
    title: 'Alternative Modes of Procurement',
    category: 'Procurement / BAC',
    issuingOffice: 'Bids and Awards Committee (BAC)',
    latestVerified: 'Active Dec 2026',
    coverage: '3,800+ entries',
    format: 'Live Index',
    description:
      'Small Value Procurement (SVP), shopping, direct contracting, and other alternative procurement postings and awards.',
    href: 'https://cityofbogocebu.gov.ph/alternative-mode/',
    external: true,
  },
  {
    id: 'philgeps',
    title: 'PhilGEPS National Procurement Registry',
    category: 'Procurement / BAC',
    issuingOffice: 'DBM — Procurement Service',
    latestVerified: 'Live Registry',
    coverage: 'National bid opportunities & awards',
    format: 'National Registry',
    description:
      'Cross-verify City of Bogo bid opportunities, supplemental bulletins, and awarded contracts on the Philippine Government Electronic Procurement System.',
    href: 'https://www.philgeps.gov.ph/',
    external: true,
  },

  // Legislation
  {
    id: 'city-ordinances',
    title: 'City Ordinances (Sangguniang Panlungsod)',
    category: 'Legislation',
    issuingOffice: '8th Sangguniang Panlungsod',
    latestVerified: 'Through Ord. No. 027-2025',
    coverage: 'Searchable archive with PDF links',
    format: 'BetterBogo Index',
    description:
      'Searchable index of enacted City of Bogo ordinances with year filtering and direct links to official cityofbogocebu.gov.ph document previews.',
    href: '/government/guides-and-regulations/ordinances',
    external: false,
  },
  {
    id: 'city-resolutions',
    title: 'Sangguniang Panlungsod Resolutions',
    category: 'Legislation',
    issuingOffice: '8th Sangguniang Panlungsod',
    latestVerified: 'Through Res. No. 319-2025',
    coverage: 'Searchable archive with PDF links',
    format: 'BetterBogo Index',
    description:
      'Searchable directory of Sangguniang Panlungsod resolutions covering local authorizations, memoranda of agreement, and council actions.',
    href: '/government/guides-and-regulations/resolutions',
    external: false,
  },

  // Citizen's Charter
  {
    id: 'charter-standards',
    title: 'Citizen’s Charter Service Standards',
    category: 'Citizen’s Charter',
    issuingOffice: 'City Hall Frontline Offices',
    latestVerified: 'Transcribed 2026',
    coverage: 'Requirements, fees, steps & processing times',
    format: 'BetterBogo Guide',
    description:
      'Structured transcription of frontline service standards published in the City of Bogo Citizen’s Charter — check exact requirements, fees, and turnaround times before visiting City Hall.',
    href: '/services/charter',
    external: false,
  },
  {
    id: 'charter-poster-2026',
    title: '2026 Citizen’s Charter Official Poster',
    category: 'Citizen’s Charter',
    issuingOffice: 'City Government of Bogo',
    latestVerified: '2026 Edition',
    coverage: 'Full-resolution archived poster (PNG)',
    format: 'Image Poster',
    description:
      'Full-resolution copy of the official 2026 City of Bogo Citizen’s Charter summary poster archived directly in BetterBogo.',
    href: '/images/citizens-charter/posters/citizens-charter-2026.png',
    external: true,
  },
  {
    id: 'charter-official-site',
    title: 'Official Citizen’s Charter & VOIP Telephone Directory',
    category: 'Citizen’s Charter',
    issuingOffice: 'City Government of Bogo',
    latestVerified: 'Verified Dec 2026',
    coverage: 'Service process charts & VOIP lines',
    format: 'Official Portal',
    description:
      'Official cityofbogocebu.gov.ph Citizen’s Charter page with downloadable service charts, office process flows, and City Hall VOIP directory.',
    href: 'https://cityofbogocebu.gov.ph/citizens-charter/',
    external: true,
  },
  {
    id: 'officials-department-heads',
    title: 'City Officials & 43 Department Heads Directory',
    category: 'Citizen’s Charter',
    issuingOffice: 'Executive, Legislative & City Offices',
    latestVerified: '2025–2028 Term',
    coverage: '14 City Officials + 43 Office Heads',
    format: 'BetterBogo Directory',
    description:
      'Searchable directory of all 43 City Hall department and office heads with direct trunklines, alongside Executive and 8th Sangguniang Panlungsod rosters.',
    href: '/government/departments/department-heads',
    external: false,
  },

  // National Portals & Audits
  {
    id: 'dilg-fdpp',
    title: 'DILG Full Disclosure Policy Portal (FDPP)',
    category: 'National Portals & Audits',
    issuingOffice: 'Department of the Interior and Local Government',
    latestVerified: 'National Repository',
    coverage: '14 mandatory LGU fiscal & procurement filings',
    format: 'National Portal',
    description:
      'Official DILG national portal where Philippine LGUs upload mandatory quarterly and annual Full Disclosure Policy reports (select Region VII → Cebu → City of Bogo).',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
  },
  {
    id: 'blgf-esre',
    title: 'BLGF LGU Fiscal Data & eSRE',
    category: 'National Portals & Audits',
    issuingOffice: 'Bureau of Local Government Finance (DOF)',
    latestVerified: 'National Repository',
    coverage: 'Statement of Receipts & Expenditures (SRE)',
    format: 'National Portal',
    description:
      'Official Department of Finance portal publishing LGU Statements of Receipts and Expenditures, local revenue shares, and fiscal sustainability indicators.',
    href: 'https://blgf.gov.ph/',
    external: true,
  },
  {
    id: 'coa-aar',
    title: 'COA Annual Audit Reports (AAR)',
    category: 'National Portals & Audits',
    issuingOffice: 'Commission on Audit (COA)',
    latestVerified: 'National Repository',
    coverage: 'Annual financial & compliance audits',
    format: 'National Portal',
    description:
      'Independent financial statements, audit observations, and compliance recommendations for the City of Bogo published by the Commission on Audit.',
    href: 'https://www.coa.gov.ph/',
    external: true,
  },
  {
    id: 'efoi-portal',
    title: 'Freedom of Information (eFOI) Portal',
    category: 'National Portals & Audits',
    issuingOffice: 'Presidential Communications Office',
    latestVerified: 'Active Request Portal',
    coverage: 'Public record requests (national agencies)',
    format: 'Request Portal',
    description:
      'File electronic Freedom of Information requests with national agencies (DILG, DBM, DPWH, BLGF) for public records not yet posted online.',
    href: 'https://www.foi.gov.ph/',
    external: true,
  },
];

export type FdpStatus = 'published' | 'national' | 'missing';

export interface FdpChecklistItem {
  number: string;
  document: string;
  frequency: 'Annual' | 'Quarterly' | 'As Updated';
  status: FdpStatus;
  statusLabel: string;
  whereToCheck: string;
  href: string;
  external: boolean;
  notes: string;
}

/**
 * The 14 mandatory LGU documents under the DILG Full Disclosure Policy (FDP).
 * Status reflects direct verification against cityofbogocebu.gov.ph in Dec 2026:
 * /full-disclosure-policy/ and /transparency-seal/ currently display placeholder
 * banner images with no uploaded PDFs, whereas BAC procurement and LGSF pages
 * are actively maintained.
 */
export const FDP_CHECKLIST: FdpChecklistItem[] = [
  {
    number: '01',
    document: 'Annual Budget Report (Appropriation Ordinance)',
    frequency: 'Annual',
    status: 'national',
    statusLabel: 'Check National Portal',
    whereToCheck: 'DILG FDPP',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'Not yet posted on cityofbogocebu.gov.ph/full-disclosure-policy/; check Region VII → Cebu → City of Bogo on DILG FDPP or request from the City Budget Office.',
  },
  {
    number: '02',
    document: 'Statement of Receipts and Expenditures (SRE)',
    frequency: 'Quarterly',
    status: 'national',
    statusLabel: 'Check National Portal',
    whereToCheck: 'BLGF eSRE',
    href: 'https://blgf.gov.ph/',
    external: true,
    notes:
      'Headline FY 2024 revenue (₱835.2M) and assets (₱2.592B) are summarized on BetterBogo; full quarterly SRE filings are maintained via BLGF and DILG FDPP.',
  },
  {
    number: '03',
    document: 'Annual Investment Program (AIP)',
    frequency: 'Annual',
    status: 'national',
    statusLabel: 'Check National Portal',
    whereToCheck: 'DILG FDPP',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'Not uploaded to the city site FDP section; verify via DILG FDPP or the City Planning and Development Office.',
  },
  {
    number: '04',
    document: '20% Component of NTA / IRA Utilization (Development Fund)',
    frequency: 'Quarterly',
    status: 'missing',
    statusLabel: 'Not Yet Posted on City Site',
    whereToCheck: 'DILG FDPP',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'No PDF currently posted on cityofbogocebu.gov.ph/full-disclosure-policy/. Check DILG FDPP or request from City Budget / Accounting.',
  },
  {
    number: '05',
    document: 'Special Education Fund (SEF) Income & Utilization',
    frequency: 'Quarterly',
    status: 'missing',
    statusLabel: 'Not Yet Posted on City Site',
    whereToCheck: 'DILG FDPP',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'No PDF currently posted on the city site; check DILG FDPP or inquire with the City Local School Board / City Treasurer.',
  },
  {
    number: '06',
    document:
      'Local Disaster Risk Reduction & Management Fund (LDRRMF) Utilization',
    frequency: 'Quarterly',
    status: 'missing',
    statusLabel: 'Not Yet Posted on City Site',
    whereToCheck: 'DILG FDPP',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'No PDF currently posted on the city site; check DILG FDPP or request from CBDRRMO / City Accounting Office.',
  },
  {
    number: '07',
    document: 'Trust Fund (National Transfers / LGSF) Utilization',
    frequency: 'Quarterly',
    status: 'published',
    statusLabel: 'Published on City Site',
    whereToCheck: 'City LGSF Page',
    href: 'https://cityofbogocebu.gov.ph/lgsf/',
    external: true,
    notes:
      '16 quarterly LGSF utilization PDFs published through Q3 2026 (ending Sept 30, 2026), plus 13 archived Bayanihan Grant reports (2020–2023).',
  },
  {
    number: '08',
    document: 'Unliquidated Cash Advances',
    frequency: 'Quarterly',
    status: 'missing',
    statusLabel: 'Not Yet Posted on City Site',
    whereToCheck: 'COA Audit Reports',
    href: 'https://www.coa.gov.ph/',
    external: true,
    notes:
      'Not posted on the city site; cash advance aging is also reviewed in Commission on Audit (COA) Annual Audit Reports.',
  },
  {
    number: '09',
    document: 'Manpower Complement',
    frequency: 'Quarterly',
    status: 'missing',
    statusLabel: 'Not Yet Posted on City Site',
    whereToCheck: 'DILG FDPP',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'Full headcount report is not posted on the city site (see HRMO or DILG FDPP); all 43 City Hall department heads are listed on BetterBogo.',
  },
  {
    number: '10',
    document: 'Quarterly Statement of Cash Flows',
    frequency: 'Quarterly',
    status: 'national',
    statusLabel: 'Check National Portal',
    whereToCheck: 'COA / DILG FDPP',
    href: 'https://www.coa.gov.ph/',
    external: true,
    notes:
      'Check DILG FDPP or annual financial statements inside COA Annual Audit Reports for the City of Bogo.',
  },
  {
    number: '11',
    document: 'Annual Procurement Plan (APP)',
    frequency: 'Annual',
    status: 'published',
    statusLabel: 'Published on City Site',
    whereToCheck: 'City BAC — APP',
    href: 'https://cityofbogocebu.gov.ph/app/',
    external: true,
    notes:
      'FY 2026 APP published directly on cityofbogocebu.gov.ph/app/ alongside prior fiscal years.',
  },
  {
    number: '12',
    document: 'Bid Results on Civil Works, Goods & Services, and Consulting',
    frequency: 'Quarterly',
    status: 'published',
    statusLabel: 'Published on City Site',
    whereToCheck: 'City BAC Portal',
    href: 'https://cityofbogocebu.gov.ph/bac/',
    external: true,
    notes:
      'Actively updated through Dec 2026: Public Biddings (250+), Awards & Notices (1,400+), Alternative Modes (3,800+), and PMR as of June 30, 2026.',
  },
  {
    number: '13',
    document: 'Supplemental Procurement Plan (Updated APP)',
    frequency: 'As Updated',
    status: 'published',
    statusLabel: 'Published on City Site',
    whereToCheck: 'City BAC — APP',
    href: 'https://cityofbogocebu.gov.ph/app/',
    external: true,
    notes:
      'FY 2026 Updated APP 1, 2, and 3 are published under the BAC APP archive.',
  },
  {
    number: '14',
    document: 'Gender and Development (GAD) Plan, Budget & Accomplishment',
    frequency: 'Annual',
    status: 'missing',
    statusLabel: 'Not Yet Posted on City Site',
    whereToCheck: 'DILG FDPP',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'Not currently posted on cityofbogocebu.gov.ph/full-disclosure-policy/; check DILG FDPP or request via the City GAD Focal Point System.',
  },
];
