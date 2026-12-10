import { AdSlot, AdsProvider } from '@chirag127/ads';
import type { Crumb } from '@chirag127/layout';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Crumbs } from '@/components/shell/Crumbs';
import type { Post } from '@/lib/posts';
import { PUBLIC_ENV } from '@/lib/site';
import { PostCard } from './PostCard';

interface ListingProps {
  readonly title: string;
  readonly description: string;
  readonly crumbs: readonly Crumb[];
  readonly posts: readonly Post[];
  readonly page: number;
  readonly totalPages: number;
  /** App path of listing page n. */
  readonly pageHref: (page: number) => string;
  readonly before?: ReactNode;
  readonly heading?: string;
}

export function Listing({
  title,
  description,
  crumbs,
  posts,
  page,
  totalPages,
  pageHref,
  before,
  heading = 'Guides',
}: ListingProps) {
  return (
    <AdsProvider enabled={PUBLIC_ENV.adsEnabled} client={PUBLIC_ENV.adsClient}>
      <div className="mx-auto w-full max-w-5xl">
        <Crumbs items={crumbs} />
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">{description}</p>
        {before}
        <h2 className="mt-8 text-lg font-semibold">
          {heading}
          {totalPages > 1 ? ` (page ${page} of ${totalPages})` : ''}
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        {totalPages > 1 ? <Pagination page={page} totalPages={totalPages} pageHref={pageHref} /> : null}
        <AdSlot slot={PUBLIC_ENV.adsSlot} />
      </div>
    </AdsProvider>
  );
}

function Pagination({
  page,
  totalPages,
  pageHref,
}: {
  readonly page: number;
  readonly totalPages: number;
  readonly pageHref: (page: number) => string;
}) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const linkClass =
    'inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-3 text-sm transition-colors hover:bg-accent';
  return (
    <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center gap-2">
      {page > 1 ? (
        <Link className={linkClass} href={pageHref(page - 1)} rel="prev">
          Previous
        </Link>
      ) : null}
      {pages.map((n) =>
        n === page ? (
          <span key={n} aria-current="page" className={`${linkClass} bg-primary text-primary-foreground`}>
            {n}
          </span>
        ) : (
          <Link key={n} className={linkClass} href={pageHref(n)}>
            {n}
          </Link>
        ),
      )}
      {page < totalPages ? (
        <Link className={linkClass} href={pageHref(page + 1)} rel="next">
          Next
        </Link>
      ) : null}
    </nav>
  );
}
