import { Analytics, ConsentBanner } from '@chirag127/consent';
import { type NavGroup, type SiteNav, themeInitScript } from '@chirag127/layout';
import { buildMetadata } from '@chirag127/seo';
import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { HubShell } from '@/components/shell/HubShell';
import { SEO_SITE } from '@/lib/meta';
import { activeTaxonomy } from '@/lib/posts';
import { PUBLIC_ENV } from '@/lib/site';
import { categoryHref, subcategoryHref } from '@/lib/taxonomy';
import './globals.css';

export const metadata = buildMetadata({ site: SEO_SITE });

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
};

function buildNav(): SiteNav {
  const groups: NavGroup[] = activeTaxonomy().map(({ category, subcategories }) => ({
    title: category.title,
    hub: { title: `All ${category.title.toLowerCase()}`, href: categoryHref(category.slug) },
    items: subcategories.map(({ sub }) => ({
      title: sub.title,
      href: subcategoryHref(category.slug, sub.slug),
    })),
  }));
  return {
    label: 'Gov and law topics',
    items: [{ title: 'All gov and law guides', href: '/' }],
    groups,
    bottomItems: [{ title: 'All oriz.in blogs', href: 'https://oriz.in/blog/' }],
  };
}

const SHOW_CONSENT = Boolean(PUBLIC_ENV.ga4Id || PUBLIC_ENV.clarityId);

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  const year = new Date().getFullYear();
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: tiny theme init script from @chirag127/layout prevents a flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-svh antialiased">
        <HubShell
          nav={buildNav()}
          footer={{
            brandName: 'Oriz Gov & Law',
            tagline:
              'Sourced guides on Indian government services, the law and NRI life. General information, not legal advice.',
            columns: [
              {
                title: 'Oriz blogs',
                items: [
                  { title: 'All blog hubs', href: 'https://oriz.in/blog/' },
                  { title: 'Tax', href: 'https://oriz.in/blog/tax/' },
                  { title: 'Banking', href: 'https://oriz.in/blog/banking/' },
                ],
              },
              {
                title: 'More',
                items: [
                  { title: 'Free tools', href: 'https://oriz.in/tools/' },
                  { title: 'Privacy policy', href: 'https://oriz.in/legal/privacy/' },
                  { title: 'Source code (MIT)', href: 'https://github.com/chirag127/oriz-blog-gov' },
                ],
              },
            ],
            bottom: `© ${year} Oriz by Chirag Singhal. General information only; check the official source before you act.`,
          }}
        >
          {children}
        </HubShell>
        {SHOW_CONSENT ? <ConsentBanner privacyHref="https://oriz.in/legal/privacy/" /> : null}
        <Analytics
          cloudflareToken={PUBLIC_ENV.cfBeaconToken}
          ga4Id={PUBLIC_ENV.ga4Id}
          clarityId={PUBLIC_ENV.clarityId}
        />
      </body>
    </html>
  );
}
