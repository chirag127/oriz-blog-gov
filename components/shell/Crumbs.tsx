'use client';

import { type Crumb, SiteBreadcrumbs } from '@chirag127/layout';
import Link from 'next/link';

/** Breadcrumbs with next/link (a client wrapper, because a component cannot be passed from the server). */
export function Crumbs({ items }: { readonly items: readonly Crumb[] }) {
  return <SiteBreadcrumbs items={items} linkComponent={Link} className="mb-4" />;
}
