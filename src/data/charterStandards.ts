/**
 * Service standards transcribed from the City of Bogo Citizens' Charter
 * ("Service Standard Procedures" pages published at
 * https://cityofbogocebu.gov.ph/citizens-charter/).
 *
 * Only what the charter prints is recorded here: client types, documentary
 * requirements, steps with the responsible desk, duration and fees. Where the
 * charter states no fee, `fee` is left out rather than estimated.
 */

export interface CharterStep {
  action: string;
  /** Desk or officer named in the charter's "Approach" column */
  desk?: string;
}

export interface CharterService {
  /** Anchor id used by /services/charter and the services directory links */
  id: string;
  service: string;
  description: string;
  office: string;
  officeSlug: string;
  clients: string;
  duration: string;
  fee?: string;
  requirements: string[];
  steps: CharterStep[];
  /** Directory category this service belongs to */
  categorySlug: string;
  /** Charter edition the standard was printed in */
  year: '2023' | '2016';
}

const TREASURER = {
  office: "City Treasurer's Office",
  officeSlug: 'city-treasurer',
} as const;

const ASSESSOR = {
  office: 'Office of the City Assessor',
  officeSlug: 'city-assessor',
} as const;

const CIVIL_REGISTRAR = {
  office: 'Office of the City Civil Registrar',
  officeSlug: 'city-civil-registrar',
} as const;

const HEALTH = {
  office: 'City Health Office',
  officeSlug: 'city-health-office',
} as const;

const CSWDO = {
  office: 'City Social Welfare and Development Office',
  officeSlug: 'cswdo',
} as const;

const SP = {
  office: 'Sangguniang Panlungsod Office',
  officeSlug: 'sangguniang-panlungsod',
} as const;

