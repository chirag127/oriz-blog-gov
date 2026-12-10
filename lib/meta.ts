import { buildMetadata, type SiteConfig } from '@chirag127/seo';
import type { Metadata } from 'next';
import { BASE_PATH, SITE, SITE_URL, withBase } from './site';

export const SEO_SITE: SiteConfig = {
  name: SITE.name,
  url: SITE_URL,
  tagline: SITE.tagline,
  description: SITE.tagline,
  locale: SITE.locale,
  defaultOgImage: SITE.ogImage,
  icons: { icon: [{ url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' }] },
  manifest: false,
};

export interface PageMetaInput {
  readonly title: string;
  readonly description: string;
  /** App path without the base path, for example `/rti-grievances/`. */
  readonly path: string;
  readonly type?: 'website' | 'article';
  readonly publishedTime?: string;
  readonly modifiedTime?: string;
  readonly keywords?: readonly string[];
}

export function pageMetadata(input: PageMetaInput): Metadata {
  return buildMetadata({
    site: SEO_SITE,
    page: {
      title: input.title,
      description: input.description,
      path: withBase(input.path),
      type: input.type ?? 'website',
      publishedTime: input.publishedTime,
      modifiedTime: input.modifiedTime,
      authors: input.type === 'article' ? [SITE.author] : undefined,
      keywords: input.keywords,
    },
  });
}

const DATE = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** `2026-12-11` to `11 December 2026`. */
export function formatDate(iso: string): string {
  return DATE.format(new Date(`${iso}T00:00:00Z`));
}
