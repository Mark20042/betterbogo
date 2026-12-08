export type TransparencyCategory =
  | 'Budgets & Grants'
  | 'City Purchases & Bidding'
  | 'City Laws & Ordinances'
  | 'City Hall Guides & Offices'
  | 'Audits & National Portals';

export const TRANSPARENCY_CATEGORIES: readonly TransparencyCategory[] = [
  'Budgets & Grants',
  'City Purchases & Bidding',
  'City Laws & Ordinances',
  'City Hall Guides & Offices',
  'Audits & National Portals',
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
    eyebrow: 'Proposed for 2027',
    title: 'Upcoming National Projects',
    metric: '₱174.7M · 3 proposed projects',
    description:
      'See proposed 2027 national road and farm-to-market road projects for Bogo City and Cebu’s 4th District, with links to the official budget pages.',
    href: BUDGET_PORTAL_URL,
  },
  {
    id: 'enacted-gaa',
    eyebrow: 'Approved Budgets · 2020–2026',
    title: '7-Year National Budget History',
    metric: '85 programs · ₱1.49B in 2026',
    description:
      'Look back at every national road, agriculture, and public works project funded for Bogo City from 2020 (₱187.5M) to 2026 (₱1.49B).',
    href: `${BUDGET_PORTAL_URL}/gaa`,
  },
  {
    id: 'methodology',
    eyebrow: 'How We Checked It',
    title: 'How We Kept the Numbers Accurate',
    metric: '35 other "Bogo" towns filtered out',
    description:
      'Other places in the Philippines are also named Bogo (like barangays in Argao, Bohol, and Southern Leyte). Every project we removed is listed with a clear reason.',
    href: `${BUDGET_PORTAL_URL}/about`,
  },
];

export interface LocalFiscalItem {
  label: string;
  plainNote: string;
  value: string;
  period: string;
  source: string;
}

