// Build-time glossary. The first use of each term in a post becomes a popover (native HTML `popover`,
// no JavaScript). Definitions are short and general; posts carry the detailed, sourced rules.

export interface GlossaryTerm {
  readonly id: string;
  /** Exact spellings to match, case-sensitive, as whole words. */
  readonly match: readonly string[];
  readonly term: string;
  readonly definition: string;
}

export const GLOSSARY: readonly GlossaryTerm[] = [
  {
    id: 'rti',
    match: ['RTI'],
    term: 'RTI',
    definition:
      'Right to Information. Under the RTI Act 2005 a citizen can ask a public authority for information it holds.',
  },
  {
    id: 'pio',
    match: ['PIO'],
    term: 'PIO',
    definition:
      'Public Information Officer: the officer in a public authority who replies to RTI applications.',
  },
  {
    id: 'cic',
    match: ['CIC'],
    term: 'CIC',
    definition:
      'Central Information Commission. It hears second appeals and complaints under the RTI Act for central bodies.',
  },
  {
    id: 'cpgrams',
    match: ['CPGRAMS'],
    term: 'CPGRAMS',
    definition:
      'Centralised Public Grievance Redress and Monitoring System, the central government grievance portal at pgportal.gov.in.',
  },
  {
    id: 'dbt',
    match: ['DBT'],
    term: 'DBT',
    definition:
      'Direct Benefit Transfer: a government benefit paid straight into the beneficiary’s bank account.',
  },
  {
    id: 'epic',
    match: ['EPIC'],
    term: 'EPIC',
    definition: 'Electors Photo Identity Card, the voter ID card issued by the Election Commission of India.',
  },
  {
    id: 'oci',
    match: ['OCI'],
    term: 'OCI',
    definition:
      'Overseas Citizen of India: a lifelong status for foreign citizens of Indian origin. It is not dual citizenship.',
  },
  {
    id: 'nri',
    match: ['NRI', 'NRIs'],
    term: 'NRI',
    definition: 'Non-resident Indian: an Indian citizen who is not resident in India under the relevant law.',
  },
  {
    id: 'fema',
    match: ['FEMA'],
    term: 'FEMA',
    definition:
      'Foreign Exchange Management Act 1999, the law on foreign exchange and cross-border payments.',
  },
  {
    id: 'lrs',
    match: ['LRS'],
    term: 'LRS',
    definition:
      'Liberalised Remittance Scheme: lets a resident individual send up to USD 250,000 abroad in a financial year.',
  },
  {
    id: 'nre',
    match: ['NRE'],
    term: 'NRE account',
    definition:
      'Non-Resident External rupee account, for money earned abroad. Balances can be moved abroad freely.',
  },
  {
    id: 'nro',
    match: ['NRO'],
    term: 'NRO account',
    definition:
      'Non-Resident Ordinary rupee account, for income earned in India such as rent, pension or dividends.',
  },
  {
    id: 'kyc',
    match: ['KYC'],
    term: 'KYC',
    definition:
      'Know Your Customer: the identity and address checks that banks and regulated firms must carry out.',
  },
  {
    id: 'bnss',
    match: ['BNSS'],
    term: 'BNSS',
    definition:
      'Bharatiya Nagarik Suraksha Sanhita 2023, the criminal procedure law that replaced the CrPC from 1 July 2024.',
  },
  {
    id: 'bns',
    match: ['BNS'],
    term: 'BNS',
    definition:
      'Bharatiya Nyaya Sanhita 2023, the criminal law that replaced the Indian Penal Code from 1 July 2024.',
  },
  {
    id: 'fir',
    match: ['FIR'],
    term: 'FIR',
    definition:
      'First Information Report: the written record the police make when told about a cognizable offence.',
  },
  {
    id: 'dpdp',
    match: ['DPDP'],
    term: 'DPDP',
    definition:
      'Digital Personal Data Protection Act 2023, India’s law on how organisations handle personal data.',
  },
  {
    id: 'rera',
    match: ['RERA'],
    term: 'RERA',
    definition:
      'Real Estate (Regulation and Development) Act 2016, and the state authorities it set up to hear buyer complaints.',
  },
  {
    id: 'udid',
    match: ['UDID'],
    term: 'UDID',
    definition: 'Unique Disability ID: a single national card and certificate for persons with disabilities.',
  },
  {
    id: 'utr',
    match: ['UTR'],
    term: 'UTR',
    definition:
      'Unique Transaction Reference: the number that identifies one bank transfer. Keep it for any dispute.',
  },
  {
    id: 'ncrp',
    match: ['NCRP'],
    term: 'NCRP',
    definition:
      'National Cyber Crime Reporting Portal at cybercrime.gov.in, where cyber crime complaints are filed.',
  },
  {
    id: 'dtaa',
    match: ['DTAA'],
    term: 'DTAA',
    definition:
      'Double Taxation Avoidance Agreement: a tax treaty that stops the same income being taxed twice.',
  },
  {
    id: 'poa',
    match: ['POA'],
    term: 'POA',
    definition:
      'Power of attorney: a document that lets another person act for you in legal or property matters.',
  },
  {
    id: 'pan',
    match: ['PAN'],
    term: 'PAN',
    definition: 'Permanent Account Number: the 10-character tax ID issued by the Income Tax Department.',
  },
  {
    id: 'nalsa',
    match: ['NALSA'],
    term: 'NALSA',
    definition:
      'National Legal Services Authority, which runs free legal aid and Lok Adalats with state authorities.',
  },
  {
    id: 'gstin',
    match: ['GSTIN'],
    term: 'GSTIN',
    definition:
      'GST Identification Number: the 15-character registration number of a GST-registered business.',
  },
];

const BY_ID = new Map(GLOSSARY.map((entry) => [entry.id, entry]));

export function glossaryTerm(id: string): GlossaryTerm | undefined {
  return BY_ID.get(id);
}
