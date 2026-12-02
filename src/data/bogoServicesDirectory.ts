import { serviceCategories } from './yamlLoader';

export interface BogoServiceEntry {
  id: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  subcategory: string;
  description: string;
  office: string;
  channel: string;
  note?: string;
  /** Internal BetterBogo guide route (/services/:category/:slug) */
  guidePath: string;
  reviewedDate: string;
}

/**
 * URL slug aliases so links like /services?category=business-trade
 * (matching BetterGov.ph's slug convention) resolve cleanly to Bogo's category.
 */
export const CATEGORY_SLUG_ALIASES: Record<string, string> = {
  'business-trade': 'business',
  'business-and-trade': 'business',
  'business-livelihood': 'business',
  health: 'health-services',
  'waste-disposal': 'garbage-waste-disposal',
  disaster: 'disaster-preparedness',
  housing: 'housing-land-use',
  agriculture: 'agriculture-fisheries',
  infrastructure: 'infrastructure-public-works',
};

export function normalizeCategorySlug(raw: string | null | undefined): string {
  if (!raw) return '';
  const cleaned = raw.trim().toLowerCase();
  const mapped = CATEGORY_SLUG_ALIASES[cleaned] ?? cleaned;
  const exists = serviceCategories.categories.some(c => c.slug === mapped);
  return exists ? mapped : '';
}

const REVIEWED_DATE = '2026-12-02';

/**
 * Curated City of Bogo, Cebu public services directory.
 * Every entry opens a built-in BetterBogo guide under /services/:category/:slug.
 */
