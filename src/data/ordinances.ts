/**
 * Ordinances and resolutions of the Sangguniang Panlungsod, City of Bogo.
 *
 * Mirrors the official lists published at:
 * - https://cityofbogocebu.gov.ph/ordinances/
 * - https://cityofbogocebu.gov.ph/resolutions/
 *
 * Snapshot taken 2025-12-07. Document numbers are normalised to the
 * "NNN-YYYY" form the city currently uses; titles and links are verbatim.
 */

export interface LegislativeRecord {
  /** Document number, e.g. "ORDINANCE NO. 027-2025". */
  no: string;
  /** Year of enactment, parsed from the document number. */
  year: string;
  /** Official title as published by the City Government of Bogo. */
  title: string;
  /** Link to the document on the city website. */
  preview?: string;
  /** Direct download link, when the city publishes a separate one. */
  download?: string;
}

export const ORDINANCES_SOURCE = 'https://cityofbogocebu.gov.ph/ordinances/';
export const RESOLUTIONS_SOURCE = 'https://cityofbogocebu.gov.ph/resolutions/';

export const ORDINANCES: LegislativeRecord[] = [
  {
    no: 'ORDINANCE NO. 027-2025',
    year: '2025',
    title:
      'AN ORDINANCE CREATING THE BUSINESS PERMIT AND LICENSING OFFICE AS A DIVISION UNDER THE OFFICE OF THE MAYOR OF THE CITY OF BOGO, DEFINING ITS FUNCTIONS, STRUCTURAL ORGANIZATION, AND APPROPRIATING FUNDS THEREFOR',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-027-2025/',
  },
  {
    no: 'ORDINANCE NO. 026-2025',
    year: '2025',
    title:
      'AN ORDINANCE ENACTING THE POLICY ON PERMITTING AND LICENSING OF DESIGNATED NON.FINANCIAL BUSINESSES AND PROFESSIONS (DNFBPS) PURSUANT TO REPUBLIC ACT 9160, OTHERWISE KNOWN "AS THE ANTI.MONEY LAUNDERING ACT OF 2OO1" AS AMENDED',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-026-2025/',
  },
  {
    no: 'ORDINANCE NO. 025-2025',
    year: '2025',
    title:
      'AN ORDINANCE APPROVING THE 2Nd SUPPLEMENTAL BUDGET OF THE CITY OF BOGO FOR FISCAL YEAR 2025IN THE AMOUNT OF THIRTY-SEVEN MILLION ELEVEN THOUSAND FIVE HUNDRED FIFTY-SIX AND 55/100 PESOS (PHP 37,011,556.55)',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-025-2025/',
  },
  {
    no: 'ORDINANCE NO. 024-2025',
    year: '2025',
    title:
      "AN ORDINANCE AMENDING SECTION 4.1.1 OF ORDINANCE NO. OO3. 2012, OTHERWISE KNOWN AS THE \"TIMBANGAN NG BAYAN ORDINANCE OF THE CITY OF BOGO,'' PROVIDING FOR SUPPLEMENTAL PROVISIONS THERETO, AND REPEALING ORDINANCE NO. 024-2022",
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-024-2025/',
  },
  {
    no: 'ORDINANCE NO. 023-2025',
    year: '2025',
    title:
      'AN ORDINANCE GRANTING PROFESSIONAL FEES TO COMPETENGY ASSESSORS CONDUCTING COMPETENCY ASSESSMENT TO NATIONAL CERTIFICATE CANDIDATES OF THE BOGO LITES',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-023-2025/',
  },
  {
    no: 'ORDINANCE NO. 022-2025',
    year: '2025',
    title:
      'AN ORDINANCE GRANTING MONETARY INCENTIVES TO BOGOHANON COLLEGE GRADUATES WHO ARE DULY CONFERRED WITH SUMMA CUM LAUDE AND MAGNA GUM LAUDE HONORS BY THE SCHOOL AND APPROPRIATING FUNDS FOR THE PURPOSE',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-022-2025/',
  },
  {
    no: 'ORDINANCE NO. 020-2025',
    year: '2025',
    title:
      'AN ORDINANCE REGULATING THE TRANSPORTATION, DISTRIBUTION, AND STORAGE OF CEMENT IN THE CITY OF BOGO AND PROVIDING PENALTIES FOR VIOLATIONS THEREOF',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-020-2025/',
  },
  {
    no: 'ORDINANCE NO. 019-2025',
    year: '2025',
    title:
      'AN ORDINANCE INSTITUTIONALIZING A SYSTEM OF DISEASE SURVEILLANCE AND QUICK RESPONSE THEREBY MANDATING PRIVATE CLINICS AND LABORATORIES TO REPORT CASES OF PUBLIC HEALTH CONCERN TO THE CITY OF BOGO HEALTH OFFICE PURSUANT TO REPUBLIC ACT 11332',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-019-2025/',
  },
  {
    no: 'ORDINANCE NO. 018-2025',
    year: '2025',
    title:
      'AN ORDINANCE REVISING THE RATES UNDER SECTION 1 AND SUPPLEMENTING SECTION 2 OF ORDINANCE NO. 020.2021 ENTITLED "AN ORDINANCE PRESCRIBING FEES AND CHARGES FOR THE USE OF POLAMBATO PORT AND REPEALING FOR THIS PURPOSE SRCTION 63 0F ORDINANCE No. 002-2021 OTHERWISE KNOWN AS THE NEW REVENUE CODE OF THE CITY OF BOGO"',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-018-2025/',
  },
  {
    no: 'ORDINANCE NO. 017-2025',
    year: '2025',
    title:
      'AN ORDINANCE MANDATING ALL BARANGAY OFFICIALS TO REPORT TO THE OFFICE OF THE BUILDING OFFICIAL ANY ILLEGAL CONSTRUCTION ACTIVITY WITHIN THEIR RESPECTIVE BARANGAYS',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-017-2025/',
  },
  {
    no: 'ORDINANCE NO. 016-2025',
    year: '2025',
    title:
      'AN ORDINANCE TO SUSPEND THE IMPOSITION OF AUXILIARY FEES ON THE GOODS.IN.TRANSIT PASSING THROUGH THE CITY OF BOGO AND TO REPEAL ORDINANCE NO 15.98 PURSUANT TO DILG.ARTA. DOF JOINT MEMORANDUM CIRCULAR NO. 2021.01',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-016-2025/',
  },
  {
    no: 'ORDINANCE NO. 015-2025',
    year: '2025',
    title:
      'AN ORDINANCE CREATING THE ENERGY SECTOR COMMITTEE UNDER THE LOCAL DEVELOPMENT COUNCIL AND DESIGNATING THE CITY PLANNING AND DEVELOPMENT OFFICE AS THE ENERGY EFFICIENCY AND CONSERVATION OFFICE TO FACILITATE THE IMPLEMENTATION OF ENERGY PROJECTS IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-015-2025/',
  },
  {
    no: 'ORDINANCE NO. 014-2025',
    year: '2025',
    title:
      'AN ORDINANCE PRESCRIBING THE GUIDELINES IN THE IMPOSITION OF LOCAL TAXES, FEES, AND CHARGES TO REGISTERED BUSINESS ENTERPRISES (RBEs) AVAILING OF TAX INCENTIVES PRIOR TO THE EFFECTIVITY OF THE CORPORATE RECOVERY AND TAX INCENTIVES FOR ENTERPRISES (CREATE) ACT, PURSUANT TO DEPARTMENT OF FINANCE DEPARTMENT ORDER NO. 033.2023',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-014-2025/',
  },
  {
    no: 'ORDINANCE NO. 013-2025',
    year: '2025',
    title:
      'AN ORDINANCE ESTABLISHING THE GUIDELINES ON THE ALLOCATION, UTILIZATION, MONITORING, AND ACCOUNTABILITY FOR THE SPECIAL HEALTH FUND (SHF) IN ACCORDANCE WITH THE UNIVERSAL HEALTH CARE (UHC) ACT',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-013-2025/',
  },
  {
    no: 'ORDINANCE NO. 012-2025',
    year: '2025',
    title:
      "AN ORDINANCE ENHANCING THE GUIDELINES ON THE ISSUANCE OF BUSINESS PERMIT TO PAWNSHOPS AND MONEY SERVICE BUSINESSES AND INSTITUTIONALIZING THE INFORMATION SHARING MECHANISM BETWEEN THE CITY OF BOGO AND THE BANGKO SE'\\TRAI NG PILIPINAS PURSUANT TO JMC 01-2019",
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-012-2025/',
  },
  {
    no: 'ORDINANCE NO. 011-2025',
    year: '2025',
    title:
      'AN ORDINANCE GRANTING HONORARIUM TO PUROK VICEPRESIDENTS, SECRETARIES, TREASURERS, AND AUDTTORS IN THE 29 BARANGAYS OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-011-2025/',
  },
  {
    no: 'ORDINANCE NO. 007-2025',
    year: '2025',
    title:
      'AN ORDINANCE TO INSTITUTIONALIZE THE DAYCARE CHILDREN NUTRITIONAL SUPPORT PROGRAM OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-007-2025/',
  },
  {
    no: 'ORDINANCE NO. 006-2025',
    year: '2025',
    title:
      'AN ORDINANCE ENACTING THE SENIOR CITIZEN VACCINATION ACCESS AND PROTECTION ORDINANCE OF THE CITY OF BOGO PURSUANT TO DOH MEMORANDUM NO. 2020-0384',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-006-2025/',
  },
  {
    no: 'ORDINANCE NO. 005-2025',
    year: '2025',
    title:
      'AN ORDINANCE AUTHORIZING THE BORROWING OF THE CITY OF BOGO FROM THE DEVELOPMENT BANK OF THE PHILIPPINES IN THE AMOUNT OF THREE HUNDRED SEVEN MILLION PESOS (PHP 307,000,000.00) To FUND THE CONSTRUCTION OF TRACK OVAL W|TH HIGH MAST LIGHTS INCLUDING SITE DEVELOPMENT, GRANDSTAND, AND PERIMETER FENCE ON CITY.OWNED LOT IN BARANGAY COGON SUBJECT TO THE APPROVED TERMS AND CONDITIONS, AND APPROPRIATING HEREIN ALL PROCEEDS OF THE SUBJECT LOAN EXCLUSIVELY FOR THE PURPOSE',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-005-2025/',
  },
  {
    no: 'ORDINANCE NO. 004-2025',
    year: '2025',
    title:
      "AN ORDINANCE AMENDING THE TITLE OF ORDINANCE NO. 018-2024 THEREBY REWORDING THE TITLE TO \"AN ORDINANCE LOCALIZING IN THE CITY OF BOGO THE IMPLEMENTATION OF REPUBLIC ACT NO. 8972, AISO KNOWN AS THE'SOLO PARENT'S WELFARE ACT OF 2OOO\" AS AMENDED BY REPUBLIC ACT NO. 11861''",
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-004-2025/',
  },
  {
    no: 'ORDINANCE NO. 003-2025',
    year: '2025',
    title:
      'ORDINANCE APPROVING THE 1st SUPPLEMENTAL BUDGET OF THE CITY OF BOGO FOR FISCAL YEAR 2025 IN THE AMOUNT OF THREE HUNDRED SEVEN MILLION PESOS (PHP) 3O7,OOO,OOO.00)',
    preview: 'https://cityofbogocebu.gov.ph/16533-2/',
  },
  {
    no: 'ORDINANCE NO. 002-2025',
    year: '2025',
    title:
      'AN ORDINANCE HONORING THE THREE.TERMER ELECTED PUBLIC OFFICIALS OF THE CITY OF BOGO AND GRANTING THEM PLAQUES OF RECOGNITION FOR THEIR SERVICE',
    preview: 'https://cityofbogocebu.gov.ph/16532-2/',
  },
  {
    no: 'ORDINANCE NO. 001-2025',
    year: '2025',
    title:
      'AN ORDINANCE PROMOTING RESPONSIBLE DOG OWNERSHIP AND PROVIDING MEASURES TO PREVENT THE PROLIFERATION OF FREE-ROAMING DOGS IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-001-2025/',
  },
  {
    no: 'ORDINANCE NO. 030-2024',
    year: '2024',
    title:
      'AN ORDINANCE INSTITUTING THE GREEN PROCUREMENT POLICY AND PRACTICES IN THE CITY GOVERNMENT OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/15640-2/',
  },
  {
    no: 'ORDINANCE NO. 027-2024',
    year: '2024',
    title:
      'AN ORDINANCE ENSURING THE OBSERVANCE OF PHARMACY LAW IN THE CITY OF BOGO, SAFEGUARDING THE ACCESS OF PRESCRTPTION MEDICINES AND PHARMACEUTICALS THEREBY PROTECTING THE PUBLIC FROM MISUSE OF DRUGS, AND PENALIZING THE DISPENSING SANS THE VALID WRITTEN MEDICAL PRESCRIPTION OF A LICENSED HEALTH PROFESSIONAL',
    preview: 'https://cityofbogocebu.gov.ph/15636-2/',
  },
  {
    no: 'ORDINANCE NO. 026-2024',
    year: '2024',
    title:
      'AN ORDINANCE PROMOTING THE EXERCISE OF SOCIAL RESPONSIBILITY IN BROADCAST MUSIC, PROHIBITING RADIO STATIONS AND PERSONNEL TO PLAY SONGS, PROGRAMS, AND COMMENTARIES ON AIR CONTAINING OBSCENE, INDECENT AND PROFANE LANGUAGE AND LYRICS, AND THEREBY PROTECTING THE CHILDREN AND THE YOUTH FROM ITS ADVERSE INFLUENCES',
    preview: 'https://cityofbogocebu.gov.ph/15632-2/',
  },
  {
    no: 'ORDINANCE NO. 025-2024',
    year: '2024',
    title:
      'AN ORDINANCE PRESERVING THE AMBIENT AIR QUALITY WITHIN THE TERRITORIAL JURISDICTION OF THE CITY OF BOGO, PROHIBITING SMOKE-BELCHING FOR THE PURPOSE OF AIR POLLUTION CONTROL AND PROVIDING PENALTIES FOR VIOLATION',
    preview: 'https://cityofbogocebu.gov.ph/15628-2/',
  },
  {
    no: 'ORDINANCE NO. 020-2024',
    year: '2024',
    title:
      "AN ORDINANCE TO AMEND SECTION 5 OF ORDINANCE NO. 006.201O ENTITLED ''AN ORDINANCE PRESCR'BING SAFETY MEASURES WHILE REFUELING AT GASOLINE STATIONS WITHIN THE TERRITORIAL JURISDICTION OF BOGO CITY\" THEREBY INCREASING THE PENALTY AND TO PROVIDE A SUPPLEMENTAL PROVISION",
    preview: 'https://cityofbogocebu.gov.ph/15624-2/',
  },
  {
    no: 'ORDINANCE NO. 018-2024',
    year: '2024',
    title:
      "AN ORDINANCE LOCALIZING THE IMPLEMENTATION OF REPUBLIC ACT NO. 8972, ALSO KNOWN AS THE ''SOLO PARENTS WELFARE ACT OF 2OOO'\" AS AMENDED BY REPUBLIC ACT NO. 11861",
    preview: 'https://cityofbogocebu.gov.ph/15620-2/',
  },
  {
    no: 'ORDINANCE NO. 017-2024',
    year: '2024',
    title: 'AN ORDINANCE REGULATING ALL ESTABLISHMENTS OFFERING',
    preview: 'https://cityofbogocebu.gov.ph/15616-2/',
  },
  {
    no: 'ORDINANCE NO. 016-2024',
    year: '2024',
    title: 'PRODUCTS AND SERVICES UNFIT FOR PATRONAGE OF MINORS',
    preview: 'https://cityofbogocebu.gov.ph/15611-2/',
  },
  {
    no: 'ORDINANCE NO. 015-2024',
    year: '2024',
    title:
      'AN ORDINANCE INTEGRATING THE ISSUANCE OF BARANGAY CLEARANCE IN THE BUSINESS PERMTTTING PROCESS IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/15607-2/',
  },
  {
    no: 'ORDINANCE NO. 012-2024',
    year: '2024',
    title:
      'AN ORDINANCE ESTABLISHING AN INTEGRATED PROGRAM FOR REGULATING MENDICANCY AND PROVIDING PENALTIES',
    preview: 'https://cityofbogocebu.gov.ph/15603-2/',
  },
  {
    no: 'ORDINANCE NO. 011-2024',
    year: '2024',
    title:
      'AN ORDINANCE REGULATING THE USE OF THE CITY OF BOGO ETERNAL GARDENS, PROVIDING GUIDELINES FOR THE OPERATION, PRESCRIBING FEES AND CHARGES, AND IMPOSING PENALTIES FOR VIOLATIONS',
    preview: 'https://cityofbogocebu.gov.ph/15599-2/',
  },
  {
    no: 'ORDINANCE NO. 010-2024',
    year: '2024',
    title:
      'AN ORDINANCE ENACTING THE TOURISM DEVELOPMENT CODE OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/15595-2/',
  },
  {
    no: 'ORDINANCE NO. 009-2024',
    year: '2024',
    title:
      'AN ORDINANCE MANDATING ALL BUSINESS ESTABLISHMENTS ENGAGED IN THE MANUFACTURING, SELLING, AND DISTRIBUTION OF PNP UNIFORMS, INSIGNIAS, AND OTHER ACCOUTREMENTS IN THE CITY OF BOGO TO SECURE A PNP CERTIFICATE OF CONFORMIW AND PRESCRIBING PENALTIES',
    preview: 'https://cityofbogocebu.gov.ph/15590-2/',
  },
  {
    no: 'ORDINANCE NO. 008-2024',
    year: '2024',
    title:
      'AN ORDINANCE INSTITUTIONALIZING SERBISYO SA BARANGAY AS A ONE.STOP.SHOP PUBLIC SERVICE DELIVERY PROGRAM IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/15570-2/',
  },
  {
    no: 'ORDINANCE NO. 006-2024',
    year: '2024',
    title:
      "AN ORDINANCE INSTITUTIONALIZING THE CITIZENS' FEEDBACK, COMPLAINT, AND RESPONSE MECHANISM AS A PATHWAY TO PEOPLE'S PARTICIPATION AND PUBLIC TRANSPARENCY IN THE LOCAL GOVERNMENT OF BOGO",
    preview: 'https://cityofbogocebu.gov.ph/15566-2/',
  },
  {
    no: 'ORDINANCE NO. 005-2024',
    year: '2024',
    title:
      'AN ORDINANCE REGULATING THE OCCUPATIONAL PRACTICE INVOLVING NEEDLES IN THE FORM OF TATTOO ART, BODY AND EAR PIERCING, AND SUCH OTHER FORMS OF COSMETIC TATTOO IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/15553-2/',
  },
  {
    no: 'ORDINANCE NO. 004-2024',
    year: '2024',
    title:
      'AN ORDINANCE IDENTIFYING CERTAIN ITEM AS CONTRABANDS AND PROHIBITING THE PROFESSION AND/OR DELIVERY OF THE SAME TO PDL AND THOSE UNDER PHILIPPINES NATIONAL POLICE (PNP) CUSTODY AND PROVIDING PENALTIES',
    preview: 'https://cityofbogocebu.gov.ph/15553-2/',
  },
  {
    no: 'ORDINANCE NO. 003-2024',
    year: '2024',
    title: 'AN ORDINANCE ENACTING THE MILK CODE OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/15553-2/',
  },
  {
    no: 'ORDINANCE NO. 002-2024',
    year: '2024',
    title:
      'AN ORDINANCE PROHIBITING DRONE OPERATIONS WITHIN SPECIFIED AREAS OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/15548-2/',
  },
  {
    no: 'ORDINANCE NO. 020-2023',
    year: '2023',
    title: 'SPECIFIED AREAS OF THE CITY OF BOGO',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 019-2023',
    year: '2023',
    title: 'Authored by Hon. Domingo P. Armenton',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 018-2023',
    year: '2023',
    title:
      'AN ORDINANCE ESTABLISHING THE ZONING REGULATIONS OF THE CITY OF BOGO, PROVIDING FOR THE ADMINISTRATION AND ENFORCEMENT THEREOF, AND REPEALING ZONING ORDINANCE NOS. 1O-A SERIES OF 1977,13-99, AND 18 SERIES OF 1994',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 017-2023',
    year: '2023',
    title:
      'AN ORDINANCE PROVIDING FOR A PERFORMANCE-BASED INCENTIVE FOR THE BOGO TRAFFIC MANAGEMENT OFFICE, CITY OF BOGO ENFORCEMENT DIVISION, BANTAY DAGAT, CITY ENVIRONMENT AND NATURAL RESOURCES OFFICE, AND PENALTY SETTLEMENT OFFICE',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 016-2023',
    year: '2023',
    title:
      'AN ORDINANCE DECLARING KUYAYANG AS AN INTANGIBLE CULTURAL PROPERTY, HERALDING IT AS THE OFFICIAL FESTIVAL OF THE CITY OF BOGO, AND DECLARTNG MAY 26TH AS THE KUYAYANG FESTIVAL DAY',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 015-2023',
    year: '2023',
    title: 'AN ORDINANCE ENACTING THE MENTAL HEALTH CODE OF THE CITY OF BOGO',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 014-2023',
    year: '2023',
    title:
      'AN ORDINANCE PROVIDING FOR THE SHARING SCHEME OF THE PROFESSIONAL FEE TO HEALTH CARE WORKERS FOR SERVICES RENDERED UNDER COVERAGE OF PHILHEALTH SUBDERMAL CONTRACEPTIVE IMPLANT(SCI) PACKAGE THEREBY SUPPLEMENTING ORDINANCE NO. 004-2023 ENTITLED:"AN ORDINANCE PROVIDING FOR SHARING SCHEME OF THE PROFESSIONAL FEE TO HEALTH CARE WORKERS FOR SERVICES COVERED BY PHILHEALTH COMPENSABLE BENEFIT PACKAGES" AND AMENDING SECTION 3.1 THEREOF',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 013-2023',
    year: '2023',
    title:
      'ORDINANCE APPROVING THE SECOND SUPPLEMENTAL BUDGET OF THE CITY OF BOGO FOR FISCAL YEAR 2023 IN THE AMOUNT OF TWENTY-FOUR MILLION SIX HUNDRED EIGHT THOUSAND EIGHT HUNDRED SEVENry-TWO AND 71/100 PESOS (PHP 24,608,872.71)',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 012-2023',
    year: '2023',
    title:
      'AN ORDINANCE GRANTING CHARTER DAY BONUS TO ALL OFFICIALS AND PERSONNEL OF THE CITY GOVERNMENT OF BOGO AMOUNTING TO oNE THOUSAND PESOS (PHP 1,000.00) EACH FOR FISCAL YEAR 2023 AND SUCCEEDING YEARS THEREAFTER',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 011-2023',
    year: '2023',
    title:
      'AN ORDINANCE RATIFYING THE TERMS AND CONDITIONS OF THE LOAN AGREEMENT WITH DBP COVERING THE ONE HUNDRED THIRTY-EIGHT MILLION (PHP 138,000,000.00) PESO-LOAN COVERED BY ORDINANCE NO. 007.2022 AND PROVIDING SUPPLEMENTAL PROVISIONS THERETO PURSUANT TO SEcToN 7.02 (iii) (a)-(e) OF THE DULY SIGNED AGREEMENT',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 010-2023',
    year: '2023',
    title:
      'AN ORDINANCE GRANTING DEATH BENEFITS TO ELECTIVE BARANGAY OFFICIALS AND APPOINTIVE BARANGAY WORKERS IN THE CITY OF BOGO AND PROVIDING FUNDS THEREFOR',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 009-2023',
    year: '2023',
    title:
      'AN ORDINANCE AMENDING THE REAL PROPERTY TAX CODE OF THE CITY OF BOGO AND PROVIDING FOR ASSESSMENTS AND CLASSIFICATIONS OF REAL PROPERTIES',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 008-2023',
    year: '2023',
    title:
      'AN ORDINANCE AMENDING SECTION 2 OF ORDINANCE NO. 032-2022 ENTITLED "AN ORDINANCE IMPOSING FEES FOR PLACEMENT OF ADVERTISEMENTS CIRCULATED OVER ELECTRONIC BILLBOARDS OF THE CITY OF BOGO" THEREBY PROVIDING FOR AN ADVERTISING DAILY RATE',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 007-2023',
    year: '2023',
    title:
      'AN ORDINANCE APPROVING THE FIRST SUPPLEMENTAL BUDGET OF THE CITY OF BOGO FOR FISCAL YEAR 2023 IN THE AMOUNT OF ONE HUNDRED TEN MILLION SIXTY-EIGHT THOUSAND TWO HUNDRED FOURTEEN AND 63/100 PESOS (PHP 110,068,214.63)',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 006-2023',
    year: '2023',
    title:
      'AN ORDINANCE IMPOSING SURCHARGE AND INTEREST ON UNSETTLED FINES FOR VIOLATION OF CITY ORDINANCES',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 005-2023',
    year: '2023',
    title:
      'AN ORDINANCE CREATING THE LOCAL ECONOMIC DEVELOPMENT AND INVESTMENT PROMOTIONS OFFICE AS A DIVISION UNDER THE OFFICE OF THE MAYOR',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 004-2023',
    year: '2023',
    title:
      'AN ORDINANCE PROVIDING FOR SHARING SCHEME OF THE PROFESSIONAL FEE TO HEALTH CARE WORKERS FOR SERVTCES COVERED BY PHILHEALTH COMPENSABLE BENEFIT PACKAGES',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 003-2023',
    year: '2023',
    title:
      'AN ORDINANCE PRESCRIBING THE INTERVENTION AND HANDLING OF MINOR OFFENDERS AND SUPPLEMENTING THE PROVISION UNDER SECTION 10 OF ORDINANCE NO. 004-2018 ENTITLED: "AN ORDTNANCE TO IMPOSE CURFEW HOURS WITHIN THE TERRITORIAL JURISDICTION OF THE CITY OF BOGO"',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 002-2023',
    year: '2023',
    title:
      'AN ORDINANCE PROVIDING GUIDELINES FOR THE NAMING AND RENAMING OF STREETS IN THE CITY OF BOGO, CREATING THE STREET-NAMING COMMISION, AND FOR OTHER PURPOSES',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 001-2023',
    year: '2023',
    title:
      'AN ORDINANCE PROVIDING FOR THE PREVENTTON AND CONTROL OF DENGUE AND OTHER VECTOR-BORNE DTSEASES IN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/drive/folders/1LW7q3T7pRWXwLWmmByAAqnujNduBCxiD?usp=sharing',
  },
  {
    no: 'ORDINANCE NO. 050-2022',
    year: '2022',
    title:
      'AN ORDINANCE APPROVING THE 5th SUPPLEMENTAL BUDGET OF THE CITY OF BOGO FOR FISCAL YEAR 2O22 IN THE AMOUNT OF TWO MILLION PESOS (PHP 2,000,000.00)',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-050-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2023/01/Ordinance-050-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 049-2022',
    year: '2022',
    title:
      'AN ORDINANCE GRANTING GRATUITY PAY TO JOB ORDER AND CONTRACT OF SERVICE WORKERS IN THE CITY OF BOGO FOR FISCAL YEAR 2022',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-049-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2023/01/Ordinance-049-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 048-2022',
    year: '2022',
    title:
      'AN ORDINANCE REPEALING ORDINANCE NO. 023-2020 ENTITLED "AN ORDINANCE TO MANDATE ALL PERSONS IN THE CITY OF BOGO TO WEAR FACE MASK AND OBSERVE STRINGENT PHYSICAL DISTANCING WTHIN THE EFFICACY OF THE ENHANCED COMMUNITY QUARANTINE AND TO PROVIDE PENALTY THEREOF" AS AMENDED BY ORDINANCE NO.029-2020',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-048-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2023/01/Ordinance-048-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 047-2022',
    year: '2022',
    title:
      'AN ORDINANCE PROVIDING FOR CONDITIONS AND BIDDING PROCEDURES IN THE DISPOSAL OF REAL PROPERTIES OF DELINQUENT TAXPAYERS BY PUBLIC AUCTION UNDERTAKEN BY THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-047-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2023/02/Ordinance-047-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 046-2022',
    year: '2022',
    title:
      'AN ORDINANCE TO CREATE THE PUBLIC EMPLOYMENT SERVICE OFFICE OF THE CITY OF BOGO AS A DIVISION UNDER THE OFFICE OF THE MAYOR, PROVIDING FOR ITS DUTIES AND FUNCTIONS, AND APPROPRIATING FOR FUNDS FOR ITS OPERATION',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-046-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2023/01/Ordinance-046-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 045-2022',
    year: '2022',
    title:
      'AN ORDINANCE TO GRANT CASH INCENTIVES TO WINNERS OF MAJOR AWARDS IN PRESTIGIOUS BEAUTY PAGEANTS',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-045-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2023/01/Ordinance-045-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 044-2022',
    year: '2022',
    title:
      'AN ORDINANCE TO GRANT CASH INCENTIVES TO WINNERS OF MAJOR AWARDS IN PRESTIGIOUS NATIONAL AND INTERNATIONAL COMPETITIONS IN THE CREATIVE INDUSTRY',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-044-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2023/01/Ordinance-044-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 043-2022',
    year: '2022',
    title:
      'AN ORDINANCE APPROVING THE 4TH SUPPLEMENTAL BUDGET OF THE CITY OF BOGO FOR FISCAL YEAR 2O22 IN THE AMOUNT OF THIRTYFOUR MTLLION SIX HUNDRED EIGHTEEN THOUSAND FOUR HUNDRED EIGHTY-THREE AND 23/100 PESOS (PHP 34,618,483.23)',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-043-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2023/01/Ordinance-043-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 042-2022',
    year: '2022',
    title:
      'AN ORDINANCE APPROVING THE ANNUAL BUDGET FOR FISCAL YEAR 2023 IN THE AMOUNT OF SEVEN HUNDRED SEVENTY-THREE MILLION FOUR HUNDRED FIFTY-FIVE THOUSAND FIVE HUNDRED ETGHTEEN PESOS (PHP 773,455,518.00) COVERTNG THE VARTOUS EXPENDITURES FOR THE OPERATION OF THE CITY GOVERNMENT AND TO APPROPRIATE THE NECESSARY FUNDS FOR THE PURPOSE',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-042-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2023/01/Ordinance-042-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 041-2022',
    year: '2022',
    title:
      'AN ORDINANCE PROHIBITING SMOKING/VAPING IN PUBLIC SPACES AND CONVEYANCES',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-041-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2023/01/Ordinance-041-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 040-2022',
    year: '2022',
    title:
      'AN ORDINANCE GRANTING RELIEF OF SURCHARGES AND INTEREST ON TRANSFER TAX OF REAL PROPERTY OWNERSHIP IN SUPPORT OF THE EXTENSION OF THE ESTATE TAX AMNESTY UNTIL JUNE 14,2023 PURSUANT TO RA 11569',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-040-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2023/01/Ordinance-040-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 039-2022',
    year: '2022',
    title:
      "AN ORDINANCE GRANTING DISCOUNT FOR ADVANCE PAYMENT OF MARKET STALL RENTAL AS A SUPPLEMENTAL PROVISION TO CHAPTER IX OF ORDINANCE NO. 022-2022 OTHERWISE KNOWN AS THE \"2022 REVISED MARKET CODE OF THE CITY OF BOGO''",
    preview: 'https://cityofbogocebu.gov.ph/ordinance-039-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-039-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 038-2022',
    year: '2022',
    title:
      'AN ORDINANCE CREATING THE CITY EPIDEMTOLOGY AND SURVEILLANCE UNIT (CESU) UNDER THE HEALTH PROGRAMS SECTION OF THE CITY OF BOGO HEALTH OFFICE AS A SUB.UNIT OF THE HEALTH SYSTEM PROGRAMS',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-038-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-038-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 037-2022',
    year: '2022',
    title:
      'AN ORDINANCE DECLARING AND ADOPTING "KUYAYANG "AS THE OFFICIAL FOLK DANCE OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-037-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-037-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 036-2022',
    year: '2022',
    title:
      'AN ORDINANCE TO AMEND AND SUPPLEMENT ORDINANCE NO. OO3-2014 ENTITLED "AN ORDINANCE REQUIRING ALL COMMERCIAL, INDUSTRIAL, AND EDUCATIONAL ESTABUSHMENTS TO INSTALL CLOSED CIRCUIT TELEVTSTON CAMERAS (CCTV) WITHIN THEIR PREMISES" TO STREAMLINE THE REGULATIONS PURSUANT TO DILG MEMORANDUM CIRCULAR NO. 2022-060',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-036-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-036-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 035-2022',
    year: '2022',
    title:
      'AN ORDINANCE GRANTING LIVELIHOOD ASSISTANCE TO VICTIMS OF VIOLENCE AGATNST WOMEN AND CHILDREN (VAWC)',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-035-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-035-2022-1.pdf',
  },
  {
    no: 'ORDINANCE NO. 034-2022',
    year: '2022',
    title:
      'AN ORDINANCE RENAMING BOGO LITES CENTER AND DECLASSIFYING ITS NATURE OF SERVICE FROM A LOCAL ECONOMIC ENTERPRISE INTO EDUCATION SUPPORT SERVICES AND AMENDING FOR THIS PURPOSE SECTION 3 OF ORDINANCE NO. OO2-2OO8 "AN ORDINANCE TO INSTITUTIONALIZE THE TECHNICAL VOCATIONAL EDUCATION AND TRAINING (TVET) IN THE CITY OF BOGO THROUGH THE ESTABLISHMENT OF BOGO LIVELIHOOD AND TECHNICAL SKILLS TRAINING CENTER (BOGO LITES CENTER) AS AN ECONOMIC ENTERPRISE"',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-034-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-034-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 033-2022',
    year: '2022',
    title:
      'AN ORDINANCE NAMING THE PRIMARY CARE FACILITY SITUATED IN CANTECSON, BARANGAY GAIRAN AS CITY OF BOGO HEALTH OFFICE',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-033-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-033-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 032-2022',
    year: '2022',
    title:
      'AN ORDINANCE IMPOSING FEES FOR PLACEMENT OF ADVERTISEMENTS CIRCULATED OVER ELECTRONIC BILLBOARDS OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-032-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-032-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 031-2022',
    year: '2022',
    title:
      'AN ORDINANCE IMPOSING FEES ON THE USE OF MEDIA ACCOUNTS OWNED AND MANAGED BY THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-031-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-031-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 030-2022',
    year: '2022',
    title:
      'AN ORDINANCE REGULATING THE OPERATION OF BOGO BARBEQUE PLAZA, IMPOSING RENTAL FEES, AND OTHER CHARGES FOR THE USE THEREOF',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-030-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-030-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 029-2022',
    year: '2022',
    title:
      'ORDINANCE APPROVING THE 3rd SUPPLEMENTAL BUDGET OF THE CITY OF BOGO FOR FISCAL YEAR 2022 IN THE AMOUNT OF TWENTY- ONE MILLION FIVE HUNDRED SIXTY-TWO THOUSAND FOUR HUNDRED FIFTY-SEVEN PESOS (PHP 21,562,457.00)',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-029-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-029-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 028-2022',
    year: '2022',
    title:
      'AN ORDINANCE TO AMEND SECTIONS 64, 66, 67, 69, AND 70 OF ORDINANCE NO. OO2-2O21 OTHERWISE KNOWN AS THE NEW REVENUE CODE OF THE CITY OF BOGO AND INTRODUCE SUPPLEMENTAL PROVISIONS TO CHAPTER VI THEREOF',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-028-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-028-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 027-2022',
    year: '2022',
    title:
      'AN ORDINANCE TO AMEND ORDINANCE NO. 006-2019 ENTITLED "AN ORDINANCE CREATING THE PLANTILLA ITEM OF CITY GOVERNMENT DEPARTMENT HEAD I (INTERNAL AUDIT UNIT) SG 25 UNDER THE SCHEDULE OF PERSONNEL IN THE CITY OF BOGO"',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-027-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-027-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 026-2022',
    year: '2022',
    title:
      'AN ORDINANCE ADOPTTNG THE ZERO OPEN DEFECATTON (ZOD) PROGRAM OF THE DEPARTMENT OF HEALTH IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-026-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-026-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 025-2022',
    year: '2022',
    title:
      'AN ORDINANCE DEFINING THE PROGRAM FOR PERSONS INCAPABLE OF SELF-SUPPORT (PISS) IN THE CITY OF BOGO AND PROVIDTNG THEM ASSISTANCE',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-025-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-025-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 024-2022',
    year: '2022',
    title:
      'AN ORDINANCE TO AMEND SECTION 4.1.1 OF ORDINANCE NO. OO3-2O12 ENTITLED "AN ORDINANCES INSTITUTIONALIZING THE \'TIMBANGAN NG BAYAN\' PROGRAM OF THE CITY OF BOGO"',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-024-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-024-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 023-2022',
    year: '2022',
    title:
      'AN ORDINANCE TO GRANT RECOGNITION AND MONETARY INCENTIVES TO BOGOHANONS WHO ARE WINNERS IN NATIONAL AND INTERNATIONAL COMPETITIONS IN THE FIELDS OF THE ACADEME AND SPORTS, AND TO APPROPRIATE FUNDS THEREFORE',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-023-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-023-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 022-2022',
    year: '2022',
    title:
      'AN ORDINANCE REVISING ORDINANCE NO. OO3-2O21 ENTITLED "MARKET CODE OF THE CITY OF BOGO"',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-022-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-022-2022-1.pdf',
  },
  {
    no: 'ORDINANCE NO. 021-2022',
    year: '2022',
    title:
      'AN ORDINANCE REGULATING THE OPERATION OF THE SAN ANTONIO LIVESTOCK AUCTION MARKET, PRESCRIBING FEES THEREFOR, AND FOR OTHER PURPOSES',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-021-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-021-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 020-2022',
    year: '2022',
    title:
      'ORDINANCE TO GRANT BOOK ALLOWANCE TO THE TOP TEN OUTSTANDING CITY OF BOGO SCHOLARS IN RECOGNITION OF THEIR ACADEMIC PERFORMANCE',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-020-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-020-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 019-2022',
    year: '2022',
    title:
      'ORDINANCE GRANTING HONORARIUM TO THE MEDICAL HEALTH OFFICER DULY DESIGNATED TO PERFORM MEDICO.LEGAL SERVICES',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-019-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-019-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 018-2022',
    year: '2022',
    title:
      'AN ORDINANCE TO GRANT CASH INCENTIVES TO THE BENEFICIARIES OF THE CITY OF BOGO STUDENT ASSISTANCE PROGRAM WHO SUCCESSFULLY PASS GOVERNMENT LICENSURE EXAMINATIONS',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-018-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-018-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 017-2022',
    year: '2022',
    title:
      'AN ORDINANCE TO STREAMLINE THE ORGANIZATIONAL STRUCTURE AND FUNCTIONS OF THE LOCAL DISASTER RISK REDUCTION AND MANAGEMENT OFFICE, TO CREATE THE PLANTILLA ITEM OF CITY GOVERNMENT DEPARTMENT HEAD I (LOCAL DISASTER RISK REDUCTTON AND MANAGEMENT OFFICER (SG 25), TO CREATE THE CLIMATE CHANGE DIVISION, AND TO AMEND SECTION 5 OF ORDINANCE 005-2015 ENTITLED "AN ORDINANCE CREATING THE OFFICE OF THE LOCAL DTSASTER RISK REDUCTTON AND MANAGEMENT (LDRRM) AND CREATING THE POSITION OF LDRRM OFFICER SG 22) IN THE SCHEDULE OF PERSONNEL OF THE CITY OF BOGO"',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-017-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-017-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 016-2022',
    year: '2022',
    title:
      'AN ORDINANCE APPROVING THE 2TD SUPPLEMENTAL BUDGET OF THE CITIY OF BOGO FOR FY 2O22IN THE AMOUNT OF ONE HUNDRED THIRTY. ETGHT MtLLtON PESOS (PHP 138,000,000.00)',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-016-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-016-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 015-2022',
    year: '2022',
    title:
      'AN ORDINANCE AMENDING ORDINANGE No. 047-2020 ENTTTLED : "AN ORDINANCE ENACTING THE INVESTMENT CODE OF THE CITY OF BOGO"',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-015-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-015-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 014-2022',
    year: '2022',
    title:
      "ORDTNANCE INSTITUTIONALIZING THE BARANGAY POCKET FOREST PROGRAM, ENHANCING THE FORESTATION EFFORTS OVER LANDS AND WATERS OF THE CITY OF BOGO, AND PROMOTING THE STAKEHOLDERS' PARTICIPATION IN THE DRIVE TO CLIMATE RESILIENCY",
    preview: 'https://cityofbogocebu.gov.ph/ordinance-014-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-014-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 013-2022',
    year: '2022',
    title:
      'AN ORDTNANCE CREATTNG THE CITY YOUTH DEVELOPMENT OFFTCE (CYDO) IN THE CITY OF BOGO AS A DIVISION UNDER THE OFFIGE OF THE MAYOR',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-013-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-013-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 012-2022',
    year: '2022',
    title:
      'AN ORDINANCE ENACTING THE PUBLIC-PRIVATE PARTNERSHIP (PPP) CODE OF THE CITY OF BOGO COVERING THE APPROACH IN FINANCING,CONSTRUCTION, OPERATION, AND MAINTENANCE OF CITY INFRASTRUCTURE AND DEVELOPMENT PROJECTS, CREATING THE CITY OF BOGO PUBLIC-PRIVATE PARTNERSHIP BOARD, PROVIDING APPROPRIATIONS AND INCENTIVES THEREFOR, AND FOR OTHER PURPOSES',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-012-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-012-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 011-2022',
    year: '2022',
    title:
      'AN ORDINANCE TO AMEND AND TO SUPPLEMENT ORDINANCE NO. O2O-2OO7 ENTITLED "AN ORDINANCE CREATING THE CITY OF BOGO ANTI-CRIME TASK FORCE" AND TO STREAMLINE THE PUBLIC SAFETY SERVICES OF THE CITY OF BOGO PURSUANT TO PNP MEMORANDUM CIRCULAR NO. 2015-009 OTHERWISE KNOWN AS THE BARANGAYANIHAN PROGRAM\'\'',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-011-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-011-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 010-2022',
    year: '2022',
    title:
      'AN ORDINANCE GRANTING ANNIVERSARY BONUS TO THE OFFICIALS AND EMPLOYEES OF THE LOCAL GOVERNMENT UNIT OF THE CITY OF BOGO PURSUANT TO LOCAL BUDGET CIRCULAR NO. 65 DATED MARCH 3, 1997',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-010-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-010-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 009-2022',
    year: '2022',
    title:
      'ORDINANCE APPROVING THE 1st SUPPLEMENTAL BUDGET OF THE CITY OF BOGO FOR FISCAL YEAR 2022 IN THE AMOUNT OF ONE HUNDRED THIRTY-ONE MILLION NINE HUNDRED NINETEEN THOUSAND FOUR HUNDRED NINETY-ONE AND 51/100 PESOS (PHP 131,919,491.51)',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-009-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-009-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 008-2022',
    year: '2022',
    title:
      'AN ORDINANCE GRANTING HONORARIUM TO FISHERFOLK REPRESENTATIVES OF THE CITY FISHERIES AND AQUATIC RESOURCES MANAGEMENT COUNCIL OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-008-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-008-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 007-2022',
    year: '2022',
    title:
      'AN ORDINANCE TO AUTHORIZE THE BORROWING OF THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED THIRTY.EIGHT MILLION PESOS (pHp 138,000,000.00) UNDER THE DEVELOPMENT BANK OF THE HILIPPINES SWEEP FINANCTNG PROGRAM AND TO APPROPRTATE THE LOAN PROCEEDS THEREOF TO FUND THE CONSTRUCTION OF SANITARY LANDFILL AND WATER TREATMENT FACILITTES',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-007-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-007-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 006-2022',
    year: '2022',
    title:
      'AN ORDINANCE AMENDING ORDINANCE NO. 016.2020 ENTITLED "AN ORDINANCE TO GRANT MONETARY INCENTIVES TO ACADEMIC WINNERS IN REGIONAL, NATIONAL, AND INTERNATIONAL COMPETITIONS RECOGNIZED BY THE DEPARTMENT OF EDUCATION"',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-006-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-006-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 005-2022',
    year: '2022',
    title:
      'AN ORDINANCE GRANTING MONTHLY HONORARIUM TO BARANGAY DAY CARE WORKERS',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-005-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-005-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 004-2022',
    year: '2022',
    title:
      'AN ORDINANCE IMPOSING RESTRICTIONS UNDER ALERT LEVEL III IN THE CITY OF BOGO ON INDTVIDUALS WITHOUT COVID.19 VACCINATION AND PROVIDING PENALTIES FOR VIOLATIONS THEREOF',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-004-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-004-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 003-2022',
    year: '2022',
    title:
      'AN ORDINANCE GRANTING HONORARIUM TO BARANGAY NUTRITION SCHOLARS IN THE CITY OF BOGO IN THE AMOUNT OF TWO THOUSAND PESOS (PHP 2,000.00) PER MONTH',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-003-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-003-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 002-2022',
    year: '2022',
    title:
      'AN ORDINANCE GRANTING HONORARIUM TO COORDINATORS OF BARANGAY FARMER SCIENTIST TRAINING PROGRAM IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/ordinance-no-002-2022/',
    download:
      'https://cityofbogocebu.gov.ph/wp-content/uploads/2022/11/Ordinance-002-2022.pdf',
  },
  {
    no: 'ORDINANCE NO. 030-2020',
    year: '2020',
    title:
      'AN ORDINANCE PROVIDING FOR THE USE OF WHEEL CLAMPS TO IMMOBILIZE ILLEGALLY PARKED VEHICLES, IMPOSING PENALTIES FOR VIOLATIONS THEREOF, AND FOR OTHER PURPOSES',
    preview:
      'https://drive.google.com/file/d/1GI1FPbHzVMEu_11ShwDh4D1HD-0_NJP6/view',
    download:
      'https://doc-08-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/9vbvaruhg5ripe400eo5i7hqkb58fo77/1610520075000/05430646764381172371/05430646764381172371/1GI1FPbHzVMEu_11ShwDh4D1HD-0_NJP6?e=download&amp;authuser=0&amp;nonce=r88mh53lnvpo0&amp;user=05430646764381172371&amp;hash=qmcj05mm2600v78snj0hambtn880r52c',
  },
  {
    no: 'ORDINANCE NO. 006-2018',
    year: '2018',
    title:
      'AN ORDINANCE AMENDING SECTION 54 (a) OF ORDINANCE NO. 001-2010, THE REVISED REVENUE CODE OF 2010, OF THE CITY OF BOGO',
    preview:
      'https://drive.google.com/open?id=1slF8-WGSwkfBjXnY_7lXUSFLwMmNZaJE',
    download:
      'https://doc-14-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/k2vtg6jddu4ufqe346djpnr2c02un8sn/1524448800000/05430646764381172371/05430646764381172371/1slF8-WGSwkfBjXnY_7lXUSFLwMmNZaJE?e=download',
  },
  {
    no: 'ORDINANCE NO. 005-2018',
    year: '2018',
    title:
      'AN ORDINANCE REGULATING THE USE OF PLASTIC BAGS AS SECONDARY PACKING MATERIAL AND DECLARING “GREEN DAYS” IN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/open?id=1E7wx_kidxqjNgT41HA-vUjdAf3ozPbdB',
    download:
      'https://doc-0c-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/5silb2sp8l4tdkf7uk0eila6sup6gv9v/1524448800000/05430646764381172371/05430646764381172371/1E7wx_kidxqjNgT41HA-vUjdAf3ozPbdB?e=download',
  },
  {
    no: 'ORDINANCE NO. 003-2018',
    year: '2018',
    title:
      'AN ORDINANCE CREATING THE PEOPLE’S LAW ENFORCEMENT BOARD (PLEB) OF THE CITY OF BOGO',
    preview:
      'https://drive.google.com/open?id=1SHKI5rkMZVJJpxlzPS23wq0X7wdoG7CF',
    download:
      'https://doc-0k-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/a5jdl2jgka46qjj1580tfal2lt33ujfh/1524448800000/05430646764381172371/05430646764381172371/1SHKI5rkMZVJJpxlzPS23wq0X7wdoG7CF?e=download&amp;nonce=kbqt2nnorlri4&amp;user=05430646764381172371&amp;hash=9mt7gluupdtu75pag8a619ruksl824tr',
  },
  {
    no: 'ORDINANCE NO. 016-2017',
    year: '2017',
    title:
      'AN ORDINANCE PROVIDING FOR THE MEAT INSPECTION AND HANDLING CODE, CREATING THE OFFICE OF CITY MEAT INSPECTION SERVICE (CMIS), AND STREAMLINING THE OPERATION OF SLAUGHTERHOUSE UNDER THE OFFICE OF CMIS',
    preview:
      'https://drive.google.com/open?id=16c9RCDGsV53gJSTyzRTp3-L48ggXmuHT',
    download:
      'https://doc-0s-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/1ggunokuqqn9sqpsnqgcc4u2fiisrb9e/1522641600000/05430646764381172371/05430646764381172371/16c9RCDGsV53gJSTyzRTp3-L48ggXmuHT?e=download',
  },
  {
    no: 'ORDINANCE NO. 015-2017',
    year: '2017',
    title:
      'AN ORDINANCE CREATING THE LOCAL POVERTY REDUCTION ACTION TEAM (LPRAT) AND APPOINTING B U B FOCAL PERSONS OF THE CITY OF BOGO',
    preview:
      'https://drive.google.com/open?id=1Snkn9CXDGY-_RCrN__rdJbwB7olcdJc2',
    download:
      'https://doc-04-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/jeul4ppto497s0c4tuc0dhsp1k9kbapm/1522641600000/05430646764381172371/05430646764381172371/1Snkn9CXDGY-_RCrN__rdJbwB7olcdJc2?e=download',
  },
  {
    no: 'ORDINANCE NO. 014-2017',
    year: '2017',
    title:
      'AN ORDINANCE RESTRICTING FINANCIAL INSTITUTIONS, LENDING COMPANIES, USURERS AND INDIVIDUALS FROM ACCEPTING 4Ps CASH CARDS AND OTHER 4Ps DOCUMENTS AS COLLATERAL OR SECURITY FOR LOAN',
    preview:
      'https://drive.google.com/open?id=1S-xn8H4tMeIg9zL1cDHq-9DiOF8kLLZJ',
    download:
      'https://doc-04-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/isgf899eepggl81i2rmn6e5oeuiplbl9/1522641600000/05430646764381172371/05430646764381172371/1S-xn8H4tMeIg9zL1cDHq-9DiOF8kLLZJ?e=download',
  },
  {
    no: 'ORDINANCE NO. 013-2017',
    year: '2017',
    title:
      'AN ORDINANCE CREATING THE VIOLENCE AGAINST WOMEN AND CHILDREN (VAWC) DESK, MANDATING THE ESTABLISHMENT OF THE SAME IN EVERY BARANGAY AND REQUIRING ALL BARANGAYS TO PASS AN ORDINANCE TO THIS EFFECT',
    preview:
      'https://drive.google.com/open?id=1AGyJ8QH8r-T1mvoTHl38yT9fCm58pSwo',
    download:
      'https://doc-0s-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/r74nqk7mtrd430t8knvib2lopek5vsbb/1522641600000/05430646764381172371/05430646764381172371/1AGyJ8QH8r-T1mvoTHl38yT9fCm58pSwo?e=download',
  },
  {
    no: 'ORDINANCE NO. 010-2017',
    year: '2017',
    title:
      'AN ORDINANCE REGULATING THE MANUFACTURE, SALE, REFILLING AND TRANSPORT OF REFILLED CANISTERS WITH BUTANE/LIQUEFIED PETROLEUM GAS WITHIN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/open?id=14pvfreLo1B7kmTWFlDfl4TF4ytkRMOhM',
    download:
      'https://doc-00-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/9eb2f3via07bmrmtrco4fkob6nt2785o/1522641600000/05430646764381172371/05430646764381172371/14pvfreLo1B7kmTWFlDfl4TF4ytkRMOhM?e=download',
  },
  {
    no: 'ORDINANCE NO. 009-2017',
    year: '2017',
    title:
      'AN ORDINANCE PROVIDING FOR THE ECOLOGICAL SOLID WASTE MANAGEMENT IN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/open?id=1I8uNhLkhDG4hj46aaXNn1m_vlE7bMtz4',
    download:
      'https://doc-00-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/os7h3sep82f6ernol1lmsj0oasfm8vaf/1522641600000/05430646764381172371/05430646764381172371/1I8uNhLkhDG4hj46aaXNn1m_vlE7bMtz4?e=download',
  },
  {
    no: 'ORDINANCE NO. 007-2017',
    year: '2017',
    title:
      'AN ORDINANCE ADOPTING THE PUROK SYSTEM IN THE CITY OF BOGO AND PRESCRIBING ITS RULES, REGULATIONS AND FUNCTIONS',
    preview:
      'https://drive.google.com/open?id=1-uRVezOcDymEGlVTL_IylONMLQUaKLU6',
    download:
      'https://doc-0o-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/v2im707731m487eutrmlu8rld9a4r3dk/1522641600000/05430646764381172371/05430646764381172371/1-uRVezOcDymEGlVTL_IylONMLQUaKLU6?e=download',
  },
  {
    no: 'ORDINANCE NO. 006-2017',
    year: '2017',
    title:
      'AN ORDINANCE CREATING THE PUBLIC NUISANCE ADMINISTRATIVE BOARD (PNAB) OF THE CITY OF BOGO',
    preview:
      'https://drive.google.com/open?id=1Nl2xANOgAHx2dLq8WiGGJaXiWmO8SxSS',
    download:
      'https://doc-08-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/7h63asffn6r2co37au69c6abhcijlbs6/1522641600000/05430646764381172371/05430646764381172371/1Nl2xANOgAHx2dLq8WiGGJaXiWmO8SxSS?e=download',
  },
  {
    no: 'ORDINANCE NO. 005-2017',
    year: '2017',
    title:
      'AN ORDINANCE INSTITUTIONALIZING THE “BOGO, DAKBAYAN NGA MATAHUM” PROGRAM AND SUPPORTING “OUR CEBU PROGRAM” OF THE PROVINCE OF CEBU',
    preview:
      'https://drive.google.com/open?id=1Mn9ZnQitTYdO6YTWivETlFjEKRdYaIM2',
    download:
      'https://doc-10-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/2q9gveuhqg18btjimd6msout1a76fskh/1522641600000/05430646764381172371/05430646764381172371/1Mn9ZnQitTYdO6YTWivETlFjEKRdYaIM2?e=download',
  },
  {
    no: 'ORDINANCE NO. 004-2017',
    year: '2017',
    title:
      'AN ORDINANCE GRANTING MONETARY INCENTIVES TO MEDAL FINISHERS IN REGIONAL, NATIONAL, AND INTERNATIONAL TOURNAMENTS ORGANIZED BY RECOGNIZED SPORTS BODIES',
    preview:
      'https://drive.google.com/open?id=1myVa_093iPoPXhGTScSifUzRHIi7Qg6q',
    download:
      'https://doc-04-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/clt8tris20ch5i24o0t0op80n9o0m1lp/1522641600000/05430646764381172371/05430646764381172371/1myVa_093iPoPXhGTScSifUzRHIi7Qg6q?e=download',
  },
  {
    no: 'ORDINANCE NO. 003-2017',
    year: '2017',
    title:
      'AN ORDINANCE PROHIBITING THE SALE AND TRANSPORT OF LIQUID PETROLEUM PRODUCTS IN SUBSTANDARD STORAGE CONTAINERS AND PENALIZING VIOLATIVE ACTS THERETO',
    preview:
      'https://drive.google.com/open?id=1NOuWB6phQ82k4A3mWDA5s-4CClfUe1AD',
    download:
      'https://doc-0o-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/iiqlg7ea31skmv5kt2ffniabotfheb59/1522641600000/05430646764381172371/05430646764381172371/1NOuWB6phQ82k4A3mWDA5s-4CClfUe1AD?e=download',
  },
  {
    no: 'ORDINANCE NO. 002-2017',
    year: '2017',
    title:
      'AN ORDINANCE GRANTING CENTENARIAN INCENTIVE IN THE AMOUNT OF THIRTY THOUSAND PESOS (PHP 30,000.00) TO CENTENARIAN BOGOHANONS IN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/open?id=1J7DZ_0B6t6CddUD8kY9W3o8kHKuB4X2y',
    download:
      'https://doc-0g-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/7kocdf71s6rvvetsu27o49ud8kdku6s8/1522641600000/05430646764381172371/05430646764381172371/1J7DZ_0B6t6CddUD8kY9W3o8kHKuB4X2y?e=download',
  },
  {
    no: 'ORDINANCE NO. 001-2017',
    year: '2017',
    title:
      'AN ORDINANCE AMENDING SECTION 50 (d) OF THE REVENUE CODE OF 2010 AND PROVIDING FOR THE SCHEDULE OF FEES FOR THE CONDUCT OF COMPETENCY ASSESSMENT AND OTHER SERVICES OF THE BOGO LIVELIHOOD AND SKILLS TRAINING CENTER (BOGO LiTeS)',
    preview:
      'https://drive.google.com/open?id=1LlQYBVXJsLqSlbrMAm1REFOdWfX7wYIo',
    download:
      'https://doc-0o-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/4uasvuqsh5voc8re4ra06g0o0lticgvt/1522641600000/05430646764381172371/05430646764381172371/1LlQYBVXJsLqSlbrMAm1REFOdWfX7wYIo?e=download',
  },
  {
    no: 'ORDINANCE NO. 004-2016',
    year: '2016',
    title:
      'AN ORDINANCE PROHIBITING THE USE OF MULTIPLE-LAYERED NETS WITHIN THE TERRITORIAL WATERS OF THE CITY OF BOGO',
    preview:
      'https://drive.google.com/open?id=1Hwgj2a8FcgiOO8RNAv2vc172mIdTxh93',
    download:
      'https://doc-0g-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/lorqf02nlpoln94tvscv2tidp9us7374/1522641600000/05430646764381172371/05430646764381172371/1Hwgj2a8FcgiOO8RNAv2vc172mIdTxh93?e=download',
  },
  {
    no: 'ORDINANCE NO. 014-2015',
    year: '2015',
    title:
      'AN ORDINANCE NAMING THE BIRTHING CENTER ESTABLISHED IN BARANGAY LAPAZ AS “LAPAZ HEALTH AND BIRTHING CENTER”',
    preview:
      'https://drive.google.com/open?id=19OzZGRFJ1DUFFMbfOF2FvV9IICN6cfW5',
    download:
      'https://doc-0g-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/nm1u3ht831c3mu0q0vhrvouitllqtskv/1522641600000/05430646764381172371/05430646764381172371/19OzZGRFJ1DUFFMbfOF2FvV9IICN6cfW5?e=download',
  },
  {
    no: 'ORDINANCE NO. 013-2015',
    year: '2015',
    title:
      'AN ORDINANCE NAMING THE BIRTHING CENTER IN BARANGAY GAIRAN AS “BOGO CITY BIRTHING CENTER”',
    preview:
      'https://drive.google.com/open?id=1cNbiiXWLPHh5vjWRBagD40bFtnWlF5in',
    download:
      'https://doc-14-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/6prkc731n0gk0nk3kqrd8h29p79a3poe/1522641600000/05430646764381172371/05430646764381172371/1cNbiiXWLPHh5vjWRBagD40bFtnWlF5in?e=download',
  },
  {
    no: 'ORDINANCE NO. 011-2015',
    year: '2015',
    title:
      'AN ORDINANCE RENAMING POLAMBATO ELEMENTARY SCHOOL TO MARCELO B. FERNAN-POLAMBATO ELEMENTARY SCHOOL',
    preview:
      'https://drive.google.com/open?id=19R2eiJ_llf_Zkg7mG5Kbnoxsnq5Jamgu',
    download:
      'https://doc-10-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/fp9b19do1gun2c4vn4d16k4p2qqjocvs/1522641600000/05430646764381172371/05430646764381172371/19R2eiJ_llf_Zkg7mG5Kbnoxsnq5Jamgu?e=download',
  },
  {
    no: 'ORDINANCE NO. 006-2015',
    year: '2015',
    title:
      'AN ORDINANCE SUBSIDIZING THE COST OF SECURING BIRTH CERTIFICATES FROM THE PHILIPPINE STATISTICS AUTHORITY (PSA) AND TO WAIVE THE FEES DUE TO THE CITY OF BOGO FOR PURPOSES OF PARTICIPATING IN SCHOOLS ATHLETIC MEETS',
    preview:
      'https://drive.google.com/open?id=1EvjYwRLybp31O-t2rWmGBu2ushu7WYf5',
    download:
      'https://doc-0g-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/cgft2nfievpd3rf9r51otb0s0nhbefb7/1522641600000/05430646764381172371/05430646764381172371/1EvjYwRLybp31O-t2rWmGBu2ushu7WYf5?e=download',
  },
  {
    no: 'ORDINANCE NO. 012-2014',
    year: '2014',
    title:
      'AN ORDINANCE TO INSTITUTIONALIZE THE SCHOLARSHIP PROGRAM, DEFINE THE GOVERNING POLICIES AND APPROPRIATE FUNDS ANNUALLY FOR ITS IMPLEMENTATION',
    preview:
      'https://drive.google.com/open?id=1iy_gRzpoOtCXsmH4hSmb-F70o9ehN0y3',
    download:
      'https://doc-04-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/vtt8cst9br40nd4bmiephpeq79643jq3/1522634400000/05430646764381172371/05430646764381172371/1iy_gRzpoOtCXsmH4hSmb-F70o9ehN0y3?e=download',
  },
  {
    no: 'ORDINANCE NO. 011-2014',
    year: '2014',
    title:
      'AN ORDINANCE INSTITUTIONALIZING THE INFORMATION MANAGEMENT PREPARATION FOR DISASTERS (I.M. PrepareD) PROGRAM FOR FAMILIES, BARANGAYS, SCHOOLS AND BUSINESS ESTABLISHMENTS IN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/open?id=1zkqDZDKRGGxeNkp-D2tm985lhCyvPJqT',
    download:
      'https://doc-14-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/3kmkthk1lg30tqhfdap8sgmtrunfo716/1522634400000/05430646764381172371/05430646764381172371/1zkqDZDKRGGxeNkp-D2tm985lhCyvPJqT?e=download',
  },
  {
    no: 'ORDINANCE NO. 008-2014',
    year: '2014',
    title:
      'AN ORDINANCE PROHIBITING THE USE OR OPERATION OF MOTOR VEHICLES WITH NOISY MODIFIED MUFFLERS WITHIN THE CITY AND PRESCRIBING PENALTIES FOR VIOLATION THEREOF',
    preview:
      'https://drive.google.com/open?id=1mrhJN2AaPqPPcZLpgVz_w_cLPldPkQWe',
    download:
      'https://doc-0g-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/trsa5tnhavg8bmlciif6i8oa2rq8qvhq/1522634400000/05430646764381172371/05430646764381172371/1mrhJN2AaPqPPcZLpgVz_w_cLPldPkQWe?e=download',
  },
  {
    no: 'ORDINANCE NO. 005-2014',
    year: '2014',
    title:
      'ORDINANCE GRANTING TAX DISCOUNT FOR ADVANCED AND PROMPT PAYMENTS ON REAL PROPERTY TAX',
    preview:
      'https://drive.google.com/open?id=1rOHUMGcbTQ7Rysgqsd3uVzCP8DmDkaXK',
    download:
      'https://doc-04-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/53ag2cl8qqhsgip7rht0vit9ranpav9v/1522627200000/05430646764381172371/05430646764381172371/1rOHUMGcbTQ7Rysgqsd3uVzCP8DmDkaXK?e=download',
  },
  {
    no: 'ORDINANCE NO. 003-2014',
    year: '2014',
    title:
      'AN ORDINANCE REQUIRING ALL COMMERCIAL, INDUSTRIAL AND EDUCATIONAL ESTABLISHMENTS TO INSTALL CLOSED CIRCUIT TELEVISION (CCTV) CAMERAS WITHIN THEIR PREMISES',
    preview:
      'https://drive.google.com/open?id=1Y7WX6opaniFLpE3dMyUXgmjRPvy8h43x',
    download:
      'https://doc-0g-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/olv793vd94d8ji034ajhnk55kurhfa7a/1522634400000/05430646764381172371/05430646764381172371/1Y7WX6opaniFLpE3dMyUXgmjRPvy8h43x?e=download',
  },
  {
    no: 'ORDINANCE NO. 002-2014',
    year: '2014',
    title:
      'AN ORDINANCE GRANTING A TAX DISCOUNT TO OWNERS OF REAL PROPERTIES FOR TAX YEAR 2014 WITH PROMPT PAYMENTS MADE ON OR BEFORE MARCH 31, 2014',
    preview:
      'https://drive.google.com/open?id=1fke0vrDVFCKVn5dcdtybX_wVfodM1CrY',
    download:
      'https://doc-00-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/l68739e585eprbv4kp52hu1idn9fgdl2/1522627200000/05430646764381172371/05430646764381172371/1fke0vrDVFCKVn5dcdtybX_wVfodM1CrY?e=download',
  },
  {
    no: 'ORDINANCE NO. 005-2013',
    year: '2013',
    title:
      'AN ORDINANCE PROHIBITING THE WEARING OF MASK, BONNET AND ALL OTHER FORMS OF COVERING TO CONCEAL IDENTITY',
    preview:
      'https://drive.google.com/open?id=1vb7NwDgpIxAWkXCVJPZMCrfhapUS_icv',
    download:
      'https://doc-0c-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/sj0s10gvpvv3b2h864s8n1eeurcb4idi/1522051200000/05430646764381172371/05430646764381172371/1vb7NwDgpIxAWkXCVJPZMCrfhapUS_icv?e=download',
  },
  {
    no: 'ORDINANCE NO. 002-2013',
    year: '2013',
    title:
      'AN ORDINANCE TO INSTITUTIONALIZE THE “PLANT A LOVE TREE FOR MOTHER EARTH” PROGRAM BY REQUIRING COUPLES TO PLANT TREES AS A REQUISITE FOR SECURING PRE-MARRIAGE COUNSELING CERTIFICATE',
    preview:
      'https://drive.google.com/open?id=1QxkzVxFd4_VFJE92Z0zjOhvMWZeBcOdh',
    download:
      'https://doc-0k-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/956grlokjqiv2tnh4vf4duplj7ae6ntb/1522051200000/05430646764381172371/05430646764381172371/1QxkzVxFd4_VFJE92Z0zjOhvMWZeBcOdh?e=download',
  },
  {
    no: 'ORDINANCE NO. 021-2011',
    year: '2011',
    title:
      'AN ORDINANCE TO REGULATE THE EXTRACTION OF QUARRY RESOURCES IN THE CITY OF BOGO AND PROVIDING PENALTIES FOR VIOLATIONS THEREOF',
    preview:
      'https://drive.google.com/open?id=1_2l3nE49UHrFIvDTFg6IXRO5Wn3aL4GU',
    download:
      'https://doc-10-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/2n9o08ek8pqq6i8f62dlrucibqsjgdgk/1522044000000/05430646764381172371/05430646764381172371/1_2l3nE49UHrFIvDTFg6IXRO5Wn3aL4GU?e=download',
  },
  {
    no: 'ORDINANCE NO. 014-2011',
    year: '2011',
    title:
      'AN ORDINANCE REGULATING THE OPERATION OF INTERNET SHOPS AND SIMILAR ESTABLISHMENTS, PRESCRIBING PENALTIES FOR VIOLATION THEREOF AND FOR OTHER PURPOSES',
    preview:
      'https://drive.google.com/open?id=1ouWDepG1SNOjlhZuyU43KkSG_BhlBvRU',
    download:
      'https://doc-0s-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/dnnqt9velq9dhmlc50rsuof53imo8mf0/1522044000000/05430646764381172371/05430646764381172371/1ouWDepG1SNOjlhZuyU43KkSG_BhlBvRU?e=download',
  },
  {
    no: 'ORDINANCE NO. 011-2011',
    year: '2011',
    title:
      'AN ORDINANCE PROHIBITING THE MANUFACTURE, SALE, ACQUISITION, POSSESSION, CARRYING AND USE OF HOMEMADE OR IMPROVISED PVC/STAINLESS STEEL GUN LOCALLY KNOWN AS “PUGAKHANG” OR “SULPAK” IN THE CITY OF BOGO AND PROVIDING PENALTIES FOR VIOLATIONS THEREOF',
    preview:
      'https://drive.google.com/open?id=1pzZVJ04qKJbJU7rRIpI_ishBixff5pO7',
    download:
      'https://doc-14-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/272n5ke2khbbjcb5e8136ai6324ela40/1522044000000/05430646764381172371/05430646764381172371/1pzZVJ04qKJbJU7rRIpI_ishBixff5pO7?e=download',
  },
  {
    no: 'ORDINANCE NO. 009-2011',
    year: '2011',
    title:
      'AN ORDINANCE PROHIBITING THE CAPTURE AND TAKING OF SPIDERS KNOWN AS “KAKA” FROM THEIR HABITAT',
    preview:
      'https://drive.google.com/open?id=1X04YP4hUvoTZIIwRD5N4mUE3_Vnnj4Hq',
    download:
      'https://doc-0s-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/sc4dgdlvid5u8jc45shmvbvqfpcdu18u/1522044000000/05430646764381172371/05430646764381172371/1X04YP4hUvoTZIIwRD5N4mUE3_Vnnj4Hq?e=download',
  },
  {
    no: 'ORDINANCE NO. 008-2011',
    year: '2011',
    title:
      'AN ORDINANCE FORMULATING THE GUIDELINES IN THE IMPLEMENTATION OF SAFE MOTHERHOOD PROGRAM AND PRESCRIBING PENALTIES FOR VIOLATIONS THEREOF',
    preview:
      'https://drive.google.com/open?id=13vM5vwiyYO-8p_yDDavjTkFdi_mEtRZF',
    download:
      'https://doc-0s-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/6h8c076e5d9kmmaqdcsaiugpk6g3q69m/1522044000000/05430646764381172371/05430646764381172371/13vM5vwiyYO-8p_yDDavjTkFdi_mEtRZF?e=download',
  },
  {
    no: 'ORDINANCE NO. 005-2011',
    year: '2011',
    title:
      'AN ORDINANCE PROVIDING FOR THE CONTROL AND ELIMINATION OF HUMAN AND ANIMAL RABIES AND PRESCRIBING PENALTIES FOR VIOLATION THEREOF',
    preview:
      'https://drive.google.com/open?id=1so_wDZPFQlBhrTgh7-SsB7QAihSXLDu1',
    download:
      'https://doc-0c-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/d2sobbrr6lcuoj0qqhafsumn90ajop6l/1522044000000/05430646764381172371/05430646764381172371/1so_wDZPFQlBhrTgh7-SsB7QAihSXLDu1?e=download',
  },
  {
    no: 'ORDINANCE NO. 003-2011',
    year: '2011',
    title:
      'AN ORDINANCE REGULATING THE MANUFACTURE, SALE, DISTRIBUTION AND USE OF FIRECRACKERS OR PYROTECHNIC DEVICES WITHIN THE TERRITORIAL JURISDICTION OF THE CITY OF BOGO AND PRESCRIBING PENALTIES FOR VIOLATION THEREOF',
    preview:
      'https://drive.google.com/open?id=1wNIPymuJx1mTXp-wMi8xrTxt2xzMTD6H',
    download:
      'https://doc-00-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/rm0lfq7kt94bgo691qfn3am0j1q41s94/1522044000000/05430646764381172371/05430646764381172371/1wNIPymuJx1mTXp-wMi8xrTxt2xzMTD6H?e=download',
  },
  {
    no: 'ORDINANCE NO. 002-2011',
    year: '2011',
    title:
      'AN ORDINANCE DECLARING THE BOGO PUBLIC PLAZA AND ITS SURROUNDING ENVIRONS AS HERITAGE SITES',
    preview:
      'https://drive.google.com/open?id=1KWQ7s6BB-cyyNArCk-PsgyMTju-yUKzN',
    download:
      'https://doc-00-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/h89vm65v6u326a9s73q16ecbf3qjfhpq/1522044000000/05430646764381172371/05430646764381172371/1KWQ7s6BB-cyyNArCk-PsgyMTju-yUKzN?e=download',
  },
  {
    no: 'ORDINANCE NO. 005-2010',
    year: '2010',
    title:
      'AN ORDINANCE DECLARING THE MANGROVE AREAS OF BARANGAYS COGON, DON PEDRO, POLAMBATO, TAYTAYAN, LA PURISIMA CONCEPCION, SAN VICENTE, STO. ROSARIO, SAMBAG, GAIRAN, NAILON, SIOCON, MARANGOG AND ODLOT AS MANGROVE PROTECTED AREAS',
    preview:
      'https://drive.google.com/open?id=1ze2Dh5WgH1ea56IttxmGj8SpSdIa_6kd',
    download:
      'https://doc-0c-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/od6mbe323iuqleos4ui8372q3lm5a0pk/1522044000000/05430646764381172371/05430646764381172371/1ze2Dh5WgH1ea56IttxmGj8SpSdIa_6kd?e=download',
  },
  {
    no: 'ORDINANCE NO. 001-2010',
    year: '2010',
    title: 'AN ORDINANCE REVISING THE REVENUE CODE OF THE CITY OF BOGO',
    preview:
      'https://drive.google.com/open?id=1syBLKa7Q0m6WuFDFT49XLP4AhUflPk0D',
    download:
      'https://doc-00-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/ijtq88cs7f3721k4op0ourp1kja08lk6/1522044000000/05430646764381172371/05430646764381172371/1syBLKa7Q0m6WuFDFT49XLP4AhUflPk0D?e=download',
  },
  {
    no: 'ORDINANCE NO. 014-2009',
    year: '2009',
    title:
      'AN ORDINANCE PROHIBITING THE USE OF MOBILE COMMUNICATION DEVICES WHILE DRIVING ANY VEHICLE IN THE CITY OF BOGO AND IMPOSING PENALTY FOR VIOLATION THEREOF',
    preview:
      'https://drive.google.com/open?id=17LWKL6xbhgnt6ucXRJKvWnl9vZw_ZSnk',
    download:
      'https://doc-04-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/7atsa3cvjs6hvtfqh0lepo05ssm1d2a8/1522044000000/05430646764381172371/05430646764381172371/17LWKL6xbhgnt6ucXRJKvWnl9vZw_ZSnk?e=download',
  },
  {
    no: 'ORDINANCE NO. 003-2009',
    year: '2009',
    title:
      'AN ORDINANCE PROVIDING FOR PROPAGATION AND PROTECTION OF BOGO TREE (Garuga floribunda F.-VIII) AND REQUIRING THE BARANGAYS AND SCHOOLS TO PLANT, NURTURE AND GROW AT LEAST ONE (1) BOGO TREE IN STRATEGIC AREAS WITHIN THE RESPECTIVE JURISDICTION',
    preview:
      'https://drive.google.com/open?id=1PhMPfU8b_WW7fsL-596HLsycHb_QuUUq',
    download:
      'https://doc-14-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/3ssngmej45erqv7lce9frfagqttmpo0d/1522044000000/05430646764381172371/05430646764381172371/1PhMPfU8b_WW7fsL-596HLsycHb_QuUUq?e=download',
  },
  {
    no: 'ORDINANCE NO. 001-2009',
    year: '2009',
    title:
      'AN ORDINANCE DECLARING PORTIONS OF THE BOGO PLAZA AN OPEN AIR MUSEUM',
    preview:
      'https://drive.google.com/open?id=1lr71YJ6NfPjDnbTyhlkLsUi5ybudBxvN',
    download:
      'https://doc-08-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/no4j7g7fbr4rn978tlaqgv57t4sb9lbt/1522044000000/05430646764381172371/05430646764381172371/1lr71YJ6NfPjDnbTyhlkLsUi5ybudBxvN?e=download',
  },
  {
    no: 'ORDINANCE NO. 019-2008',
    year: '2008',
    title:
      'AN ORDINANCE DECLARING COMPRESSOR FISHING IN THE TERRITORIAL WATERS OF BOGO CITY ILLEGAL',
    preview:
      'https://drive.google.com/open?id=1zTwASXOIDcGpvRi4H1vPynEETowBQgIJ',
    download:
      'https://doc-08-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/bqr6qdc0h1ffihijmhps4nhum7kv02mf/1522044000000/05430646764381172371/05430646764381172371/1zTwASXOIDcGpvRi4H1vPynEETowBQgIJ?e=download',
  },
  {
    no: 'ORDINANCE NO. 001-2008',
    year: '2008',
    title: 'AN ORDINANCE TO PROTECT CHILDREN AGAINST INTERNET PORNOGRAPHY',
    preview:
      'https://drive.google.com/open?id=1fNGNdo0dcH-kMiBtAKHt0NhGof9OOqzh',
    download:
      'https://doc-0g-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/tm4h3mc1jl6u3csdpb0vgoe0h49rpfrr/1522044000000/05430646764381172371/05430646764381172371/1fNGNdo0dcH-kMiBtAKHt0NhGof9OOqzh?e=download',
  },
  {
    no: 'ORDINANCE NO. 009-2007',
    year: '2007',
    title:
      'AN ORDINANCE REGULATING INTERMENT SERVICES IN THE MUNICIPALITY OF BOGO AND IMPOSING FEES THEREFOR',
    preview:
      'https://drive.google.com/open?id=1HG1b3UhTiCH_yxht7RofzkhrFTX7BdYY',
    download:
      'https://doc-08-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/85lnakenm0v0c5f5t65oepkkhg3qmb8a/1522044000000/05430646764381172371/05430646764381172371/1HG1b3UhTiCH_yxht7RofzkhrFTX7BdYY?e=download',
  },
  {
    no: 'ORDINANCE NO. 001-2005',
    year: '2005',
    title:
      'AN ORDINANCE ENACTING THE TRAFFIC CODE OF BOGO BY INTEGRATING ALL EXISTING AND PERTINENT ORDINANCES AS FURTHER AMENDED HEREIN',
    preview:
      'https://drive.google.com/open?id=1WavS7rb9HSaqmLvXHVzce2Otaam8n7M5',
    download:
      'https://doc-00-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/3k6ju71ksend1dtu3vpfh4v0flt7fare/1522044000000/05430646764381172371/05430646764381172371/1WavS7rb9HSaqmLvXHVzce2Otaam8n7M5?e=download',
  },
  {
    no: 'ORDINANCE NO. 005-2004',
    year: '2004',
    title:
      'AN ORDINANCE REQUIRING FOOD ESTABLISHMENTS TO UNDERTAKE A VERMIN CONTROL PROGRAM',
    preview:
      'https://drive.google.com/open?id=155GFs08QUrVVkdK0wB-zfRXFMkeWLFw6',
    download:
      'https://doc-0g-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/dcvajc4gko879lctr04sfu9hgmfgiidj/1522044000000/05430646764381172371/05430646764381172371/155GFs08QUrVVkdK0wB-zfRXFMkeWLFw6?e=download',
  },
  {
    no: 'ORDINANCE NO. 002-2004',
    year: '2004',
    title:
      'AN ORDINANCE ESTABLISHING AND DECLARING PORTION OF SIOCON COASTAL WATERS AS MARINE SANCTUARY',
    preview:
      'https://drive.google.com/open?id=1LKaO2tknWOWl2BQJJEToT6typtmsViv-',
    download:
      'https://doc-0c-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/gsf0e8k47t6eennhfjdered66tcd4tts/1522044000000/05430646764381172371/05430646764381172371/1LKaO2tknWOWl2BQJJEToT6typtmsViv-?e=download',
  },
  {
    no: 'ORDINANCE NO. 001-2004',
    year: '2004',
    title:
      'AN ORDINANCE IDENTIFYING AND DECLARING PORTION OF CAPITANCILLO ISLET, BOGO, CEBU AS MARINE SANCTUARY',
    preview:
      'https://drive.google.com/open?id=1QIsy4AifTiohsE1NNhdqtl5fg2YEfig1',
    download:
      'https://doc-0c-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/csvago85c692bvn6gkg4r51k5sptsqhm/1522044000000/05430646764381172371/05430646764381172371/1QIsy4AifTiohsE1NNhdqtl5fg2YEfig1?e=download',
  },
  {
    no: 'ORDINANCE NO. 004-2003',
    year: '2003',
    title:
      'AN ORDINANCE BANNING THE EXTRACTION OF SAND FROM THE TERRITORIAL JURISDICTION OF ALL COASTAL BARANGAYS IN THE MUNICIPALITY OF BOGO AND PRESCRIBING PENALTIES FOR VIOLATION OF ITS PROVISIONS',
    preview:
      'https://drive.google.com/open?id=16mZIb8R7tXZCiRxMP189UAKil-8xEBIn',
    download:
      'https://doc-14-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/ed4cdmi48au291j26naetdfsnqs6m7n6/1522044000000/05430646764381172371/05430646764381172371/16mZIb8R7tXZCiRxMP189UAKil-8xEBIn?e=download',
  },
  {
    no: 'ORDINANCE NO. 020-2001',
    year: '2001',
    title: 'AN ORDINANCE CREATING CURFEW ZONES',
    preview:
      'https://drive.google.com/open?id=1jxsEx20C37YEVJ2qWhJHrK5Y4D2wbGis',
    download:
      'https://doc-14-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/03v8sbpi1v417vq4h8vj9fpaju3m3hs8/1522044000000/05430646764381172371/05430646764381172371/1jxsEx20C37YEVJ2qWhJHrK5Y4D2wbGis?e=download',
  },
  {
    no: 'ORDINANCE NO. 005-2001',
    year: '2001',
    title:
      'AN ORDINANCE REGULATING THE OPERATION OF COMMERCIAL VIDEO KARAOKE AND SING-ALONG MACHINES AS BUSINESS ENTERPRISES IN THE MUNICIPALITY OF BOGO AND PRESCRIBING PENALTIES THEREON',
    preview:
      'https://drive.google.com/open?id=1BfQ9ybsolZynOjXgowX_CbUzZPT7VI5u',
    download:
      'https://doc-08-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/2v98inpadbe91rk2b39ufe08acu0k9qf/1522044000000/05430646764381172371/05430646764381172371/1BfQ9ybsolZynOjXgowX_CbUzZPT7VI5u?e=download',
  },
  {
    no: 'ORDINANCE NO. 003-2001',
    year: '2001',
    title:
      'AN ORDINANCE REGULATING THE HOLDING OF COCKFIGHTING (TIGBAKAY) DURING BARANGAY FIESTA CELEBRATION',
    preview:
      'https://drive.google.com/open?id=1stpEF4JUwJjwEUZqboQt5u4V9DUXr5Ok',
    download:
      'https://doc-10-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/0brk06csl75m9vrfeb9nhgqp3iqmostb/1522036800000/05430646764381172371/05430646764381172371/1stpEF4JUwJjwEUZqboQt5u4V9DUXr5Ok?e=download',
  },
  {
    no: 'ORDINANCE NO. 015-2000',
    year: '2000',
    title:
      'BAN ON THE CATCHING, SELLING, PURCHASING AND POSSESSING, TRANSPORTING AND EXPORTING OF SHARKS, DOLPHINS, WHALES, SEA TURTLES, SEA SNAKES, SEA HORSES AND ROCK LOBSTERS WITHIN THE MUNICIPALITY OF BOGO',
    preview:
      'https://drive.google.com/open?id=1MqHUqLd_Irr973-Mq_6cz_wfwaXcaJT4',
    download:
      'https://doc-00-0k-docs.googleusercontent.com/docs/securesc/v8sj30fva46pmt9imghjfkpsqdlss7d5/l6d85lfuqoffiqf1s4mpqqqrfvkqi2rh/1522036800000/05430646764381172371/05430646764381172371/1MqHUqLd_Irr973-Mq_6cz_wfwaXcaJT4?e=download',
  },
];