export const charterStandards: CharterService[] = [
  // --- City Treasurer's Office (2023) ---
  {
    id: 'treasurer-real-property-tax-collection',
    ...TREASURER,
    service: 'Real Property Tax Collection',
    description:
      'Pay the basic real property tax and Special Education Fund share on land, buildings, and machinery at the City Treasurer’s Office.',
    clients: 'Real property taxpayers',
    duration: '5 minutes',
    requirements: [
      'Tax Declaration Number or Lot Number',
      'Previous Official Receipt, if any',
    ],
    steps: [
      {
        action:
          'Present the Tax Declaration Number or Lot Number to the Land Tax Division so the tax due can be assessed',
        desk: 'Land Tax Division',
      },
      {
        action: 'Pay the assessed tax at the counter or teller',
        desk: 'Collecting Officer',
      },
      {
        action: 'Receive the tax clearance for release',
        desk: 'Collecting Officer',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'treasurer-business-permit-new',
    ...TREASURER,
    service: 'Business Permit Processing (New Application)',
    description:
      'Assess and settle business taxes and regulatory fees for a new Mayor’s Business Permit through the BPLO and City Treasurer’s Office.',
    clients: 'Proprietors, partnerships, and corporations',
    duration: '5 minutes',
    requirements: [
      'Barangay Clearance',
      'Community Tax Certificate',
      'DTI registration, for a sole proprietorship',
      'SEC registration, for a corporation or partnership',
      'Lease contract with the lessor’s permit',
      'PhilHealth and Pag-IBIG clearance',
    ],
    steps: [
      {
        action:
          'Present the filled-out application form to the Business Permits and Licensing Office for assessment of business taxes and regulatory fees',
        desk: 'BPLO',
      },
      {
        action: 'Pay the assessed taxes and fees at the counter or teller',
        desk: "City Treasurer's Office",
      },
      {
        action:
          'Return to the BPLO for issuance of the business permit and release of the plate and sticker',
        desk: 'BPLO',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'treasurer-business-permit-renewal',
    ...TREASURER,
    service: 'Business Permit Processing (Renewal)',
    description:
      'Renew the Mayor’s Business Permit and settle the year’s business taxes at the City Treasurer’s Office.',
    clients: 'Business permit holders',
    duration: '5 minutes',
    requirements: ['Barangay Clearance', 'Community Tax Certificate'],
    steps: [
      {
        action:
          'Present the filled-out application form to the Business Permits and Licensing Office for assessment of business taxes and regulatory fees',
        desk: 'BPLO',
      },
      {
        action: 'Pay the assessed taxes and fees at the counter or teller',
        desk: "City Treasurer's Office",
      },
      {
        action:
          'Return to the BPLO for issuance of the business permit and release of the plate and sticker',
        desk: 'BPLO',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'treasurer-fees-and-charges',
    ...TREASURER,
    service: 'Collection of Fees and Charges',
    description:
      'Settle regulatory fees, service charges, and other city impositions assessed by a department.',
    clients: 'Various clients',
    duration: '3 minutes',
    requirements: ['Assessment form'],
    steps: [
      {
        action: 'Present the assessment form to the counter or teller',
        desk: 'Collecting Officer',
      },
      {
        action:
          'Pay the regulatory fees and charges and keep the official receipt',
        desk: 'Collecting Officer',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'treasurer-disbursement',
    ...TREASURER,
    service: 'Disbursement of City Funds',
    description:
      'Release checks or cash advances against an approved voucher to suppliers, contractors, and employees.',
    clients: 'Suppliers, contractors, and employees',
    duration: '1–2 days',
    requirements: ['Approved disbursement voucher'],
    steps: [
      {
        action:
          'Present the approved voucher to the Disbursing Officer for issuance of a check or cash advance',
        desk: 'Disbursing Officer',
      },
      {
        action: 'Return after 1–2 days to claim the released check or cash',
        desk: 'Disbursing Officer',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },

  // --- Office of the City Assessor (2023) ---
  {
    id: 'assessor-transfer-of-ownership',
    ...ASSESSOR,
    service: 'Transfer of Ownership of Real Property',
    description:
      'Transfer a tax declaration to a new owner after a sale, donation, or judicial settlement, including consolidation, subdivision, and reclassification.',
    clients: 'Real property taxpayers',
    duration:
      '30 minutes for a simple transfer; 3 hours for consolidation or subdivision',
    requirements: [
      'BIR tax payments',
      'Deed of Conveyance (Deed of Sale)',
      'Judicial decree or Deed of Donation, whichever applies',
      'Tax Clearance',
      'Certified True Copy of the Tax Declaration',
      'Certification of landholding or improvement',
      'Sketch plan',
      'Official Receipt for the transfer fee and transfer tax',
    ],
    steps: [
      {
        action: 'Receive and examine the submitted documents',
        desk: 'Records Section',
      },
      {
        action:
          'Evaluate the documents and prepare the Tax Declaration or FAAS with its Property Index Number',
        desk: 'Assessment in-charge',
      },
      {
        action: 'Update the tax maps and property records',
        desk: 'Tax Mapping',
      },
      {
        action:
          'Record the transaction and forward it to the City Assessor for review and approval',
        desk: 'Records Section',
      },
      {
        action: 'Assign the Assessment Roll Property number',
        desk: 'Records in-charge',
      },
      {
        action:
          'Encode the approved records and release the Tax Declaration to the taxpayer',
        desk: 'Computer Section',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'assessor-building-machinery-appraisal',
    ...ASSESSOR,
    service: 'Building and Machinery Appraisal',
    description:
      'Request appraisal or reassessment of a building or machinery for a new or updated tax declaration.',
    clients: 'Building owners and administrators',
    duration: '1–3 days',
    requirements: ['Building plans', 'Building permit and occupancy permit'],
    steps: [
      {
        action:
          'Accept the request for building appraisal, reassessment, or issuance of a tax declaration once the documents are complete',
        desk: 'Receiving Clerk',
      },
      {
        action:
          'Conduct the ocular inspection, compute the assessment, and prepare the Tax Declaration or FAAS',
        desk: 'Assessment in-charge',
      },
      {
        action: 'Assign the Property Index Number',
        desk: 'Tax Mapping',
      },
      {
        action:
          'Record, encode, file, and release the Tax Declaration with the notice of assessment signed by the taxpayer',
        desk: 'Records Clerk',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'assessor-certified-true-copies',
    ...ASSESSOR,
    service: 'Certified True Copies of Tax Declarations',
    description:
      'Get a certified true copy of a real property tax declaration or assessment record.',
    clients: 'Owners, administrators, and lawyers',
    duration: '5 minutes',
    requirements: [
      'Name of the declared owner and the title number, Tax Declaration number, sketch plan, or lot number',
    ],
    steps: [
      { action: 'Fill out the request form', desk: 'Records Section' },
      {
        action: 'Pay the certification fee at the City Treasurer’s Office',
        desk: "City Treasurer's Office",
      },
      { action: 'Present the official receipt', desk: 'Records Section' },
      {
        action:
          'Have the copy stamped and signed by the City Assessor or Assistant',
        desk: 'City Assessor',
      },
      { action: 'Receive the certified true copy', desk: 'Records Section' },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'assessor-certification-no-improvement',
    ...ASSESSOR,
    service: 'Certification of No Improvement',
    description:
      'Secure a certification that a parcel has no declared improvement, commonly required for land transactions.',
    clients: 'Owners and administrators',
    duration: '1 hour within Poblacion; 3 hours for remote barangays',
    requirements: [
      'Deed of sale',
      'Tax Declaration',
      'Official Receipt of payment for real property tax',
    ],
    steps: [
      { action: 'Fill out the request form', desk: 'Records Section' },
      {
        action: 'Pay the fee at the City Treasurer’s Office',
        desk: "City Treasurer's Office",
      },
      {
        action:
          'Present the official receipt to the Assessment and Appraisal Section',
        desk: 'Assessment and Appraisal Section',
      },
      {
        action: 'Inspect the parcels and prepare the certification',
        desk: 'Assessment and Appraisal Section',
      },
      {
        action:
          'Have the certification stamped and signed by the City Assessor or Assistant',
        desk: 'City Assessor',
      },
      {
        action: 'File the duplicate and release the certification',
        desk: 'Records Section',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },

  // --- Office of the City Civil Registrar (2023) ---
  {
    id: 'civil-registrar-certificates',
    ...CIVIL_REGISTRAR,
    service: 'Issuance of Birth, Death, and Marriage Certificates',
    description:
      'Get a certified local copy of a birth, death, or marriage record from the City Civil Registrar.',
    clients: 'Document owner or an authorized representative',
    duration: '3 minutes',
    fee: 'Php 100.00 certification fee',
    requirements: [
      'Official Receipt for the certification fee',
      'Authorization from the document owner, if a representative is requesting',
    ],
    steps: [
      {
        action: 'Ask for the name, date, and purpose of the record',
        desk: 'Civil Registrar staff',
      },
      {
        action: 'Retrieve the record from the archives',
        desk: 'Civil Registrar staff',
      },
      {
        action:
          'Pay the Php 100.00 certification fee at the City Treasurer’s Office',
        desk: "City Treasurer's Office",
      },
      {
        action: 'Present the official receipt to claim the certificate',
        desk: 'Civil Registrar staff',
      },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'civil-registrar-registration',
    ...CIVIL_REGISTRAR,
    service: 'Registration of Birth, Death, and Marriage Documents',
    description:
      'Register a birth, death, or marriage document with the City Civil Registrar.',
    clients: 'Hospitals, midwives, parents, and other informants',
    duration: '5 minutes',
    fee: 'Php 65.00 registration fee',
    requirements: [
      'Birth: marriage certificate of the parents',
      'Birth: signature of the informant',
      'Birth: Official Receipt',
      'Death: death certificate signed by the barangay captain',
      'Death: signature of the City Health Officer',
      'Death: signature of the informant',
      'Death: Official Receipt',
      'Marriage: Certificate of No Marriage (CENOMAR)',
      'Marriage: marriage application',
      'Marriage: birth certificate of the applicant',
      'Marriage: Official Receipt',
    ],
    steps: [
      {
        action: 'Require complete data before the document is typed',
        desk: 'Civil Registrar staff',
      },
      {
        action: 'Review the documents with the informant present',
        desk: 'Civil Registrar staff',
      },
      {
        action:
          'Pay the Php 65.00 registration fee at the City Treasurer’s Office',
        desk: "City Treasurer's Office",
      },
      {
        action: 'Register the document and issue the duplicate copy',
        desk: 'Civil Registrar staff',
      },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'civil-registrar-ra-9048',
    ...CIVIL_REGISTRAR,
    service: 'Petition for Clerical Error or Change of First Name (RA 9048)',
    description:
      'File a petition to correct a clerical error or change a first name in a civil registry document.',
    clients:
      'Document owner, or a representative with a Special Power of Attorney',
    duration: '20 minutes',
    fee: 'Php 3,015.00 for change of first name; Php 1,015.00 for correction of a clerical error. Migrant petitioners pay Php 1,000.00 and Php 500.00 respectively.',
    requirements: [
      'Change of first name: NSO copy of the birth certificate',
      'Change of first name: baptismal certificate',
      'Change of first name: school record',
      'Change of first name: NBI clearance',
      'Change of first name: affidavit of employment or unemployment',
      'Change of first name: newspaper publication and processing fee',
      'Correction of clerical error: NSO copy of the birth certificate',
      'Correction of clerical error: baptismal certificate',
      'Correction of clerical error: school record',
      'Correction of clerical error: birth certificate of a parent or sibling',
      'Correction of clerical error: processing fee',
    ],
    steps: [
      {
        action: 'File the petition together with all supporting documents',
        desk: 'Civil Registrar staff',
      },
      {
        action:
          'Once the petition is affirmed by the Office of the Civil Registrar General, submit the Certificate of Finality to NSO Manila',
        desk: 'Civil Registrar staff',
      },
      {
        action: 'Pay the required fees at the City Treasurer’s Office',
        desk: "City Treasurer's Office",
      },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'civil-registrar-secpa-breqs',
    ...CIVIL_REGISTRAR,
    service: 'SECPA Requests through BREQS and Electronic Endorsement',
    description:
      'Request a security paper copy of a civil registry document through BREQS or an electronic endorsement to the NSO.',
    clients: 'Document owner',
    duration: '15 minutes',
    fee: 'Php 100.00 processing; Php 140.00 NSO copy of birth, marriage, or death; Php 195.00 CENOMAR; Php 115.00 electronic endorsement',
    requirements: [
      'Negative certification from the NSO, together with the document for electronic endorsement',
    ],
    steps: [
      {
        action:
          'Fill out the form correctly and completely (birth, death, marriage, or CENOMAR)',
        desk: 'Civil Registrar staff',
      },
      {
        action:
          'Receive the BREQS acknowledgement slip — one copy for the client, one for the BREQS user',
        desk: 'Civil Registrar staff',
      },
      {
        action: 'Pay the corresponding fees at the City Treasurer’s Office',
        desk: "City Treasurer's Office",
      },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'civil-registrar-late-registration',
    ...CIVIL_REGISTRAR,
    service: 'Late Registration of Birth, Death, or Marriage',
    description:
      'Register a birth, death, or marriage that was not recorded within the reglementary period.',
    clients: 'Document owner or an authorized representative',
    duration: '11 days, including the 10-day posting period',
    fee: 'Php 215.00 processing fee; Php 315.00 for advance registration',
    requirements: [
      'Birth: negative certificate from the NSO, for applicants below 18 years old',
      'Birth: baptismal certificate',
      'Birth: school records',
      'Birth: income tax return of the parents',
      'Birth: insurance policy',
      'Birth: medical records',
      'Birth: barangay captain certification',
      'Birth: certificate of marriage of the parents, if married; marriage certificate of the parents if not',
      'Birth: affidavit of two disinterested persons',
      'Death: negative certificate from the NSO',
      'Death: affidavit of delayed registration',
      'Death: authenticated copy of the certificate of burial, cremation, or other means of corpse disposal',
      'Marriage: negative certificate from the NSO',
      'Marriage: affidavit of delayed registration executed by the solemnizing officer or the person reporting, stating the exact place and date of marriage',
      'Marriage: certified copy of the application for marriage license bearing the date the license was issued, whenever applicable',
    ],
    steps: [
      {
        action: 'Submit all the requirements',
        desk: 'Civil Registrar staff',
      },
      {
        action:
          'Pay the processing fee at the City Treasurer’s Office (Php 215.00, or Php 315.00 for advance registration)',
        desk: "City Treasurer's Office",
      },
      {
        action: 'Wait for the 10-day posting before the document is registered',
        desk: 'Civil Registrar staff',
      },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'civil-registrar-legitimation',
    ...CIVIL_REGISTRAR,
    service: 'Legitimation by Subsequent Marriage',
    description:
      'Legitimize a child through the subsequent marriage of the parents and have the birth record amended.',
    clients: 'Parents of both parties',
    duration: '30 minutes, excluding the SECPA response',
    fee: 'Php 715.00 processing fee',
    requirements: [
      'Affidavit of Paternity or Acknowledgment (certified true copy)',
      'Joint affidavit of legitimation',
      'Certification of registration of the legal instrument',
      'Certified joint true copy of the birth certificate with remarks or annotation based on the legitimation by subsequent marriage',
      'Official Receipt',
    ],
    steps: [
      {
        action: 'Secure all the requirements',
        desk: 'Civil Registrar staff',
      },
      {
        action:
          'Verify the birth certificate at the NSO; if the result is negative, secure the certified true copy from the civil registrar where the child was registered',
        desk: 'Civil Registrar staff',
      },
      {
        action:
          'Verify the parents’ marriage contract at the NSO; if the result is negative, secure it from the civil registrar where the marriage was solemnized',
        desk: 'Civil Registrar staff',
      },
      {
        action:
          'Pay the Php 715.00 processing fee at the City Treasurer’s Office',
        desk: "City Treasurer's Office",
      },
      {
        action:
          'Endorse the documents to the Office of the Civil Registrar General',
        desk: 'Civil Registrar staff',
      },
      {
        action:
          'Wait for the SECPA response from OCRG-NSO (about 1 to 2 months)',
        desk: 'OCRG-NSO',
      },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'civil-registrar-adoption',
    ...CIVIL_REGISTRAR,
    service: 'Registration of Adoption',
    description:
      'Register a court decree of adoption and secure the amended birth certificate of the adopted child.',
    clients: 'Parents of both parties',
    duration: '30 minutes',
    requirements: [
      'Court Decree of Adoption',
      'Certification of Finality from the court',
      'NSO birth certificate',
      'Official Receipt',
    ],
    steps: [
      {
        action:
          'Register the court decree of adoption at the civil registrar where the court is functioning and secure a certified true copy of the decree',
        desk: 'Civil Registrar staff',
      },
      {
        action: 'Secure the certification of registration of the decree',
        desk: 'Civil Registrar staff',
      },
      {
        action:
          'Secure the certification of finality from the court that rendered the decision',
        desk: 'Court',
      },
      {
        action:
          'Secure the certified true copy of the amended birth certificate from the civil registrar where the birth is registered',
        desk: 'Civil Registrar staff',
      },
      {
        action:
          'Verify the original birth certificate at the NSO; if the NSO has no copy, the civil registrar endorses the original for official transmission',
        desk: 'Civil Registrar staff',
      },
      {
        action:
          'Fill out the application form for the amended birth certificate',
        desk: 'Civil Registrar staff',
      },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },

  // --- City Health Office (2016 edition) ---
  {
    id: 'health-medical-consultation',
    ...HEALTH,
    service: 'Medical Consultation',
    description:
      'Consult a City Health Office physician for diagnosis and treatment at the health center.',
    clients: 'Public',
    duration: '15 minutes',
    requirements: [],
    steps: [
      { action: 'Register at the midwife’s clinic', desk: 'Midwives' },
      {
        action:
          'The midwife records the patient’s chief complaints and takes the vital signs',
        desk: 'Midwives',
      },
      {
        action: 'Proceed to the Health Officer or doctor',
        desk: 'Physician',
      },
      {
        action:
          'The Health Officer examines the patient, makes the diagnosis, and gives the medication',
        desk: 'Physician',
      },
    ],
    categorySlug: 'health-services',
    year: '2016',
  },
  {
    id: 'health-immunization',
    ...HEALTH,
    service: 'Immunization',
    description:
      'Have a child vaccinated on the City Health Office immunization schedule.',
    clients: 'Public',
    duration: '20 minutes',
    requirements: ['Immunization Card'],
    steps: [
      {
        action: 'The mother registers her baby at the midwife’s clinic',
        desk: 'Midwives',
      },
      {
        action:
          'The midwife determines the correct vaccine and fills up the immunization card',
        desk: 'Midwives',
      },
      {
        action: 'The midwife weighs the child and records it on the card',
        desk: 'Midwives',
      },
      {
        action: 'The mother listens to the health teachings of the midwife',
        desk: 'Midwives',
      },
      {
        action: 'The midwife administers the vaccine to the child',
        desk: 'Midwives',
      },
    ],
    categorySlug: 'health-services',
    year: '2016',
  },
  {
    id: 'health-family-planning',
    ...HEALTH,
    service: 'Family Planning',
    description:
      'Get counselling and a family planning method from the City Health Office family planning nurse.',
    clients: 'Women 15–49 years old',
    duration: '30 minutes',
    requirements: [],
    steps: [
      {
        action: 'Register at the Family Planning Nurse',
        desk: 'Family Planning Nurse',
      },
      {
        action: 'The nurse gives advice and counsels the patient',
        desk: 'Family Planning Nurse',
      },
      {
        action:
          'The nurse explains the family planning method chosen by the patient',
        desk: 'Family Planning Nurse',
      },
    ],
    categorySlug: 'health-services',
    year: '2016',
  },
  {
    id: 'health-obstetrical-services',
    ...HEALTH,
    service: 'Obstetrical Services',
    description:
      'Prenatal care, delivery, and newborn care at the City Health Office.',
    clients: 'Pregnant women',
    duration: '30 minutes for prenatal care; delivery takes longer',
    requirements: ['Pre-natal Card'],
    steps: [
      {
        action: 'The pregnant woman registers at the midwife’s clinic',
        desk: 'Midwives',
      },
      {
        action: 'The midwife refers the pregnant woman to the Health Officer',
        desk: 'Midwives',
      },
      {
        action:
          'The Health Officer assesses the patient, including history taking and physical, abdominal, and internal examination',
        desk: 'Physician',
      },
      {
        action: 'The midwife admits the pregnant woman to the Labor Room',
        desk: 'Midwives',
      },
      {
        action: 'The midwife monitors the patient’s progress of labor',
        desk: 'Midwives',
      },
      {
        action:
          'The midwife delivers the newborn and performs routine newborn care',
        desk: 'Midwives',
      },
      {
        action: 'The midwife fills up the mother and baby documentation chart',
        desk: 'Midwives',
      },
      {
        action: 'The midwife rooms in the mother and baby in the Recovery Room',
        desk: 'Midwives',
      },
      {
        action: 'The midwife discharges the mother and baby',
        desk: 'Midwives',
      },
    ],
    categorySlug: 'health-services',
    year: '2016',
  },
  {
    id: 'health-tuberculosis-program',
    ...HEALTH,
    service: 'Tuberculosis Program',
    description:
      'Get assessed, tested, and treated for tuberculosis through the City Health Office.',
    clients: 'Public, particularly those with a cough lasting two weeks',
    duration: '25 minutes',
    requirements: [],
    steps: [
      { action: 'Register at the midwife’s clinic', desk: 'Midwives' },
      {
        action:
          'The midwife prepares the referral letter and records the vital health statistics',
        desk: 'Midwives',
      },
      { action: 'The Health Officer examines the patient', desk: 'Physician' },
      {
        action: 'Submit a sputum sample to the laboratory for examination',
        desk: 'Laboratory',
      },
      {
        action:
          'The Health Officer treats the patient once the sputum examination result is released',
        desk: 'Physician',
      },
    ],
    categorySlug: 'health-services',
    year: '2016',
  },
  {
    id: 'health-rabies-prevention',
    ...HEALTH,
    service: 'Rabies Prevention',
    description:
      'Have a dog bite assessed, the wound dressed, and anti-rabies vaccination given at the City Health Office.',
    clients: 'Public, with a dog bite',
    duration: '15 minutes',
    requirements: [],
    steps: [
      { action: 'Register at the midwife’s clinic', desk: 'Nurse' },
      {
        action:
          'The midwife writes the referral slip and takes the vital signs',
        desk: 'Nurse',
      },
      {
        action:
          'The physician assesses the bite site, dresses the wound, and gives the tetanus toxoid vaccine',
        desk: 'Physician',
      },
      {
        action:
          'The physician administers the anti-rabies vaccine, or sends the patient home if vaccination is not needed',
        desk: 'Physician',
      },
    ],
    categorySlug: 'health-services',
    year: '2016',
  },
  {
    id: 'health-laboratory-procedures',
    ...HEALTH,
    service: 'Laboratory Procedures',
    description:
      'Have laboratory tests done at the City Health Office laboratory on a physician’s request.',
    clients: 'Public',
    duration: '30 minutes',
    fee: 'Urinalysis Php 50.00; CBC Php 150.00; HepB Php 180.00; stool exam Php 30.00; FBS Php 100.00 (every Thursday); total cholesterol Php 120.00; blood typing Php 100.00; pregnancy test Php 100.00; HAV Php 350.00',
    requirements: ['Laboratory request from the physician'],
    steps: [
      {
        action:
          'Present the laboratory request from the physician to the medical technologist',
        desk: 'Medical Technologist',
      },
      {
        action: 'Pay the corresponding laboratory fee',
        desk: 'Laboratory Window',
      },
      { action: 'Submit the specimen', desk: 'Medical Technologist' },
      {
        action: 'The medical technologist examines the specimen',
        desk: 'Medical Technologist',
      },
      {
        action: 'The medical technologist releases the result',
        desk: 'Medical Technologist',
      },
    ],
    categorySlug: 'health-services',
    year: '2016',
  },
  {
    id: 'health-certificates-cards',
    ...HEALTH,
    service: 'Health Certificates, Medico-Legal Certificates, and Health Cards',
    description:
      'Secure a medical certificate, medico-legal certificate, or health card from the City Health Office.',
    clients: 'Public',
    duration: '15 minutes',
    fee: 'Medical certificate Php 50.00; medico-legal certificate Php 90.00; health card Php 50.00',
    requirements: ['Medico-legal: Police Blotter Report'],
    steps: [
      {
        action: 'Pay the corresponding fee at the Laboratory Window',
        desk: 'Laboratory Window',
      },
      {
        action: 'The midwife takes the client’s vital signs',
        desk: 'Midwives',
      },
      {
        action:
          'The Health Officer examines the client and releases the certificate or health card',
        desk: 'Physician',
      },
    ],
    categorySlug: 'health-services',
    year: '2016',
  },
  {
    id: 'health-sanitary-permit',
    ...HEALTH,
    service: 'Issuance of Sanitary Permit',
    description:
      'Secure the sanitary permit required for a business establishment in the City of Bogo.',
    clients: 'Business establishments',
    duration: '30 minutes',
    requirements: [
      'All workers in the establishment must have a Health Card (Php 50.00 each)',
    ],
    steps: [
      {
        action: 'Present the approved request to the sanitary inspector',
        desk: 'Sanitary Inspector',
      },
      {
        action: 'The sanitary inspector inspects the business establishment',
        desk: 'Sanitary Inspector',
      },
      {
        action: 'The sanitary inspector prepares the sanitary permit',
        desk: 'Sanitary Inspector',
      },
      {
        action: 'The Health Officer signs the sanitary permit',
        desk: 'Physician',
      },
      {
        action:
          'The sanitary inspector records the permit and releases it to the client',
        desk: 'Sanitary Inspector',
      },
    ],
    categorySlug: 'health-services',
    year: '2016',
  },
  {
    id: 'health-social-hygiene',
    ...HEALTH,
    service: 'Social Hygiene Services',
    description:
      'Confidential screening, laboratory examination, and treatment for sexually transmitted infections.',
    clients: 'Female clients',
    duration: '20 minutes',
    requirements: ['Health Card (Php 50.00)'],
    steps: [
      { action: 'Register at the nurse’s clinic', desk: 'Nurse' },
      { action: 'The nurse counsels the client', desk: 'Nurse' },
      {
        action: 'The nurse examines the client and takes a cervical smear',
        desk: 'Nurse',
      },
      {
        action: 'The medical technologist performs gram staining',
        desk: 'Medical Technologist',
      },
      {
        action:
          'The nurse refers the client to the Health Officer together with the laboratory result',
        desk: 'Nurse',
      },
      {
        action: 'The Health Officer treats and counsels the client',
        desk: 'Physician',
      },
    ],
    categorySlug: 'health-services',
    year: '2016',
  },
  {
    id: 'health-drug-testing',
    ...HEALTH,
    service: 'Drug Testing',
    description:
      'Take a drug test at the City Health Office laboratory for employment, school, or other requirements.',
    clients: 'Public',
    duration: '30 minutes',
    fee: 'Php 150.00 drug testing fee',
    requirements: [],
    steps: [
      {
        action: 'Fill out the application form',
        desk: 'Medical Technologist',
      },
      {
        action: 'Pay the Php 150.00 drug testing fee at the laboratory window',
        desk: 'Laboratory Window',
      },
      {
        action: 'Submit the urine specimen to the medical technologist',
        desk: 'Medical Technologist',
      },
      {
        action: 'The medical technologist releases the result',
        desk: 'Physician',
      },
    ],
    categorySlug: 'health-services',
    year: '2016',
  },

  // --- City Social Welfare and Development Office (2023) ---
  {
    id: 'cswdo-crisis-assistance',
    ...CSWDO,
    service: 'Aid in Crisis Situation',
    description:
      'Get cash assistance for an indigent household facing a medical or other crisis.',
    clients: 'Indigent individuals and families',
    duration: '1 day',
    requirements: ['Barangay Certificate of Indigency', 'Medical Abstract'],
    steps: [
      {
        action: 'Interview and assist the client',
        desk: 'CSWDO Social Worker',
      },
      { action: 'Give the requirements', desk: 'CSWDO Social Worker' },
      { action: 'Submit the requirements', desk: 'Client' },
      { action: 'Issuance of cash assistance', desk: 'CSWDO Social Worker' },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'cswdo-sectoral-id',
    ...CSWDO,
    service: 'Senior Citizen, PWD, and Solo Parent ID',
    description:
      'Apply for the identification card issued to senior citizens, persons with disability, and solo parents.',
    clients: 'Senior citizens, persons with disability, and solo parents',
    duration: '45 minutes',
    requirements: [
      'Filled-out application form',
      '1 ID picture',
      'Residence certificate',
    ],
    steps: [
      { action: 'Issuance of the OSCA form', desk: 'CSWDO Social Worker' },
      { action: 'Giving of requirements', desk: 'CSWDO Social Worker' },
      { action: 'Submission of the requirements', desk: 'Client' },
      { action: 'Issuance of the card', desk: 'CSWDO Social Worker' },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'cswdo-purchase-booklet',
    ...CSWDO,
    service: 'Senior Citizen and PWD Purchase Booklet and Purchase Slip',
    description:
      'Claim the purchase booklet and purchase slip used for the senior citizen and PWD discount.',
    clients: 'Senior citizen card holders and PWD card holders',
    duration: '5 minutes',
    requirements: ['Senior Citizen ID', 'Person with Disability ID'],
    steps: [
      {
        action: 'Present the identification card',
        desk: 'CSWDO Social Worker',
      },
      {
        action: 'Issuance of the purchase booklet or purchase slip',
        desk: 'CSWDO Social Worker',
      },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'cswdo-indigency-certificate',
    ...CSWDO,
    service: 'Certificate of Indigency (PAO/PCSO)',
    description:
      'Secure the certificate of indigency required by the Public Attorney’s Office or the Public Custodian’s Office.',
    clients: 'Indigent individuals',
    duration: '1 hour',
    requirements: ['Barangay Certificate of Indigency'],
    steps: [
      {
        action: 'Assess and interview the client',
        desk: 'CSWDO Social Worker',
      },
      { action: 'Conduct the client survey', desk: 'CSWDO Social Worker' },
      { action: 'Issuance of the certification', desk: 'CSWDO Social Worker' },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'cswdo-burial-assistance',
    ...CSWDO,
    service: 'Burial Assistance',
    description:
      'Request burial assistance for a deceased member of an indigent family.',
    clients: 'Indigent families',
    duration: '10–15 days',
    requirements: ['Death Certificate', 'Halad Tabang Card'],
    steps: [
      {
        action: 'Present the Death Certificate',
        desk: 'CSWDO Social Worker',
      },
      {
        action: 'Interview for the case summary',
        desk: 'CSWDO Social Worker',
      },
      {
        action: 'Assess and interview the client',
        desk: 'CSWDO Social Worker',
      },
      { action: 'Issuance of the assistance', desk: 'CSWDO Social Worker' },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'cswdo-day-care',
    ...CSWDO,
    service: 'Day Care Centers',
    description:
      'Enroll a child in a barangay day care center supervised by the CSWDO.',
    clients: 'Children 3–4 years old',
    duration: '2 hours',
    requirements: ['Filled-out intake form of the child'],
    steps: [
      {
        action: 'Enrolment of the child at the day care center',
        desk: 'Day Care Teacher',
      },
      { action: 'Start of classes', desk: 'Day Care Teacher' },
    ],
    categorySlug: 'education',
    year: '2023',
  },
  {
    id: 'cswdo-fire-victim-assistance',
    ...CSWDO,
    service: 'Fire Victim Assistance',
    description:
      'Get assistance as a victim of a fire incident affecting your household.',
    clients: 'Victims of fire',
    duration: 'Depends on the assistance needed',
    requirements: [
      'Barangay Clearance of Indigency',
      'Certification from the Fire Department',
    ],
    steps: [
      {
        action: 'Survey for victims of fire',
        desk: 'CSWDO Social Worker',
      },
      { action: 'Submit the fire report', desk: 'Client' },
      { action: 'Interview the client', desk: 'CSWDO Social Worker' },
      { action: 'Process the documents', desk: 'CSWDO Social Worker' },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'cswdo-calamity-assistance',
    ...CSWDO,
    service: 'Assistance to Calamity Victims',
    description:
      'Get assistance after a calamity or disaster affecting your household.',
    clients: 'Victims of calamity',
    duration: 'Depends on the assistance needed',
    requirements: ['Filled-out Family Intake Form'],
    steps: [
      {
        action: 'Survey for victims of calamity',
        desk: 'CSWDO Social Worker',
      },
      {
        action: 'Assess their immediate needs',
        desk: 'CSWDO Social Worker',
      },
      {
        action: 'Take the immediate family information',
        desk: 'CSWDO Social Worker',
      },
      { action: 'Provide the assistance needed', desk: 'CSWDO Social Worker' },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'cswdo-juvenile-delinquent',
    ...CSWDO,
    service: 'Assistance to Juvenile Delinquents (CICL)',
    description:
      'Get intervention for a minor in conflict with the law, including counselling and referral.',
    clients: 'Minors in conflict with the law',
    duration: '4 hours',
    requirements: ['Police report or referral letter'],
    steps: [
      {
        action: 'Interview and assess the client',
        desk: 'CSWDO Social Worker',
      },
      {
        action: 'Give counselling to the family and the minor child',
        desk: 'CSWDO Social Worker',
      },
      {
        action: 'Turn over the client to parents or relatives',
        desk: 'CSWDO Social Worker',
      },
      {
        action: 'Referral to the appropriate agency',
        desk: 'CSWDO Social Worker',
      },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'cswdo-vawc',
    ...CSWDO,
    service: 'Violence Against Women and Children (VAWC)',
    description:
      'Get assistance, counselling, and referral for a woman or child who has experienced violence.',
    clients: 'Women and children',
    duration: '4 hours',
    requirements: ['Police report or referral letter'],
    steps: [
      {
        action: 'Interview and assist the client',
        desk: 'CSWDO Social Worker',
      },
      { action: 'Give counselling to the client', desk: 'CSWDO Social Worker' },
      {
        action: 'Referral to the appropriate agency',
        desk: 'CSWDO Social Worker',
      },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },

  // --- Sangguniang Panlungsod Office (2023) ---
  {
    id: 'sp-subdivision-memorial-park',
    ...SP,
    service: 'Subdivision and Memorial Park Application',
    description:
      'Apply for council approval of a simple or complex subdivision, or of a memorial park, through the Sangguniang Panlungsod.',
    clients: 'Lot sellers and buyers',
    duration: '30 days and 2 session weeks',
    requirements: [
      'Simple subdivision: evaluation form from the CPDO',
      'Simple subdivision: application (6 copies)',
      'Simple subdivision: sketch plan with technical description (6 copies)',
      'Simple subdivision: vicinity map drawn by a geodetic engineer',
      'Simple subdivision: business clearance',
      'Simple subdivision: tax declaration',
      'Simple subdivision: tax clearance',
      'Simple subdivision: barangay clearance',
      'Simple subdivision: land title',
      'Simple subdivision: deed of sale or partition',
      'Simple subdivision: MEDAL certification from the Department of Agriculture',
      'Complex subdivision, preliminary: the simple subdivision requirements, plus a site development plan',
      'Complex subdivision, final: final evaluation from the CPDO',
      'Complex subdivision, final: application (6 copies)',
      'Complex subdivision, final: topographic map',
      'Complex subdivision, final: road plan',
      'Complex subdivision, final: storm drainage and sewer system',
      'Complex subdivision, final: water system layout',
      'Complex subdivision, final: water site grading plan',
      'Complex subdivision, final: project study',
      'Complex subdivision, final: income statement',
      'Complex subdivision, final: income tax return for the last 3 years',
      'Complex subdivision, final: bill of materials and cost estimates',
      'Complex subdivision, final: permit to drill from the Bogo Water District',
      'Complex subdivision, final: traffic impact assessment',
    ],
    steps: [
      {
        action:
          'The application is received from the City Planning and Development Office and calendared for the next available session',
        desk: 'Records Officer',
      },
      {
        action:
          'The application is referred to the appropriate committee, which has 30 days to study and evaluate it',
        desk: 'Committee',
      },
      {
        action:
          'If the committee review is favourable, the committee chair authors a resolution of approval; if not, the application returns to the CPDO and the applicant may re-apply after complying with the deficiencies',
        desk: 'Committee Chair',
      },
      {
        action:
          'The resolution of approval is drafted and calendared for agenda',
        desk: 'Technical Affairs Unit',
      },
      {
        action:
          'The resolution is printed after the minutes are adopted in the following session',
        desk: 'Secretary to the Sangguniang Panlungsod',
      },
    ],
    categorySlug: 'housing-land-use',
    year: '2023',
  },
  {
    id: 'sp-fish-corral-fry',
    ...SP,
    service:
      'Exclusive Privilege for Fish Corral or Fish Pen and Catching of Fry',
    description:
      'Apply for the council franchise to build and operate a fish corral or fish pen, or to catch fry, in Bogo waters.',
    clients: 'Interested fishers',
    duration: '30 days and 2 session weeks',
    requirements: [
      'Fish pen or coral: letter of intent describing the fish pen or coral, its size, and the fish to be cultured',
      'Fish pen or coral: vicinity map indicating the distance from other existing pens or corals and from other offshore and onshore landmarks',
      'Fish pen or coral: materials used and project cost',
      'Fish pen or coral: other requirements the committee may require',
      'Catching fry: letter of intent indicating the kind of fry, number of fry to catch, location, and purpose',
      'Catching fry: other requirements the committee may require',
    ],
    steps: [
      {
        action:
          'The letter of intent is received and forwarded to the City Planning and Development Office for review',
        desk: 'Records Officer',
      },
      {
        action:
          'The application is calendared for agenda in the next available session and referred to the appropriate committee, which has 30 days to study and evaluate it',
        desk: 'Committee',
      },
      {
        action: 'Steps 3 to 5 of the subdivision application are observed',
        desk: 'Sangguniang Panlungsod',
      },
    ],
    categorySlug: 'agriculture-fisheries',
    year: '2023',
  },
  {
    id: 'sp-accreditation',
    ...SP,
    service:
      "Accreditation of People's Organizations, NGOs, Associations, and Clubs",
    description:
      'Seek council accreditation for a people’s organization, NGO, association, or club, commonly needed for ENR applications.',
    clients: 'Interested sectors',
    duration: '30 days and 2 session weeks',
    requirements: [
      'Endorsement from the CPDO',
      'Zoning clearance',
      'Business clearance',
      'FLA, MSA, or OLP application filed with the DENR',
      'DENR certification that the land is alienable and disposable',
      'Barangay resolution endorsing the application',
      'Sketch map with technical description',
      'Environmental Compliance Certificate (ECC)',
    ],
    steps: [
      {
        action:
          'The application is received and calendared in the next available session',
        desk: 'Records Officer',
      },
      {
        action: 'The application is referred to the appropriate committee',
        desk: 'Committee',
      },
      {
        action: 'Steps 3 to 5 of the subdivision application are observed',
        desk: 'Sangguniang Panlungsod',
      },
    ],
    categorySlug: 'social-welfare',
    year: '2023',
  },
  {
    id: 'sp-legislative-document-request',
    ...SP,
    service: 'Legislative Document Request',
    description:
      'Request a certified copy of a council document — a resolution, ordinance, or committee report.',
    clients: 'Interested individuals',
    duration:
      'Same day at the records counter; calendared requests follow the 30-day and 2-session-week cycle',
    requirements: ['Filled-out request form', 'Official Receipt of payment'],
    steps: [
      {
        action: 'The requisitioner files the Document Request Form',
        desk: 'Records Officer',
      },
      {
        action:
          'The records officer or attending personnel retrieves, photocopies, and certifies the document',
        desk: 'Records Officer',
      },
      {
        action: 'Payment is settled at the City Treasurer’s Office',
        desk: "City Treasurer's Office",
      },
      { action: 'The document is released', desk: 'Records Officer' },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'sp-request-for-resolution',
    ...SP,
    service: 'Request for a Resolution',
    description:
      'Ask the council to adopt a resolution on a matter affecting your group or sector.',
    clients: 'Interested individuals and sectors',
    duration: '2 session weeks',
    requirements: [
      'Filled-out form',
      'Pertinent data and supporting documents',
    ],
    steps: [
      {
        action:
          'The requesting party fills out the Legislative Request Form and forwards it, with the supporting documents, to the Technical Affairs Unit for drafting',
        desk: 'Technical Affairs Unit',
      },
      {
        action:
          'The resolution is calendared for agenda in the next available session',
        desk: 'Secretary to the Sangguniang Panlungsod',
      },
      {
        action:
          'Once approved, the resolution is printed after the minutes are adopted in the following session (session every Wednesday; agenda cut-off every Thursday)',
        desk: 'Secretary to the Sangguniang Panlungsod',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'sp-request-for-ordinance',
    ...SP,
    service: 'Request for an Ordinance',
    description:
      'Propose an ordinance and follow it through the council’s three readings.',
    clients: 'Interested individuals and sectors',
    duration: '30 days and 2 session weeks',
    requirements: [
      'Filled-out form',
      'Pertinent data and supporting documents',
    ],
    steps: [
      {
        action:
          'The requesting party fills out the Legislative Request Form and forwards it to the Technical Affairs Unit for drafting',
        desk: 'Technical Affairs Unit',
      },
      {
        action:
          'The ordinance is calendared for first reading in the next available session and referred to a committee, which has 30 days to study and evaluate it',
        desk: 'Committee',
      },
      {
        action:
          'The ordinance is calendared for second reading and deliberated on plenary',
        desk: 'Sangguniang Panlungsod',
      },
      {
        action: 'The ordinance is calendared for third reading for voting',
        desk: 'Sangguniang Panlungsod',
      },
      {
        action:
          'If favourable, the ordinance is printed after the minutes are adopted in the following session; if not, it is archived',
        desk: 'Secretary to the Sangguniang Panlungsod',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },

  // --- Bogo Public Market Administration (2023) ---
  {
    id: 'market-stall-clearance',
    office: 'Bogo Public Market Administration',
    officeSlug: 'public-market',
    service: 'Stall Clearance Certification',
    description:
      'Secure the market administration’s clearance or certification for a stall, promotion, or market activity.',
    clients: 'Stallholders and vendor suppliers',
    duration: '10 minutes',
    requirements: [],
    steps: [
      { action: 'Receive the request', desk: 'Market Administration' },
      {
        action: 'Determine and assess the request',
        desk: 'Market Administration',
      },
      {
        action: 'Issue the clearance or certification',
        desk: 'Market Administration',
      },
      {
        action:
          'Plan and prepare for the activity in case of promotions and events',
        desk: 'Market Administration',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'market-lease-of-contract',
    office: 'Bogo Public Market Administration',
    officeSlug: 'public-market',
    service: 'Lease of Contract for Market Stalls',
    description: 'Sign the lease contract for a stall in a Bogo public market.',
    clients: 'Stallholders',
    duration: '10 minutes',
    requirements: ['Contract of Lease'],
    steps: [
      { action: 'Receive the request', desk: 'Market Administration' },
      {
        action: 'Issue a pre-printed contract and have it signed',
        desk: 'Market Administration',
      },
      {
        action: 'Notify the stallholder when approved',
        desk: 'Market Administration',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'market-complaints',
    office: 'Bogo Public Market Administration',
    officeSlug: 'public-market',
    service: 'Complaints of Stallholders and the Buying Public',
    description:
      'File a complaint about market conditions, vendors, or prices with the market administration.',
    clients: 'Stallholders and the buying public',
    duration: '1 hour',
    requirements: ['Contract of Lease'],
    steps: [
      { action: 'Receive the request', desk: 'Market Administration' },
      {
        action: 'Evaluate the need or complaint',
        desk: 'Market Administration',
      },
      {
        action:
          'Coordinate with the responsible agencies or department if needed',
        desk: 'Market Administration',
      },
      {
        action: 'Plan and prepare the course of action',
        desk: 'Market Administration',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'market-illegal-vendors',
    office: 'Bogo Public Market Administration',
    officeSlug: 'public-market',
    service: 'Monitoring Illegal and Transient Vendors',
    description:
      'Report illegal or transient vendors, including the use of tampered weighing scales, in the public market.',
    clients: 'Stallholders and the buying public',
    duration: '1 hour',
    requirements: ['Contract of Lease'],
    steps: [
      {
        action: 'Determine the nature of the violation',
        desk: 'Market Administration',
      },
      {
        action: 'Confiscate illegal weighing scales',
        desk: 'Market Administration',
      },
      {
        action:
          'Apprehend violators when necessary and turn them over to the proper authorities',
        desk: 'Market Administration',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'market-electrical-plumbing',
    office: 'Bogo Public Market Administration',
    officeSlug: 'public-market',
    service: 'Electrical and Plumbing Services in the Market',
    description:
      'Request electrical or plumbing work for a stall inside a Bogo public market.',
    clients: 'Stallholders',
    duration: '1 hour',
    requirements: ['Contract of Lease'],
    steps: [
      { action: 'Receive the request', desk: 'Market Administration' },
      {
        action: 'Determine the course of action',
        desk: 'Market Administration',
      },
      {
        action: 'Coordinate with other agencies or departments if needed',
        desk: 'Market Administration',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },

  // --- Bogo City Central Terminal (2023) ---
  {
    id: 'terminal-parking',
    office: 'Bogo City Central Terminal',
    officeSlug: 'central-terminal',
    service: 'Parking Area for Public and Private Vehicles',
    description:
      'Use the designated parking area at the Bogo City Central Terminal and pay the parking fee.',
    clients: 'Buses, jeepneys, small PUVs, delivery vans, and private vehicles',
    duration: '1 minute',
    fee: 'Bus Php 20.00; truck van Php 20.00; small vehicles and jeepneys Php 10.00',
    requirements: ['Must use the designated parking area'],
    steps: [
      {
        action:
          'The BCCT collector approaches the driver and issues the parking fee',
        desk: 'BCCT Collectors',
      },
      {
        action:
          'Pay the parking fee: Bus Php 20.00, Truck Van Php 20.00, Small Vehicles and Jeepneys Php 10.00',
        desk: 'BCCT Collectors',
      },
    ],
    categorySlug: 'infrastructure-public-works',
    year: '2023',
  },

  // --- City Tourism Office (2023) ---
  {
    id: 'tourism-assistance',
    office: 'City Tourism Office',
    officeSlug: 'city-tourism',
    service: 'Tourism Assistance and Promotional Materials',
    description:
      'Get tourist assistance, maps, and promotional materials from the City Tourism Office.',
    clients: 'All foreign and local tourists coming into the city',
    duration: '5 minutes',
    requirements: ['Letter addressed to the City Mayor or Tourism Officer'],
    steps: [
      {
        action:
          'Assist the visiting guest, both local and foreign tourists, and register the visit',
        desk: 'Tourist Assistance and Information-in-Charge',
      },
      {
        action:
          'Provide promotional materials, maps, brochures, and other paraphernalia as an information guide',
        desk: 'Tourist Assistance and Information-in-Charge',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },
  {
    id: 'tourism-registration',
    office: 'City Tourism Office',
    officeSlug: 'city-tourism',
    service:
      'Registration and Renewal of License to Operate Hotels, Restaurants, and Accommodation Establishments',
    description:
      'Register or renew the city licence for a hotel, restaurant, tourist inn, or other accommodation establishment.',
    clients: 'Hotel, restaurant, and accommodation establishment owners',
    duration: '5 minutes',
    requirements: ['Barangay Clearance', 'Certificate of Insurance'],
    steps: [
      {
        action:
          'Fill up and submit the duly accomplished application for registration and licence to operate a hotel, tourist inn, apartment, or other tourism-oriented establishment',
        desk: 'Tourist Assistance and Information-in-Charge',
      },
      {
        action:
          'Receive and check the application form and conduct the site inspection (optional for renewal)',
        desk: 'Tourist Assistance and Information-in-Charge',
      },
      {
        action:
          'Receive the approved application; sign, approve, and release it for registration',
        desk: 'City Tourism Officer',
      },
    ],
    categorySlug: 'business',
    year: '2023',
  },

  // --- City Engineering Office (2016 edition) ---
  {
    id: 'engineering-building-permit',
    office: 'City Engineering Office',
    officeSlug: 'city-engineering',
    service: 'Building Permit',
    description:
      'Apply for a building permit for a new construction or renovation in the City of Bogo.',
    clients: 'Owners, developers, and builders',
    duration: '30 minutes',
    requirements: [
      'Detailed plans, estimates, and specifications',
      'Proof of lot ownership',
      'Building permit form signed by the Engineer',
    ],
    steps: [
      { action: 'Submit the documents', desk: 'Receiving Section' },
      { action: 'Evaluation of the application', desk: 'Building Official' },
      { action: 'Pay the permit fees', desk: "City Treasurer's Office" },
      {
        action: 'Secure the locational clearance from HLURB through the CPDO',
        desk: 'CPDO',
      },
      {
        action: 'Issuance of the building permit number',
        desk: 'Building Official',
      },
    ],
    categorySlug: 'housing-land-use',
    year: '2016',
  },
  {
    id: 'engineering-certificate-of-occupancy',
    office: 'City Engineering Office',
    officeSlug: 'city-engineering',
    service: 'Certificate of Occupancy',
    description:
      'Secure the certificate of occupancy once a building or structure is completed.',
    clients: 'Building owners',
    duration: '1 day',
    requirements: [
      'Certificate of Completion signed by the engineers and architects',
    ],
    steps: [
      {
        action: 'Submit the certificate of completion',
        desk: 'Receiving Section',
      },
      {
        action:
          'Final inspection by the Fire Department and the Office of the Building Official',
        desk: 'Bureau of Fire Protection / OBO',
      },
      {
        action: 'Receive the endorsement from the Fire Department',
        desk: 'Bureau of Fire Protection',
      },
      {
        action:
          'Issuance of the certificate of occupancy and building permit number',
        desk: 'Building Official',
      },
    ],
    categorySlug: 'housing-land-use',
    year: '2016',
  },
  {
    id: 'engineering-electrical-permit',
    office: 'City Engineering Office',
    officeSlug: 'city-engineering',
    service: 'Electrical Permit',
    description:
      'Apply for an electrical permit before installing or changing an electrical connection.',
    clients: 'Owners and builders',
    duration: '3 days',
    requirements: ['Proof of lot ownership', 'RFI Form'],
    steps: [
      { action: 'Submit the documents', desk: 'Receiving Section' },
      { action: 'Conduct the inspection', desk: 'Electrical Inspector' },
      { action: 'Pay the permit fees', desk: "City Treasurer's Office" },
      { action: 'Issuance of the electrical permit', desk: 'City Engineer' },
    ],
    categorySlug: 'housing-land-use',
    year: '2016',
  },

  // --- Human Resource Management Office (2016 edition) ---
  {
    id: 'hrmo-recruitment',
    office: 'Human Resource Management Office',
    officeSlug: 'hrmo',
    service: 'Recruitment',
    description: 'Apply for a vacant position in the City Government of Bogo.',
    clients: 'Interested applicants',
    duration: '10 minutes',
    requirements: [
      'Application letter',
      'Resume or biodata',
      'Recommendation from the barangay captain, for Bogo City residents',
      'Recommendation from the Mayor, for applicants residing outside Bogo City',
      'Transcript of Records, for college graduates and post-graduates',
      'Certified copy of trainings and seminars attended, if applicable',
      "Applicant's Profile Form",
      'National Skills Registry Form',
    ],
    steps: [
      {
        action:
          'Submit all the necessary requirements for the application through the receiving area',
        desk: 'Receiving Clerk',
      },
      {
        action:
          'Once the receiving clerk confirms all documents are complete, fill out the Applicant’s Profile Form and the National Skills Registry Form',
        desk: 'Receiving Clerk',
      },
      {
        action:
          'Applicants qualified for a vacant position are contacted by phone call or SMS',
        desk: 'HRMO',
      },
    ],
    categorySlug: 'business',
    year: '2016',
  },
  {
    id: 'hrmo-certificate-of-employment',
    office: 'Human Resource Management Office',
    officeSlug: 'hrmo',
    service: 'Certificate of Employment',
    description:
      'Request a certificate of employment from your previous service with the city government.',
    clients: 'Previous employees (retired or resigned)',
    duration: '5 minutes',
    requirements: ['Letter of Request'],
    steps: [
      {
        action:
          'Submit the letter of request showing the purpose for the certificate of employment to the receiving clerk',
        desk: 'Receiving Clerk',
      },
      {
        action:
          'Once approved, the certificate of employment is prepared and forwarded to the HR Officer for signature',
        desk: 'HR Officer',
      },
      {
        action:
          'The signed certificate of employment is released to the requester',
        desk: 'Receiving Clerk',
      },
    ],
    categorySlug: 'business',
    year: '2016',
  },
  {
    id: 'hrmo-service-record',
    office: 'Human Resource Management Office',
    officeSlug: 'hrmo',
    service: 'Service Record',
    description:
      'Secure a copy of your service record from the Human Resource Management Office.',
    clients: 'Previous employees (retired or resigned)',
    duration: '5 minutes',
    fee: 'Php 200.00 Secretary’s Fee',
    requirements: ['Letter of Request', 'Official Receipt'],
    steps: [
      {
        action:
          'Submit the letter showing the purpose of the request for a service record to the receiving clerk for approval of the HR Officer',
        desk: 'Receiving Clerk',
      },
      {
        action:
          'Once approved, pay the Secretary’s Fee (Php 200.00) at the City Treasurer’s Office',
        desk: "City Treasurer's Office",
      },
      {
        action:
          'Present the Official Receipt for the release of the service record',
        desk: 'Receiving Clerk',
      },
    ],
    categorySlug: 'business',
    year: '2016',
  },

  // --- Office of the City Agriculturist (2023) ---
  {
    id: 'agriculture-quarantine-shipping-permit',
    office: 'Office of the City Agriculturist',
    officeSlug: 'city-agriculturist',
    service:
      'Quarantine Inspection at Bogo Sub-Ports and Shipping Permit for Livestock',
    description:
      'Secure the quarantine inspection and shipping permit before bringing livestock into the city from another province.',
    clients: 'Shippers and livestock owners',
    duration: '15 minutes',
    fee: 'Cattle or carabao Php 100.00; goat, sheep, or swine Php 50.00; birds or chicken Php 25.00 for 5 heads and Php 50.00 for 6 heads or more',
    requirements: ['Official Receipt'],
    steps: [
      {
        action:
          'Visit the Polambato Port Office or the Office of the City Agriculturist for the issuance of the permit',
        desk: 'City Agriculturist',
      },
      {
        action:
          'Proceed to the City Treasurer’s Office for payment: cattle or carabao Php 100.00; goat, sheep, or swine Php 50.00; birds or chicken Php 25.00 for 5 heads and Php 50.00 for 6 heads or more',
        desk: "City Treasurer's Office",
      },
    ],
    categorySlug: 'agriculture-fisheries',
    year: '2023',
  },
  {
    id: 'agriculture-fisherfolk-registration',
    office: 'Office of the City Agriculturist',
    officeSlug: 'city-agriculturist',
    service:
      'Registration of Fisherfolk, Fish Workers, Fishing Boats, and Gears',
    description:
      'Register as a fisherfolk or fish worker, and register your fishing boat and gear with the city.',
    clients: 'Fisherfolk and fish workers',
    duration: '30 minutes',
    fee: 'Fisherfolk Php 5.00 for residents and Php 30.00 for non-residents; boats start at Php 10.00; gears start at Php 20.00',
    requirements: [
      'Community Residence Certificate',
      'Barangay Clearance',
      'Duly accomplished application form',
      'Valid ID (based on City Ordinance No. 24-2001)',
      'Official Receipt of payment',
    ],
    steps: [
      {
        action: 'Secure and bring all the requirements',
        desk: 'Fishery Coordinator',
      },
      {
        action: 'Fill up the application form for registration',
        desk: 'Fishery Coordinator',
      },
      {
        action:
          'Pay the corresponding fee at the City Treasurer’s Office (fisherfolk, boats, and gears are assessed separately)',
        desk: "City Treasurer's Office",
      },
      {
        action: 'Present the Official Receipt to the DA staff',
        desk: 'City Agriculturist',
      },
      {
        action: 'Endorse the application to the Mayor’s Office',
        desk: "City Mayor's Office",
      },
    ],
    categorySlug: 'agriculture-fisheries',
    year: '2023',
  },
  {
    id: 'agriculture-red-tide-monitoring',
    office: 'Office of the City Agriculturist',
    officeSlug: 'city-agriculturist',
    service:
      'Red Tide Monitoring and Technical Assistance for Bangus and Tilapia',
    description:
      'Request red tide monitoring and technical assistance for a bangus or tilapia grow-out.',
    clients: 'Fisherfolk and fish workers',
    duration: '30 minutes',
    requirements: [
      'Request letter',
      'Samples of water, shells, sea urchins, etc.',
      '1 kilo fish sample',
      '100 grams of shell fish',
    ],
    steps: [
      {
        action: 'Receive the request letter for technical assistance',
        desk: 'Fishery Coordinator',
      },
      {
        action: 'Determine the type of assistance requested',
        desk: 'Fishery Coordinator',
      },
      {
        action:
          'Endorse the request to the Provincial and Regional Office for appropriate action',
        desk: 'City Agriculturist',
      },
      {
        action: 'Inform the requesting party once approved',
        desk: 'Fishery Coordinator',
      },
    ],
    categorySlug: 'agriculture-fisheries',
    year: '2023',
  },
  {
    id: 'agriculture-rural-organizations',
    office: 'Office of the City Agriculturist',
    officeSlug: 'city-agriculturist',
    service: 'Institutional Development of Rural-Based Organizations (RA 7606)',
    description:
      'Organize or join a farmers’ or fisherfolk association, 4H club, rural improvement club, or VLAP under RA 7606.',
    clients: 'Farmers, fishers, agri-entrepreneurs, and others',
    duration: '20 minutes',
    requirements: [
      'Must be a bona fide resident of a rural community within the City of Bogo',
      'Willing to be organized as part of the Agricultural Development Programs',
    ],
    steps: [
      {
        action: 'Visit the office and inquire how to organize',
        desk: 'City Agriculturist',
      },
    ],
    categorySlug: 'agriculture-fisheries',
    year: '2023',
  },
  {
    id: 'agriculture-extension-training',
    office: 'Office of the City Agriculturist',
    officeSlug: 'city-agriculturist',
    service: 'Extension Support, Education, and Training Services',
    description:
      'Join technology demonstrations, the Farmers Field School, the Farmers Scientist Training Program, and other extension activities.',
    clients: 'Farmers and fishers',
    duration: '15 minutes',
    requirements: [
      'Must be a bona fide resident of a rural community within the City of Bogo',
    ],
    steps: [
      {
        action: 'Visit the office and inquire about the training schedule',
        desk: 'City Agriculturist',
      },
    ],
    categorySlug: 'agriculture-fisheries',
    year: '2023',
  },
  {
    id: 'agriculture-da-banner-program',
    office: 'Office of the City Agriculturist',
    officeSlug: 'city-agriculturist',
    service: 'Request for Department of Agriculture Banner Program Services',
    description:
      'Request support under the DA banner programs for livestock, corn and cassava, HVCDP, fisheries, organic agriculture, and rice.',
    clients: 'Farmers and fishers',
    duration: '15 minutes',
    requirements: [
      'Must be a bona fide farmer or fisher within the City of Bogo',
      'Must be from a recognized farmer or fisherfolk group or association (otherwise, visit the office and inquire for assistance)',
    ],
    steps: [
      {
        action:
          'Visit the office and inquire about the available program assistance',
        desk: 'City Agriculturist',
      },
    ],
    categorySlug: 'agriculture-fisheries',
    year: '2023',
  },
  {
    id: 'agriculture-farm-tractor',
    office: 'Office of the City Agriculturist',
    officeSlug: 'city-agriculturist',
    service: 'Farm Tractor Assistance',
    description:
      'Request the use of the city’s farm tractor for land preparation.',
    clients: 'Farmers',
    duration: '15 minutes',
    requirements: ['Program-based', 'Arable land'],
    steps: [
      {
        action: 'Visit the office and inquire about the tractor service',
        desk: 'City Agriculturist',
      },
    ],
    categorySlug: 'agriculture-fisheries',
    year: '2023',
  },
  {
    id: 'agriculture-seedlings',
    office: 'Office of the City Agriculturist',
    officeSlug: 'city-agriculturist',
    service: 'Available Quality Vegetable Seedlings Ready for Transplanting',
    description:
      'Buy pricked vegetable seedlings ready for transplanting from the City Agriculturist.',
    clients: 'Farmers and gardeners',
    duration: '3 minutes',
    fee: 'Php 5.00 per seedling',
    requirements: ['Official Receipt'],
    steps: [
      {
        action:
          'Visit the Office of the City Agriculturist and inquire for assistance',
        desk: 'City Agriculturist',
      },
      {
        action: 'Proceed to the City Treasurer’s Office for payment (Php 5.00)',
        desk: "City Treasurer's Office",
      },
      {
        action: 'Present the Official Receipt for releasing',
        desk: 'City Agriculturist',
      },
    ],
    categorySlug: 'agriculture-fisheries',
    year: '2023',
  },
];

export interface CharterOffice {
  slug: string;
  name: string;
  services: CharterService[];
}

const OFFICE_ORDER = [
  'city-treasurer',
  'city-assessor',
  'city-civil-registrar',
  'city-health-office',
  'cswdo',
  'sangguniang-panlungsod',
  'hrmo',
  'city-engineering',
  'city-agriculturist',
  'public-market',
  'central-terminal',
  'city-tourism',
];

export const charterOffices: CharterOffice[] = OFFICE_ORDER.map(slug => {
  const services = charterStandards.filter(s => s.officeSlug === slug);
  return {
    slug,
    name: services[0]?.office ?? slug,
    services,
  };
}).filter(office => office.services.length > 0);
