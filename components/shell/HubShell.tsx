'use client';

import { type PagefindModule, type SiteFooterProps, type SiteNav, SiteShell } from '@chirag127/layout';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { BASE_PATH } from '@/lib/site';

type PagefindWithOptions = PagefindModule & { options?: (options: object) => Promise<void> | void };

let pending: Promise<PagefindModule> | null = null;

/** Loads /blog/gov/pagefind/pagefind.js once. Result URLs get the base path through Pagefind's baseUrl. */
function loadPagefind(): Promise<PagefindModule> {
  pending ??= (async () => {
    const url = `${BASE_PATH}/pagefind/pagefind.js`;
    const mod = (await import(/* webpackIgnore: true */ url)) as PagefindWithOptions;
    await mod.options?.({ baseUrl: `${BASE_PATH}/` });
    await mod.init?.();
    return mod;
  })().catch((error: unknown) => {
    pending = null;
    throw error;
  });
  return pending;
}

interface HubShellProps {
  readonly nav: SiteNav;
  readonly footer: Omit<SiteFooterProps, 'linkComponent'>;
  readonly children: ReactNode;
}

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-[10px] font-bold text-primary-foreground"
    aria-hidden="true"
  >
    GOV
  </span>
);

/** Client wrapper around the oriz-kit shell: current path, next/link and the hub's Pagefind search. */
export function HubShell({ nav, footer, children }: HubShellProps) {
  const pathname = usePathname() ?? '/';
  return (
    <div className="oriz-shell">
      <SiteShell
        brand={{ name: 'Oriz Gov & Law', href: '/', icon: BRAND_ICON }}
        nav={nav}
        currentPath={pathname}
        linkComponent={Link}
        footer={footer}
        search={{ loadPagefind, placeholder: 'Search gov and law guides...', label: 'Search guides' }}
        contentWidth="full"
        mainClassName="max-w-7xl"
      >
        {children}
      </SiteShell>
    </div>
  );
}