export const LOCAL_FISCAL_SNAPSHOT: LocalFiscalItem[] = [
  {
    label: 'City Income',
    plainNote: 'Total money collected and received by City Hall',
    value: '₱835.2M',
    period: '2024',
    source: 'PSA / City Profile',
  },
  {
    label: 'City Property & Funds',
    plainNote: 'Total value of city-owned land, buildings, and cash',
    value: '₱2.592B',
    period: '2024',
    source: 'PSA / City Profile',
  },
  {
    label: 'City Income Class',
    plainNote: 'Ranked 1st (highest) to 6th among Philippine cities',
    value: '4th Class',
    period: '2025',
    source: 'PSA PSGC',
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
  keywords?: string;
  href: string;
  external: boolean;
}

export const TRANSPARENCY_DOCUMENTS: TransparencyDocument[] = [
  // Budgets & Grants
  {
    id: 'budget-portal',
    title: 'Bogo City National Budget Tracker',
    category: 'Budgets & Grants',
    issuingOffice: 'BetterBogo · BetterGov.ph',
    latestVerified: 'Checked Dec 2026',
    coverage: '2020–2027 national projects',
    format: 'Interactive Tracker',
    description:
      'Search every national government road, farm-to-market road, and public project funded for Bogo City and Cebu’s 4th District, with downloadable lists.',
    keywords: 'NEP GAA House Bill 10858 DPWH national budget API CSV',
    href: BUDGET_PORTAL_URL,
    external: true,
  },
  {
    id: 'lgsf-reports',
    title: 'National Support Grant Reports (LGSF)',
    category: 'Budgets & Grants',
    issuingOffice: 'City Government of Bogo',
    latestVerified: 'Through Sept 2026',
    coverage: '16 quarterly reports',
    format: 'PDF Files',
    description:
      'Reports showing how Bogo City spent Local Government Support Fund (LGSF) grants from the national government and the status of each funded project.',
    keywords: 'LGSF Local Government Support Fund utilization disbursement',
    href: 'https://cityofbogocebu.gov.ph/lgsf/',
    external: true,
  },
  {
    id: 'bayanihan-grant',
    title: 'COVID-19 Bayanihan Grant Reports',
    category: 'Budgets & Grants',
    issuingOffice: 'City Government of Bogo',
    latestVerified: '2020–2023 archive',
    coverage: '13 spending reports',
    format: 'PDF Files',
    description:
      'Past reports showing how the city used emergency Bayanihan Grant funds for COVID-19 response, relief, and health support.',
    keywords: 'BGCM Bayanihan Grant COVID-19 utilization',
    href: 'https://cityofbogocebu.gov.ph/bayanihan-grant-utilization/',
    external: true,
  },

  // City Purchases & Bidding
  {
    id: 'bac-hub',
    title: 'City Bidding & Purchasing Page (BAC)',
    category: 'City Purchases & Bidding',
    issuingOffice: 'Bids and Awards Committee',
    latestVerified: 'Active Dec 2026',
    coverage: 'Main city purchasing page',
    format: 'Official Page',
    description:
      'Main City Hall page for public bidding, approved shopping plans, winning contractors, and city purchases.',
    keywords: 'BAC Bids and Awards Committee procurement',
    href: 'https://cityofbogocebu.gov.ph/bac/',
    external: true,
  },
  {
    id: 'app-fy2026',
    title: '2026 Yearly Purchasing Plan (APP)',
    category: 'City Purchases & Bidding',
    issuingOffice: 'Bids and Awards Committee',
    latestVerified: '2026 (Updated 1–3)',
    coverage: '2026 plan + 3 updates',
    format: 'PDF Files',
    description:
      'The city’s approved Annual Procurement Plan (APP) listing the supplies, equipment, repairs, and construction projects City Hall plans to buy in 2026.',
    keywords: 'APP Annual Procurement Plan supplemental',
    href: 'https://cityofbogocebu.gov.ph/app/',
    external: true,
  },
  {
    id: 'pmr-2026',
    title: 'Purchasing Progress Report (PMR)',
    category: 'City Purchases & Bidding',
    issuingOffice: 'Bids and Awards Committee',
    latestVerified: 'As of June 30, 2026',
    coverage: 'Twice-a-year reports',
    format: 'PDF Files',
    description:
      'Procurement Monitoring Reports (PMR) comparing budgeted prices against actual contract amounts and showing whether city purchases finished on schedule.',
    keywords: 'PMR Procurement Monitoring Report ABC contract price',
    href: 'https://cityofbogocebu.gov.ph/pmr/',
    external: true,
  },
  {
    id: 'public-biddings',
    title: 'Open & Past Public Biddings',
    category: 'City Purchases & Bidding',
    issuingOffice: 'Bids and Awards Committee',
    latestVerified: 'Through Dec 1, 2026',
    coverage: '250+ bidding notices',
    format: 'Live List',
    description:
      'Official Invitations to Bid for roads, buildings, medical supplies, vehicles, and other public projects open to competing suppliers.',
    keywords: 'ITB Invitation to Bid civil works bidding',
    href: 'https://cityofbogocebu.gov.ph/bidding/',
    external: true,
  },
  {
    id: 'awards-notices',
    title: 'Winning Contractors & Start Notices',
    category: 'City Purchases & Bidding',
    issuingOffice: 'Bids and Awards Committee',
    latestVerified: 'Active Dec 2026',
    coverage: '1,400+ published awards',
    format: 'Live List',
    description:
      'See who won each city contract (Notices of Award) and when work was approved to start (Notices to Proceed) for roads, waterworks, and supplies.',
    keywords: 'NOA NTP Notice of Award Notice to Proceed contractor',
    href: 'https://cityofbogocebu.gov.ph/awards-and-notices/',
    external: true,
  },
  {
    id: 'alternative-mode',
    title: 'Small & Direct City Purchases',
    category: 'City Purchases & Bidding',
    issuingOffice: 'Bids and Awards Committee',
    latestVerified: 'Active Dec 2026',
    coverage: '3,800+ posted purchases',
    format: 'Live List',
    description:
      'Smaller purchases handled through price quotes, shopping, or direct contracting instead of full public bidding.',
    keywords: 'SVP Small Value Procurement alternative mode direct contracting',
    href: 'https://cityofbogocebu.gov.ph/alternative-mode/',
    external: true,
  },
  {
    id: 'philgeps',
    title: 'National Government Bidding Website (PhilGEPS)',
    category: 'City Purchases & Bidding',
    issuingOffice: 'Department of Budget and Management',
    latestVerified: 'Live National Site',
    coverage: 'Nationwide bid postings & awards',
    format: 'National Website',
    description:
      'Double-check City of Bogo bid postings and awarded contracts on the official nationwide Philippine Government Electronic Procurement System.',
    keywords: 'PhilGEPS DBM procurement bids awards',
    href: 'https://www.philgeps.gov.ph/',
    external: true,
  },

  // City Laws & Ordinances
  {
    id: 'city-ordinances',
    title: 'City Ordinances (Local Laws)',
    category: 'City Laws & Ordinances',
    issuingOffice: '8th Sangguniang Panlungsod',
    latestVerified: 'Through Ord. No. 027-2025',
    coverage: '166 searchable ordinances',
    format: 'Searchable List',
    description:
      'Search local laws passed by the Bogo City Council by year or keyword, with direct links to official city copies.',
    keywords: 'ordinances laws council Sangguniang Panlungsod',
    href: '/government/guides-and-regulations/ordinances',
    external: false,
  },
  {
    id: 'city-resolutions',
    title: 'City Council Resolutions',
    category: 'City Laws & Ordinances',
    issuingOffice: '8th Sangguniang Panlungsod',
    latestVerified: 'Through Res. No. 319-2025',
    coverage: '413 searchable resolutions',
    format: 'Searchable List',
    description:
      'Browse official City Council approvals, project authorizations, agreements, and formal council actions.',
    keywords: 'resolutions council MOA Sangguniang Panlungsod',
    href: '/government/guides-and-regulations/resolutions',
    external: false,
  },

  // City Hall Guides & Offices
  {
    id: 'charter-standards',
    title: 'Step-by-Step City Hall Service Guide',
    category: 'City Hall Guides & Offices',
    issuingOffice: 'City Hall Frontline Offices',
    latestVerified: 'Updated 2026',
    coverage: 'Requirements, fees & waiting times',
    format: 'Service Guide',
    description:
      'Know what documents to bring, exact fees, and how long each City Hall transaction should take before you go (from the official Citizen’s Charter).',
    keywords: 'Citizens Charter fees requirements steps processing time',
    href: '/services/charter',
    external: false,
  },
  {
    id: 'charter-poster-2026',
    title: '2026 Citizen’s Charter Summary Poster',
    category: 'City Hall Guides & Offices',
    issuingOffice: 'City Government of Bogo',
    latestVerified: '2026 Edition',
    coverage: 'Full-size poster image',
    format: 'Poster Image',
    description:
      'View or save the official 2026 City of Bogo Citizen’s Charter summary poster.',
    keywords: 'Citizens Charter poster PNG image',
    href: '/images/citizens-charter/posters/citizens-charter-2026.png',
    external: true,
  },
  {
    id: 'charter-official-site',
    title: 'Official Citizen’s Charter & City Hall Phone List',
    category: 'City Hall Guides & Offices',
    issuingOffice: 'City Government of Bogo',
    latestVerified: 'Checked Dec 2026',
    coverage: 'Service charts & office phone lines',
    format: 'Official Page',
    description:
      'The official City of Bogo Citizen’s Charter page with downloadable office charts and City Hall telephone directory.',
    keywords: 'Citizens Charter VOIP phone telephone directory',
    href: 'https://cityofbogocebu.gov.ph/citizens-charter/',
    external: true,
  },
  {
    id: 'officials-department-heads',
    title: 'City Officials & 43 Office Heads Directory',
    category: 'City Hall Guides & Offices',
    issuingOffice: 'City Hall Offices',
    latestVerified: '2025–2028 Term',
    coverage: '14 Elected Officials + 43 Office Heads',
    format: 'Directory',
    description:
      'Look up who runs each City Hall office and their direct local phone number so you know who to call for help or records.',
    keywords: 'department heads mayor councilors phone trunkline directory',
    href: '/government/departments/department-heads',
    external: false,
  },

  // Audits & National Portals
  {
    id: 'dilg-fdpp',
    title: 'DILG National Disclosure Website (FDPP)',
    category: 'Audits & National Portals',
    issuingOffice: 'Dept. of the Interior & Local Government',
    latestVerified: 'National Website',
    coverage: '14 required city reports',
    format: 'National Website',
    description:
      'The national website where Philippine cities upload required budget and financial reports. Choose Region VII → Cebu → City of Bogo.',
    keywords: 'DILG FDPP Full Disclosure Policy budget AIP',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
  },
  {
    id: 'blgf-esre',
    title: 'City Income & Spending Portal (BLGF)',
    category: 'Audits & National Portals',
    issuingOffice: 'Bureau of Local Government Finance',
    latestVerified: 'National Website',
    coverage: 'City income & expense reports',
    format: 'National Website',
    description:
      'Official Department of Finance portal showing how much money cities collect from taxes and fees and how they spend it.',
    keywords: 'BLGF eSRE SRE Statement of Receipts and Expenditures DOF',
    href: 'https://blgf.gov.ph/',
    external: true,
  },
  {
    id: 'coa-aar',
    title: 'Independent Audit Reports (COA)',
    category: 'Audits & National Portals',
    issuingOffice: 'Commission on Audit (COA)',
    latestVerified: 'National Website',
    coverage: 'Yearly city audit findings',
    format: 'National Website',
    description:
      'Read yearly independent reviews by the Commission on Audit checking City Hall’s financial records and flagging any issues.',
    keywords: 'COA AAR Annual Audit Report financial audit',
    href: 'https://www.coa.gov.ph/',
    external: true,
  },
  {
    id: 'efoi-portal',
    title: 'Request Public Records Online (eFOI)',
    category: 'Audits & National Portals',
    issuingOffice: 'Freedom of Information Philippines',
    latestVerified: 'Active Request Site',
    coverage: 'Online requests to national agencies',
    format: 'Request Website',
    description:
      'Ask national government agencies (like DILG, DBM, DPWH, or BLGF) for public documents that are not yet posted online.',
    keywords: 'FOI eFOI Freedom of Information request',
    href: 'https://www.foi.gov.ph/',
    external: true,
  },
];

export type FdpStatus = 'published' | 'national' | 'missing';

export interface FdpChecklistItem {
  number: string;
  document: string;
  plainSummary: string;
  frequency: 'Once a year' | 'Every 3 months' | 'When updated';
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
    document: 'Yearly City Budget (Annual Budget Report)',
    plainSummary:
      'The city’s approved spending plan for the year — how much goes to health, roads, salaries, and services.',
    frequency: 'Once a year',
    status: 'national',
    statusLabel: 'Check National Site',
    whereToCheck: 'DILG Website',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'Not yet uploaded to the city website. Check Region VII → Cebu → City of Bogo on DILG FDPP, or ask the City Budget Office.',
  },
  {
    number: '02',
    document: 'City Income & Spending Report (SRE)',
    plainSummary:
      'Shows how much money City Hall took in from taxes and national shares, and how much it spent.',
    frequency: 'Every 3 months',
    status: 'national',
    statusLabel: 'Check National Site',
    whereToCheck: 'BLGF Website',
    href: 'https://blgf.gov.ph/',
    external: true,
    notes:
      'Summary 2024 totals (₱835.2M income, ₱2.592B assets) are shown above; full quarterly filings are posted on BLGF and DILG FDPP.',
  },
  {
    number: '03',
    document: 'Yearly Project Priority Plan (AIP)',
    plainSummary:
      'The Annual Investment Program listing all planned city projects, repairs, and community programs for the year.',
    frequency: 'Once a year',
    status: 'national',
    statusLabel: 'Check National Site',
    whereToCheck: 'DILG Website',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'Not yet on the city website. Check DILG FDPP or request a copy from the City Planning and Development Office.',
  },
  {
    number: '04',
    document: '20% Community Development Fund Report',
    plainSummary:
      'By law, at least 20% of the city’s national tax share must go to development projects like roads, water, and facilities.',
    frequency: 'Every 3 months',
    status: 'missing',
    statusLabel: 'Not Posted on City Site',
    whereToCheck: 'DILG Website',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'No file is currently posted on the city website. Check DILG FDPP or ask the City Budget or City Accounting Office.',
  },
  {
    number: '05',
    document: 'Public School Fund Report (Special Education Fund)',
    plainSummary:
      'Tracks local property-tax money set aside specifically for public school repairs, classrooms, and school supplies.',
    frequency: 'Every 3 months',
    status: 'missing',
    statusLabel: 'Not Posted on City Site',
    whereToCheck: 'DILG Website',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'No file is currently posted on the city website. Check DILG FDPP or inquire with the City Local School Board or City Treasurer.',
  },
  {
    number: '06',
    document: 'Disaster & Calamity Fund Report (LDRRMF)',
    plainSummary:
      'Shows how the city spent its disaster preparedness, rescue gear, and emergency relief funds.',
    frequency: 'Every 3 months',
    status: 'missing',
    statusLabel: 'Not Posted on City Site',
    whereToCheck: 'DILG Website',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'No file is currently posted on the city website. Check DILG FDPP or ask the CBDRRMO or City Accounting Office.',
  },
  {
    number: '07',
    document: 'National Grants & Trust Fund Report (LGSF)',
    plainSummary:
      'Tracks special grants transferred from the national government to Bogo City for local projects.',
    frequency: 'Every 3 months',
    status: 'published',
    statusLabel: 'On City Website',
    whereToCheck: 'City LGSF Page',
    href: 'https://cityofbogocebu.gov.ph/lgsf/',
    external: true,
    notes:
      '16 quarterly reports posted through Sept 30, 2026, plus 13 archived COVID-19 Bayanihan Grant reports.',
  },
  {
    number: '08',
    document: 'Unliquidated Cash Advances',
    plainSummary:
      'Lists any government cash advances that still need official receipts or liquidation.',
    frequency: 'Every 3 months',
    status: 'missing',
    statusLabel: 'Not Posted on City Site',
    whereToCheck: 'COA Audits',
    href: 'https://www.coa.gov.ph/',
    external: true,
    notes:
      'Not posted on the city website. Cash advances are also reviewed in yearly Commission on Audit (COA) reports.',
  },
  {
    number: '09',
    document: 'City Hall Staff Count (Manpower Complement)',
    plainSummary:
      'Shows how many permanent, casual, and job-order employees work for the city government.',
    frequency: 'Every 3 months',
    status: 'missing',
    statusLabel: 'Not Posted on City Site',
    whereToCheck: 'DILG Website',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'Full staff count is not posted on the city website (ask HRMO or check DILG FDPP). All 43 department heads are listed on BetterBogo.',
  },
  {
    number: '10',
    document: 'Cash In & Cash Out Report (Cash Flows)',
    plainSummary:
      'Shows actual cash received and paid out by the city treasury every quarter.',
    frequency: 'Every 3 months',
    status: 'national',
    statusLabel: 'Check National Site',
    whereToCheck: 'COA / DILG',
    href: 'https://www.coa.gov.ph/',
    external: true,
    notes:
      'Check DILG FDPP or the annual financial statements inside Commission on Audit (COA) reports for Bogo City.',
  },
  {
    number: '11',
    document: 'Yearly Purchasing Plan (APP)',
    plainSummary:
      'Lists the supplies, equipment, and projects City Hall plans to buy during the year.',
    frequency: 'Once a year',
    status: 'published',
    statusLabel: 'On City Website',
    whereToCheck: 'City APP Page',
    href: 'https://cityofbogocebu.gov.ph/app/',
    external: true,
    notes:
      'The 2026 Annual Procurement Plan and earlier years are posted directly on cityofbogocebu.gov.ph/app/.',
  },
  {
    number: '12',
    document: 'Public Bidding Results & Contract Awards',
    plainSummary:
      'Shows who bid on city projects, who won each contract, and the approved contract price.',
    frequency: 'Every 3 months',
    status: 'published',
    statusLabel: 'On City Website',
    whereToCheck: 'City Bidding Page',
    href: 'https://cityofbogocebu.gov.ph/bac/',
    external: true,
    notes:
      'Actively updated through Dec 2026: 250+ biddings, 1,400+ awards, 3,800+ small purchases, and mid-2026 monitoring report.',
  },
  {
    number: '13',
    document: 'Updated Purchasing Plans (Supplemental APP)',
    plainSummary:
      'Lists extra items or projects added to City Hall’s purchasing plan mid-year.',
    frequency: 'When updated',
    status: 'published',
    statusLabel: 'On City Website',
    whereToCheck: 'City APP Page',
    href: 'https://cityofbogocebu.gov.ph/app/',
    external: true,
    notes:
      '2026 Updated APP 1, 2, and 3 are posted directly on the city’s APP page.',
  },
  {
    number: '14',
    document: 'Gender & Development Programs (GAD Plan & Budget)',
    plainSummary:
      'Tracks programs supporting women, children, seniors, and community equality (at least 5% of city budget by law).',
    frequency: 'Once a year',
    status: 'missing',
    statusLabel: 'Not Posted on City Site',
    whereToCheck: 'DILG Website',
    href: 'https://fdpp.dilg.gov.ph/',
    external: true,
    notes:
      'Not currently posted on the city website. Check DILG FDPP or ask the City GAD Focal Point office at City Hall.',
  },
];
