// The gov hub taxonomy (round 21, blog16/taxonomy.md): 8 categories and their subcategories.
// Listing URLs: /blog/gov/<category>/ and /blog/gov/<category>/<subcategory>/. Posts stay flat at /blog/gov/<slug>/.

export interface Subcategory {
  readonly slug: string;
  readonly title: string;
}

export interface Category {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly subcategories: readonly Subcategory[];
}

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'ids-documents',
    title: 'IDs and documents',
    description:
      'Aadhaar, PAN, passport, voter ID, DigiLocker, driving licence, certificates and name changes.',
    subcategories: [
      { slug: 'aadhaar', title: 'Aadhaar' },
      { slug: 'pan', title: 'PAN' },
      { slug: 'passport', title: 'Passport' },
      { slug: 'voter-id', title: 'Voter ID' },
      { slug: 'digilocker-umang', title: 'DigiLocker and UMANG' },
      { slug: 'driving-licence-rc', title: 'Driving licence and RC' },
      { slug: 'certificates', title: 'Certificates' },
      { slug: 'name-change-affidavits-gazette', title: 'Name change, affidavits and Gazette' },
    ],
  },
  {
    slug: 'schemes-benefits',
    title: 'Schemes and benefits',
    description:
      'Finding government schemes, DBT payments, health cover, farmers, housing, pensions and disability benefits.',
    subcategories: [
      { slug: 'find-eligibility', title: 'Finding schemes and eligibility' },
      { slug: 'dbt-payments-kyc', title: 'DBT payments and KYC' },
      { slug: 'health-schemes', title: 'Health schemes' },
      { slug: 'farmers-rural', title: 'Farmers and rural' },
      { slug: 'housing-energy', title: 'Housing and energy' },
      { slug: 'women-children', title: 'Women and children' },
      { slug: 'seniors-pensions', title: 'Seniors and pensions' },
      { slug: 'disability-udid', title: 'Disability and UDID' },
    ],
  },
  {
    slug: 'rti-grievances',
    title: 'RTI and grievances',
    description:
      'Filing RTI requests and appeals, CPGRAMS, sector ombudsmen, civic complaints and anti-corruption routes.',
    subcategories: [
      { slug: 'rti-filing', title: 'Filing an RTI' },
      { slug: 'rti-appeals-cic', title: 'RTI appeals and CIC' },
      { slug: 'cpgrams-public-grievances', title: 'CPGRAMS and public grievances' },
      { slug: 'sector-ombudsmen', title: 'Sector ombudsmen' },
      { slug: 'municipal-civic-complaints', title: 'Municipal and civic complaints' },
      { slug: 'vigilance-anti-corruption', title: 'Vigilance and anti-corruption' },
    ],
  },
  {
    slug: 'consumer-rights',
    title: 'Consumer rights',
    description:
      'Consumer commissions on e-Jagriti, refunds, banking and UPI disputes, telecom, RERA, airlines and insurance claims.',
    subcategories: [
      { slug: 'consumer-commission-e-jagriti', title: 'Consumer commissions and e-Jagriti' },
      { slug: 'e-commerce-refunds', title: 'E-commerce refunds' },
      { slug: 'banking-fintech-upi', title: 'Banking, fintech and UPI' },
      { slug: 'telecom-utilities', title: 'Telecom and utilities' },
      { slug: 'real-estate-rera', title: 'Real estate and RERA' },
      { slug: 'travel-airlines', title: 'Travel and airlines' },
      { slug: 'insurance-claims', title: 'Insurance claims' },
    ],
  },
  {
    slug: 'everyday-law',
    title: 'Everyday law',
    description:
      'Police and FIRs, cyber fraud, data privacy, tenancy, property, wills, family law, notices and courts.',
    subcategories: [
      { slug: 'police-fir-bnss', title: 'Police, FIR and BNSS' },
      { slug: 'cyber-fraud-1930', title: 'Cyber fraud and 1930' },
      { slug: 'data-privacy-dpdp', title: 'Data privacy and DPDP' },
      { slug: 'tenancy-rent', title: 'Tenancy and rent' },
      { slug: 'property-land-records', title: 'Property and land records' },
      { slug: 'wills-succession', title: 'Wills and succession' },
      { slug: 'marriage-family-law', title: 'Marriage and family law' },
      { slug: 'contracts-notices-courts', title: 'Contracts, notices and courts' },
    ],
  },
  {
    slug: 'study-abroad',
    title: 'Study abroad',
    description:
      'Choosing a country and course, admissions tests, student visas, costs and loans, and post-study work.',
    subcategories: [
      { slug: 'choose-country-course', title: 'Choosing a country and course' },
      { slug: 'admissions-tests', title: 'Admissions and tests' },
      { slug: 'student-visas', title: 'Student visas' },
      { slug: 'costs-loans-scholarships', title: 'Costs, loans and scholarships' },
      { slug: 'post-study-work-rights', title: 'Post-study work rights' },
      { slug: 'student-life-abroad', title: 'Student life abroad' },
    ],
  },
  {
    slug: 'visas-immigration',
    title: 'Visas and immigration',
    description:
      'Tourist and business visas, work visas, PR routes, family visas, e-visas, documents and refusals.',
    subcategories: [
      { slug: 'tourist-business-visas', title: 'Tourist and business visas' },
      { slug: 'work-visas-tech', title: 'Work visas' },
      { slug: 'pr-citizenship-routes', title: 'PR and citizenship routes' },
      { slug: 'family-dependant-visas', title: 'Family and dependant visas' },
      { slug: 'e-visas-travel-authorisations', title: 'e-Visas and travel authorisations' },
      { slug: 'visa-documents-photos', title: 'Visa documents and photos' },
      { slug: 'refusals-appeals', title: 'Refusals and appeals' },
    ],
  },
  {
    slug: 'nri-life',
    title: 'NRI life',
    description:
      'NRI banking and remittances, tax residency, OCI and citizenship, property, investing, voting and returning home.',
    subcategories: [
      { slug: 'nri-banking-remittance', title: 'NRI banking and remittance' },
      { slug: 'nri-tax-residency-dtaa', title: 'NRI tax residency and DTAA' },
      { slug: 'oci-citizenship-renunciation', title: 'OCI, citizenship and renunciation' },
      { slug: 'nri-property-poa', title: 'NRI property and POA' },
      { slug: 'nri-investing-kyc', title: 'NRI investing and KYC' },
      { slug: 'consular-services-voting', title: 'Consular services and voting' },
      { slug: 'return-to-india', title: 'Returning to India' },
    ],
  },
];

export function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function findSubcategory(categorySlug: string, subSlug: string): Subcategory | undefined {
  return findCategory(categorySlug)?.subcategories.find((sub) => sub.slug === subSlug);
}

export function categoryHref(categorySlug: string, page = 1): string {
  return page > 1 ? `/${categorySlug}/page/${page}/` : `/${categorySlug}/`;
}

export function subcategoryHref(categorySlug: string, subSlug: string, page = 1): string {
  return page > 1 ? `/${categorySlug}/${subSlug}/page/${page}/` : `/${categorySlug}/${subSlug}/`;
}

export function postHref(slug: string): string {
  return `/${slug}/`;
}