export const bogoServicesDirectory: BogoServiceEntry[] = [
  // --- Business and Livelihood ---
  {
    id: 'bogo-business-permit-new',
    title: "Apply for Barangay Clearance and Mayor's Business Permit",
    categorySlug: 'business',
    categoryName: 'Business and Livelihood',
    subcategory: 'Business Permits & Licensing',
    description:
      'Register a new business in the City of Bogo through the Business Permits and Licensing Office (BPLO) and annual Business One-Stop-Shop (BOSS).',
    office: 'Business Permits and Licensing Office (BPLO)',
    channel: 'Walk-in (BOSS) · New Bogo City Hall',
    note: 'New applicants prepare: DTI (sole prop) or SEC (corp), Barangay Clearance, Cedula, Lease Contract (if applicable), Zoning Clearance, Real Property Tax Clearance, Occupancy Permit, and Sanitary Permit.',
    guidePath:
      '/services/business/apply-for-barangay-clearance-and-mayors-business-permits',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-business-permit-renewal',
    title: 'Renew Business Permits and Pay Local Business Taxes',
    categorySlug: 'business',
    categoryName: 'Business and Livelihood',
    subcategory: 'Business Permits & Licensing',
    description:
      "Renew existing Mayor's Business Permits and settle local business taxes during the annual Business One-Stop-Shop (BOSS) or at City Hall.",
    office: "BPLO & City Treasurer's Office",
    channel: 'Walk-in (BOSS) · New Bogo City Hall',
    note: 'Coordinate directly with the BPLO for renewal schedules, assessment, and applicable tax discounts.',
    guidePath: '/services/business/renew-permits-and-pay-local-business-taxes',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-tax-declaration',
    title: 'Request a Tax Declaration (Real Property)',
    categorySlug: 'business',
    categoryName: 'Business and Livelihood',
    subcategory: 'Local Taxes & Assessments',
    description:
      'Obtain a Tax Declaration copy or real property assessment record from the Office of the City Assessor.',
    office: 'Office of the City Assessor',
    channel: 'Counter-based · New Bogo City Hall',
    note: "Three-step counter process: (1) Get a request slip from the Office of the City Assessor, (2) fill out the form and pay at the Cashier's Counter, (3) return the receipt to the City Assessor's Office.",
    guidePath: '/services/business/request-tax-declaration',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-public-market-stalls',
    title: 'Rent Stalls in Bogo Public Markets',
    categorySlug: 'business',
    categoryName: 'Business and Livelihood',
    subcategory: 'Public Markets & Livelihood',
    description:
      'Apply for stall leases, renewals, and vendor permits in City of Bogo public markets.',
    office: 'Office of the Market Administrator',
    channel: 'Walk-in · New Bogo City Hall',
    guidePath: '/services/business/rent-stalls-in-public-markets',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-trade-fairs-tourism',
    title: 'Join Local Trade Fairs, Business Expos, or Tourism Promotions',
    categorySlug: 'business',
    categoryName: 'Business and Livelihood',
    subcategory: 'Public Markets & Livelihood',
    description:
      'Participate in Bogo City MSME trade fairs, fiesta exhibits, and Northern Cebu tourism promotion programs.',
    office: 'City Tourism & Livelihood Office',
    channel: 'Walk-in · New Bogo City Hall',
    guidePath:
      '/services/business/join-trade-fairs-business-expos-or-tourism-promotions',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'national-dti-bnrs',
    title: 'Register or Renew a DTI Business Name (Sole Proprietorship)',
    categorySlug: 'business',
    categoryName: 'Business and Livelihood',
    subcategory: 'National Prerequisites',
    description:
      "Register or renew your sole proprietorship business name with DTI before applying for a Bogo City Mayor's Business Permit.",
    office: 'Department of Trade and Industry (DTI)',
    channel: 'Prerequisite for Bogo BPLO Permit',
    note: 'Required by Bogo City BPLO for all new sole proprietorship business permit applications.',
    guidePath: '/services/business/dti-business-name-registration',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'national-bir-newbizreg',
    title: 'Submit a BIR New Business Registration Application',
    categorySlug: 'business',
    categoryName: 'Business and Livelihood',
    subcategory: 'National Prerequisites',
    description:
      'Complete BIR new-business tax registration for a head office or branch operating in Bogo City.',
    office: 'Bureau of Internal Revenue (BIR)',
    channel: 'National Tax Registration',
    note: 'BIR tax registration is separate from DTI registration and Bogo City BPLO business permits.',
    guidePath: '/services/business/bir-new-business-registration',
    reviewedDate: REVIEWED_DATE,
  },

  // --- Housing & Land Use ---
  {
    id: 'bogo-building-permit',
    title: 'Apply for a Building Permit, Zoning, or Land Use Clearance',
    categorySlug: 'housing-land-use',
    categoryName: 'Housing & Land Use',
    subcategory: 'Permits & Clearances',
    description:
      'Submit architectural plans, permitting forms, and land-ownership documents for construction in the City of Bogo.',
    office: 'Office of the City Building Official / City Engineering Office',
    channel: 'Walk-in · New Bogo City Hall',
    note: 'Requires 5 blueprint sets, 4 building permit copies, 3 electrical/plumbing/spec/BOM copies, land title or deed (2 copies), sketch plan, tax declaration, current tax receipt, original Barangay Clearance, HOA clearance (if applicable), and Fire Dept. endorsement.',
    guidePath:
      '/services/housing-land-use/request-zoning-land-use-or-building-permits',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-socialized-housing',
    title: 'Apply for Socialized Housing or Relocation Projects',
    categorySlug: 'housing-land-use',
    categoryName: 'Housing & Land Use',
    subcategory: 'Housing Programs',
    description:
      'Check eligibility and application procedures for LGU socialized housing and relocation programs in Bogo City.',
    office: 'City Planning & Housing Office',
    channel: 'Walk-in · New Bogo City Hall',
    guidePath:
      '/services/housing-land-use/apply-for-socialized-housing-or-relocation-projects',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-relocation-sites',
    title: 'Inquire About Available Relocation Sites',
    categorySlug: 'housing-land-use',
    categoryName: 'Housing & Land Use',
    subcategory: 'Housing Programs',
    description:
      'Request information on available relocation sites and housing assistance in cases of displacement or demolition.',
    office: 'City Planning & Housing Office',
    channel: 'Walk-in · New Bogo City Hall',
    guidePath:
      '/services/housing-land-use/ask-about-available-relocation-sites-in-case-of-demolition',
    reviewedDate: REVIEWED_DATE,
  },

  // --- Health Services ---
  {
    id: 'bogo-free-checkups',
    title: 'Get Free Check-ups, Basic Medicines, and Vaccines',
    categorySlug: 'health-services',
    categoryName: 'Health Services',
    subcategory: 'Primary Care & Clinics',
    description:
      'Access outpatient consultations, dental care, basic medicines, and routine vaccinations at the City Health Office and barangay health stations.',
    office: 'City Health Office & Barangay Health Stations',
    channel: 'Walk-in · City Health Office & 29 Barangays',
    guidePath:
      '/services/health-services/get-free-check-ups-basic-medicines-and-vaccines',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-maternal-care',
    title: 'Access Maternal Care and Child Immunization',
    categorySlug: 'health-services',
    categoryName: 'Health Services',
    subcategory: 'Maternal & Child Health',
    description:
      'Prenatal check-ups, maternal care, and expanded child immunization schedules across Bogo City barangay health stations.',
    office: 'City Health Office',
    channel: 'Walk-in · Barangay Health Stations',
    guidePath:
      '/services/health-services/access-maternal-care-and-child-immunization',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-provincial-hospital',
    title:
      'Go to Cebu Provincial Hospital – Bogo City for Treatment or Confinement',
    categorySlug: 'health-services',
    categoryName: 'Health Services',
    subcategory: 'Hospital & Emergency Care',
    description:
      'Emergency care, inpatient confinement, and PhilHealth guidance for Cebu Provincial Hospital – Bogo City.',
    office: 'Cebu Provincial Hospital – Bogo City',
    channel: '24/7 Hospital · Brgy. Taytayan, Bogo City',
    note: 'Verified PhilHealth CY 2026 hospital landline and admission guidance are documented inside this BetterBogo guide.',
    guidePath:
      '/services/health-services/go-to-the-local-hospital-for-treatment-or-confinement',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-health-programs',
    title: 'Join Health Programs (Nutrition, Dengue Control, TB Treatment)',
    categorySlug: 'health-services',
    categoryName: 'Health Services',
    subcategory: 'Public Health Programs',
    description:
      'Enroll in City Health Office programs including nutrition support, adolescent health, dengue prevention, and TB-DOTS treatment.',
    office: 'City Health Office',
    channel: 'Walk-in · City Health Office',
    guidePath:
      '/services/health-services/join-health-programs-nutrition-dengue-control-tb-treatment',
    reviewedDate: REVIEWED_DATE,
  },

  // --- Education ---
  {
    id: 'bogo-cobsap-scholarships',
    title: 'Apply for Local Scholarships (CoBSAP)',
    categorySlug: 'education',
    categoryName: 'Education',
    subcategory: 'Scholarships & Financial Aid',
    description:
      'Apply for the City of Bogo Student Assistance Program (CoBSAP), college scholarships, and book allowance support.',
    office: "City Mayor's Office · CoBSAP Coordinator",
    channel: 'Walk-in · New Bogo City Hall',
    note: 'CoBSAP supports qualified Bogo City students enrolled in higher education, including book allowances for top-performing scholars.',
    guidePath: '/services/education/apply-for-local-scholarships',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-daycare-enrollment',
    title: 'Enroll Children in LGU Daycare or Preschool Programs',
    categorySlug: 'education',
    categoryName: 'Education',
    subcategory: 'Early Childhood & Schools',
    description:
      'Register young children in barangay Child Development Centers and LGU-supported daycare programs in Bogo City.',
    office: 'CSWDO & Barangay Daycare Centers',
    channel: 'Walk-in · Barangay Child Development Centers',
    guidePath:
      '/services/education/enroll-children-in-lgu-daycare-or-preschool-programs',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-educational-support',
    title: 'Access Educational Support Programs from the LGU',
    categorySlug: 'education',
    categoryName: 'Education',
    subcategory: 'Scholarships & Financial Aid',
    description:
      'Explore LGU educational assistance, school supplies distributions, and student support initiatives.',
    office: "City Mayor's Office & Local School Board",
    channel: 'Walk-in · New Bogo City Hall',
    guidePath:
      '/services/education/access-educational-support-programs-from-the-lgu',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-school-activities',
    title: 'Learn About Supplementary Activities for Schools',
    categorySlug: 'education',
    categoryName: 'Education',
    subcategory: 'Early Childhood & Schools',
    description:
      'Community learning activities, youth training, and DepEd Bogo City Division collaborative programs.',
    office: 'DepEd Bogo City Division & LGU Youth Office',
    channel: 'School & Community Programs',
    guidePath:
      '/services/education/learn-about-supplementary-activities-for-schools-in-your-area',
    reviewedDate: REVIEWED_DATE,
  },

  // --- Social Welfare ---
  {
    id: 'bogo-civil-registrar',
    title: 'Request Civil Registry Documents (Birth, Marriage, Death)',
    categorySlug: 'social-welfare',
    categoryName: 'Social Welfare',
    subcategory: 'Civil Registration & Certificates',
    description:
      'Birth registration, marriage license applications, and certified local civil registry records in the City of Bogo.',
    office: 'Office of the City Civil Registrar of Bogo',
    channel: 'Walk-in · New Bogo City Hall',
    note: 'Inquiries are also accommodated via the City Civil Registrar of Bogo Facebook page and #SerbisyoSaBarangay outreach.',
    guidePath: '/services/social-welfare/request-civil-registry-documents',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-senior-pwd-solo-parent',
    title: 'Apply for Senior Citizen, Solo Parent, or PWD Assistance',
    categorySlug: 'social-welfare',
    categoryName: 'Social Welfare',
    subcategory: 'Sectoral Assistance',
    description:
      'ID registration, social pension referrals, and welfare benefits for senior citizens, solo parents, and persons with disabilities.',
    office: 'City Social Welfare and Development Office (CSWDO)',
    channel: 'Walk-in · New Bogo City Hall',
    guidePath:
      '/services/social-welfare/apply-for-senior-citizen-solo-parent-or-pwd-assistance',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-disaster-relief-aid',
    title: 'Receive Relief Goods or Cash Aid During Disasters',
    categorySlug: 'social-welfare',
    categoryName: 'Social Welfare',
    subcategory: 'Crisis & Relief Aid',
    description:
      'Emergency food packs, AICS referrals, and disaster relief coordination for affected Bogo City households.',
    office: 'CSWDO & Barangay Disaster Councils',
    channel: 'Barangay & City Hall Coordination',
    guidePath:
      '/services/social-welfare/receive-relief-goods-or-cash-aid-during-disasters',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-lites-livelihood',
    title: 'Join Livelihood or Skills Training Programs (Bogo LiTeS Center)',
    categorySlug: 'social-welfare',
    categoryName: 'Social Welfare',
    subcategory: 'Livelihood & Skills',
    description:
      'Enroll in community skills training and livelihood programs through the Bogo LiTeS Center and CSWDO.',
    office: 'Bogo LiTeS Center & CSWDO',
    channel: 'Walk-in · City Hall & Barangay Outreach',
    guidePath:
      '/services/social-welfare/join-livelihood-or-skills-training-programs',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-family-welfare',
    title: 'Get Family and Community Welfare Support',
    categorySlug: 'social-welfare',
    categoryName: 'Social Welfare',
    subcategory: 'Sectoral Assistance',
    description:
      "Family counseling, population commission support, and community social services across Bogo City's 29 barangays.",
    office: 'CSWDO & City Population Commission',
    channel: 'Walk-in · New Bogo City Hall',
    guidePath:
      '/services/social-welfare/get-family-and-community-welfare-support',
    reviewedDate: REVIEWED_DATE,
  },

  // --- Disaster Preparedness ---
  {
    id: 'bogo-emergency-hotlines',
    title: 'Emergency Hotlines and Disaster Response',
    categorySlug: 'disaster-preparedness',
    categoryName: 'Disaster Preparedness',
    subcategory: 'Emergency Contacts',
    description:
      'National Emergency Hotline (911), Bogo City Hall trunkline (032) 260-5310 / 260-5311, CBDRRMO, police, and fire response.',
    office: 'City Disaster Risk Reduction and Management Office (CBDRRMO)',
    channel: '24/7 Hotlines & Emergency Response',
    note: 'City Hall Trunkline: (032) 260-5310 / (032) 260-5311 · National Emergency: 911.',
    guidePath:
      '/services/disaster-preparedness/emergency-hotlines-and-disaster-response',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-disaster-drills',
    title: 'Join Disaster Drills and Evacuation Planning',
    categorySlug: 'disaster-preparedness',
    categoryName: 'Disaster Preparedness',
    subcategory: 'Preparedness & Drills',
    description:
      'Participate in CBDRRMO earthquake, typhoon, and coastal evacuation drills across Bogo barangays.',
    office: 'CBDRRMO',
    channel: 'Community & Barangay Coordination',
    guidePath:
      '/services/disaster-preparedness/join-disaster-drills-and-evacuation-planning',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-evacuation-routes',
    title: 'Learn Emergency Response Procedures and Evacuation Routes',
    categorySlug: 'disaster-preparedness',
    categoryName: 'Disaster Preparedness',
    subcategory: 'Preparedness & Drills',
    description:
      'Review barangay evacuation procedures, safe assembly areas, and storm surge preparedness in Bogo City.',
    office: 'CBDRRMO',
    channel: 'Public Advisory & Guides',
    guidePath:
      '/services/disaster-preparedness/learn-about-emergency-response-procedures-and-evacuation-routes',
    reviewedDate: REVIEWED_DATE,
  },

  // --- Agriculture & Fisheries ---
  {
    id: 'bogo-seeds-fertilizers',
    title: 'Request Seeds, Seedlings, Fertilizers, or Fingerlings',
    categorySlug: 'agriculture-fisheries',
    categoryName: 'Agriculture & Fisheries',
    subcategory: 'Farm & Fishery Inputs',
    description:
      'Agricultural input assistance and fisherfolk support programs for registered Bogo City farmers and fisherfolk.',
    office: 'City Agriculture Office',
    channel: 'Walk-in · New Bogo City Hall',
    guidePath:
      '/services/agriculture-fisheries/ask-for-free-seeds-seedlings-fertilizers-or-fingerlings',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-veterinary-services',
    title: 'Get Veterinary Services for Livestock and Pets',
    categorySlug: 'agriculture-fisheries',
    categoryName: 'Agriculture & Fisheries',
    subcategory: 'Livestock & Veterinary',
    description:
      'Livestock health checks, vaccinations, and anti-rabies outreach from the City Veterinary Office.',
    office: 'City Veterinary Office',
    channel: 'Walk-in & #SerbisyoSaBarangay Outreach',
    guidePath:
      '/services/agriculture-fisheries/get-veterinary-services-for-livestock',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-farming-training',
    title: 'Attend Farming or Fishing Training',
    categorySlug: 'agriculture-fisheries',
    categoryName: 'Agriculture & Fisheries',
    subcategory: 'Training & Equipment',
    description:
      'Technical seminars and modern farming or coastal fisheries workshops led by the City Agriculture Office.',
    office: 'City Agriculture Office',
    channel: 'Scheduled Community Training',
    guidePath:
      '/services/agriculture-fisheries/attend-farming-or-fishing-training',
    reviewedDate: REVIEWED_DATE,
  },

  // --- Infrastructure & Public Works ---
  {
    id: 'bogo-report-roads-drainage',
    title: 'Report Damaged Roads, Bridges, or Drainage',
    categorySlug: 'infrastructure-public-works',
    categoryName: 'Infrastructure & Public Works',
    subcategory: 'Roads & Maintenance',
    description:
      'Report potholes, damaged drainage canals, streetlights, or public infrastructure concerns in Bogo City.',
    office: 'City Engineering Office',
    channel: 'Walk-in & Hotline (032) 260-5310',
    guidePath:
      '/services/infrastructure-public-works/report-damaged-roads-bridges-or-drainage',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-water-supply',
    title: 'Request Access to Barangay Water Supply Systems',
    categorySlug: 'infrastructure-public-works',
    categoryName: 'Infrastructure & Public Works',
    subcategory: 'Utilities & Public Facilities',
    description:
      'Coordinate local water supply connections and barangay waterwork assistance.',
    office: 'City Engineering Office & Barangay Council',
    channel: 'Walk-in · City Hall / Barangay Hall',
    guidePath:
      '/services/infrastructure-public-works/request-access-to-barangay-water-supply-systems',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-public-facilities',
    title: 'Use Public Facilities (Gyms, Halls, Multipurpose Centers)',
    categorySlug: 'infrastructure-public-works',
    categoryName: 'Infrastructure & Public Works',
    subcategory: 'Utilities & Public Facilities',
    description:
      'Check booking procedures for Bogo City public gyms, plazas, and multipurpose halls.',
    office: 'City General Services Office',
    channel: 'Walk-in · New Bogo City Hall',
    guidePath:
      '/services/infrastructure-public-works/use-public-facilities-like-gyms-barangay-halls-or-multipurpose-centers',
    reviewedDate: REVIEWED_DATE,
  },

  // --- Garbage and Waste Disposal ---
  {
    id: 'bogo-garbage-schedules',
    title: 'Check Garbage Collection Schedules and Request Pickup',
    categorySlug: 'garbage-waste-disposal',
    categoryName: 'Garbage and Waste Disposal',
    subcategory: 'Collection & Pickup',
    description:
      'Solid waste collection schedules and special pickup coordination for Bogo City households and businesses.',
    office: 'City Environment & Natural Resources Office (CENRO)',
    channel: 'Walk-in & Barangay Coordination',
    guidePath:
      '/services/garbage-waste-disposal/check-garbage-collection-schedules-and-request-pickup',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-waste-segregation',
    title: 'Learn Proper Waste Segregation and Disposal Methods',
    categorySlug: 'garbage-waste-disposal',
    categoryName: 'Garbage and Waste Disposal',
    subcategory: 'Guidelines & Compliance',
    description:
      "Follow Bogo City's biodegradable, recyclable, and residual waste segregation rules.",
    office: 'City Environment & Natural Resources Office (CENRO)',
    channel: 'Public Guidelines',
    guidePath:
      '/services/garbage-waste-disposal/learn-proper-waste-segregation-and-disposal-methods',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-special-waste',
    title: 'Request Special Waste Collection (Hazardous / E-Waste)',
    categorySlug: 'garbage-waste-disposal',
    categoryName: 'Garbage and Waste Disposal',
    subcategory: 'Collection & Pickup',
    description:
      'Safe disposal guidance for batteries, electronics, and special household or commercial waste.',
    office: 'City Environment & Natural Resources Office (CENRO)',
    channel: 'Walk-in · New Bogo City Hall',
    guidePath:
      '/services/garbage-waste-disposal/request-special-waste-collection-hazardous-materials-electronics',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-illegal-dumping',
    title: 'Report Illegal Dumping or Waste Management Violations',
    categorySlug: 'garbage-waste-disposal',
    categoryName: 'Garbage and Waste Disposal',
    subcategory: 'Guidelines & Compliance',
    description:
      'Report unauthorized dumping or solid waste ordinance violations in Bogo City.',
    office: 'CENRO & Barangay Council',
    channel: 'Hotline (032) 260-5310 & Walk-in',
    guidePath:
      '/services/garbage-waste-disposal/report-illegal-dumping-or-waste-management-violations',
    reviewedDate: REVIEWED_DATE,
  },

  // --- Environment ---
  {
    id: 'bogo-cleanup-tree-planting',
    title: 'Join Coastal Clean-ups and Tree Planting Activities',
    categorySlug: 'environment',
    categoryName: 'Environment',
    subcategory: 'Conservation Programs',
    description:
      'Volunteer in Bogo City coastal clean-ups, mangrove rehabilitation, and native tree planting drives.',
    office: 'City Environment & Natural Resources Office (CENRO)',
    channel: 'Community Volunteer Programs',
    guidePath:
      '/services/environment/join-clean-up-drives-and-tree-planting-activities',
    reviewedDate: REVIEWED_DATE,
  },
  {
    id: 'bogo-report-environmental',
    title: 'Report Illegal Logging, Quarrying, or Illegal Fishing',
    categorySlug: 'environment',
    categoryName: 'Environment',
    subcategory: 'Environmental Enforcement',
    description:
      'Report illegal coastal fishing, unauthorized quarrying, or tree-cutting activities in Bogo City.',
    office: 'CENRO & Bantay Dagat',
    channel: 'Hotline (032) 260-5310 & Walk-in',
    guidePath:
      '/services/environment/report-illegal-logging-quarrying-or-fishing',
    reviewedDate: REVIEWED_DATE,
  },
];