export const RESOLUTIONS: LegislativeRecord[] = [
  {
    no: 'RESOLUTION NO. 319-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE JUAN MIGUEL F. ZUBIRI, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND TNFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-319-2025/',
  },
  {
    no: 'RESOLUTION NO. 318-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE MARK A. VILLAR, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-318-2025/',
  },
  {
    no: 'RESOLUTION NO. 317-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE CAMILLE LYDIA A. VILLAR-GENUINO, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-317-2025/',
  },
  {
    no: 'RESOLUTION NO. 316-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE EMMANUEL JOEL J. VILLANUEVA, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE GITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-316-2025/',
  },
  {
    no: 'RESOLUTION NO. 315-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE RAFAEL T. TULFO, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-315-2025/',
  },
  {
    no: 'RESOLUTION NO. 314-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE ERWIN T. TULFO, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-314-2025/',
  },
  {
    no: 'RESOLUTION NO. 313-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE VICENTE C. SOTTO III, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABTLTTATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-313-2025/',
  },
  {
    no: 'RESOLUTION NO. 312-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE FRANCIS PANCRATIUS N. PANGILINAN, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-312-2025/',
  },
  {
    no: 'RESOLUTION NO. 311-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE ROBINHOOD FERDINAND C. PADILLA, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FO`R THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-311-2025/',
  },
  {
    no: 'RESOLUTION NO. 310-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE MARIA IMELDA JOSEFA R. MARCOS, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNTTUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-310-2025/',
  },
  {
    no: 'RESOLUTION NO. 309-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE RODANTE D. MARCOLETA, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP I00,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-309-2025/',
  },
  {
    no: 'RESOLUTION NO. 308-2025',
    year: '2025',
    title:
      "RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE LORNA REGINA B. LEGARDA, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30' 2025",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-308-2025/',
  },
  {
    no: 'RESOLUTION NO. 307-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE MANUEL M. LAPID, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MTLLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND TNFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-307-2025/',
  },
  {
    no: 'RESOLUTION NO. 306-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE PANFILO M. LACSON SR., MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 10O,OOO,OOO.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-306-2025/',
  },
  {
    no: 'RESOLUTION NO. 305-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE ANA THERESIA N. HONTIVEROS-BARAQUEL, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUTLDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNTTUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-305-2025/',
  },
  {
    no: 'RESOLUTION NO. 304-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE CHRISTOPHER LAWRENCE T. GO, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSTSTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MTLLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-304-2025/',
  },
  {
    no: 'RESOLUTION NO. 303-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE SHERWIN T. GATCHALIAN, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-303-2025/',
  },
  {
    no: 'RESOLUTION NO. 302-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE FRANCIS JOSEPH G. ESCUDERO, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-302-2025/',
  },
  {
    no: 'RESOLUTION NO. 301-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE JOSE VICTOR G. EJERCITO, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSTSTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-301-2025/',
  },
  {
    no: 'RESOLUTION NO. 300-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE JOSE P. EJERCITO JR., MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILL|ON PESOS (pHp 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-300-2025/',
  },
  {
    no: 'RESOLUTION NO. 299-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE RONALD M. DELA ROSA, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED M|LLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-299-2025/',
  },
  {
    no: 'RESOLUTION NO. 298-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE PILAR JULIANA S. CAYETANO, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSTSTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABTLITATTON OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-298-2025/',
  },
  {
    no: 'RESOLUTION NO. 297-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE ALAN PETER S. CAYETANO, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED M|LLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-297-2025/',
  },
  {
    no: 'RESOLUTION NO. 296-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE PAOLO BENIGNO A. AQUINO IV, MEMBER OF THE PHILIPPINE SENATE, TO GRANT FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF ONE HUNDRED MILLION PESOS (PHP 100,000,000.00) FOR THE REHABILITATION OF GOVERNMENT BUILDINGS, FACILITIES, AND INFRASTRUCTURES DEVASTATED BY THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-296-2025/',
  },
  {
    no: 'RESOLUTION NO. 295-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO UNITED AGIMAT EAGLES REGION FOR EXTENDING HUMANITARIAN ASSISTANCE TO THE PEOPLE OF THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-295-2025/',
  },
  {
    no: 'RESOLUTION NO. 294-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO TOGETHER WITH ADVOCACY PHILANTHROPY AND EQUALITY(TAPE) ORGANIZATION FOR EXTENDTNG HUMANITARIAN ASSISTANCE TO THE PEOPLE OF THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-294-2025/',
  },
  {
    no: 'RESOLUTION NO. 293-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO SUPER LAWIN BROTHERHOOD OF GUARDIANS FOR EXTENDING HUMANITARIAN ASSISTANCE TO THE PEOPLE OF THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-293-2025/',
  },
  {
    no: 'RESOLUTION NO. 292-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO ROTARY CLUB CEBU WEST FOR EXTENDING HUMANITARIAN ASSISTANCE TO THE PEOPLE OF THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-292-2025/',
  },
  {
    no: 'RESOLUTION NO. 291-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO PLAN INTERNATIONAL FOR EXTENDING HUMANITARIAN ASSISTANCE TO THE PEOPLE OF THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-291-2025/',
  },
  {
    no: 'RESOLUTION NO. 290-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO PHILIPPINE VETERINARY MEDICAL ASSOCIATION. CENTRAL VTSAYAS CHAPTER FOR EXTENDING HUMANITARIAN ASSISTANCE TO THE PEOPLE OF THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-290-2025/',
  },
  {
    no: 'RESOLUTION NO. 289-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSTNG PROFOUND APPRECIATION AND GRATITUDE TO PHILIPPINE NICKEL INDUSTRY ASSOCIATION FOR EXTENDING HUMANITARIAN ASSISTANCE TO THE PEOPLE OF THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-289-2025/',
  },
  {
    no: 'RESOLUTION NO. 288-2025',
    year: '2025',
    title:
      "RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO LAMAC MULTIPURPOSE COOPERATIVE FOR EXTENDTNG HUMANITARIAN ASSISTANCE TO THE PEOPLE OF THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30' 2025",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-288-2025/',
  },
  {
    no: 'RESOLUTION NO. 287-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO JUANITO I. KING FOUNDATION FOR EXTENDING HUMANTTARIAN ASSISTANCE TO THE PEOPLE OF THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-287-2025/',
  },
  {
    no: 'RESOLUTION NO. 286-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO GMA KAPUSO FOUNDATION FOR EXTENDING HUMANITARIAN ASSTSTANCE TO THE PEOPLE OF THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-286-2025/',
  },
  {
    no: 'RESOLUTION NO. 285-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO FEDERACION INTERNATIONAL DE ABOGADOZ.CEBU FOR EXTENDING HUMANITARTAN ASSISTANCE TO THE PEOPLE OF THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-285-2025/',
  },
  {
    no: 'RESOLUTION NO. 284-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO CEBU LANDMASTERS FOUNDATION FOR EXTENDING HUMANITARIAN ASSISTANCE TO THE PEOPLE OF THE CITY OF BOGO !N THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-284-2025/',
  },
  {
    no: 'RESOLUTION NO. 283-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO ANGAT BUHAY RELIEF FOR EXTENDING HUMANTTARTAN ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-283-2025/',
  },
  {
    no: 'RESOLUTION NO. 282-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE MUNICIPALITY OF STA. FE FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-282-2025/',
  },
  {
    no: 'RESOLUTION NO. 281-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE MUNICIPALITY OF SANTANDER FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-281-2025/',
  },
  {
    no: 'RESOLUTION NO. 280-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE MUNICIPALITY OF PINAMUNGAJAN FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-280-2025/',
  },
  {
    no: 'RESOLUTION NO. 279-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE MUNICIPALITY OF MOALBOAL FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-279-2025/',
  },
  {
    no: 'RESOLUTION NO. 278-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE MUNICIPALIW OF MALABUYOC FOR EXTENDING RELTEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNTTUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-278-2025/',
  },
  {
    no: 'RESOLUTION NO. 277-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE MUNICIPALITY OF LILOAN FOR EXTENDING RELIEF ASSTSTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-277-2025/',
  },
  {
    no: 'RESOLUTION NO. 276-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE MUNICIPALITY OF GINATILAN FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-276-2025/',
  },
  {
    no: 'RESOLUTION NO. 275-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE MUNICIPALTTY OF DUMANJUG FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-275-2025/',
  },
  {
    no: 'RESOLUTION NO. 274-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE HONORABLE MIGUEL ANGELO O. PACHECO, MUNICIPAL COUNCILOR OF THE MUNICIPALITY OF BANTAYAN, FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE THAT STRUCK THE CITY OF BOGO ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-274-2025/',
  },
  {
    no: 'RESOLUTION NO. 273-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSTNG PROFOUND APPRECIATION AND GRATITUDE TO THE MUNTCIPALTTY OF BALAMBAN FOR EXTENDING RELIEF ASSTSTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNTTUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-273-2025/',
  },
  {
    no: 'RESOLUTION NO. 272-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE MUNICIPALITY OF BADIAN FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-272-2025/',
  },
  {
    no: 'RESOLUTION NO. 271-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE MUNICIPALITY OF ASTURIAS FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO !N THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-271-2025/',
  },
  {
    no: 'RESOLUTION NO. 270-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE MUNICIPALITY OF ALCANTARA FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-270-2025/',
  },
  {
    no: 'RESOLUTION NO. 269-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO TAGBILARAN CITY FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-269-2025/',
  },
  {
    no: 'RESOLUTION NO. 268-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO NAGA CITY, CEBU FOR EXTENDING RELTEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-268-2025/',
  },
  {
    no: 'RESOLUTION NO. 267-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO MUNTINLUPA CITY FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-267-2025/',
  },
  {
    no: 'RESOLUTION NO. 266-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO LAPULAPU GITY FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-266-2025/',
  },
  {
    no: 'RESOLUTION NO. 265-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATTON AND GRATITUDE TO LAMITAN CITY, BASILAN FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-265-2025/',
  },
  {
    no: 'RESOLUTION NO. 264-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO DANAO CITY FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-264-2025/',
  },
  {
    no: 'RESOLUTION NO. 263-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO CEBU CITY FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-263-2025/',
  },
  {
    no: 'RESOLUTION NO. 262-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO CARCAR CITY FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-262-2025/',
  },
  {
    no: 'RESOLUTION NO. 261-2025',
    year: '2025',
    title:
      'RESOLUTION TO EXPRESS PROFOUND GRATITUDE AND APPRECIATION TO THE PROVINCIAL GOVERNMENT OF CEBU, THROUGH THE HONORABLE GOVERNOR PAMELA S. BARICUATRO, FOR EXTENDING PROMPT ASSISTANCE FOR, SEARCH AND RESCUE OPERATIONS, FINANCIAL AND MEDICAL AID, AND RELIEF EFFORTS TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-261-2025/',
  },
  {
    no: 'RESOLUTION NO. 260-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE HONORABLE CAMILLE LYDIA A. VILLAR, MEMBER OF THE PHILIPPINE SENATE, FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-260-2025/',
  },
  {
    no: 'RESOLUTION NO. 259-2025',
    year: '2025',
    title:
      "RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE HONORABLE MALCOLM A. SANCHEZ' BOARD MEMBER OF THE LONE DISTRICT OF MANDAUE, FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-259-2025/',
  },
  {
    no: 'RESOLUTION NO. 258-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE HONORABLE GLENN ANTHONY O. SOCO, VICE GOVERNOR OF THE PROVINCE OF CEBU, FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-258-2025/',
  },
  {
    no: 'RESOLUTION NO. 257-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE HONORABLE SUN J. SHIMURA, MEMBER OF THE PHILIPPINE CONGRESS-CEBU 4TH DISTRICT, FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE THAT STRUCK THE CITY ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-257-2025/',
  },
  {
    no: 'RESOLUTION NO. 256-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE HONORABLE MIGUEL ANGELO O. PACHECO, MUNICIPAL COUNCILOR OF THE MUNICIPALITY OF BANTAYAN, FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE THAT STRUCK THE CITY OF BOGO ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-256-2025/',
  },
  {
    no: 'RESOLUTION NO. 255-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE HONORABLE RHEA MAE A. GULLAS, MEMBER OF THE PHILIPPTNE CONGRESS, FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE THAT STRUCK THE CITY OF BOGO ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-255-2025/',
  },
  {
    no: 'RESOLUTION NO. 253-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO THE HONORABLE PAOLO A. BENIGNO AQUINO IV, MEMBER OF THE PHILIPPINE SENATE, FOR EXTENDING RELIEF ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNTTUDE EARTHQUAKE THAT STRUCK THE CITY OF BOGO ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-253-2025/',
  },
  {
    no: 'RESOLUTION NO. 252-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING HEARTFELT APPRECIATION TO THE ESCALANTE LATTER-DAY SAINTS MEMBERS FOR THEIR SUPPORT TO THE CITY OF BOGO FOLLOWING THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-252-2025/',
  },
  {
    no: 'RESOLUTION NO. 251-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING HEARTFELT APPRECIATION AND GRATITUDE TO THE UNIVERSITY OF SAN JOSE RECOLETOS (USJ-R) AND ITS AFFILIATE HUMANITARIAN VOLUNTEER ORGANIZATIONS FOR THEIR GENEROUS SUPPORT AND ASSISTANCE TO THE PEOPLE OF THE CITY OF BOGO FOLLOWING THE 6.9 MAGNITUDE EARTHQUAKE THAT STRUCK ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-251-2025/',
  },
  {
    no: 'RESOLUTION NO. 250-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING PROFOUND APPRECIATION AND GRATITUDE TO ST. ANGELUS OF SICILY ACADEMY, LILOAN, CEBU FOR EXTENDING HUMANITARIAN ASSISTANCE TO THE CITY OF BOGO IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-250-2025/',
  },
  {
    no: 'RESOLUTION NO. 249-2025',
    year: '2025',
    title:
      'RESOLUTION ADOPTING THE THREE (3)-YEAR PLAN OF THE DEPARTMENT OF EDUCATION.CITY OF BOGO DIVISION FOR THE IMPLEMENTATION OF PROGRAMS, PROJECTS, AND ACTIVITIES COVERING THE YEARS 2026-2028',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-249-2025/',
  },
  {
    no: 'RESOLUTION NO. 248-2025',
    year: '2025',
    title:
      'RESOLUTION URGING ALL BARANGAYS TO INTEGRATE EXISTING CLOSED-CIRCUIT TELEVISION (CCTV) SYSTEMS WITH THAT OF THE CITY OF BOGO SMART CITY SYSTEM TO FACILTTATE A UNIFIED APPROACH TO SURVEILLANCE AT THE COMMAND CENTER AND TIMELY EMERGENCY RESPONSE FOR PUBLIC SAFETY',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-248-2025/',
  },
  {
    no: 'RESOLUTION NO. 247-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH DOH.CENTRAL VISAYAS CENTER FOR HEALTH DEVELOPMENT (CVCHD) COVERING THE GRANT OF HEALTH EMERGENCY ALLOWANCE COVERING THE SERVICES OF QUALIFIED HEALTH CARE WORKERS AND NON.HEALTH CARE WORKERS RENDERED IN THE YEARS 2021.2023, AND THE TRANSFER OF FUNDS FOR THE PURPOSE IN FAVOR OF THE CITY OF BOGO, AND TO RECALL RESOLUTION NO. 216-2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-247-2025/',
  },
  {
    no: 'RESOLUTION NO. 246-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH MARILYN C. TERADO RE.HIRING HER TECHNICAL.VOCATIONAL AS TRAINER FOR GARMENTS SECTOR UNDER THE BOGO LITES CENTER EFFECTIVE OCTOBER 1, 2O25 TO DECEMBER 31, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-246-2025/',
  },
  {
    no: 'RESOLUTION NO. 245-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH ENGR. RE O. MONTESCLAROS RE.HIRING HIM AS SYSTEM PROGRAMMER EFFECTIVE OCTOBER 1, 2025 TO DECEMBER 31,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-245-2025/',
  },
  {
    no: 'RESOLUTION NO. 244-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH AILEEN S. MASONG RE.HIRING HER AS TECHNICAL.VOCATIONAL TRAINER FOR HILOT WELLNESS MASSAGE UNDER THE BOGO LITES CENTER EFFECTIVE OCTOBER 1, 2025 TO DECEMBER 31 ,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-244-2025/',
  },
  {
    no: 'RESOLUTION NO. 243-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH JANICE C. ILLUT RE.HIRING HER AS TECHNICAL.VOCATIONAL TRAINER FOR TOURISM SECTOR THE UNDER BOGO LITES CENTER EFFECTIVE OCTOBER 1, 2025 TO DECEMBER 31 ,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-243-2025/',
  },
  {
    no: 'RESOLUTION NO. 242-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH JOYMAR G. DIGNOS RE-HIRING HIM AS TECHNICAL.VOCATIONAL TRAINER FOR BEAUTY CARE SERVICES NC II, HAIRDRESSING NC II, AND DRESSMAKING NC I! UNDER BOGO LITES CENTER EFFECTIVE OCTOBER 1, 2025 TO DECEMBER 31,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-242-2025/',
  },
  {
    no: 'RESOLUTION NO. 241-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH ISRAEL C. CAYABYAB RE-HIRING HIM AS TECHNICAL.VOCATIONAL TRAINER FOR ELECTRICAL INSTALLATION AND MAINTENANCE, REFRIGERATION, AIR CONDITIONING, AND OTHER RELATED TRAININGS UNDER THE BOGO LITES CENTER EFFECTIVE OCTOBER 1, 2O25-DECEMBER 31,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-241-2025/',
  },
  {
    no: 'RESOLUTION NO. 240-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH CHERYL C. CARDONA RE.HIRING HER AS TECHNICAL.VOCATIONAL TRAINER IN THE METALS AND ENGINEERING SECTOR UNDER THE BOGO LITES CENTER EFFECTIVE OCTOBER 1,2025 TO DECEMBER 31,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-240-2025/',
  },
  {
    no: 'RESOLUTION NO. 239-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH DR. JUDITO G. CABALLERO RE-HIRING HIM AS CLINICAL PATHOLOGIST OF THE CITY OF BOGO EFFECTIVE OCTOBER 1, 2025 TO DECEMBER 31,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-239-2025/',
  },
  {
    no: 'RESOLUTION NO. 238-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE FIRST SUPPLEMENTAL BUDGET OF BARANGAY POLAMBATO, CITY OF BOGO FOR FISCAL YEAR 2025 IN THE AMOUNT OF TWO HUNDRED FORTY.SEVEN THOUSAND FOUR HUNDRED THTRTY-E|GHT AND 51/100 PESOS (PHP 247,438.51)',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-238-2025/',
  },
  {
    no: 'RESOLUTION NO. 237-2025',
    year: '2025',
    title:
      'RESOLUTION ADOPTING THE LOCAL FARM.TO.MARKET ROAD NETWORK PLAN OF THE CITY OF BOGO FOR THE YEARS 2023-2028',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-237-2025/',
  },
  {
    no: 'RESOLUTION NO. 236-2025',
    year: '2025',
    title:
      "RESOLUTION AUTHORIZING THE HONORABLE CITY MAYOR OF BOGO, HONORABLE MARIA CIELO A. MARTINEZ, TO ENTER INTO MEMORANDA OF AGREEMENT WITH THE TWENTY-N|NE (29) BARANGAYS OF THE CITY OF BOGO COVERING THE GRANT OF FINANCIAL ASSISTANCE IN THE AFTERMATH OF THE SEPTEMBER 30, 2025 EARTHQUAKE AS PART OF THE CITY'S ONGOTNG DISASTER RESPONSE AND RECOVERY EFFORTS",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-236-2025/',
  },
  {
    no: 'RESOLUTION NO. 235-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE HONORABLE MAYOR MARIA CIELO A. MARTINEZ, CHIEF EXECUTIVE OF THE CITY OF BOGO, TO RECEIVE ON BEHALF OF THE CITY GOVERNMENT THE DONATION OF TWENTY MILLION PESOS (p20,000,000.00) FROM THE OFFICE OF THE PRESIDENT AND TO SIGN THE DEED OF DONATION AND OTHER DOCUMENTS RELATIVE THERETO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-235-2025/',
  },
  {
    no: 'RESOLUTION NO. 234-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING HIS EXCELLENCY PRESIDENT FERDINAND "BONGBONG" R. MARCOS, JR., TO PROVIDE URGENT AND COMPREHENSIVE FINANCIAL AND TECHNICAL ASSISTANCE TO THE CITY OF BOGO AND lT\'S AFFECTED CONSTITUENTS IN THE AFTERMATH OF THE 6.9 MAGNITUDE EARTHQUAKE ON SEPTEMBER 30, 2025 AND FOR OTHER MATTERS RELATED THERETO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-234-2025/',
  },
  {
    no: 'RESOLUTION NO. 233-2025',
    year: '2025',
    title:
      'RESOLUTION TO DECLARE A STATE OF CALAMITY IN LIGHT OF THE MAGNITUDE 6.9 EARTHQUAKE THAT WREAKED HAVOC IN THE CITY OF BOGO ON SEPTEMBER 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-233-2025/',
  },
  {
    no: 'RESOLUTION NO. 232-2025',
    year: '2025',
    title:
      'RESOLUTION TO GRANT ONE-TIME ALLOWANCE TO THE PERSONNEL OF THE DEPARTMENT OF EDUCATION AND IDENTIFIED NATIONAL GOVERNMENT AGENCIES DETAILED IN THE CITY OF BOGO AT ONE THOUSAND PESOS (PHP 1,000.00) EACH FOR THE YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-232-2025/',
  },
  {
    no: 'RESOLUTION NO. 231-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH LABCORE, INC. ENGAGING THE SERVICES OF HI.PRECISION DIAGNOSTICS AS SERVICE PROVTDER FOR DIAGNOSTIG SERVICES NOT OTHERWISE AVAILABLE !N THE CITY HEALTH OFFICE OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-231-2025/',
  },
  {
    no: 'RESOLUTION NO. 230-2025',
    year: '2025',
    title:
      "RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH DAVAO CENTER FOR HEALTH DEVELOPMENT JOINT RESEARCH ETHICS COMMITTEE (DCHDJREC) FOR THE CONDUCT OF A RESEARCH STUDY ENTITLED \"BOGO CITY FIELD STUDY.SKIN DISEASE SURVEY'' TO BE IMPLEMENTED IN THE CITY OF BOGO",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-230-2025/',
  },
  {
    no: 'RESOLUTION NO. 229-2025',
    year: '2025',
    title:
      'RESOLUTION APPROVING THE PRELIMINARY SITE DEVELOPMENT PLAN OF MIRANI HOMES-BOGO (VILLA CASITA PHASE I!) BY CEBU LANDMASTERS INC. SITUATED IN BARANGAY LAPAZ, CITY OF BOGO WITH AN AREA OF 46,121 SQUARE METERS CONSISTING OF 562 SALEABLE HOUSE.AND.LOT UNITS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-229-2025/',
  },
  {
    no: 'RESOLUTION NO. 228-2025',
    year: '2025',
    title:
      "RESOLUTION TO RE-ACCREDIT BOGO CITY SENIOR CITIZENS WORKER'S ASSOCIATION (BCSCWA) AND THREE OTHERS IDENTIFIED HEREIN, AS AN ACCREDITED PEOPLE'S ORGANIZATTON !N THE CITY OF BOGO FOR LEGISLATIVE TERM 2025-2028",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-228-2025/',
  },
  {
    no: 'RESOLUTION NO. 227-2025',
    year: '2025',
    title:
      "RESOLUTION TO RECOGNIZE KAHUGPUNGANG PANGINABUHIANG MAG-UUMA SA LAPAZ (KPML} AS AN ACCREDITED PEOPLE'S ORGANIZATION IN THE CITY OF BOGO FOR LEGISLATIVE TERM 2025-2028",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-227-2025/',
  },
  {
    no: 'RESOLUTION NO. 226-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO DEED OF DONATION BY AND BETWEEN THE CITY OF AND BOGO WATER DISTRICT COVERING THE CONVEYANCE OF THE CITY-MAINTAINED WATER PUMPING STATIONS IN BARANGAYS BANBAN, DAKIT, AND GAIRAN IN FAVOR OF THE LATTER',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-226-2025/',
  },
  {
    no: 'RESOLUTION NO. 225-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH RDY CONSTRUCTOR COVERING THE CONCRETING OF ROAD NETWORK WITHIN THE 2O.HECTARE LOT IN MAIHAO, COGON FOR MIXED.USE DEVELOPMENT-PHASE II AT A CONTRACT PRIGE OF THIRTY.FOUR MILLION SEVEN HUNDRED EIGHT THOUSAND ONE HUNDRED SIXTY-THREE PESOS AND 59/100 (Php 34,708,163.59) SOURCED FROM THE 20% ECONOMIC DEVELOPMENT FUND OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-225-2025/',
  },
  {
    no: 'RESOLUTION NO. 224-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH VH & V CONSTRUCTION SERVICES FOR THE CONSTRUCTTON OF WAREHOUSE (PHASE l) AT THE CITY HALL COMPLEX AT PROJECT COST OF TWO MILLION NINE HUNDRED TWENTY.FOUR THOUSAND TWO HUNDRED SIXTY.FOUR AND 64/1OO PESOS (PHP 2,924,264.64) SOURCED FROM THE FINANCIAL ASSISTANCE FROM THE PROVINCE OF CEBU TO THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-224-2025/',
  },
  {
    no: 'RESOLUTION NO. 223-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH VH & V CONSTRUCTION SERVICES FOR THE CoNSTRUCTION OF COMFORT ROOM (PHASE l) AT THE CITY HALL COMPLEX AT PROJECT COST OF ONE MILLION SEVENTY.TWO THOUSAND EIGHT HUNDRED NINETY-SIX AND 69/100 PESOS (PHP 1,072,896.69) SOURGED FROM THE FINANCIAL ASSISTANCE FROM THE PROVINCE OF CEBU TO THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-223-2025/',
  },
  {
    no: 'RESOLUTION NO. 222-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH RDY CONSTRUCTOR FOR THE ROAD REBLOCKING OF INTERMITTENT SECTIONS ALONG THE STREETS OF R. FERNAN, SAN VICENTE, AND DELA VINA IN BARANGAY SAN VICENTE, AND PANDAN ROAD IN BARANGAY PANDAN AT A PROJECT COST OF TWO MILLION NINE HUNDRED NINETY.NINE THOUSAND TWO HUNDRED FIFTY-FOUR AND 22/100 PESOS (PHP 2,999,254.22) SOURCED FROM THE FINANCIAL ASSISTANCE FROM THE PROVINCE OF CEBU TO THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-222-2025/',
  },
  {
    no: 'RESOLUTION NO. 221-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH RYQ CIVIL ENGINEERING CONSTRUCTION FOR THE CONSTRUCTION OF RIPRAP IN BARANGAYS BUNGTOD-PHASE III, NAILON, LIBERTAD, AND BINABAG AT A TOTAL COST OF THREE MILLION NINE HUNDRED NTNETY-EIGHT THOUSAND EIGHT HUNDRED SEVEN AND 43/100 PESOS (PHP 3,998,807.43) SOURCED FROM LDDRM FUND OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-221-2025/',
  },
  {
    no: 'RESOLUTION NO. 220-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH BOGO FULLNESS CONSTRUCTION AND SUPPLY !NC. FOR THE CONSTRUCTION/IMPROVEMENT OF DRAINAGE SYSTEM OF F|VE (5) BARANGAYS AT A TOTAL PROJECT COST OF NINE MILLION TWO HUNDRED THIRTY.NINE THOUSAND TWO HUNDRED NINETY.FIVE AND 19/100 PESOS (PHP 9,239,295.19) SOURCED FROM LDRRM FUND OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-220-2025/',
  },
  {
    no: 'RESOLUTION NO. 219-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH BOGO FULLNESS CONSTRUCTION AND SUPPLY INC. FOR THE CONSTRUCTION OF A MULTI.PURPOSE BUILDING (PHASE II) IN BARANGAY GUADALUPE AT A PROJECT COST OF SIX MILLION SEVEN HUNDRED SEVENTY.ONE THOUSAND THREE HUNDRED PESOS (PHP 6,771,300.00) SOURCED FROM THE ECONOMIC DEVELOPMENT FUND OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-219-2025/',
  },
  {
    no: 'RESOLUTION NO. 218-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH RYQ CIVIL ENGINEERING CONSTRUCTION COVERING THE CONSTRUCTION OF MULTI-PURPOSE BUILDTNG IN NHA, BARANGAY BANBAN, CITY OF BOGO AT A CONTRACT PRICE OF FOUR MILLION SEVEN HUNDRED SEVENTY.SEVEN THOUSAND ETGHT HUNDRED THIRTY-SIX PESOS AND 19/100 (PHP 4,777,836.191 SOURCED FROM THE FINANCIAL ASSISTANCE FROM THE PROVINCE OF CEBU',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-218-2025/',
  },
  {
    no: 'RESOLUTION NO. 217-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST FOR FINANCIAL ASSISTANCE FROM THE PROVINCE OF CEBU, THROUGH HONORABLE GOVERNOR PAMELA S. BARICUATRO, IN THE AMOUNT OF FTFTEEN MILLION PESOS (PHP 15,000,000.00) FOR THE CONSTRUCTION OF MULTI-PURPOSE BUILDING IN BARANGAY COGON, CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-217-2025/',
  },
  {
    no: 'RESOLUTION NO. 216-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH DOH-CENTRAL VISAYAS CENTER FOR HEALTH DEVELOPMENT (CVCHD) COVERING THE GRANT OF HEALTH EMERGENCY ALLOWANCE COVERING THE SERVICES OF QUALIFIED HEALTH CARE WORKERS AND NON-HEALTH CARE WORKERS RENDERED IN THE YEARS 2021-2023 AND THE TRANSFER OF FUNDS FOR THE PURPOSE IN FAVOR OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-216-2025/',
  },
  {
    no: 'RESOLUTION NO. 215-2025',
    year: '2025',
    title:
      "RESOLUTION TO DESTGNATE THREE (3) MEMBERS OF THE 8TH SANGGUNIANG PANLUNGSOD TO REPRESENT IN THE RECONSTITUTED REGULATORY REFORM TEAM OF THE CITY OF BOGO PURSUANT TO MAYOR'S EXECUTIVE ORDER NO. 51 SERIES OF 2025 AND TO REPEAL RESOLUTION NO. 200-2022",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-215-2025/',
  },
  {
    no: 'RESOLUTION NO. 214-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE PROVINCIAL GOVERNOR OF CEBU, HONORABLE PAMELA S. BARICUATRO, TO PROVIDE FINANCIAL ASSISTANCE FOR THE CONSTRUCTION OF POSTHARVEST CORN PROCESSING FACILTTY IN THE CITY OF BOGO WITH AN ESTIMATED COST OF SEVEN MILLION TWO HUNDRED FIFTY THOUSAND PESOS (PHP 7,250,000.00)',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-214-2025/',
  },
  {
    no: 'RESOLUTION NO. 213-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE PROVINCIAL GOVERNOR OF CEBU, HONORABLE PAMELA S. BARICUATRO, TO PROVIDE FINANCIAL ASSISTANCE TO THE CITY OF BOGO IN THE AMOUNT OF TWELVE MILLION PESOS (PHP 12,000,000.00) FOR THE PURCHASE OF TWO (2) UNITS 70-HP CORN COMBINE HARVESTER WITH CORN HEADER AND ITS IMPLEMENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-213-2025/',
  },
  {
    no: 'RESOLUTION NO. 212-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE PROVINCIAL GOVERNOR OF CEBU, HONORABLE PAMELA S. BARICUATRO, TO PROVIDE FINANCIAL ASSTSTANCE IN THE AMOUNT OF TWELVE MILLION PESOS (PHP 12,000,000.00) FOR THE ACQUISITION OF TWO (2) UNITS 75-HP 4WD FARM TRACTOR WITH PACKAGE IMPLEMENTS INCLUDING MULTI-SPEED ROTARY TILLER AND CORN SEEDER WITH FERTILIZER APPLICATOR FOR THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-212-2025/',
  },
  {
    no: 'RESOLUTION NO. 211-2025',
    year: '2025',
    title: 'RESOLUTION ADOPTING THE VISION AND MISSION OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-211-2025/',
  },
  {
    no: 'RESOLUTION NO. 210-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH THE DEPARTMENT OF TRADE AND INDUSTRY FORGING PARTNERSHIP !N THE CONTINUED OPERATIONS OF NEGOSYO CENTER (NC) IN THE CITY OF BOGO UNDER UPDATED TERMS AND PROVISIONS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-210-2025/',
  },
  {
    no: 'RESOLUTION NO. 209-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF INCENTIVES TO PERSONNEL OF THE CITY OF BOGO ENFORCEMENT DIVISION (COBED) REPRESENTING THEIR APPLICABLE SHARE FROM COLLECTIONS COVERING THE MONTHS OF APRIL-JUNE 2025 PURSUANT TO ORDINANCE NO. 017-2023',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-209-2025/',
  },
  {
    no: 'RESOLUTION NO. 208-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF TNCENTIVES TO PERSONNEL OF THE CITY ENVTRONMENT AND NATURAL RESOURCES OFFICE (CENRO) REPRESENTING THEIR APPLICABLE SHARE FROM COLLECTIONS COVERING THE MONTHS OF APRIL-JUNE 2025 PURSUANT TO ORDINANCE NO. 017-2023',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-208-2025/',
  },
  {
    no: 'RESOLUTION NO. 207-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE CITY MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT.ADDENDUM WITH THE DEPARTMENT OF SOCIAL WELFARE AND DEVELOPMENT COVERING THE TERM OF AGREEMENT UNDER SECTION VI EFFECTIVITY OF THE IMPLEMENTATION OF ASSISTANCE TO INDIVIDUALS IN CRISIS SITUATIONS (A!CS) PROGRAM',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-207-2025/',
  },
  {
    no: 'RESOLUTION NO. 206-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH LAND BANK OF THE PHILIPPINES COVERING THE SALARY LOAN FACILITY FOR OFFICIALS AND EMPLOYEES OF THE CITY OF BOGO AND TO DESIGNATE THE LOCAL CHIEF EXECUTIVE AND THE CITY TREASURER AS SIGNATORIES THERETO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-206-2025/',
  },
  {
    no: 'RESOLUTION NO. 205-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH LAND BANK OF THE PHILIPPINES COVERING THE SALARY LOAN FACILITY FOR OFFICIALS AND EMPLOYEES OF THE CITY OF BOGO AND TO DESIGNATE THE LOCAL CHIEF EXECUTIVE AND THE CITY TREASURER AS SIGNATORIES THERETO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-205-2025/',
  },
  {
    no: 'RESOLUTION NO. 204-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORTZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH LANDBANK OF THE PHILIPPINES COVERING THE DEPOSIT PICK-UP AND CASH DELIVERY SERVICES TO THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-204-2025/',
  },
  {
    no: 'RESOLUTION NO. 203-2025',
    year: '2025',
    title:
      "RESOLUTION CONGRATULATING THE HON. VICE MAYOR, ATTY. CARLO JOSE A. MARTINEZ, FOR BEING ELECTED AS ONE OF THE BOARD OF DIRECTORS OF THE VICE MAYORS' LEAGUE OF THE PHILIPPINES CEBU CHAPTER",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-203-2025/',
  },
  {
    no: 'RESOLUTION NO. 202-2025',
    year: '2025',
    title:
      'RESOLUTION CONGRATULATING THE HONORABLE ERWIN P. ROSAL FOR BEING ELECTED AS ONE OF THE BOARD OF DIRECTORS OF THE PHILIPPINE COUNCILORS LEAGUE.CEBU PROVINCIAL FEDERATION FOR THE TERM 2025.2028',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-202-2025/',
  },
  {
    no: 'RESOLUTION NO. 201-2025',
    year: '2025',
    title:
      'RESOLUTION TO COMMEND CBSAA ROBOTICS TEAM, THE CITY OF BOGO ELEMENTARY AND SENIOR HIGH SCHOOL ROBOTICS TEAM, AND THE COACHES FOR BAGGING AWARDS IN THE ROBOTICS SUMMER CUP COMPETITION HELD ON MAY 24-25,2025 AT THE CEBU TECHNOLOGICAL UNIVERSITY.DANAO CITY, AND TO GRANT THEM MONETARY INCENTIVES PURSUANT TO ORDINANCE NO. 016.2020, AS AMENDED BY ORDINANCE NO. 006-2022',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-201-2025/',
  },
  {
    no: 'RESOLUTION NO. 200-2025',
    year: '2025',
    title:
      'RESOLUTION TO COMMEND THE CBSAA ELEMENTARY AND SENIOR HIGH SCHOOL ROBOTICS TEAMS AND THEIR COACHES FOR BAGGING AWARDS IN THE ROBOQUEST 2024 HELD ON DECEMBER 7-8,2024 AT THE CEBU INSTITUTE OF TECHNOLOGY.UNIVERSITY GYMNASIUM, CEBU CITY AND TO GRANT THEM MONETARY INCENTTVES PURSUANT TO ORDINANCE NO. 016.2020, AS AMENDED BY ORDINANCE NO. 006.2022',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-200-2025/',
  },
  {
    no: 'RESOLUTION NO. 199-2025',
    year: '2025',
    title:
      'RESOLUTION TO COMMEND THE CITY OF BOGO SENIOR HIGH SCHOOL ROBOTICS AND INTELLIGENT MACHINES (RIM) TEAM AND THE COACH FOR BAGGING FIRST PLACE DURING THE NATIONAL SCIENCE AND TECHNOLOGY FAIR 2O24.ROBOTICS AND INTELLIGENT MACHINES TEAM CATEGORY HELD ON APRIL 1-5,2024 AT THE SEQUOIA HOTEL, PARANAQUE CITY, METRO MANILA, AND TO GRANT THEM MONETARY INCENTIVES PURSUANT TO ORDINANCE NO. 016. 2020, AS AMENDED BY ORDINANCE NO. 006-2022',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-199-2025/',
  },
  {
    no: 'RESOLUTION NO. 198-2025',
    year: '2025',
    title:
      "RESOLUTION TO RE-ACCREDIT BOGO FARMERS ASSOCIATION (BOFASA) AND TWO OTHERS TDENTIFIED HEREIN AND TO RECOGNIZE THE MAKUGTHON KATAWHAN SA DITA ASSOCIATION (MAKDA) AS AN ACCREDITED PEOPLES'S OGANIZATION IN THE CITY OF BOGO FOR LEGISLATIVE TERM 2025-2028",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-198-2025/',
  },
  {
    no: 'RESOLUTION NO. 197-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZETHE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF INCENTIVES TO BTMO PERSONNEL REPRESENTING THEIR FIFTY PERCENT (50%) SHARE OF FINES AND PENALTIES COLLECTED COVERING THE MONTHS OF APRIL-JUNE 2025 PURSUANT TO ORDINANCE NO. 017.2023',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-197-2025/',
  },
  {
    no: 'RESOLUTION NO. 196-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE FIRST SUPPLEMENTAL BUDGET OF BARANGAY COGON, CITY OF BOGO FOR FISCAL YEAR 2025 IN THE AMOUNT OF THREE HUNDRED THIRTY-FIVE THOUSAND EIGHT HUNDRED FIFTY-FIVE AND 81/100 PESOS (PHP 335,855.81)',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-196-2025/',
  },
  {
    no: 'RESOLUTION NO. 195-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF THE SANGGUNIANG KABATAAN OF BARANGAY LOURDES, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-195-2025/',
  },
  {
    no: 'RESOLUTION NO. 194-2025',
    year: '2025',
    title:
      "RESOLUTION TO AMEND SECTION 12 OF RESOLUTION NO. 152.2025 ENTITLED ''RESOLUTION ADOPTING THE INTERNAL RULES OF ROCEDURE FOR THE 8TH SAGGUNIANG PANLUNGSOD OF THE CITY OF BOGO FOR LEGISLATIVE TERM 202*2028''",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-194-2025/',
  },
  {
    no: 'RESOLUTION NO. 193-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE BARANGAY ORDINANCE NO. OO1 SERIES OF 2025 OF BARANGAY ODLOT, CITY OF BOGO, ENTITLED: "AN ORDINANCE MANDATING PRE-EMPTIVE EVACUATION IN BARANGAY ODLOT DURING TYPHOONS.AND OTHER SEVERE WEATHER DISTURBANCE\'',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-193-2025/',
  },
  {
    no: 'RESOLUTION NO. 192-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE PROVINCE OF CEBU, THROUGH THE OFFICE OF THE PROVINCIAL GOVERNOR, HONORABLE PAMELA S. BARICUATRO, FOR FINANCIAL ASSISTANCE IN THE AMOUNT OF THIRTY THOUSAND PESOS (PHP 30,000.00) FOR THE SOCIO-CULTURAL PROGRAM OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-192-2025/',
  },
  {
    no: 'RESOLUTION NO. 191-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECFULLY REQUEST FOR FINANCIAL ASSISTANCE FROM THE HONORABLE GOVERNOR PAMELA S. BARICUATRO THROUGH BOARD MEMBER CELESTINO A. MARTINEZ IlI IN THE AMOUNT OF TEN MILLION EIGHT HUNDRED TWO THOUSAND FOUR HUNDRED TWENTY.FIVE PESOS (PHP 10,802,425.00) FOR ROAD OPENING FROM SITIO KANSAGURAN TO SITIO KAMPITLOK, BARANGAY BINABAG, CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-191-2025/',
  },
  {
    no: 'RESOLUTION NO. 190-2025',
    year: '2025',
    title:
      'RESOLUTION ADOPTING THE LEGISLATIVE AGENDA OF THE 8TH SANGGUNIANG PANLUNGSOD OF THE CITY OF BOGO FOR LEGISLATIVE TERM 2025-2028',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-190-2025/',
  },
  {
    no: 'RESOLUTION NO. 189-2025',
    year: '2025',
    title:
      "RESOLUTION GRANTING MONTHLY ALLOWANCE TO ONE (1) PUBLIC ATTORNEY I DETAILED AT THE PUBLIC ATTORNEY'S OFFICE IN THE CITY OF BOGO EFFECTIVE JULY-DECEMBER 2025",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-189-2025/',
  },
  {
    no: 'RESOLUTION NO. 188-2025',
    year: '2025',
    title:
      'RESOLUTION TO GRANT MONETARY INCENTIVES TO MEDAL FINISHERS, AND THEIR COACHES PARTICIPATING IN THE CENTRAL VISAYAS REGIONAL ATHLETIC ASSOCIAION (CVRAA) GAMES HELD ON MARCH 11-26,2025 PURSUANT TO ORDINANCE NO. 004.2017, AS AMENDED BY ORDINANCE NO. 005.2019 OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-188-2025/',
  },
  {
    no: 'RESOLUTION NO. 187-2025',
    year: '2025',
    title:
      'RESOLUTION TO COMMEND THE MEDAL FINISHERS AND THEIR COACH REPRESENTING THE DELEGATES OF THE CITY OF BOGO TO THE PALARONG PAMBANSA HELD ON JULY 6-17,2024 IN CEBU CITY AND TO GRANT THEM MONETARY INCENTIVES PURSUANT TO ORDINANCE NO. 004.2017, AS AMENDED BY ORDINANCE NO. 005-2019',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-187-2025/',
  },
  {
    no: 'RESOLUTION NO. 186-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE AGREEMENT BY AND BETWEEN THE CITY OF BOGO AND THE DEVELOPMENT BANK OF THE PHILIPPINES (DBP) DATA CENTER INCORPORATED (DCl) COVERING THE SUBSCRIPTION OF A PHTLHEALTH-CERTIFIED ELECTRONIC MEDICAL RECORD SYSTEM APPLICATION SOFTWARE FOR KONSULTA PACKAGE AT A CONTRACT PRICE OF EIGHT HUNDRED FORTY THOUSAND PESOS (PHP 840,000.00) EFFEGTIVE FOR THREE (3) YEARS SOURCED FROM THE TRUST FUND',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-186-2025/',
  },
  {
    no: 'RESOLUTION NO. 185-2025',
    year: '2025',
    title:
      'RESOLUTION ENCOURAGING ALL TOURISM ESTABLISHMENTS OPERATING IN THE CITY OF BOGO TO SECURE ACCREDITATION FROM THE DEPARTMENT OF TOURISM PURSUANT TO RA 9593',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-185-2025/',
  },
  {
    no: 'RESOLUTION NO. 184-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH GOVERNMENT SERVICE INSURANCE SYSTEM COVERING THE ESTABLISHMENT OF A TEMPORARY GSIS SERVICE DESK AT THE BOGO ONE STOP SHOP CENTER IN THE NEW PUBLIC MARKET, GAIRAN, CITY OF BOGO DURING EVENTS OF DISASTER FOR THE PURPOSE OF ITS BUSINESS CONTINUITY OPERATIONS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-184-2025/',
  },
  {
    no: 'RESOLUTION NO. 183-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING DEEPEST CONDOLENCES TO THE BEREAVED FAMILY OF THE LATE BARANGAY CAPTAIN RIZALINA "NELLY" BRIGNAS GUEVARRA OF BARANGAY STO. ROSARIO, GITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-183-2025/',
  },
  {
    no: 'RESOLUTION NO. 182-2025',
    year: '2025',
    title:
      'RESOLUTION ENCOURAGING THE BARANGAYS AND FIESTA EXECUTIVE COMMITTEES TO OBSERVE THE PROPER SEQUENCE AND PROTOCOL IN THE TURNOVER OF ROYALTY AND OTHER REGALIA IN THE CEREMONIAL RITE DURING BARANGAY FIESTAS AND SIMILAR SOCIO. CULTURAL EVENTS IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-182-2025/',
  },
  {
    no: 'RESOLUTION NO. 181-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING HEARTFELT THANKS AND APPRECIATION TO MONSUGNOR ISIDRO M. ULLAMOT, HONORARY PRELATE (H.P.) FOR FOSTERING MEANINGFUL COOPERATION BETWEEN THE CHURCH AND THE CITY GOVERNMENT OF BOGO DURING HIS TENURE AS A RESIDENT PRIEST OF THE ARCHDIOCESAN SHRINE OF ST. VINCENT FERRER',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-181-2025/',
  },
  {
    no: 'RESOLUTION NO. 180-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING HEARTFELT THANKS AND APPRECIATION TO REVEREND FATHER ORLANDO D. RUIZ VI FOR FOSTERING MEANTNGFUL COOPERATION BETWEEN THE CHURCH AND THE CITY GOVERNMENT OF BOGO DURING HIS TENURE AS A MEMBER OF THE TEAM OF PASTORS OF THE ARCHDIOCESAN SHRINE OF ST. VINCENT FERRER',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-180-2025/',
  },
  {
    no: 'RESOLUTION NO. 179-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING HEARTFELT THANKS AND APPRECTATION TO REVEREND FATHER VALENTINO L. GEMELO FOR FOSTERING MEANINGFUL COOPERATION BETWEEN THE CHURCH AND THE CITY GOVERNMENT OF BOGO DURING HIS TENURE AS A MEMBER OF THE TEAM OF PASTORS OF THE ARCHDIOCESAN SHRINE OF ST. VINCENT FERRER',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-179-2025/',
  },
  {
    no: 'RESOLUTION NO. 178-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING HEARTFELT THANKS AND APPRECIATION TO REVEREND FATHER LYLE O. CONO FOR FOSTERING MEANINGFUL COOPERATION BETWEEN THE CHURCH AND THE CITY GOVERNMENT OF BOGO DURING HIS TENURE AS A MEMBER OF THE TEAM OF PASTORS OF THE ARCHDIOCESAN SHRINE OF ST. VINCENT FERRER',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-178-2025/',
  },
  {
    no: 'RESOLUTION NO. 177-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING HEARTFELT THANKS AND APPRECIATION TO REVEREND FATHER SOCRATES D. SALDUA FOR ENGAGING THE CHURCH IN A HEALTHY COOPERATION WITH THE CITY GOVERNMENT OF BOGO UNDER HIS STEWARDSHIP AS MODERATOR OF THE TEAM OF PASTORS OF THE ARCHDIOCESAN SHRINE OF ST. VINCENT FERRER',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-177-2025/',
  },
  {
    no: 'RESOLUTION NO. 176-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE DEPARTMENT OF PUBLIC WORKS AND HIGHWAYS, THROUGH THE OFFICE OF THE CEBU 4TH DISTRICT REPRESENTATIVE, HONORABLE SUN SHIMURA, TO PAINT CROSSWALKS THAT LEAD TO SCHOOLS AND REPAINT THE EXISTING PEDESTRIAN LANES IN THE STREETS OF THE CITY OF BOGO FOR THE PROTECTION OF SGHOOL CHILDREN AND ALL ROAD USERS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-176-2025/',
  },
  {
    no: 'RESOLUTION NO. 175-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY RECOMMEND TO THE HONORABLE MAYOR THE USE OF LINK.BIZPORTAL ELECTRONIC PAYMENT SYSTEM BY THE CONCERNED DEPARTMENTS FOR MARKET STALL RENTALS AND ALL RELATED CASHIERING TRANSACTIONS IN THE CITY GOVERNMENT OF BOGO PURSUANT TO RESOLUTION NO.214-2024',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-175-2025/',
  },
  {
    no: 'RESOLUTION NO. 174-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH MARILYN C. TERADO RE.HIRING HER AS TECHNICAL.VOCATIONAL TRAINER FOR GARMENTS SECTOR UNDER THE BOGO LITES CENTER EFFECTIVE JULY 1, 2025-SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-174-2025/',
  },
  {
    no: 'RESOLUTION NO. 173-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH ENGR. RE O. MONTESCLAROS RE. HIRING HIM AS SYSTEM PROGRAMMER EFFECTIVE JULY 1,2025- SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-173-2025/',
  },
  {
    no: 'RESOLUTION NO. 172-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH AILEEN S. MASONG RE-HIRING HER AS TECHNICAL.VOCATIONAL TRAINER FOR HILOT WELLNESS MASSAGE UNDER THE BOGO LITES CENTER EFFECTIVE JULY 1, 2025-SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-172-2025/',
  },
  {
    no: 'RESOLUTION NO. 171-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH JANICE C. ILLUT RE.HIRING HER AS TECHNICAL.VOCATIONAL TRAINER FOR TOURISM SECTOR THE UNDER BOGO LITES CENTER EFFECTIVE JULY 1, 2025-SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-171-2025/',
  },
  {
    no: 'RESOLUTION NO. 170-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH JOYMAR G. DIGNOS RE.HIRING HIM AS TECHNTCAL-VOCATIONAL TRAINER FOR BEAUTY CARE SERVICES NC II, HAIRDRESSING NC II, AND DRESSMAKING NC II UNDER BOGO LITES CENTER EFFECTIVE JULY 1, 2025-SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-170-2025/',
  },
  {
    no: 'RESOLUTION NO. 169-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH ISRAEL G. CAYABYAB RE.HIRING HIM AS TECHNICAL.VOCATIONAL TRAINER FOR ELECTRICAL INSTALLATION AND MAINTENANCE, REFRIGERATION, AIR CONDITIONING, AND OTHER RELATED TRAININGS UNDER THE BOGO LITES CENTER EFFECTIVE JULY 1,202$-SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-169-2025/',
  },
  {
    no: 'RESOLUTION NO. 168-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH CHERYL C. CARDONA RE.HIRING HER AS TECHNICAL.VOCATIONAL TRAINER IN THE METALS AND ENGINEERING SECTOR UNDER THE BOGO LITES CENTER EFFECTIVE JULY 1,2025-SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-168-2025/',
  },
  {
    no: 'RESOLUTION NO. 167-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORTZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH JOHNNELYN L. CAMAY RE-HIRING HER AS TEGHNICAL.VOCATIONAL TRATNER IN THE TOURISM SECTOR UNDER THE BOGO LITES CENTER EFFECTIVE JULY 1,2025- SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-167-2025/',
  },
  {
    no: 'RESOLUTION NO. 166-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH DR. JUDITO G. CABALLERO RE-HIRING HIM AS CLINICAL PATHOLOGIST OF THE CITY OF BOGO EFFECTIVE JULY 1, 2025-SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-166-2025/',
  },
  {
    no: 'RESOLUTION NO. 165-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH CAPT. WALLY D. AGUANTA RE-HIRING HIM AS SENIOR HIGH SCHOOL TRAINER OF THE K TO 12 BASIC EDUCATION PPROGRAM IN PRE-MARITIME EFFECTIVE JULY 1, 2O25-SEPTEMBER 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-165-2025/',
  },
  {
    no: 'RESOLUTION NO. 164-2025',
    year: '2025',
    title:
      'RESOLUTION TO CONCUR IN THE RE-APPOINTMENT OF ANTONIETO M. SUICO TO THE POSITION OF CITY GOVERNMENT DEPARTMENT HEAD I (CITY ADMINISTRATOR) SG 25 ON A COTERMINOUS STATUS EFFEGTIVE JULY 1,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-164-2025/',
  },
  {
    no: 'RESOLUTION NO. 163-2025',
    year: '2025',
    title:
      'RESOLUTION TO CONCUR IN THE APPOINTMENT OF ATTY. RHETT VINGENT M. MINGUEZ TO THE POSITION OF CITY GOVERNMENT DEPARTMENT HEAD I (CITY LEGAL OFFICER) SG 25 ON A COTERMINOUS STATUS EFFECTIVE JULY 1,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-163-2025/',
  },
  {
    no: 'RESOLUTION NO. 162-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF THE SANGGUNIANG KABATAAN OF BARANGAYS GUADALUPE AND SAMBAG, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-162-2025/',
  },
  {
    no: 'RESOLUTION NO. 161-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE FIRST SUPPLEMENTAL BUDGET OF BARANGAY TAYTAYAN, CITY OF BOGO FOR FISCAL YEAR 2025 IN THE AMOUNT OF EIGHT HUNDRED EIGHTEEN THOUSAND ONE HUNDRED FORTY-SEVEN AND 48/100 PESOS (PHP 818,147.48)',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-161-2025/',
  },
  {
    no: 'RESOLUTION NO. 160-2025',
    year: '2025',
    title:
      'RESOLUTION TO REMIND THE LOCAL FINANCE COMMITTEE TO OBSERVE THE DEADLINE IN THE SUBMISSION OF BARANGAY ANNUAL BUDGETS TO THE SANGGUNIANG PANLUNGSOD FOR REVIEW',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-160-2025/',
  },
  {
    no: 'RESOLUTION NO. 159-2025',
    year: '2025',
    title:
      'RESOLUTION TO COMMEND HONORABLE ALEXIE R. SEVILLA FOR HIS DEDICATED YEARS OF SERVICE AS A SANGGUNIANG PANLUNGSOD MEMBER IN THE CITY OF BOGO FOR THREE (3) LEGISLATIVE TERMS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-159-2025/',
  },
  {
    no: 'RESOLUTION NO. 158-2025',
    year: '2025',
    title:
      'RESOLUTION TO COMMEND HONORABLE NOEL S. SENO FOR HIS DEDICATED YEARS OF SERVICE AS A SANGGUNIANG PANLUNGSOD MEMBER IN THE CITY OF BOGO FOR THREE (3) LEGISLATIVE TERMS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-158-2025/',
  },
  {
    no: 'RESOLUTION NO. 157-2025',
    year: '2025',
    title:
      'RESOLUTION TO COMMEND HONORABLE VICTOR ELLIOT S. LEPITEN lII FOR HIS DEDICATED YEARS OF SERVICE AS A SANGGUNIANG PANLUNGSOD MEMBER IN THE CITY OF BOGO FOR F|VE (5) LEGISLATIVE TERMS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-157-2025/',
  },
  {
    no: 'RESOLUTION NO. 156-2025',
    year: '2025',
    title:
      'RESOLUTION TO COMMEND HONORABLE ETHEL A. GULANE FOR HER DEDICATED YEARS OF SERVICE AS A SANGGUNIANG PANLUNGSOD MEMBER lN THE CITY OF BOGO FOR THREE (3) LEGISLATIVE TERMS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-156-2025/',
  },
  {
    no: 'RESOLUTION NO. 155-2025',
    year: '2025',
    title:
      'RESOLUTION TO COMMEND HON. DOMINGO P. ARMENTON FOR HIS DEDICATED YEARS OF SERVICE AS A SANGGUNIANG PANLUNGSOD MEMBER IN THE CITY OF BOGO FOR SEVEN (7) LEGISLATIVE TERMS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-155-2025/',
  },
  {
    no: 'RESOLUTION NO. 154-2025',
    year: '2025',
    title:
      'RESOLUTION TO COMMEND HONORABLE ROMEO B. ALARDE JR. FOR HIS DEDICATED YEARS OF SERVICE AS A SANGGUNIANG PANLUNGSOD MEMBER IN THE CITY OF BOGO FOR THREE (3) LEGISLATIVE TERMS 2016-2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-154-2025/',
  },
  {
    no: 'RESOLUTION NO. 153-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING THE PROFOUND GRATITUDE AND COMMENDATION OF THE SANGGUNIANG PANLUNGSOD AND THE PEOPLE OF THE CITY OF BOGO TO HONORABLE MARIA CIELO A. MARTINEZ FOR HER NINE (9) YEARS OF EXEMPLARY AND DEDICATED SERVTCE AS CITY VICE-MAYOR OF BOGO FOR THE YEARS 2016-2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-153-2025/',
  },
  {
    no: 'RESOLUTION NO. 152-2025',
    year: '2025',
    title:
      'RESOLUTION ADOPTING THE INTERNAL RULES OF PROCEDURE FOR THE 7TH SANGGUNIANG PANLUNGSOD OF THE CITY OF BOGO FOR LEGISLATIVE TERM 2022-2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-152-2025/',
  },
  {
    no: 'RESOLUTION NO. 151-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING THE PROFOUND GRATITUDE AND COMMENDATION OF THE SANGGUNIANG PANLUNGSOD AND THE PEOPLE OF THE CITY OF BOGO TO HONORABLE ATTY. CARLO JOSE A. MARTINEZ FOR HIS NINE YEARS OF EXEMPLARY AND DEDICATED SERVICE AS CITY MAYOR OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-151-2025/',
  },
  {
    no: 'RESOLUTION NO. 150-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH WASTE MANAGEMENT INC. FOR THE ADMINISTRATION, MANAGEMENT, OPERATION, AND MAINTENANCE OF CITY OF BOGO SANITARY LANDFILL',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-150-2025/',
  },
  {
    no: 'RESOLUTION NO. 149-2025',
    year: '2025',
    title:
      "RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT OF ELECTRIC SERVICE WITH CEBU II ELECTRIC COOPERATIVE' INC. FOR THE PURCHASE OF ELECTRIC POWER FOR THE WATER PUMP STATION IN BARANGAY GAIRAN ,CITY OF BOGO EFFECTIVE FOR FIVE (5) YEARS",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-149-2025/',
  },
  {
    no: 'RESOLUTION NO. 148-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CEBU II ELECTRIC COOPERATIVE, INC. FOR THE CONSTRUCTION OF POWERLINE TO ENERGIZE THE GAIRAN WATER PUMP STATION AT A COST OF TWO MILLION TWO HUNDRED SIX THOUSAND EIGHT HUNDRED TWENTY. SIX AND 10/100 PESOS (PHP 2,206,826.10)',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-148-2025/',
  },
  {
    no: 'RESOLUTION NO. 147-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT OF ELECTRIC SERVICE WITH CEBU II ELECTRIC COOPERATIVE, !NC. FOR THE PURCHASE OF ELECTRIC POWER FOR THE WATER PUMP STATION IN BARANGAY DAKIT, CITY OF BOGO EFFECTIVE FOR FIVE (5) YEARS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-147-2025/',
  },
  {
    no: 'RESOLUTION NO. 146-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CEBU II ELECTRIC COOPERATIVE, INC. FOR THE CONSTRUCTION OF POWERLINE TO ENERGIZE THE DAKIT WATER PUMP STATION AT A COST OF FIVE HUNDRED THIRTEEN THOUSAND FIVE HUNDRED NTNETY PESOS AND 56/100 (PHP 513,590.56)',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-146-2025/',
  },
  {
    no: 'RESOLUTION NO. 145-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZETHE MAYOR TO ENTER INTO CONTRACT OF ELECTRIC SERVICE WITH CEBU II ELECTRIC COOPERATIVE, INC. FOR THE PURCHASE OF ELECTRIC POWER TO ENERGIZE THE WATER PUMP STATION IN BARANGAY BINABAG',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-145-2025/',
  },
  {
    no: 'RESOLUTION NO. 144-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZETHE MAYOR TO ENTER INTO DEED OF DONATION AND ACCEPTANCE WITH THE PROVINCIAL GOVERNMENT OF CEBU COVERING THE CONVEYANCE OF FOUR (4) MECHANICAL CORN GRAIN DRYERS AND ONE (1) WEIGHING SCALE IN FAVOR OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-144-2025/',
  },
  {
    no: 'RESOLUTION NO. 143-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE EXPENSE OF FIVE HUNDRED FORTYTWO THOUSAND NINE HUNDRED ETGHTEEN AND 85/1OO PESOS (PHP 542,918.85} FOR THE TRAVEL OF THREE (3) PRESIDING JUDGES STATIONED IN THE CITY OF BOGO AT THE REGTONAL TRTAL COURT BRANCHES 61,78, AND 80 TO PARTICIPATE IN THE ANNUAL AMERICAN JUDGES ASSOCIATION (AJA) 2025 EDUCATIONAL CONFERENCE ON OCTOBER 11-16, 2025 IN VANCOUVER, CANADA',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-143-2025/',
  },
  {
    no: 'RESOLUTION NO. 142-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF INCENTIVES TO PERSONNEL OF THE CITY OF BOGO ENFORCEMENT DIVISION (COBED) REPRESENTING THETR APPLICABLE SHARE FROM COLLECTIONS COVERING THE MONTHS OF JANUARY-MARCH 2025 PURSUANT TO ORDINANCE NO.017-2023',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-142-2025/',
  },
  {
    no: 'RESOLUTION NO. 141-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF INCENTTVES TO PERSONNEL OF THE CITY ENVTRONMENT AND NATURAL RESOURCES OFFTCE (CENRO) REPRESENTING THEIR APPLICABLE SHARE FROM COLLECTIONS COVERING THE MONTHS OF JANUARY-MARCH 2025 PURSUANT TO ORDINANCE NO. 017-2023',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-141-2025/',
  },
  {
    no: 'RESOLUTION NO. 140-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO SIGN THE DEED OF DONATION WITH THE DEPARTMENT OF TRADE AND INDUSTRY. REGION VII COVERING THE DONATION OF SHARED SERVICE FACILIITIES (SSF) MACHINES, TOOLS, AND EQU|PMENT IN FAVOR OF THE CITY OF BOGO, TO ACCEPT THE SAME, AND TO EXPRESS HEARTFELT THANKS TO THE DONOR',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-140-2025/',
  },
  {
    no: 'RESOLUTION NO. 139-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CEBU TECHNOLOGICAL UNTVERSITY- DAANBANTAYAN CAMPUS SAN REMIGIO EXTENSION COVERING THE TMPLEMENTATION OF ON.THEJOB TRAINING PROGRAM FOR ONE (1) BS-INDUSTRIAL ENGINEERING lV STUDENT',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-139-2025/',
  },
  {
    no: 'RESOLUTION NO. 138-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CEBU ROOSEVELT MEMORIAL COLLEGES COVERING THE IMPLEMENTATION OF ON-THE-JOB TRAINING PROGRAM FOR THIRTEEN (13) BSBA-FINANCIAL MANAGEMENT.IV STUDENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-138-2025/',
  },
  {
    no: 'RESOLUTION NO. 137-2025',
    year: '2025',
    title:
      'RESOLUTION EARNESTLY REQUESTING FINANCIAL ASSISTANCE FROM THE PROVINCIAL GOVERNMENT OF CEBU, THROUGH THE OFFICE OF THE HONORABLE GOVERNOR GWENDOLYN F. GARCIA, IN THE AMOUNT OF TEN MILLION PESOS (PHP 10,000,000.00) AS SEED CAPITAL FOR THE IMPLEMENTATION OF SUGBO MAISAN PROJECT IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-137-2025/',
  },
  {
    no: 'RESOLUTION NO. 136-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING COMMITMENT TO PARTICIPATE IN THE CREATION AND ORGANIZATION OF CREDIT SURETY FUND COOPERATIVE IN THE CITY OF BOGO IN ACCORDANCE WITH THE MANDATE OF RA 10744',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-136-2025/',
  },
  {
    no: 'RESOLUTION NO. 135-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE PROVINCIAL GOVERNOR OF CEBU, HONORABLE GWENDOLYN F. GARCIA, TO PROVIDE FINANCIAL ASSISTANCE TO THE CITY OF BOGO FOR THE PURCHASE OF 70HP CORN COMBINE HARVESTER WITH CORN HEADER AND ITS IMPLEMENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-135-2025/',
  },
  {
    no: 'RESOLUTION NO. 134-2025',
    year: '2025',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE PROVINCIAL GOVERNOR OF CEBU, HONORABLE GWENDOLYN F. GARCIA, TO PROVIDE FINANCIAAL ASSISTANCE FOR THE ACQUISITION OF 70HP 4WD FORD TRACTORS WITH PACKAGE IMPLEMENTS INCLUDING DISC PLOW, POLY DISC HARROW, AND CORN SEEDER/PLANTER WITH FERTILIZER APPLICATOR FOR THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-134-2025/',
  },
  {
    no: 'RESOLUTION NO. 133-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE HONORABLE GOVERNOR GWENDOLYN F. GARCIA TO PROVIDE FINANCIAL ASSISTANCE FOR THE INSTALLATION OF SOLAR.POWERED STREET LIGHTS INCLUDING LAMP, TAPERED POSTS, AND PEDESTALS ALONG THE ROAD NETWORK WITHIN THE 2O.HECTARE LOT IN MAIHAO, BARANGAY COGON FOR MIXED.USE DEVELOPMENT IN THE CITY OF BOGO',
  },
  {
    no: 'RESOLUTION NO. 132-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE HONORABLE GOVERNOR GWENDOLYN F. GARCIA TO PROVIDE FINANCIAL ASSISTANCE FOR CONCRETING OF ROAD SHOULDER OF THE ROAD NETWORK WITHIN THE 20-HECTARE LOT IN MAIHAO, BARANGAY COGON FOR MIXED-USE DEVELOPMENT IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-132-2025/',
  },
  {
    no: 'RESOLUTION NO. 131-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE HONORABLE GOVERNOR GWENDOLYN F. GARCTA TO PROVIDE FINANCIAL ASSISTANCE FOR CONCRETTNG/IMPROVEMENT OF ROAD NETWORK WITHIN THE 2O-HECTARE LOT IN MAIHAO, BARANGAY COGON FOR MIXED.USE DEVELOPMENT IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-131-2025/',
  },
  {
    no: 'RESOLUTION NO. 130-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO THE UPDATED MEMORANDUM OF AGREEMENT WITH DEVELOPMENT BANK OF THE PHILIPPINES COVERING THE AUTOMATED TELLER MACHINE SERVICING AT THE CITY HALL LOBBY, CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-130-2025/',
  },
  {
    no: 'RESOLUTION NO. 129-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST FOR FINANCIAL ASSISTANCE FROM THE HONORABLE GOVERNOR GWENDOLYN F. GARCIA IN THE AMOUNT OF TEN MILLION PESOS (PHP 10,000,000.00) FOR THE CONSTRUCTION OF THREE STOREY MULTI-PURPOSE BUILDTNG IN BARANGAY NAILON AND NEW CONSTRUCTION OF COVERED COURT.PHASE I IN BARANGAY POLAMBATO, CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-129-2025/',
  },
  {
    no: 'RESOLUTION NO. 128-2025',
    year: '2025',
    title:
      'RESOLUTION TO ACCEPT THE DONATION OF SELF-LOADING TOW TRUCK AND SOLAR LAMP POSTS FROM THE PROVINCE OF CEBU AND TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT FOR THIS PURPOSE',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-128-2025/',
  },
  {
    no: 'RESOLUTION NO. 127-2025',
    year: '2025',
    title:
      'RESOLUTION TO ACCEPT THE TWO THOUSAND NINE HUNDRED SEVENTY-FIVE (2,975)UNITS OF SOLAR LED STREET LIGHTS WITH ADJUSTABLE ARMS AND TAPERED LAMP POST DONATED BY THE PROVINCTAL GOVERNMENT OF CEBU IN FAVOR OF THE CITY OF BOGO AND TO AUTHORIZE THE MAYOR TO SIGN THE DEED OF DONATION FOR THE PURPOSE',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-127-2025/',
  },
  {
    no: 'RESOLUTION NO. 126-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE HONORABLE GOVERNOR GWENDOLYN F. GARCIA TO PROVIDE FINANCIAL ASSISTANCE FOR THE CONCRETING OF ROAD NETWORK AND INSTALLATION OF SOLAR-POWERED STREET LIGHTS OVER THE 2O-HECTARE LOT IN MAIHAO, BARANGAY COGON FOR MIXED.USE DEVELOPMENT IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-126-2025/',
  },
  {
    no: 'RESOLUTION NO. 125-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF INCENTIVES TO BTMO PERSONNEL REPRESENTING THEIR FIFTY PERCENT (50%) SHARE OF FINES AND PENALTIES COLLECTED COVERING THE MONTHS OF JANUARY-MARCH 2025 PURSUANT TO ORDINANCE NO. 017.2023',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-125-2025/',
  },
  {
    no: 'RESOLUTION NO. 124-2025',
    year: '2025',
    title:
      'RESOLUTION DESIGNATING THE HONORABLE MARIA CIELO A. MARTINEZ AS AUTHORIZED SIGNATORY TO ANY AND ALL BANK ACCOUNTS MAINTAINED BY THE CITY OF BOGO WITH LAND BANK OF THE PHILTPPINES (LBP) AND DEVELOPMENT BANK OF THE PHILIPPINES (DBP), AND AUTHORIZING HER ACCESS TO BUSINESS INTERNET BANKING SERVICES AND OTHER SERVICES LINKED TO SUCH ACCOUNTS EFFECTIVE NOONTIME OF JUNE 30,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-124-2025/',
  },
  {
    no: 'RESOLUTION NO. 123-2025',
    year: '2025',
    title:
      'RESOLUTION ENJOINING ALL COMMERCIAL ESTABLISHMENTS TO JOIN THE GREAT CITY OF BOGO CHARTER DAY WEEKEND SALE ON JUNE 14-16,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-123-2025/',
  },
  {
    no: 'RESOLUTION NO. 122-2025',
    year: '2025',
    title:
      "RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH THE BOGO UNTTED FISHERMEN'S ASSOCTATTON (BUFA) COVERING THE JOINT MANAGEMENT OF THE CITY OF BOGO COMMUNITY FISH LANDING CENTER",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-122-2025/',
  },
  {
    no: 'RESOLUTION NO. 121-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE HONORABLE GOVERNOR GWENDOLYN F. GARCIA TO PROVIDE FINANCIAL ASSISTANCE FOR THE CONSTRUCTION OF POSTHARVEST CORN PROCESSING FACILITY IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-121-2025/',
  },
  {
    no: 'RESOLUTION NO. 120-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE CITY MAYOR TO ENTER INTO CONTRACT WITH TUV NORD PHILIPPINES, INCORPORATED COVERING THE ENGAGEMENT OF SERVICES TO CONDUCT THE 1st CYCLE CERTIFICATION AUDIT OF THE CITY GOVERNMENT OF BOGO INTERNATIONAL ORGANlZATlON FOR STANDARDIZATION 9001 :2015 QUALITY MANAGEMENT SYSTEMS AT A CONTRACT PRICE OF FOUR HUNDRED NINETY-EIGHT THOUSAND FOUR HUNDRED PESOS (PHP 498,400.00)',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-120-2025/',
  },
  {
    no: 'RESOLUTION NO. 119-2025',
    year: '2025',
    title:
      'RESOLUTION ADOPTING THE COMPREHENSIVE CITY JUVENILE INTERVENTION PLAN (CCJIP) OF THE CITY OF BOGO FOR CYs 2024-2026',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-119-2025/',
  },
  {
    no: 'RESOLUTION NO. 118-2025',
    year: '2025',
    title:
      'RESOLUTION RECOGNIZING AND CONFIRMING THE ACCREDITATION OF THE TWELVE (12) CHILD DEVELOPMENT WORKERS (CDWs) AND TEN (10) CHILD DEVELOPMENT CENTERS (CDCs) BY THE CITY SOCIAL WELFARE AND DEVELOPMENT OFFICE OF THE CITY OF BOGO FOR YEARS INDICATED HEREIN',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-118-2025/',
  },
  {
    no: 'RESOLUTION NO. 117-2025',
    year: '2025',
    title:
      'RESOLUTTON TO AUTHORIZE THE CITY MAYOR TO ENTER INTO RENEWAL MEMORANDUM OF AGREEMENT WITH THE DEPARTMENT OF SOCIAL WELFARE AND DEVELOPMENT-VII COVERING THE IMPLEMENTATION OF THE SUPPLEMENTAL FEEDING PROGRAM (SFP) IN THE CITY OF BOGO FOR THE YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-117-2025/',
  },
  {
    no: 'RESOLUTION NO. 116-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE HONORABLE GOVERNOR GWENDOLYN F. GARCIA, THROUGH THE OFFICE OF THE HONORABLE LOREN SINGCO, PPSK PRESIDENT, FOR FINANCIAL ASSISTANCE IN THE AMOUNT OF TWO HUNDRED FIFTY THOUSAND PESOS (PHP 250,000.00) FOR SANGGUNTANG KABATAAN SOCTOCULTURAL EVENT IN THE CITY OF BOGO ON MAY 19,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-116-2025/',
  },
  {
    no: 'RESOLUTION NO. 115-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE HONORABLE GOVERNOR GWENDOLYN F. GARCIA, THROUGH THE OFFICE OF THE PROVINCTAL BOARD MEMBER HON. KERRIE KEANE G. SHIMURA, FOR FINANCIAL ASSISTANCE IN THE AMOUNT OF TWO HUNDRED FIFTY THOUSAND PESOS (PHP 250,000.00) FOR SOCIO-CULTURAL PROGRAM OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-115-2025/',
  },
  {
    no: 'RESOLUTION NO. 114-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE HONORABLE GOVERNOR GWENDOLYN F. GARCIA, THROUGH THE OFFICE OF THE PROVINCIAL BOARD MEMBER HON. MINUEL CARMELA N. FRANCO, FOR FINANCIAL ASSISTANCE IN THE AMOUNT OF TWO HUNDRED FIFTY THOUSAND PESOS (PHP 25O,OOO.OO) FOR SOCIO-CULTURAL PROGRAM OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-114-2025/',
  },
  {
    no: 'RESOLUTION NO. 113-2025',
    year: '2025',
    title:
      "RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH RDY CONSTRUCTOR FOR THE REHABILITATION OF 11 FARM.TO.MARKET ROADS IN THE CITY OF BOGO AT A COST OF NINE MILLION NINE HUNDRED NTNETY-SEVEN THOUSAND SEVEN HUNDRED THIRTY-THREE AND 371100 PESOS (PHP 9,997,733.37) SOURCED FROM MAYOR'S SPECIAL PURPOSE APPROPRIATION. REHABILITATION, REPAIRS AND MAINTENANCE UNDER THE 2025 ANNUAL BUDGET",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-113-2025/',
  },
  {
    no: 'RESOLUTION NO. 112-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH KEPRISHYLIE CIVIL ENGINEERING CONSTRUCTION COVERING THE OPENING OF ACCESS ROAD TO SVF HOMES II CONSISTING OF THE SECOND 750 HOUSING UNITS TO BE SITUATED IN BANBAN, CITY OF BOGO AT A PROJECT COST OF SEVEN MILLION SIX HUNDRED TEN THOUSAND SlX HUNDRED TWENW.TWO AND 73t100 PESOS (PHP 7,610,622.73) SOURCED FROM THE 20% ECONOMIC DEVELOPMENT FUND',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-112-2025/',
  },
  {
    no: 'RESOLUTION NO. 111-2025',
    year: '2025',
    title:
      "RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH RYQ CIVIL ENGINEERING CONSTRUCTION COVERING THE OPENING OF ACCESS ROAD STRETCHING FROM PUROK KAWAYAN-PUROK NEMTREE AND THE SECOND PHASE OF puRoK NANGKA-PUROK KAWAYAN (SLOPE PROTECTION)' SlTlo DITA, BARANGAY MARANGOG, CITY OF BOGO AT A TOTAL PROJECT COSi OF THREE MILLION TWO HUNDRED SEVENW.TWO THOUSAND EIGHT HUNDRED FIFTY AND O1r10O PESOS (PHP 3,272,850.011 SOURCED FROM THEZOO/O ECONOMIC DEVELOPMENT FUND",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-111-2025/',
  },
  {
    no: 'RESOLUTION NO. 110-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT OF ELECTRIC SERVICE WITH CEBU II ELECTRIC COOPERATIVE, INC. FOR THE PURCHASE OF ELECTRIC POWER TO ENERGIZE THE WATER SYSTEM FACILITY OF SVF HOMES I, BANBAN, CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-110-2025/',
  },
  {
    no: 'RESOLUTION NO. 109-2025',
    year: '2025',
    title:
      "RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CEBU II ELECTRIC COOPERATIVE, INC. FOR THE INSTALLATTON OF THREE 25.KVA TRANSFORMERS AT SVF HOMES I, BANBAN, CITY OF BOGO AT A PROJECT COST OF TWO HUNDRED TWENTY.FIVE THOUSAND EIGHT HUNDRED SIXTY.NINE PESOS AND 29/100 (PHP 225,869.29) SOURCED FROM MAYOR'S MOOE.ELECTRICITY EXPENSES",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-109-2025/',
  },
  {
    no: 'RESOLUTION NO. 108-2025',
    year: '2025',
    title:
      'RESOLUTION TO CONGRATULATE MARJORIE Y. JORE FOR WINNING 2ND RUNNER UP !N THE INAUGURAL BUKIDNON INTERNATIONAL MARATHON 2025 HELD ON APRIL 20,2025IN MALAYBALAY CITY, BUKIDNON',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-108-2025/',
  },
  {
    no: 'RESOLUTION NO. 107-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING DEEPEST CONDOLENCES TO THE BEREAVED FAMILY OF THE LATE BARANGAY COUNCILOR LOURDES YBANEZ PEDROZA OF BARANGAY SAN VICENTE, CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-107-2025/',
  },
  {
    no: 'RESOLUTION NO. 106-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING DEEPEST CONDOLENCES TO THE BEREAVED FAMILY OF THE LATE BARANGAY COUNCILOR WILFREDO ORTEGA LEPON OF BARANGAY GAIRAN, CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-106-2025/',
  },
  {
    no: 'RESOLUTION NO. 105-2025',
    year: '2025',
    title:
      'RESOLUTION GRANTING TRAVEL ALLOWANCE TO CLAUDWIN SEVEN TOÑACAO AND HIS COACH REPRESENTING THE CITY OF BOGO IN THE NATIONAL JUNIOR TENNIS TOURNAMENT ON FEBRUARY 7-10, 2025IN DIPOLOG CITY, ZAMBOANGA DEL NORTE',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-105-2025/',
  },
  {
    no: 'RESOLUTION NO. 104-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH Z & G CONSTRUCTION SERVICES FOR THE CONSTRUCTION OF FISH STORAGE BUILDING AND CONCRETING OF DRIVEWAY AND PARKING AREA OF FISH LANDING IN BARANGAY GAIRAN, CITY OF BOGO AT A PROJECT COST OF EIGHT MILLION FOUR HUNDRED FIFTY.NINE THOUSAND THREE HUNDRED FIFTY. THREE AND 98/100 PESOS (pHp 8,459,353.98) SOURCED FROM ECONOMIC DEVELOPMENT FUND',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-104-2025/',
  },
  {
    no: 'RESOLUTION NO. 103-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH RDY CONSTRUCTOR FOR THE ROAD REBLOCKING AND ROAD CONCRETING.PHASE II AT INTERMITTENT SECTIONS ALONG PELAEZ STREET !N BARANGAY STO. NINO AND P. RODRIGUEZ STREET IN BARANGAY COGON AT A CONTRACT PRICE OF TWO MTLLION NINE HUNDRED NINETY.NINE THOUSAND FOUR HUNDRED ETGHTY.THREE AND 97I1OO PESOS (PHP 2,999,483.97) SOURCED FROM THE FINANCTAL ASSISTANCE OF THE PROVINCE OF CEBU',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-103-2025/',
  },
  {
    no: 'RESOLUTION NO. 102-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH RDY CONSTRUCTOR FOR THE ROAD REBLOCKING OF THE PORTIONS OF A. PEDROZA,V. GOOPIO, AND J. ALMIRANTE STREETS THAT SURROUND THE BOGO RIZAL PARK AT A CONTRACT PRICE OF ONE MILLION NINE HUNDRED NINETY.NINE THOUSAND THREE HUNDRED THTRTEEN AND 26t100 PESOS (PHP 1,999,313.26) SOURCED FROM THE FINANCIAL ASSISTANCE FROM THE PROVINCE OF CEBU',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-102-2025/',
  },
  {
    no: 'RESOLUTION NO. 101-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE CITY MAYOR TO ENTER INTO MEMORANDUM OF UNDERSTANDING WITH CEBU PROVINCIAL HOSPTTAL (CPH)-BOGO CITY COVERING THE CO-SHARING FOR THE USE OF GENE EXPERT MACHINE OF THE CITY OF BOGO BY THE CPH FOR CONFIRMATORY TEST OF HIV POSITIVE PATIENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-101-2025/',
  },
  {
    no: 'RESOLUTION NO. 100-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE PROVINCE OF CEBU, THROUGH THE OFFTCE OF THE PROVINCIAL GOVERNOR, HONORABLE GWENDOLYN F. GARCIA, FOR FINANCIAL ASSISiANCE IN THE AMOUNT OF THREE MILLION SEVEN HUNDRED FOURTEEN THOUSAND NINE HUNDRED TWENW PESOS (PHP 3,714,920.00) FOR THE SOCIO-CULTURAL PROGRAM OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-100-2025/',
  },
  {
    no: 'RESOLUTION NO. 099-2025',
    year: '2025',
    title:
      'RESOLUTION TO CONGRATULATE ENAR JOSEF "EJ" JUSAY ISNANI FOR BEING RECOGNIZED AS A FINALIST IN THE 2025 ASIA YOUNG DESTGNER AWARD (AYDA) INTERIOR DESIGN CATEGORY GIVEN BY NIPPON PAINT.AYDA PHILIPPINES',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-099-2025/',
  },
  {
    no: 'RESOLUTION NO. 098-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORTZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH BARANGAY MALINGIN COVERING THE FINANCIAL ASSISTANCE IN THE AMOUNT OF FIVE HUNDRED THOUSAND PESOS (PHP 5OO,OOO.OO) FOR THE PURCHASE OF FURNITURE AND FIXTURES, ICT, AND OTHER EQUIPMENT',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-098-2025/',
  },
  {
    no: 'RESOLUTION NO. 097-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF PROFESSIONAL FEE SHARES TO HEALTH CARE WORKERS FOR SERVICES RENDERED UNDER COVERAGE OF PHTLHEALTH NEWBORN CARE PACKAGE (NCP) IN LAPAZ BIRTHING AND HEALTH CENTER COVERING THE YEAR 2023',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-097-2025/',
  },
  {
    no: 'RESOLUTION NO. 096-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF PROFESSIONAL FEE SHARES TO HEALTH CARE WORKERS FOR SERVICES RENDERED UNDER COVERAGE OF PHILHEALTH MATERNTW CARE PACKAGE (MCP) !N LAPAZ BIRTHING AND HEALTH CENTER COVERING THE YEAR 2023',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-096-2025/',
  },
  {
    no: 'RESOLUTION NO. 095-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF PROFESSIONAL FEE SHARES TO HEALTH CARE WORKERS FOR SERVICES RENDERED UNDER COVERAGE OF PHTLHEALTH MATERNTTY CARE PACKAGE (MCP) lN BOGO CITY BIRTHING CENTER COVERING THE YEARS 2023-2024',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-095-2025/',
  },
  {
    no: 'RESOLUTION NO. 094-2025',
    year: '2025',
    title:
      "RESOLUTION TO APPROVE ORDINANCE NO. 001 SERIES OF 2024 OF BARANGAY ODLOT, CITY OF BOGO OTHERWISE KNOWN AS THE 'BARANG AY HAPAG ORDINANCE'",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-094-2025/',
  },
  {
    no: 'RESOLUTION NO. 093-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ACCEPT THE DONATION FROM MARIA CRISTINA M. DIGNOS COVERING LOT NO. 2164.- I WITH AN AREA OF 2,339 SQUARE METERS LOCATED IN BARANGAY GAIRAN TO BE USED AND FORM PART OF FARM.TO. MARKET ROAD REHABILTTATION/IMPROVEMENT PROJECT OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-093-2025/',
  },
  {
    no: 'RESOLUTION NO. 092-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO DATA PROCESSING AND NON.DISCLOSURE AGREEMENT WITH THE DEPARTMENT OF AGRICULTURE REGIONAL FIELD OFFTCE.VII COVENANTING THE TERMS IN THE DIGITALIZATION OF FARMERS AND FISHERFOLK REGISTRY OF THE CITY OF BOGO USING THE REGTSTRY SYSTEM FOR BAS|C SECTORS IN AGRTCULTURE (RSBSA) SOFTWARE',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-092-2025/',
  },
  {
    no: 'RESOLUTION NO. 091-2025',
    year: '2025',
    title:
      'RESOLUTTON TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF PROFESSIONAL FEE SHARES TO HEALTH - CARE WORKERS FOR SERVICES RENDERED UNDER COVERAGE OF PHILHEALTH NEWBORN CARE PACKAGE (NCP) lN BOGO CITY BIRTHING CENTER COVERING THE YEARS 2023-2024',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-091-2025/',
  },
  {
    no: 'RESOLUTION NO. 090-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE RELEASE OF HONORARIUM TO THE THREE (3) CIVIL SOCTETY ORGANTZATTON REPRESENTATIVES lN THE PROJECT MONITORING COMMITTEE FOR THE PERIOD MARCH-DECEMBER 2024 PURSUANT TO ORDINANCE NO. 023.2023',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-090-2025/',
  },
  {
    no: 'RESOLUTION NO. 089-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CITY OF BOGO SCIENCE AND ARTS ACADEMY COVERING THE IMPLEMENTATTON OF WORK IMMERSION PROGRAM AS A COURSE REQUIREMENT FOR THE TWENTY-FOUR (24) SCIENCE, TECHNOLOGY, ENGINEERING AND MATH (STEM) SENTOR HIGH SCHOOL STUDENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-089-2025/',
  },
  {
    no: 'RESOLUTION NO. 088-2025',
    year: '2025',
    title:
      'RESOLUTION TO CONGRATULATE THE MEDALISTS AND COACHES OF THE CITY OF BOGO FOR THEIR IMPRESSIVE PERFORMANCE !N THE CENTRAL VISAYAS REGIONAL ATHLETIC ASSOCIATION (CVIRAA) MEET HELD IN BAYAWAN C|TY, NEGROS ORTENTAL ON MARCH 11-16,2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-088-2025/',
  },
  {
    no: 'RESOLUTION NO. 087-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF THE SANGGUNIANG KABATAAN OF BARANGAYS BANBAN, COGON, LIBERTAD, MALINGIN, STO. NIÑO, AND SUDLONON, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-087-2025-2/',
  },
  {
    no: 'RESOLUTION NO. 086-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF THE SANGGUNIANG KABATAAN OF BARANGAYS LA PURISIMA CONCEPCION, NAILON, ODLOT, SAN VICENTE, AND SIOCON, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-086-2025/',
  },
  {
    no: 'RESOLUTION NO. 085-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF THE SANGGUNIANG KABATAAN OF BARANGAYS ANONANG NORTE, ANONANG SUR, BINABAG, CARBON, AND DAKIT, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-085-2025/',
  },
  {
    no: 'RESOLUTION NO. 084-2025',
    year: '2025',
    title:
      "RESOLUTION GRANTTNG MONTHLY ALLOWANCE TO ONE (1) PUBLIC ATTORNEY II, IN THE PUBLIC ATTORNEY'S OFFTCE OF THE CITY OF BOGO EFFECTIVE FEBRUARY-DECEMBER 2025",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-084-2025/',
  },
  {
    no: 'RESOLUTION NO. 083-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH FIRMBUILDERS INC./VICMAR CONSTRUCTION INC. JOINT VENTURES FOR THE CONSTRUCTION OF TRACK OVAL WITH HIGH MAST LIGHTS INCLUDING SITE DEVELOPMENT, GRANDSTAND, AND PERIMETER FENCE ON THE CITY.OWNED LOT IN BARANGAY COGON AT A COST OF THREE HUNDRED NINE MILLION NINE HUNDRED EIGHTY-EIGHT THOUSAND SEVEN HUNDRED TWENTY-SIX AND 56/100 PESOS (PHP 309,988,726.56) SOURCED FROM THE LOAN PROCEEDS AND SUPPLEMENTAL BUDGET OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-083-2025/',
  },
  {
    no: 'RESOLUTION NO. 082-2025',
    year: '2025',
    title:
      'RESOLUTION URGING ALL PUBLIC AND PRIVATE SCHOOLS UNDER THE DEPARTMENT OF EDUCATION (DEPED) OPERATING lN THE CITY OF BOGO TO STRENGTHEN THE PROMOTION AND DELIVERY OF SCHOOL-BASED MENTAL HEALTH PROGRAM PURSUANT TO REPUBLIC ACT NO. 12080 KNOWN AS THE ..BASIC EDUCATION MENTAL HEALTH AND WELL.BEING PROMOTION ACT"',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-082-2025/',
  },
  {
    no: 'RESOLUTION NO. 081-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF INCENTIVES TO PERSONNEL OF BOGO TRAFFIC MANAGEMENT OFFTCE REPRESENTTNG THEIR FIFTY PERCENT (50%) SHARE OF FINES AND PENALTIES COLLECTED COVERING THE MONTHS OF OCTOBER-DECEMBER 2024 PURSUANT TO ORDINANCE NO. 017-2023',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-081-2025/',
  },
  {
    no: 'RESOLUTION NO. 080-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH VH & V CONSTRUCTION SERVICES FOR THE CONSTRUCTION OF MULTI.PURPOSE BUILDING.PHASE II AT THE DON CELESTINO MARTINEZ SR. TAYTAYAN INTEGRATED SCHOOL (DCMST!S), BARANGAY TAYTAYAN, CITY OF BOGO AT A COST OF TWO MILLION SEVEN HUNDRED FOUR THOUSAND SEVEN HUNDRED SEVENTEEN AND 91/100 (PHP 2,704,717.91) SOURCED FROM ECONOMIC DEVELOPMENT FUND OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-080-2025/',
  },
  {
    no: 'RESOLUTION NO. 079-2025',
    year: '2025',
    title:
      'RESOLUTION ADOPTING THE AMENDED THREE.YEAR PLAN OF THE DEPARTMENT OF EDUCATION.CITY OF BOGO DIVISION FOR THE IMPLEMENTATION OF PROGRAMS, PROJECTS, AND ACTIVITIES (PPAs ) COVERING THE YEARS 2023-2025 lN VIEW OF THE INCREASE IN PPA ALLOCATION FOR THE YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-079-2025/',
  },
  {
    no: 'RESOLUTION NO. 078-2025',
    year: '2025',
    title:
      'RESOLUTION TO OPEN A BANK ACCOUNT WITH LANDBANK OF THE PHILIPPINES IN THE NAME OF BOGO LIVELIHOOD AND TECHNICAL SKILLS TRAIN|NG AND COMPETENCY ASSESSMENT CENTER (BOGO LTTES)-CITY OF BOGO AS DEPOSITORY ACCOUNT FOR THE IMPLEMENTATION OF SUGBO KAHANAS PROGRAM SEASON IV IN PARTNERSHIP WITH THE PROVINCE OF CEBU, AND TO AUTHORIZE THE CITY MAYOR AND TREASURER AS SIGNATORIES THERETO',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-078-2025/',
  },
  {
    no: 'RESOLUTION NO. 077-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CEBU TECHNOLOGICAL UNIVERSITY.TABOGON EXTENSTON COVERING THE IMPLEMENTATION OF ON.THEJOB TRAINING PROGRAM FOR TWO (2) BSIT-IV STUDENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-077-2025/',
  },
  {
    no: 'RESOLUTION NO. 076-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING DEEPEST CONDOLENCES TO THE GRIEVING FAMILY OF THE LATE SANGGUNIANG KABATAAN COUNCILOR ARJUN DEJITO ALIÑO OF BARANGAY SAN VIGENTE, GITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-076-2025/',
  },
  {
    no: 'RESOLUTION NO. 075-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF THE SANGGUNIANG KABATAAN OF BARANGAYS MARANGOG, PANDAN, POLAMBATO, STO. ROSARIO, AND TAYTAYAN, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-075-2025/',
  },
  {
    no: 'RESOLUTION NO. 074-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF THE SANGGUNIANG KABATAAN OF BARANGAYS BUNGTOD, CAYANG, DON PEDRO, GAIRAN, AND LAPAZ, CITY OF BOGO FOR YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-074-2025/',
  },
  {
    no: 'RESOLUTION NO. 073-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH Z AND G CONSTRUCTION SERVICES FOR THE CONCRETING OF PUROK LOVEBIRDS, TAYTAYAN ROAD AT A COST OF EIGHT MILLION SIX HUNDRED NINETY.SIX THOUSAND FIFTY-TWO AND 53/100 PESOS (PHP 8,696,052.53) SOURCED FROM THE ECONOMIC DEVELOPMENT FUND OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-073-2025/',
  },
  {
    no: 'RESOLUTION NO. 072-2025',
    year: '2025',
    title:
      'RESOLUTION URGING ALL SCHOOLS IN THE CITY OF BOGO TO IMPLEMENT THE POLICY AND GUIDELINES ON HEALTHY FOOD AND BEVERAGE CHOICES IN SCHOOLS AND IN OFFICES OF THE DEPARTMENT OF EDUCATION PURSUANT TO DEPED ORDER NO. 13 SERIES OF 2017',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-072-2025/',
  },
  {
    no: 'RESOLUTION NO. 071-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO RENEW THE CONTRACT OF LEASE WITH TIO HOUSE RENTAL REPRESENTED BY KRISTINA JOY A. TlO FOR THE LEASE OF PROPERTY TO BE USED AS BALAY SILANGAN OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-071-2025/',
  },
  {
    no: 'RESOLUTION NO. 070-2025',
    year: '2025',
    title:
      'RESOLUTION TO GRANT MONTHLY ALLOWANCE TO THE BUREAU OF INTERNAL REVENUE COLLECTION OFFICER ASSIGNED IN THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-070-2025/',
  },
  {
    no: 'RESOLUTION NO. 069-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH Z AND G CONSTRUCTION SERVICES/BOGO FULLNESS CONSTRUCTION AND SUPPLY INC. JOINT VENTURE COVERING THE CONSTRUCTTON OF BOGO ONE STOP SHOP (BOSS) CENTER AT THE NEW PUBLIC MARKET, BARANGAY GAIRAN AT A PROJECT COST OF THIRTY.SEVEN MILLION TWELVE THOUSAND SEVEN HUNDRED PESOS (PHP 37,012,700.00) SOURCED FROM THE ECONOMIC DEVELOPMENT FUND OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-069-2025/',
  },
  {
    no: 'RESOLUTION NO. 068-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH RDY CONSTRUCTOR FOR THE CONCRETING OF PUROK PORTLAND, LTBERTAD ROAD INTERCONNECTING PUROK BAYABAS, SIOCON ROAD AT A COST OF TWENTY.THREE MILLION SEVEN HUNDRED NINEW.FOUR THOUSAND TWO HUNDRED NINETY AND 75/1OO PESOS (PHP 23,794,290.75) SOURCED FROM THE ECONOMIC DEVELOPMENT FUND OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-068-2025/',
  },
  {
    no: 'RESOLUTION NO. 067-2025',
    year: '2025',
    title:
      'RESOLUTTON TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH RDY CONSTRUCTOR FOR THE CONCRETING OF PUROK MILTONIA ORCHID, GAIRAN ROAD INTERCONNECTING PUROK CUBA, LIBERTAD ROAD AT A COST OF EIGHTEEN MILLION SEVEN HUNDRED SEVENTEEN THOUSAND SEVEN HUNDRED SIXTEEN AND 39/100 PESOS (PHP 18,717,716.39) SOURCED FROM THE ECONOMIC DEVELOPMENT FUND OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-067-2025/',
  },
  {
    no: 'RESOLUTION NO. 066-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH Z AND G CONSTRUCTION SERVICES FOR THE CONSTRUCTION OF MULTI.PURPOSE BUILDING IN BARANGAY TAYTAYAN, CITY OF BOGO AT A PROJEGT COST OF FOUR MILLION SEVEN HUNDRED EIGHTY.ONE THOUSAND FOUR HUNDRED FIFTEEN AND 25/100 PESOS (PHP 4,781,415.25)SOURCED FROM ECONOMTC DEVELOPMENT FUND OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-066-2025/',
  },
  {
    no: 'RESOLUTION NO. 065-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH BOGO FULLNESS CONSTRUCTION AND SUPPLY INC. FOR THE OPENING AND CONCRETING OF PUROK TUNA, NAILON ROAD AT A COST OF ONE MILLION ONE HUNDRED TWENTY.FIVE THOUSAND PESOS (PHp 1,125,000.00) SOURCED FROM THE ECONOMIC DEVELOPMENT FUND OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-065-2025/',
  },
  {
    no: 'RESOLUTION NO. 064-2025',
    year: '2025',
    title:
      'RESOLUTION TO ADOPT THE REVISED 2025 LOCAL DISASTER RISK REDUCTION AND_ MANAGEMENT FUND INVESTMENT PLAN OF THE CITY OF BOGO 11ST REVISION) WITH A BUDGETARY REQUTREMENT OF EIGHTY.SEVEN MILLTON SIX HUNDRED TWENTY.NINE THOUSAND ONE HUNDRED-FIFTY FOUR AND 82/1OO PESOS (PHP 87,629,154.82) souRcED FROM LDRRM 20zs GENERAL FUND, rtlAyoR,s FUND, AND TRUST FUND COVERING THE YEARS 2020-2024',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-064-2025/',
  },
  {
    no: 'RESOLUTION NO. 063-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO CONTRACT WITH CRISTY M. YBANEZ COVERING THE LEASE OF A THREE (3) SQUARE METER.COMMERCIAL AREA WITHIN THE PASSENGER TERMINAL OF POLAMBATO PORT, CITY OF BOGO EFFECTIVE MARCH 1, 2025 TO MARCH 1, 2026',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-063-2025/',
  },
  {
    no: 'RESOLUTION NO. 062-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO CONTRACT wrrH FRANCTS DEL ROSARIO COVERING THE LEASE OF A FOUR (4) SQUARE METER.COMMERCIAL AREA WITHIN THE PASSENGER TERMINAL OF POLAMBATO PORT, CITY OF BOGO EFFECTIVE MARCH 1, 2025 TO MARCH 1, 2026',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-062-2025/',
  },
  {
    no: 'RESOLUTION NO. 061-2025',
    year: '2025',
    title:
      'RESOLUTION SIGNIFYING CONCURRENCE AND FULL SUPPORT TO THE IMPLEMENTATION OF ROAD PROJECTS BY THE DEPARTMENT OF PUBLIC WORKS AND HIGHWAYS BUDGETED IN THE GENERAL APPROPRIATIONS ACT OF 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-061-2025/',
  },
  {
    no: 'RESOLUTION NO. 060-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF BARANGAYS LOURDES, MALINGIN AND SAMBAG, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-060-2025/',
  },
  {
    no: 'RESOLUTION NO. 059-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF BARANGAYS ANONANG NORTE, BINABAG, BUNGTOD, AND DON PEDRO RODRIGUEZ, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-059-2025/',
  },
  {
    no: 'RESOLUTION NO. 058-2025',
    year: '2025',
    title:
      'RESOLUTION TO CONGRATULATE BARANGAYS BANBAN, BUNGTOD, GAIRAN, GUADALUPE, LAPAZ, ODLOT, AND POLAMBATO, CITY OF BOGO FOR HAVING BEEN CONFERRED THE SEAL OF GOOD LOCAL GOVERNANCE FOR BARANGAY (SGLGB) 2024 BY THE DEPARTMENT OF INTERIOR AND LOCAL GOVERNMENT',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-058-2025/',
  },
  {
    no: 'RESOLUTION NO. 056-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF INCENTIVES TO PERSONNEL OF THE CITY ENVTRONMENT AND NATURAL RESOURCES OFFICE (CENRO) REPRESENTING THEIR APPLICABLE SHARE FROM COLLECTIONS COVERING THE MONTHS OF OCTOBER-DECEMBER 2024 PURSUANT TO ORDINANCE NO. 017-2023',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-056-2025/',
  },
  {
    no: 'RESOLUTION NO. 055-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CEBU ROOSEVELT MEMORIAL COLLEGES COVERING THE IMPLEMENTATION OF ON.THEJOB TRAINING PROGRAM FOR TWO (2) BS INFORMATION TECHNOLOGY-IV STUDENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-055-2025/',
  },
  {
    no: 'RESOLUTION NO. 054-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH DEPARTMENT OF SOCIAL WELFARE AND DEVELOPMENT (DSWD} COVERING THE IMPLEMENTATION OF SOCIAL PENSION FOR INDTGENT SENIOR CITIZENS OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-054-2025/',
  },
  {
    no: 'RESOLUTION NO. 053-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF BARANGAYS SAN VICENTE, SIOCON, AND SUDLONON, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-053-2025/',
  },
  {
    no: 'RESOLUTION NO. 052-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF BARANGAYS ANONANG SUR, CARBON, LIBERTAD, AND NAILON, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-052-2025/',
  },
  {
    no: 'RESOLUTION NO. 051-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CEBU ROOSEVELT MEMORIAL COLLEGES COVERING THE IMPLEMENTATION OF ON.THEJOB TRATNTNG PROGRAM FOR EIGHTEEN (18) BSBA-FINANCIAL MANAGEMENT AND F|VE (s) BS-INFORMATION TECHNOLOGY-IV STUDENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-051-2025/',
  },
  {
    no: 'RESOLUTION NO. 050-2025',
    year: '2025',
    title:
      'RESOLUTION TO RECOGNIZE REV. FATHER LYNDON B. RUIZ FOR HIS OUTSTANDING ORIGINAL COMPOSITION, "TAMA NA, AYAW KO PAHILAI<A", ENTRY TO THE 43RD CEBU POPULAR MUSIC FESTTVAL ON JANUARY 17,2025IN CEBU CITY',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-050-2025/',
  },
  {
    no: 'RESOLUTION NO. 049-2025',
    year: '2025',
    title:
      'RESOLUTION TO CONGRATULATE MARY THERESE JADE DAMOS FOR WINNING THE BEST TNTERPRETER AWARD DURING THE 43RD CEBU POPULAR MUSIC FESTIVAL HELD AT UV GYM, CEBU CITY ON JANUARY 17, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-049-2025/',
  },
  {
    no: 'RESOLUTION NO. 048-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING FULL SUPPORT FOR THE PASSAGE OF 22 HOUSE BILLS IDENTIFIED HEREIN INTO A NATIONAL LAW THAT REGULATES OR BANS THE USE OF SINGLE-USE PLASTICS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-048-2025/',
  },
  {
    no: 'RESOLUTION NO. 047-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO RENEW THE MEMORANDUM OF AGREEMENT WITH LABTOX ANALYTICAL LABORATORY, INC. COVERING THE ENGAGEMENT FOR DRUG CONFIRMATORY TESTING OF DRUG SGREENING TESTS THAT YIELD POSITIVE RESULT PERFORMED BY THE CITY OF BOGO HEALTH OFFICE CLINICAL LABORATORY AND DIAGNOSTIC CENTER EFFECTIVE FOR YEARS 2025_2026',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-047-2025/',
  },
  {
    no: 'RESOLUTION NO. 046-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZETHE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH DR. JUDITO G. CABALLERO RE-HIRING HIM AS MEDTCAL PATHOLOGIST OF THE CITY OF BOGO EFFECTIVE JANUARY 1, 2O25..JUNE 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-046-2025/',
  },
  {
    no: 'RESOLUTION NO. 045-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH DON POTENCIANO CATARATA MEMORIAL NATIONAL HIGH SCHOOL COVERING THE IMPLEMENTATION OF WORK IMMERSION PROGRAM AS A COURSE REQUTREMENT FOR TWELVE (12) ELECTRTCAL TNSTALLATTON AND MAINTENANCE (ErM) SENTOR H|GH SCHOOL STUDENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-045-2025/',
  },
  {
    no: 'RESOLUTION NO. 044-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF BARANGAYS ODLOT, PANDAN, SANTO NINO, AND SANTO ROSARIO, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-044-2025/',
  },
  {
    no: 'RESOLUTION NO. 043-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF BARANGAYS BANBAN, CAYANG, COGON, AND LA PURISIMA CONCEPCION, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-043-2025/',
  },
  {
    no: 'RESOLUTION NO. 042-2025',
    year: '2025',
    title:
      'RESOLUTION ADOPTING THE LOCAL ANTI.CRIMINALTTY ACTION PLAN OF THE PHILIPPINE NATIONAL POLTCE FOR THE CITY OF BOGO FOR YEARS 2025-2028',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-042-2025/',
  },
  {
    no: 'RESOLUTION NO. 041-2025',
    year: '2025',
    title:
      'RESOLUTION URGING THE DEPARTMENT OF TRADE AND INDUSTRY, NATTONAL PRTVACY COMMISSION, CYBERCRIME INVESTIGATION AND COORDTNATING CENTER, AND PHILIPPINE NATIONAL POLICE. ANTI CYBERCRIME GROUP TO STRICTLY ENFORCE CONSUMER PROTECTION LAWS IN THE CONTEXT OF ONLINE TRANSACTIONS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-041-2025/',
  },
  {
    no: 'RESOLUTION NO. 040-2025',
    year: '2025',
    title:
      'RESOLUTION REMINDING ALL PARENTS TO NURTURE THEIR CHILDREN WITH POSITIVE PARENTING BY PROVIDING CARE, ATTENTION, GUIDANGE AND REINFORCING POSITIVE BEHAVIOR',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-040-2025/',
  },
  {
    no: 'RESOLUTION NO. 039-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CITY OF BOGO SENIOR HIGH SCHOOL COVERING THE IMPLEMENTATION OF WORK IMMERSION PROGRAM AS A COURSE REQUIREMENT FOR 83 STUDENTS ENROLLED IN VARIOUS STRANDS IDENTIFIED HEREIN',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-039-2025/',
  },
  {
    no: 'RESOLUTION NO. 038-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH ST. LOUISE DE MARILLAC COLLEGE OF BOGO, INC. COVERING THE IMPLEMENTATION OF ON-THE-JOB TRAINING PROGRAM FOR NINE (9) BSBA-FINANCIAL MANAGEMENT AND TWO (2) BS-INFORMATION TECHNOLOGY STUDENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-038-2025/',
  },
  {
    no: 'RESOLUTION NO. 037-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF BARANGAYS MARANGOG, POLAMBATO, AND TAYTAYAN, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-037-2025/',
  },
  {
    no: 'RESOLUTION NO. 036-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF BARANGAYS DAKIT, GAIRAN, GUADALUPE, AND LAPAZ, CITY OF BOGO FOR FISCAL YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-036-2025/',
  },
  {
    no: 'RESOLUTION NO. 035-2025',
    year: '2025',
    title:
      'RESOLUTION UPDATING THE CULTURAL HERITAGE PROPERTIES INVENTORY OF THE CITY OF BOGO AS OF DECEMBER,2024',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-035-2025/',
  },
  {
    no: 'RESOLUTION NO. 034-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING SUPPORT FOR THE PASSAGE OF SENATE BILL NO. 1286 KNOWN AS THE "TRANS-FAT FREE PHILIPPINES ACT',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-034-2025/',
  },
  {
    no: 'RESOLUTION NO. 033-2025',
    year: '2025',
    title:
      'RESOLUTION EXPRESSING DEEPEST SYMPATHY AND CONDOLENCES TO THE FAMILY OF FORMER HOUSE REPRESENTATIVE ATTY. CLAVEL ASAS.MARTINEZ',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-033-2025/',
  },
  {
    no: 'RESOLUTION NO. 032-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE PROVINCE OF CEBU, THROUGH THE OFFICE OF THE PROVINCIAL GOVERNOR, HONORABLE GOVERNOR GWENDOLYN F. GARCIA, FOR FINANCIAL ASSISTANCE IN THE AMOUNT OF ONE MILLION TWO HUNDRED FIVE THOUSAND TWO HUNDRED PESOS (PHP 1,205,200.00) FOR THE SUROY SUROY SUGBO NORTHERN ESCAPADE 2025 I N TH E CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-032-2025/',
  },
  {
    no: 'RESOLUTION NO. 031-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH ODLOT NATIONAL HIGH SCHOOL COVERING THE IMPLEMENTATION OF WORK IMMERSION PROGRAM A COURSE REQUIREMENT FOR NINETEEN (19) SENIOR HIGH SCHOOL STUDENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-031-2025/',
  },
  {
    no: 'RESOLUTION NO. 030-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT OF SERVICE WITH CEBECO II FOR THE ELECTRIFICATION AND POWER SUPPLY TO ENERGIZE THE DYNAMIC FOUNTAIN AT THE BOGO PUBLIC PLAZA IN BARANGAY SAN VICENTE',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-030-2025/',
  },
  {
    no: 'RESOLUTION NO. 029-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE SANGGUNIANG KABATAAN SUPPLEMENTAL BUDGET NO. 1 OF BARANGAY GAIRAN, CITY OF BOGO FOR FISCAL YEAR 2O24IN THE AMOUNT OF SEVEN HUNDRED THIRTY THOUSAND PESOS (pHp 730,000.00)',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-029-2025/',
  },
  {
    no: 'RESOLUTION NO. 028-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST FOR FINANCIAL ASSISTANCE FROM THE HONORABLE GOVERNOR GWENDOLYN F. GARCTA tN THE AMOUNT OF FIVE MILLION FIVE HUNDRED NINETEEN THOUSAND FORTY-FOUR AND 13/100 PESOS (PHP 5,519,044.13) FOR THE CONSTRUCTION OF MULTT-PURPOSE BUILDING IN BARANGAY BANBAN, CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-028-2025/',
  },
  {
    no: 'RESOLUTION NO. 027-2025',
    year: '2025',
    title:
      'RESOLUTION TO GRANT MONTHLY ALLOWANGE TO HEADS OF NATIONAL GOVERNMENT AGENCIES STATIONED IN THE CITY OF BOGO FOR YEAR 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-027-2025/',
  },
  {
    no: 'RESOLUTION NO. 026-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH DR. ROBBY B. ECH AVEZ COVERING HIS SERVICE RE-ENGAGEMENT AS PROFESSIONAL PSYCHOLOGTST UNDER THE CITY SOCIAL WELFARE AND DEVELOPMENT OFFICE, CITY OF BOGO EFFECTIVE FROM JANUARY I-JUNE 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-026-2025/',
  },
  {
    no: 'RESOLUTION NO. 025-2025',
    year: '2025',
    title:
      "RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH MARTLYN C. TERADO RE-HIRING HER AS TECH.VOC TRAINER FOR GARMENTS SECTOR UNDER THE BOGO LIVELIHOOD AND TECHNICAL SKTLLS (BOGO.LITES)'EFFECTTVE JANUARY 1,2025-,JUNE 30, 2025",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-025-2025/',
  },
  {
    no: 'RESOLUTION NO. 024-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORTZETHE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH JOCELYN C. TAN RE-HIRING HER AS TOURISM DEVELOPMENT OFFICER EFFECTIVE JANUARY 1,202h)UNE 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-024-2025/',
  },
  {
    no: 'RESOLUTION NO. 023-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH ENGR. RE O. MONTESCLAROS RE.HIRING HlM AS SYSTEM PROGRAMMER EFFECTIVE JANUARY 1, 2025-JUNE 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-023-2025/',
  },
  {
    no: 'RESOLUTION NO. 022-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT OF SERVICE WITH AILEEN S. MASONG HIRING HER AS TECH-VOC TRAINER FOR HILOT WELLNESS MASSAGE UNDER THE BOGO LIVELIHOOD AND TECHNICAL SKILLS (BOGO-LiTeS) EFFECTIVE JANUARY 1, 2025-JUNE 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-022-2025/',
  },
  {
    no: 'RESOLUTION NO. 021-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZETHE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH JANICE C. ILLUT RE.HIRING HER AS TECH. VOC TRAINER FOR TOURISM SECTOR UNDER THE BOGO LIVELIHOOD AND TECHNTCAL SKILLS (BOGO-LTTES) EFFECTTVE JANUARY 1, 2025-.JUNE 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-021-2025/',
  },
  {
    no: 'RESOLUTION NO. 020-2025',
    year: '2025',
    title:
      "RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT JOYMAR G. DIGNOS HIRING HtM AS TECHNICAL. VOCATIONAL TRAINER FOR HAIRDRESSING NC I! AND DRESSMAKING NC II UNDER BOGO LITES CENTER EFFECTIVE JANUARY 1, 2025-.'UNE 30,2025",
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-020-2025/',
  },
  {
    no: 'RESOLUTION NO. 019-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZETHE MAYOR TO ENTER INTO SERVTGE CONTRACT RENEWAL WITH MARK KEVIN T. DATTOL RE-HIRING HIM AS TECH.VOC TRAINER FOR AUTOMOTIVE LAND AND TRANSPORT SECTOR UNDER THE BOGO LIVELIHOOD AND TECHNTCAL SKILLS (BOGO-LITeS) EFFECTIVE JANUARY 1, 202S-JUNE 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-019-2025/',
  },
  {
    no: 'RESOLUTION NO. 018-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT WITH ISRAEL C. CAYABYAB HIRING HIM AS TECHNICAL VOCATIONAL TRAINER FOR ELECTRICAL INSTALLATION AND MATNTENANCE (EIM), REFRIGERATION, AIR CONDITIONING, AND OTHER RELATED TRAININGS UNDER BOGO LITES CENTER EFFECTIVE JANUARY 1, 2O25JUNE 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-018-2025/',
  },
  {
    no: 'RESOLUTION NO. 017-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVTCE CONTRACT RENEWAL WITH CHERYL C. CARDONA RE.HIRING HER AS TECH.VOC TRAINER IN THE METALS AND ENGINEERING SECTOR UNDER THE BOGO LIVELIHOOD AND TECHNICAL SKTLLS (BOGO-LiTeS) EFFECTIVE JANUARY 1,202*JUNE 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-017-2025/',
  },
  {
    no: 'RESOLUTION NO. 016-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH JOHNNELYN L. CAMAY RE-HIRING HER AS TECH.VOC TRAINER IN THE TOURSIM SECTOR UNDER THE BOGO L|VELIHOOD AND TECHNICAL SKILLS (BOGO-LiTeS) EFFECTIVE JANUARY 1, 2025-JUNE 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-016-2025/',
  },
  {
    no: 'RESOLUTION NO. 015-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO SERVICE CONTRACT RENEWAL WITH CAPT. LLOYD WALLY D. AGUANTA RE. HIRING HIM AS SENIOR HIGH SCHOOL TRAINER OF THE K TO 12 BASIC EDUCATION PROGRAM IN PRE.MARITIME EFFECTIVE JANUARY 1,2025-,JUNE 30, 2025',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-015-2025/',
  },
  {
    no: 'RESOLUTION NO. 014-2025',
    year: '2025',
    title:
      'RESOLUTION GRANTING ALLOWANCE TO THE CITY OF BOGO DELEGATES PARTICIPATING IN THE BATANG PINOY NATIONAL CHAMPIONSHIPS 2024 ON NOVEMBER 23-28,2024 IN PUERTO PRINCESA CITY, PALAWAN',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-014-2025/',
  },
  {
    no: 'RESOLUTION NO. 013-2025',
    year: '2025',
    title:
      'RESOLUTION INTERPOSING NO OBJECTION TO THE APPLICATION OF RONALD YAP QUINAIN TO OPERATE A LIMESTONE QUARRY OVER LOT NO.331-B WITH A TOTAL AREA OF 29,850 SQUARE METERS SITUATED IN SUDLONON, BARANGAY CAYANG, CITY OF BOGO UNDER QUARRY PERMIT ASSIGNED AND WAIVED IN HIS FAVOR BY ROLAND O. QUINAIN AND TO REPEAL RESOLUTION NO.257.2024',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-013-2025/',
  },
  {
    no: 'RESOLUTION NO. 012-2025',
    year: '2025',
    title:
      'RESOLUTION TO GRANT ONE-TIME ALLOWANCE TO THE PERSONNEL OF THE DEPARTMENT OF EDUCATION AND IDENTIFTED NATTONAL GOVERNMENT AGENCIES DETAILED IN THE CITY OF BOGO AT ONE THOUSAND PESOS (PHP 1,000.00) EACH FOR THE YEAR 2024',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-012-2025/',
  },
  {
    no: 'RESOLUTION NO. 011-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE SUPPLEMENTAL BUDGET OF BARANGAYS POLAMBATO, STO. ROSARIO, AND SUDLONON, CITY OF BOGO FOR FISCAL YEAR 2024',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-011-2025/',
  },
  {
    no: 'RESOLUTION NO. 010-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE SUPPLEMENTAL BUDGETS OF BARANGAYS LIBERTAD, MALINGIN, ODLOT AND PANDAN, CITY OF BOGO FOR FISCAL YEAR 2024',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-010-2025/',
  },
  {
    no: 'RESOLUTION NO. 009-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE SUPPLEMENTAL BUDGET OF BARANGAYS COGON, DON PEDRO, GUADALUPE, AND LAPAZ, CITY OF BOGO FOR FISCAL YEAR 2024',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-009-2025/',
  },
  {
    no: 'RESOLUTION NO. 008-2025',
    year: '2025',
    title:
      'RESOLUTION TO APPROVE THE SUPPLEMENTAL BUDGET OF BARANGAYS ANONANG SUR, BINABAG, CAYANG, DAKIT, GAIRAN AND STO. NIIIO, CITY OF BOGO FOR FISCAL YEAR 2024',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-008-2025/',
  },
  {
    no: 'RESOLUTION NO. 007-2025',
    year: '2025',
    title:
      'RESOLUTION TO EXPRESS FULL SUPPORT TO THE OPERATIONS OF THE CITY EXPLOSIVE ORDNANCE DISPOSAL AND CANINE UNIT BOGO (cEcu-Boco)',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-007-2025/',
  },
  {
    no: 'RESOLUTION NO. 006-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE HONORABLE GOVERNOR GWENDOLYN F. GARCIA TO EXTEND FINANGIAL ASSISTANCE IN THE AMOUNT OF SEVEN MILLION FIVE HUNDRED FORTY-SIX THOUSAND FIVE HUNDRED FIFTY.SEVEN AND 25I1OO PESOS (PHP 7,546,557.25) TO FUND THE TNSTALLATTON OF SOLAR STREETLIGHTS AT PUROKS 1-7 IN BARANGAY ANONANG SUR, CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-006-2025/',
  },
  {
    no: 'RESOLUTION NO. 005-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CEBU ROOSEVELT MEMORIAL COLLEGES COVERING THE IMPLEMENTATION OF ON.THEJOB TRATNING PROGRAM FOR STXTEEN (16) BSBA-F|NANCIAL MANAG EMENT-IV STUDENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-005-2025/',
  },
  {
    no: 'RESOLUTION NO. 004-2025',
    year: '2025',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH UNIVERSITY OF SOUTHERN pHtLtPPINES FOUNDATION (USPF) COVERING THE IMPLEMENTATION oF TNTERNSHIP PROGRAM FOR FOURTEEN (14) BS PHARMACY STUDENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-004-2025/',
  },
  {
    no: 'RESOLUTION NO. 003-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH JOVENCIO N. MASONG NATIONAL HIGH SCHOOL COVERING THE IMPLEMENTATION OF WORK IMMERSION PROGRAM AS A COURSE REQUIREMENT FOR TEN (10) SENIOR HIGH SCHOOL STUDENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-003-2025/',
  },
  {
    no: 'RESOLUTION NO. 002-2025',
    year: '2025',
    title:
      'RESOLUTION TO AUTHORIZETHE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CAYANG NATIONAL HIGH SGHOOL COVERING THE IMPLEMENTATION OF WORK IMMERSION PROGRAM AS A COURSE REQUIREMENT FOR srxTEEN (16) SENTOR HtcH SCHOOL STUDENTS',
    preview: 'https://cityofbogocebu.gov.ph/resolutton-no-002-2025/',
  },
  {
    no: 'RESOLUTION NO. 001-2025',
    year: '2025',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST HIS EXCELLENCY, PRESIDENT FERDINAND R. MARCOS JR., TO DECLARE JUNE 16, 2025 A LOCAL SPECIAL NON.WORKING HOLIDAY PURSUANT TO REPUBLIC ACT 9390 IN OBSERVANGE OF THE CHARTER DAY OF THE CITY OF BOGO',
    preview: 'https://cityofbogocebu.gov.ph/resolution-no-001-2025/',
  },
  {
    no: 'RESOLUTION NO. 239-2022',
    year: '2022',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE PROVINCE OF CEBU, THROUGH THE OFFICE OF THE PROVINCIAL GOVERNOR, HONORABLE GOVERNOR GWENDOLYN F. GARCIA, TO EXTEND FINANCTAL ASSISTANCE IN THE AMOUNT OF SIX MILLION NINE HUNDRED NINETY- SEVEN THOUSAND TWO HUNDRED TWO AND 32/100 PESOS (PHP 6,997,202.32) FOR PUBLIC INFRASTRUCTURE PROJECTS AT THE SITE OF THE CITY OF BOGO SCIENCE AND ARTS ACADEMY (CBSAA) IN BARANGAY COGON',
    preview:
      'https://drive.google.com/file/d/1wlrBbH_RusMbcrmXNmn4WDzz0jWE2tqz/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 237-2022',
    year: '2022',
    title:
      'RESOLUTION ADOPTING THE LOCAL INVESTMENT PLAN FOR HEALTH (LIPH) OF THE CITY OF BOGO FOR THE YEARS 2023-2025',
    preview:
      'https://drive.google.com/file/d/1A_Aw3BUXgWQAyv8O_w7ff35lkTIg9tl2/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 226-2022',
    year: '2022',
    title:
      'RESOLUTION ADOPTING THE LEGISLATIVE AGENDA OF THE 7TH SANGGUNIANG PANLUNGSOD OF THE CITY OF BOGO FOR THE TERM 2022-2025',
    preview:
      'https://drive.google.com/file/d/1pibIJFl7l3LozjSLRm5DBjqEoEQ8g38t/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 225-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH THE DEPARTMENT OF HEALTH. VII-CENTER FOR HEALTH DEVELOPMENT COVERING THE TRANSFER OF FUNDS TO THE CITY OF BOGO ALLOTTED FOR HEALTH EMERGENCY ALLOWANCE (HEA) TO LOCAL HEALTH CARE WORKERS AND NON-HEALTH CARE WORKERS INVOLVED IN THE RESPONSE TO HEALTH EMERGENCY RETROACTIVELY EFFECTIVE JULY 1, 2021',
    preview:
      'https://drive.google.com/file/d/1ON8HE-s6DkZ617oBWynf8o8kcR1ygz0r/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 224-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZETHE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH BARANGAY LAPAZ COVERING THE FINANCIAL ASSISTANCE IN THE AMOUNT OF SEVENTY-FIVE THOUSAND PESOS (PHP 75,000.00) FOR THE PURCHASE OF FURNITURE AND FIXTURES',
    preview:
      'https://drive.google.com/file/d/1RRzvlmdrjmHYElNs6x7gzrIL1WI4i24G/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 223-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH SALACOP CONSTRUCTION AND SUPPLY COVERING THE ROAD CONCRETING PROJECT FROM BARANGAY COGON TO PANDAN IN THE AMOUNT OF NINETEEN MILLION FOUR HUNDRED EIGHTY-NINE THOUSAND AND THREE HUNDRED THIRTY-EIGHT PESOS (PHP 19,489,338.00) SOURCED FROM THE TRUST FUND ON THE LOCAL GOVERNMENT SUPPORT FUND-FINANCIAL ASSISTANCE',
    preview:
      'https://drive.google.com/file/d/1sMYBo3wAaKyn-TNH_ryn-h0xSiOSiDSO/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 222-2022',
    year: '2022',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE SENATOR CHRISTOPHER LAWRENCE "BONG" GO TO EXTEND FINANCIAL ASSISTANCE IN THE AMOUNT OF ONE HUNDRED SEVENTY-FIVE MILLION PESOS (PHP 175,000,000.00) FOR THE ROAD NETWORK lN THE PROPOSED MIX-USE DEVELOPMENT PROJECT IN BARANGAY COGON, CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/1-o22YIT0RJ6jBsGRdxQSrCZg_0ljarAX/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 221-2022',
    year: '2022',
    title:
      'RESOLUTION FAVORABLY ENDORSTNG TO THE PHILIPPINE ECONOMIC ZONE AUTHORITY (PEZA) THE APPLICATION OF THE CITY OF BOGO FOR THE ESTABLISHMENT OF A SPECIAL ECONOMIC ZONE OVER THE PROPERTIES LOCATED IN BARANGAYS COGON, CAYANG, AND MALINGIN WITH A TOTAL AREA OF 131.576 HECTARES',
    preview:
      'https://drive.google.com/file/d/1WtZyGK_hMajwy0NLnzkxm-BVsitSM6An/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 220-2022',
    year: '2022',
    title:
      'RESOLUTION ADOPTING THE PUBLIC FINANCIAL MANAGEMENT AND IMPROVEMENT PLAN FOR YEAR 2022 OF THE CITY OF BOGO AND NOTING THE PFM ASSESSMENT REPORT COVERING THE YEAR 2021',
    preview:
      'https://drive.google.com/file/d/1p9TNSS0gG8S_5VKBdN4Q5afQTgwfCy2I/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 219-2022',
    year: '2022',
    title:
      'RESOLUTTON TO CONGRATULATE THE BOGO CITY POLICE STATION FOR WINNING THE SUGBUSOG SA ESTASYONAN-ROUND II BOTH IN THE DISTRICT AND PROVINCIAL LEVELS',
    preview:
      'https://drive.google.com/file/d/1rafV0C2pfvX-eVPfQRQZPD1EjkinhhcA/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 218-2022',
    year: '2022',
    title:
      'RESOLUTION TO CONGRATULATE BARANGAY GAIRAN, CITY OF BOGO FOR WINNING THE SUGBUSOG PROGRAM 2O22 AS BEST IMPLEMENTING BARANGAY-LARGE CATEGORY BOTH IN THE DISTRTCT AND PROVINCIAL LEVELS',
    preview:
      'https://drive.google.com/file/d/1a1SL6oCpxYhbGDcFgG60Z7ZpWI1XLcUK/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 217-2022',
    year: '2022',
    title:
      'RESOLUTION TO CONGRATULATE BARANGAY CAYANG, CITY OF BOGO FOR WINNING THE SUGBUSOG PROGRAM 2022 AS BEST IMPLEMENTING BARANGAY-MEDIUM CATEGORY BOTH IN THE DISTRICT AND PROVINCIAL LEVELS',
    preview:
      'https://drive.google.com/file/d/1WEz20J7dBvQhRNIyM7z_STpGOBBNZKqQ/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 216-2022',
    year: '2022',
    title:
      'RESOLUTTON TO TAKE JURISDICTION OVER THE ADMTNISTRATIVE ASPECT OF A COMPLAINT AGAINST SAMBAG BARANGAY CAPTAIN VIRGILIO TERADO JR., ET AL. FILED BY FERDINAND T. BATAL BEFORE THE OFFICE OF THE OMBUDSMAN-VISAYAS AND TO CONSTITUTE THE SANGGUNIANG PANLUNGSOD INTO AN AD HOC INVESTIGATING BODY',
    preview:
      'https://drive.google.com/file/d/1YKF8HHOwfeyphQLb3g50iwRpBA7Brgsn/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 215-2022',
    year: '2022',
    title:
      'RESOLUTION TO APPROVE THE SUPPLEMENTAL BUDGET OF BARANGAYS COGON, SAN VICENTE, AND TAYTAYAN, CITY OF BOGO FOR FISCAL YEAR 2022',
    preview:
      'https://drive.google.com/file/d/18HjRwbylm5Sach4kqsJlv_ns3PbWlip3/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 214-2022',
    year: '2022',
    title:
      'RESOLUTION TO APPROVE THE SUPPLEMENTAL BUDGET OF BARANGAY CARBON, CITY OF BOGO FOR FISCAL YEAR 2022 IN THE AMOUNT OF FIFTY-ONE THOUSAND SEVEN HUNDRED SEVENTY-EIGHT AND 41/100 PESOS ONLY (PHP 51,778.41)',
    preview:
      'https://drive.google.com/file/d/1fgza88hFwgoxdllZfNPqyF1RTNZvdcTv/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 213-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH THE PHILIPPINE DRUG ENFORCEMENT AGENCY COVERING THE ESTABLISHMENT AND OPERATION OF BALAY SILANGAN IN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/1KcW75xfwa351BOLp4qofi4i7nXD4oPB6/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 212-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH THE BOGO WATER DISTRICT COVERING THE TERMS ON THE TRANSFER OF METER STANDS AFFECTED BY THE ROAD CONCRETING PROJECT IN BARANGAYS LIBERTAD, MARANGOG, AND ODLOT UNDERTAKEN BY THE CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/1wJFhARGjBLhbxDJ3EkYs86qoMMyTHPol/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 211-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH BOGO WATER DISTRICT COVERING THE WATER SYSTEM PROJECT IN SITIO PANAS, BARANGAY SIOCON AT A COST OF ONE MILLION FIVE HUNDRED NINETY-THREE THOUSAND SEVEN HUNDRED FIVE PESOS (PHP 1,593,705.00)',
    preview:
      'https://drive.google.com/file/d/1FCmNgYcqilrpGL3bkV0jSdT76Kthl8XX/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 210-2022',
    year: '2022',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF BARANGAY SAMBAG, CITY OF BOGO FOR CALENDAR YEAR2O22',
    preview:
      'https://drive.google.com/file/d/1LL8GHKFwFNovj1RJPKnlc5wP5S1AHc27/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 209-2022',
    year: '2022',
    title:
      'RESOLUTION GONDEMNING IN THE STRONGEST TERMS THE GRUESOME KILLING OF JEANELLE MAEKYLLA S. ROYOS AND RESPECTFULLY REQUESTING PNP-BOGO FOR A SWIFT AND THOROUGH INVESTIGATION OF THE CASE',
    preview:
      'https://drive.google.com/file/d/1z43c4ExOpGLOR-bEbXb6t8w_XhSIvHlU/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 208-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO CONTRACT OF LEASE WITH KRISTINA JOY A. TIO AS REPRESENTATIVE PER SPECIAL POWER OF ATTORNEY FOR THE PURPOSE OF ESTABLISHING A BALAY SILANGAN EFFECTIVE DECEMBER 1, 2022-NOVEMBER 30, 2024',
    preview:
      'https://drive.google.com/file/d/1ZksotGiB2FKgWtoK8cnxnlM83wU1BbUf/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 207-2022',
    year: '2022',
    title:
      'RESOLUTION TO APPROVE THE PARTICIPATION OF THE CITY OF BOGO IN THE APPLICATION FOR QUALIFICATION AND SELECTION AS PILOT LGU UNDER THE LOCAL GOVERNANCE REFORM PROJECT (LGRP)',
    preview:
      'https://drive.google.com/file/d/1gfsNYTZC41-QFiBxi_ByyuS-yNJ668L-/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 206-2022',
    year: '2022',
    title:
      'RESOLUTTON AUTHORTZING JOSE NEIL D. LUMONGSOD AND QUENIE F. ARCABAL TO ENROLL THE THE "weAccess" FACILITY OF LAND BANK OF THE PHILIPPINES AND DESIGNATING THEM AS STGNATORIES THERETO AND TO REPEAL RESOLUTION NO. 100-2016',
    preview:
      'https://drive.google.com/file/d/1Lx0lT05VG83DopdzaJibU9Skr0wsbvsz/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 205-2022',
    year: '2022',
    title:
      'RESOLUTION TO COMMEND BOGO CITY POLICE STATION FOR BEING ADJUDGED AS THE BEST POLICE STATION-COMPONENT CITY CATEGORY FOR CALENDAR YEAR 2021',
    preview:
      'https://drive.google.com/file/d/1nG_AE6npDZVx3SmziKA1idxyfraEiFbn/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 204-2022',
    year: '2022',
    title:
      'RESOLUTION TO CONGRATULATE CHRTSTIAN "BABY FOLAYANG" TABUNAG FOR WINNING THE PHILIPPINE ENCUENTRO CHAMPIONSHIP SEARCH FOR FILIPINO HEROES WELTERWETGHT TITLE BELT',
    preview:
      'https://drive.google.com/file/d/1-nwOZjqcdlEiWWTaWOWMpPicWArGaj7O/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 203-2022',
    year: '2022',
    title:
      'RESOLUTION TO CONGRATULATE LEISLIE "SAKURA" REGALA FOR WINNING THE PHILIPPINE ENCUENTRO CHAMPIONSHIP SEARCH FOR FILIPINO HEROES STRAWWEIGHT FEMALE DIVISION',
    preview:
      'https://drive.google.com/file/d/10zZ2XNpKNh1UfETnWs_jp2qzGs_TdDs2/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 202-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE CITY MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH THE PHILIPPINE RED CROSS COVERING THE CONDUCT OF MOBILE BLOOD DONATION ACTIVITIES',
    preview:
      'https://drive.google.com/file/d/123linG3nc-6yxdaciQWpV4w7cJD4qxpu/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 201-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE CITY MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH THE DEPARTMENT OF HEALTH (DOH) CENTRAL VISAYAS CENTER FOR HEALTH DEVELOPMENT COVERING THE CONDUCT OF BLOOD DONATION RECRUITMENT ORIENTATION AND MOBILE BLOOD DONATION ACTIVITIES',
    preview:
      'https://drive.google.com/file/d/1vocES4ra2Iex-DTaC78oHSJo3GHuIW1k/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 200-2022',
    year: '2022',
    title:
      "RESOLUTTON TO DESIGNATE THREE (3) MEMBERS OF THE 7th SANGGUNIANG PANLUNGSOD TO REPRESENT IN THE RECONSTITUTED REGULATORY REFORM TEAM OF THE CITY OF BOGO PURSUANT TO MAYOR'S EXECUTIVE ORDER NO. 71 SERIES OF 2022 AND TO REPEAL RESOLUTION NO. 055-2020",
    preview:
      'https://drive.google.com/file/d/1KrmQp2TZDfbrOgbPrpVTmHPFF8UsaCVn/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 199-2022',
    year: '2022',
    title:
      "RESOLUTION RESPECTFULLY REQUESTING THE DEPARTMENT OF EDUCATION (DepEd)-DlVlSlON OF THE CITY OF BOGO, THROUGH THE OFFICE OF THE SCHOOLS DIVISION SUPERINTENDENT, TO INCORPORATE KUYAYANG INTO THE CURRICULUM BEING THE CITY'S OFFICIAL FOLK DANCE PURSUANT TO ORDINANCE NO. 037-2022",
    preview:
      'https://drive.google.com/file/d/17y2xW6dTeMSTIEjA3mEqjm1UDHfSya_t/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 198-2022',
    year: '2022',
    title:
      'RESOLUTION CONGRATULATING THE CITY OF BOGO SOFTBALL TEAM AND COACHING STAFF FOR WINNING THE CHAMPIONSHIP GAME IN THE BAKBAKAN ADLAW SA ORMOC OPEN SOFTBALL GIRL FAST PITCH TOURNAMENT HELD ON OCTOBER 14-18,2022 AT ORMOC CITY',
    preview:
      'https://drive.google.com/file/d/1J7Y7CTxzleT44EI-u60QNUcbEHXvEleD/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 197-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH RONALD B. BERBO COVERING THE DEPLOYMENT OF THE LATTER AS A VOLUNTEER EMERGENCY MEDICAL TECHNICIAN TRAINEE UNDER THE LOCAL DISASTER RISK REDUCTION AND MANAGEMENT (LDRRM) OFFICE',
    preview:
      'https://drive.google.com/file/d/1ZEDaydTeItEWTPHymq4x5JChPQBXNBRc/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 196-2022',
    year: '2022',
    title:
      'RESOLUTION TO ACCEPT ONE (1) AMBULANCE WITH EQUIPMENT DONATED BY THE DEPARTMENT OF HEALTH VII-CENTER FOR HEALTH DEVELOPMENT IN FAVOR OF THE CITY OF BOGO AND TO AUTHORIZE THE MAYOR TO SIGN THE DEED OF DONATION',
    preview:
      'https://drive.google.com/file/d/1I9rr17ASh55Pvdll_e6hqaY5ogEzlppV/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 195-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO CONTRACT WITH RDY CONSTRUCTOR COVERING THE CONSTRUCTION OF POLICE COMMUNITY PRECINCT AND CONCRETING OF PARKING AREA IN BARANGAY DAKIT IN THE AMOUNT OF ONE MILLION TWO HUNDRED THIRTY-FIVE THOUSAND ONE HUNDRED STXTY-FIVE AND 26/100 PESOS (PHP 1,235,165.26)',
    preview:
      'https://drive.google.com/file/d/1MyV5SlfiEDnSOZKMVR4iLZ4SQZL9RoCV/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 194-2022',
    year: '2022',
    title:
      'RESOLUTION TO ADOPT THE ANNUAL INVESTMENT PLAN OF THE CITY OF BOGO FOR FISCAL YEAR 2023 WITH A BUDGET REQUIREMENT OF THREE BILLION THREE HUNDRED FIFTY-FIVE MILLION FOUR HUNDRED FIVE THOUSAND PESOS (PHP 3,355,405,000.00)',
    preview:
      'https://drive.google.com/file/d/1Z8Hps-kbNHnOXY3_0UQk44_LaSu6S4d4/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 193-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF INCENTIVES TO BTMO PERSONNEL REPRESENTTNG THEIR FIFTY PERCENT (50%) SHARE OF FINES AND PENALTIES COLLECTED COVERING THE MONTHS OF JULY-SEPTEMBER 2022 PURSUANT TO ORDINANCE NO. 027-2021',
    preview:
      'https://drive.google.com/file/d/13d3hgO_bFW8G9MzcC4skYBYXyhAu9-8W/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 192-2022',
    year: '2022',
    title:
      'RESOLUTION TO APPROVE THE SUPPLEMENTAL BUDGET NO.II OF BARANGAY POLAMBATO FOR FISCAL YEAR 2022',
    preview:
      'https://drive.google.com/file/d/1q49GwuIL5HrF9_xo3GOgsYXuYzudOqLK/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 191-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH BARANGAY BANBAN COVERING THE FINANCIAL ASSISTANCE IN THE AMOUNT OF FIFTY-FIVE THOUSAND PESOS (PHP 55,000.00) FOR SOCIO-CULTURAL ACTIVITIES',
    preview:
      'https://drive.google.com/file/d/1wY9_U3y7fS--uSuq9g5HDMfe_UE8KeBt/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 190-2022',
    year: '2022',
    title:
      'RESOLUTION TO RECOGNIZE TAYTAYAN FARMERS ASSOCIATION (TAFA) AND KUGIHANG KABABAYEN-AN SA TAYTAYAN (KKST) AS DULY ACCREDITED ORGANIZATIONS IN THE CITY OF BOGO FOR LEGISLATIVE TERM 2022-2025',
    preview:
      'https://drive.google.com/file/d/1pwqXwgIJzxq0VeAHAKVGG6m_ZsX1X5kG/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 189-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE CITY MAYOR TO ENTER INTO MEMORANDUM OF UNDERSTANDING WITH THE DEPARTMENT OF SOCIAL WELFARE AND DEVELOPMENT (DSWD)-FIELD OFFICE VII COVERTNG THE IMPLEMENTATION OF SUPPLEMENTARY FEEDING PROGRAM (SFP) FOR GHILDREN AGED TWO TO FIVE (2-5)YEARS OLD ENROLLED IN THE CHILD DEVELOPMENT CENTERS IN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/1r72kyLwcaxFCSTerDON4WU8H3FDrphxH/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 188-2022',
    year: '2022',
    title:
      "RESOLUTION CONGRATULATING BOGOHANON VOLLEYBALLER, KENNRY A. MALINIS, FOR HIS WINNING SPIKES FOR NATIONAL UNIVERSTTY-STA. ELENA NATIONALS AGAINST CIGNAL HD SPIKERS IN THE 2022 SPIKERS' TURF OPEN CONFERENCE CHAMPIONSHIP GAME ON SEPTEMBER 3O-OCTOBER 2, 2022",
    preview:
      'https://drive.google.com/file/d/1Mk9iHe-7RdVR0no_vop6RWvFfUTm-tJ4/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 187-2022',
    year: '2022',
    title:
      'RESOLUTION TOGRANT ALLOWANCES TO THE BOGO CITY SOFTBALL PLAYERS PARTICIPATING IN THE BAKBAKAN ADLAW SA ORMOC OPEN SOFTBALL GIRLS FAST PITCH TOURNAMENT 2022 AND TO REPEAL RESOLUTION NO.178-2022',
    preview:
      'https://drive.google.com/file/d/1Si5E9tyaG7FcflJj4prEr1mXikyy0dxG/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 186-2022',
    year: '2022',
    title:
      'RESOLUTTON TO RECOGNIZE POLAMBATO UNITED RURAL WORKERS ASSOCIATION (PURWA) AND THREE (3) OTHERS AS DULY ACCREDITED ORGANIZATIONS IN THE CITY OF BOGO FOR LEGISLATIVE TERM 2022-2025',
    preview:
      'https://drive.google.com/file/d/14X7AFDmvOXWVcL03FXgxcDKef6elR_h_/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 185-2022',
    year: '2022',
    title:
      'RESOLUTION ADOPTING THE AMENDED DEVOLUTION TRANSITION PLAN (DTP) OF THE CITY OF BOGO FOR FTSCAL YEARS 2022-2024',
    preview:
      'https://drive.google.com/file/d/112duhK-3MbUMTkXo2hxGQkWTNk41bi1E/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 184-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE CITY MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH AMERICARES FOUNDATION INC. FORGING PARTNERSHIP IN THE IMPLEMENTATION OF MENTAL HEALTH AND PSYCHOSOCIAL SUPPORT SERVICES (MHPSS) PROJECT lN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/1uxJbMH8oWM_xsKaReKNnxi1en5J5S447/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 183-2022',
    year: '2022',
    title:
      'RESOLUTION TO ADOPT THE EXECUTIVE-LEGISLATIVE AND CAPACITY DEVELOPMENT AGENDA OF THE CITY OF BOGO FOR LEGISLATIVE TERM 2023-2025',
    preview:
      'https://drive.google.com/file/d/1BmnAEIgW6483NuCYrXu6iIJOvgVpb4Cz/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 182-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH THE CIVIL SERVICE COMMISSION-REGIONAL OFFICE VII COVERING THE TERMS OF DETAIL ARRANGEMENT OF PERSONNEL UNDER THE EMPLOY OF THE CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/1JaAab8zc6AJKm1zMqi7o7n_J0bsuXIz-/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 181-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CEBU ROOSEVELT MEMORIAL COLLEGES COVERING THE IMPLEMENTATION OF ON-THE-JOB TRAINING PROGRAM FOR THREE(3) BS PSYCHOLOGY-IV STUDENTS',
    preview:
      'https://drive.google.com/file/d/1MtnY69pliWrNHyjOcMwEZoG3d1CX5HId/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 180-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH CEBU TECHNOLOGICAL UNIVERSITY-DAANBANTAYAN CAMPUS SAN REMIGIO EXTENSION COVERING THE IMPLEMENTATTON OF ON-THE-JOB TRATNING PROGRAM FOR FIVE (5) BIT-ELECTRONICS TECHNOLOGY-IV STUDENTS',
    preview:
      'https://drive.google.com/file/d/18eFl1AhYk1-l2Y2-6R5CmwrT-v9pJe4A/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 179-2022',
    year: '2022',
    title:
      'RESOLUTION APPROVING THE SUPPLEMENTAL BUDGET NO. I OF BARANGAY SIOCON, CITY OF BOGO FOR FISCAL YEAR 2022',
    preview:
      'https://drive.google.com/file/d/15Y_W4xG_2fekGOacLL2nyhZ5WVNvQGDy/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 178-2022',
    year: '2022',
    title:
      'RESOLUTION GRANTING ALLOWANCE TO THE BOGO CITY SOFTBALL TEAM PARTICIPATING IN THE BAKBAKAN ADLAW SA ORMOC OPEN SOFTBALL GIRLS FAST PITCH TOURNAMENT 2022 ON OCTOBER 14-18, 2022 IN ORMOC CITY',
    preview:
      'https://drive.google.com/file/d/1PIZM2t2WZbSAZ13FLIp9TWcGAQK-Zeuf/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 177-2022',
    year: '2022',
    title:
      'RESOLUTION RESPECTFULLY REQUESTING THE HONORABLE SENATOR SHERWIN T. GATCHALIAN TO EXTEND FINANCIAL ASSISTANCE IN THE AMOUNT OF EIGHTY MILLION PESOS (PHP 80,000,000.00) FOR THE CONTTNUING IMPROVEMENT AND EXPANSION OF THE POLAMBATO PORT IN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/1HyofzKg24f0yqq8wIQfSjzS6JPfxgf4j/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 176-2022',
    year: '2022',
    title:
      'RESOLUTION TO GRANT ALLOWANCE TO THE TEACHING AND NON-TEACHING PERSONNEL OF DEPED-BOGO CITY DIVISION OFFICE FOR YEAR 2022 SOURCED FROM SPECIAL PURPOSE APPROPRIATION-ASSISTANCE TO NGAs',
    preview:
      'https://drive.google.com/file/d/1ZNvYJpq2bT6wBRQO7pRQpewAHrlbUz7x/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 175-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH BARANGAY PANDAN COVERING THE FINANCIAL ASSISTANCE IN THE AMOUNT OF ONE MILLION PESOS (PHP 1,000,000.00) FOR ACQUISITION OF OFFICE FURNITURE AND FIXTURES OF THE NEW BARANGAY HALL',
    preview:
      'https://drive.google.com/file/d/1dLMRLHR3CWV9gfgxy-NV_IYrogIbjF1D/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 174-2022',
    year: '2022',
    title:
      'RESOLUTION TO EXPRESS INTENT TO PARTTCIPATE IN THE PERFORMANCE COMMITMENT FOR HEALTH CARE INSTITUTION (Rev 3) FOR (PhilHealth Konsulta) PACKAGE AND TO SEEK PHILHEALTH ACCREDITATION FOR THE CONSULTATION SERVICES OF THE CITY OF BOGO HEALTH OFFICE',
    preview:
      'https://drive.google.com/file/d/1sRTKkvFSrND6kufLFN5WUfoYWsnmAANw/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 173-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH THE ENVIRONMENTAL MANAGEMENT BUREAU-REGION VII COVERING THE GRANT OF 2O-FOOTER CONTAINER VAN FOR INFECTIOUS WASTE DISPOSAL IN FAVOR OF THE CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/1ZVaRvEUFXN506_OMVgy1z1JHX4FVRXRa/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 172-2022',
    year: '2022',
    title:
      'RESOLUTION APPROVING SUPPLEMENTAL BUDGET NO. I OF BARANGAYS LA PURISIMA CONCEPCION AND LOURDES, CITY OF BOGO FOR FISCAL YEAR 2022',
    preview:
      'https://drive.google.com/file/d/1nP0lOPzokeqZ3bgqlcgREAOujZEu0NOW/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 171-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF UNDERSTANDING WITH THE INTELLECTUAL PROPERTY OFFICE OF THE PHTLTPPTNES (IPOPHL) COVERING THE ESTABLISHMENT OF INTELLECTUAL PROPERTY HELP DESK IN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/1DJwJBkEHvRxDZsfzdXIw7hPBFMyV4tQU/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 170-2022',
    year: '2022',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE DEPARTMENT OF BUDGET AND MANAGEMENT FOR FUNDING SUPPORT UNDER THE LOCAL GOVERNMENT SUPPORT FUND-FINANCIAL ASSTSTANCE (LGSF-FA) IN THE AMOUNT OF ONE HUNDRED SEVENTY-FIVE MILLION FIVE THOUSAND THREE HUNDRED SEVENTY-SEVEN AND 39/1OO PESOS (PHP 175,005,377.39) AND TO FAVORABLY ENDORSE THE PROPOSED ROAD OPENING AND CONCRETING PROJECT FOR THE ROAD NETWORK IN THE PROPOSED MIX-USE DEVELOPMENT OVER A 2O-HECTARE PROPERTY IN SITIO MAIHAO, BARANGAY COGON, CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/16mgHza6lXzaaqK0D2shxv62OL0vcO3zK/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 169-2022',
    year: '2022',
    title:
      'RESOLUTION TO DONATE LOT 2697-A-PART SITUATED IN MALINGIN IN FAVOR OF THE BUREAU OF JAIL MANAGEMENT AND PENOLOGY-BOGO AND TO AUTHORIZE THE MAYOR TO SIGN THE DEED OF DONATION',
    preview:
      'https://drive.google.com/file/d/1JuqTQGVR7m9ELqgQR0Qm5LrJiTfGnlTX/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 168-2022',
    year: '2022',
    title:
      'RESOLUTION TO RENEW THE PHILHEALTH ACCREDITATION OF BOGO CITY BIRTHING CENTER AND CITY OF BOGO HEALTH OFFICE AND THE INTENT TO PARTICIPATE IN THE PERFORMANCE COMMITMENT FOR HEALTH CARE INSTITUTION (Rev 3) FOR MATERNAL CARE PACKAGE AND TB DOTS PACKAGE PROVIDERS',
    preview:
      'https://drive.google.com/file/d/1SCwVzTxgWvE3QN1_xNrBLYGXykNA7Cv1/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 167-2022',
    year: '2022',
    title:
      'RESOLUTION TO RENEW THE PHILHEALTH ACCREDITATION OF LAPAZ BIRTHING AND HEALTH CENTER AND THE INTENT TO PARTICIPATE IN THE PERFORMANCE COMMITMENT FOR HEALTH CARE INSTITUTION',
    preview:
      'https://drive.google.com/file/d/1cIQh_o-8GJs5OcqZdb9DjtEKP22HkjZj/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 166-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF COOPERATION/UNDERSTANDING WITH THE LEGAL ALTERNATIVES FOR WOMEN (LAW) CENTER lNC. FOR THE IMPLEMENTATION OF THE MAGNA CARTA OF WOMEN AND SUCH OTHER LAWS GOVERNING WOMEN EMPOWERMENT AND GENDER AND DEVELOPMENT ADVOCACY',
    preview:
      'https://drive.google.com/file/d/1QXTC3RxgZWXAYO6hZ3njIKN2OBmIUcmq/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 165-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH THE CEBU TECHNOLOGICAL UNIVERSITY-DANAO CAMPUS COVERING THE IMPLEMENTATION OF ON-THE-JOB TRAINING PROGRAM FOR ONE (1) BIT-ELECTRICAL-IV STUDENT',
    preview:
      'https://drive.google.com/file/d/1dLE-nyWHZJ6q3tuVl4pDpCzOxcwsejlx/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 164-2022',
    year: '2022',
    title:
      'RESOLUTION APPROVING SUPPLEMENTAL BUDGET NO. I OF BARANGAY STO. ROSARIO FOR YEAR 2O22 IN THE AMOUNT OF ONE HUNDRED THIRTY-TWO THOUSAND THREE HUNDRED NINETY-FOUR AND 03/100 PESOS (PHP 132,394.03)',
    preview:
      'https://drive.google.com/file/d/1l4pmyN3bA7EK_8n2Jqmu_zW6ePWxdxDa/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 163-2022',
    year: '2022',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST THE DEPARTMENT OF BUDGET AND MANAGEMENT FOR FUNDING SUPPORT UNDER THE LOCAL GOVERNMENT SUPPORT FUND-FINANCIAL ASSISTANCE (LGSF-FA) IN THE AMOUNT OF TWENTY MILLION PESOS (PHP 20,000,000.00) AND TO FAVORABLY ENDORSE THE PROPOSED ROAD CONCRETING PROJECT FROM BARANGAY PANDAN TO GAIRAN, CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/1zf8EYXotdJOWD8EqD-P6mchieyJGnVvz/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 162-2022',
    year: '2022',
    title:
      'RESOLUTION TO ADOPT THE LOCAL DISASTER RISK REDUCTION AND MANAGEMENT FUND INVESTMENT PLAN OF THE CITY OF BOGO FOR CY 2023 WITH A BUDGETARY REQUIREMENT OF FIFTY-FIVE MILLION PESOS (PHP 55,000,000.00)',
    preview:
      'https://drive.google.com/file/d/1ub7rxvK1BkNfqWYVlNK3VfjrexcYDxXA/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 161-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO LETTER- AGREEMENT BY AND BETWEEN THE CITY OF BOGO AND THE DEVELOPMENT BANK OF THE PHILIPPINES COVERING THE AMENDMENT TO THE FINANCING MIX OF THE TERM LOAN FACILITY IN THE APPROVED PRINCIPAL AMOUNT OF SIXTY MILLION PESOS (PHP 60,000,000.00) FOR SMART CITY PROJECT AND ONE-STOREY PUBLIC MARKET BUILDING',
    preview:
      'https://drive.google.com/file/d/1X6ALNz-Ls2wce22Aa3VBIcclwvqtqzWc/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 160-2022',
    year: '2022',
    title:
      'RESOLUTION TO APPROVE THE SANGGUNIANG KABATAAN SUPPLEMENTAL BUDGET NO. I OF BARANGAYS LIBERTAD AND PANDAN, CITY OF BOGO FOR YEAR 2022',
    preview:
      'https://drive.google.com/file/d/1Xxo66fQbttXfrdSW85qemayXC9xJv8EC/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 159-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE CITY MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH BOGO-MEDELLIN MEDICAL CENTER COVERING THE ENGAGEMENT OF AMBULANCE SERVICE',
    preview:
      'https://drive.google.com/file/d/1ImB2JoutvzzxoURxkCHuZPuVS30C8VF2/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 158-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO CONTRACT WITH MA. DOLORES VERDIDA COVERING THE LEASE OF A 12-SQUARE METER LOT IN POLAMBATO PORT AREA FOR COMMERCIAL PURPOSE EFFECTIVE SEPTEMBER 16,2022-SEPTEMBER 16,2023',
    preview:
      'https://drive.google.com/file/d/1tBeC4tO0NtfTK0KcRIfsIfZUZ_F7Uxq7/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 157-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO CONTRACT WITH NERALYN T. MONTEJO COVERING THE LEASE OF A 12-SQUARE METER LOT IN POLAMBATO PORT AREA FOR COMMERCIAL PURPOSE EFFECTIVE SEPTEMBER 16,2022-SEPTEMBER 16,2023',
    preview:
      'https://drive.google.com/file/d/16CEm4--LilyjWuXohFI5L_lZiKlzhrut/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 156-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO CONTRACT WITH MARILYN A. MELENDRES COVERING THE LEASE OF A 12-SQUARE METER LOT IN POLAMBATO PORT AREA FOR COMMERCIAL PURPOSE EFFECTIVE SEPTEMBER 16, 2022-SEPTEMBER 16, 2023',
    preview:
      'https://drive.google.com/file/d/1T9-OxxYfj-Y4msWcsvtMusg4ew_NJRtL/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 155-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO CONTRACT WITH ALAN M. LAURNILLA COVERING THE LEASE OF A 12-SQUARE METER LOT IN POLAMBATO PORT AREA FOR COMMERCIAL PURPOSE EFFECTIVE SEPTEMBER 16, 2022-SEPTEMBER 16, 2023',
    preview:
      'https://drive.google.com/file/d/1udd5L2Ol5JeBhH3Xo2pZfmdJ3N1X5kKJ/view?usp=share_link',
  },
  {
    no: 'RESOLUTION NO. 154-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO CONTRACT WITH SHEILA MAE F. CARPE COVERING THE LEASE OF A 12-SQUARE METER LOT IN POLAMBATO PORT AREA FOR COMMERCIAL PURPOSE EFFECTIVE SEPTEMBER 16, 2022-SEPTEMBER 16, 2023',
    preview:
      'https://drive.google.com/file/d/1O_Qw4PKzIGzjFpufD3Tyy7ALGpCRqa1x/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 153-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZETHE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH BARANGAY BANBAN COVERTNG THE FINANCIAL ASSISTANCE IN THE AMOUNT OF SEVENTY-FIVE THOUSAND PESOS (PHP 75,OOO.OO) FOR THE PURCHASE OF FURNITURE AND FIXTURES',
    preview:
      'https://drive.google.com/file/d/1FgeYgEIjDosJvNuiZIx3ns9uqGx6SAvM/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 152-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZETHE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH BARANGAY SAMBAG COVERING THE FINANCIAL ASSISTANCE IN THE AMOUNT OF THIRTY THOUSAND PESOS (PHP 30,000.00) FOR PANAGSULO FESTTVAL PUROK DECORATION CONTEST',
    preview:
      'https://drive.google.com/file/d/1_VWNrI10l3aO1c-Gk74ZPQF_owFu5_ic/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 151-2022',
    year: '2022',
    title:
      'RESOLUTION TO APPROVE THE SUPPLEMENTAL BUDGET NO. I OF BARANGAY PANDAN FOR FY 2022IN THE AMOUNT OF NINETY-NINE THOUSAND PESOS (PHP 99,000.00)',
    preview:
      'https://drive.google.com/file/d/1_vYleXXrhCGglXe6KJl3HsNgDOw1VZGo/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 124-2022',
    year: '2022',
    title:
      'RESOLUTION TO RESPECTFULLY REQUEST FOR FINANCIAL ASSISTANCE FROM THE HONORABLE GOVERNOR GWENDOLYN F. GARCIA IN THE AMOUNT OF THREE MILLION PESOS (PHP 3,000,000.00) FOR OPENING OF ACCESS ROAD TO JOVENCIO N. MASONG NATIONAL HIGH SCHOOL FROM THE EXISTING SIMBUAWAN ROAD',
    preview:
      'https://drive.google.com/file/d/18OdvvYF6eIxmkLuiKQbVtWiKLVjo3d4w/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 123-2022',
    year: '2022',
    title:
      "RESOLUTION TO COMMEND MYCAH GO, TEAM CAPTAIN OF DE LA SALLE-COLLEGE OF SAINT BENILDE (CSB), FOR GRABBING THE MOST VALUABLE PLAYER (MVP) AWARD DURING THE RECENTLY CONCLUDED NATIONAL COLLEGIATE ATHLETIC ASSOCIATION (NCAA) SEASON 97 WOMEN'S VOLLEYBALL TOURNAMENT ON JULY 22,2022 AT THE FILOIL ECOOIL CENTER, SAN JUAN",
    preview:
      'https://drive.google.com/file/d/16B_yDVBYnF-rXRSWzKx8_mvs49tMF4wZ/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 122-2022',
    year: '2022',
    title:
      'RESOLUTION TO CONFIRM AND RATIFY THE USUFRUCT WITH THE BOGO WATER DISTRTCT COVERING THE CONSTRUCTION OF POLICE COMMUNITY PRECINCT OVER LOT NO. 2297-A IN BARANGAY DAKIT FOR PUBLIC USE AUTHORIZEO PURSUANT TO RESOLUTION NO. 074-2022',
    preview:
      'https://drive.google.com/file/d/1lfAulsm1Knbud7T3FlqsIv4e2ri57Di1/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 121-2022',
    year: '2022',
    title:
      'RESOLUTION TO COMMEND THE BOGO CITY POLICE STATION HEADED BY PLTCOL FLORENDO L. FAJARDO FOR BAGGING THE HIGHEST NUMBER OF ACCOMPLISHMENTS AMONG THE CITY POLICE STATIONS DURING THE 27th POLICE COMMUNITY RELATIONS MONTH CELEBRATION',
    preview:
      'https://drive.google.com/file/d/1V8-5pwEAIyCJSl4K2cjHVRVcRz3MT3iA/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 120-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE DISBURSEMENT OF TRUST FUND FOR THE RELEASE OF INCENTIVES TO BTMO PERSONNEL REPRESENTING THEIR FIFTY PERCENT (50%) SHARE OF FINES AND PENALTIES COLLECTED COVERING THE MONTHS OF APRIL, MAY, AND JUNE 2022 PURSUANT TO ORDINANCE NO. 027-2021',
    preview:
      'https://drive.google.com/file/d/1xRISnzaHEydy0ICa9Hg0I-92f_f48aOM/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 119-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO TRIPARTITE MEMORANDUM OF AGREEMENT WITH PHILIPPINE STATISTICS AUTHORITY AND DEPARTMENT OF INTERIOR AND LOCAL GOVERNMENT COVERING THE IMPLEMENTATION OF THE COMMUNITY BASED MONITORING SYSTEM PROGRAM IN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/19VPk8d81hALMIB1MXD7A7Lj3QPNGSXKd/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 118-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR TO ENTER INTO MEMORANDUM OF UNDERSTANDING WITH HYUNDAI ELECTRIC AND ENERGY SYSTEMS CO. LTD. COVENANTING THE TERMS OF ENGAGEMENT IN THE PROPOSED INDUSTRIAL AND GREEN ENERGY RELATED PROJECTS IN THE CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/1AvuWuGg1Ike26jvJKMzGdY5UpbfMJa74/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 117-2022',
    year: '2022',
    title:
      'RESOLUTION TO APPROVE THE BARANGAY TAX ORDINANCE NO. 01 SERIES OF 2022 OF BARANGAY POLAMBATO, CITY OF BOGO',
    preview:
      'https://drive.google.com/file/d/1Ni0QHrvR0nRVCF79rm-0L5XZM0UfRZWB/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 116-2022',
    year: '2022',
    title:
      'RESOLUTION TO AUTHORIZE THE MAYOR AND VICE-MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH BEATO TOMMASO MARIA FUSCO HOPE HOUSE INC. COVENANTING THE PROVISION OF ASSISTANCE TO CHILDREN IN NEED UNDER THE CARE OF THE LATTER',
    preview:
      'https://drive.google.com/file/d/1BgXe064NgJfNz3nGTuq-97O83158VKYf/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 115-2022',
    year: '2022',
    title:
      'RESOLUTION TO COMMEND HON. CRESCENCIO P. VERDIDA FOR HIS DEDICATED YEARS OF SERVICE AS A SANGGUNIANG PANLUNGSOD MEMBER IN THE CITY OF BOGO FOR THREE LEGISLATIVE TERMS',
    preview:
      'https://drive.google.com/file/d/10DGHXXo-IYwnfSAyFpStDFUTrmTEt6fW/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 114-2022',
    year: '2022',
    title:
      'RESOLUTION TO COMMEND HON. MARLITO G. OPORTO FOR HIS DEDICATED YEARS OF SERVICE AS A SANGGUNIANG PANLUNGSOD MEMBER IN THE CITY OF BOGO FOR THREE LEGISLATTVE TERMS',
    preview:
      'https://drive.google.com/file/d/1b_Frk8zOZdAgZKNcMXY-jEI3hrHuEd12/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 113-2022',
    year: '2022',
    title:
      'RESOLUTION TO COMMEND HON. JOSE BRATNARD Y. MAYOL FOR HIS DEDICATED YEARS OF SERVICE AS A SANGGUNIANG PANLUNGSOD MEMBER IN THE CITY OF BOGO FOR THREE LEGTSLATIVE TERMS',
    preview:
      'https://drive.google.com/file/d/1tyablzgmbiD9f09-_zGE87aFz3rb6Oa_/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 112-2022',
    year: '2022',
    title:
      'RESOLUTION TO APPROVE THE ANNUAL BUDGET OF BARANGAY STO. ROSARIO, CITY OF BOGO FOR C Y 2022',
    preview:
      'https://drive.google.com/file/d/1cXWeA2Z89KItPaW2Kr6l97ucEKdLzNme/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 111-2022',
    year: '2022',
    title:
      'RESOLUTION TO APPROVE THE SK SUPPLEMENTAL BUDGET NO. I OF BARANGAY ODLOT, CITY OF BOGO FOR FY 2022',
    preview:
      'https://drive.google.com/file/d/1KAe583s5ON2PboientPtn0Vvz8A9-3MJ/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 110-2022',
    year: '2022',
    title:
      'RESOLUTION TO APPROVE THE SUPPLEMENTAL BUDGET NO. I OF BARANGAY POLAMBATO FOR C Y 2022',
    preview:
      'https://drive.google.com/file/d/1xsvjxfY6yYDFPkAxJ6PJ0TjYzDGfnuka/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 108-2022',
    year: '2022',
    title:
      'RESOLUTION TO COMMEND FUSCHIA ANNE RAVENA FOR BRINGING HOME TO THE CITY OF BOGO THE CROWN OF MISS INTERNATIONAL QUEEN 2022',
    preview:
      'https://drive.google.com/file/d/1nhILVbKqHxcMv_hSAwmrmV6Jc8_b00sF/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 107-2022',
    year: '2022',
    title:
      'RESOLUTION AUTHORIZING THE MAYOR TO ENTER INTO MEMORANDUM OF AGREEMENT WITH FELIPE R. VERALLO MEMORIAL FOUNDATION, INC. COVERING THE IMPLEMENTATION OF ON-THE-JOB TRAINING PROGRAM FOR ONE (1) BS COMPUTER SCTENCE STUDENT TRATNEE',
    preview:
      'https://drive.google.com/file/d/11t39B-XxfF2KW_VrH6ImUSQTvIoMaFGV/view?usp=sharing',
  },
  {
    no: 'RESOLUTION NO. 105-2022',
    year: '2022',
    title:
      'RESOLUTION ADOPTING THE INTERNAL RULES OF PROCEDURE FOR THE 7th SANGGUNIANG PANLUNGSOD OF THE CITY OF BOGO FOR LEGISLATIVE TERM 2022-2025',
    preview:
      'https://drive.google.com/file/d/1pq6ObteoJwlreAfWUBdCdo90e0gKrKxu/view?usp=sharing',
  },
];
