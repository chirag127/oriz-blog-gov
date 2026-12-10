// Site constants. BASE_PATH must match next.config.mjs basePath and wrangler.jsonc assets.base_path.
export const BASE_PATH = '/blog/gov';
export const ORIGIN = 'https://oriz.in';
export const SITE_URL = `${ORIGIN}${BASE_PATH}/`;

export const SITE = {
  name: 'Oriz Gov & Law',
  hubTitle: 'Government, law and NRI life',
  tagline:
    'Verified Indian guides on IDs, schemes, RTI, consumer rights, everyday law, study abroad, visas and NRI life.',
  locale: 'en_IN',
  author: 'Chirag Singhal',
  publisher: 'Oriz',
  ogImage: 'og-default.png',
} as const;

/** Posts per listing page (hub, category and subcategory pages). */
export const PAGE_SIZE = 12;

/** Turns an app path (`/rti/`) into the public path with the base path (`/blog/gov/rti/`). */
export function withBase(path: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('//')) return path;
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Absolute canonical URL for an app path. */
export function absoluteUrl(path: string): string {
  return new URL(withBase(path), ORIGIN).href;
}

/** Public env switches, read at build time. All are optional; with none set, ads and analytics stay off. */
export const PUBLIC_ENV = {
  adsEnabled: process.env.NEXT_PUBLIC_ADS_ENABLED,
  adsClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT,
  adsSlot: process.env.NEXT_PUBLIC_ADSENSE_SLOT_INPAGE ?? '',
  cfBeaconToken: process.env.NEXT_PUBLIC_CF_BEACON_TOKEN,
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID,
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID,
} as const;
