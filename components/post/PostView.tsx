import { AdSlot, AdsProvider } from '@chirag127/ads';
import {
  articleJsonLd,
  breadcrumbListJsonLd,
  faqPageJsonLd,
  JsonLd,
  type JsonLdObject,
} from '@chirag127/seo';
import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import type { ComponentProps } from 'react';
import { PostCard } from '@/components/listing/PostCard';
import { Callout } from '@/components/mdx/Callout';
import { Chart } from '@/components/mdx/Chart';
import { Mermaid } from '@/components/mdx/Mermaid';
import { Term } from '@/components/mdx/Term';
import { ToolLink } from '@/components/mdx/ToolLink';
import { Crumbs } from '@/components/shell/Crumbs';
import { extractFaqs } from '@/lib/faq';
import { compilePost } from '@/lib/mdx';
import { formatDate } from '@/lib/meta';
import { categoryTitle, getAllPosts, type Post, relatedPosts, subcategoryTitle } from '@/lib/posts';
import { absoluteUrl, PUBLIC_ENV, SITE } from '@/lib/site';
import { categoryHref, postHref, subcategoryHref } from '@/lib/taxonomy';
import { Toc } from './Toc';

const COMPONENTS: MDXComponents = {
  Callout,
  Chart,
  Mermaid,
  Term,
  ToolLink,
  table: (props: ComponentProps<'table'>) => (
    <div className="my-6 overflow-x-auto">
      <table {...props} className="my-0" />
    </div>
  ),
};

function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export async function PostView({ post }: { readonly post: Post }) {
  const hubSlugs = new Set(getAllPosts().map((item) => item.slug));
  const { Content, toc } = await compilePost(post.body, post.file, hubSlugs);
  const related = relatedPosts(post);
  const faqs = extractFaqs(post.body);
  const crumbs = [
    { title: 'Blog', href: 'https://oriz.in/blog/' },
    { title: 'Gov & Law', href: '/' },
    { title: categoryTitle(post.category), href: categoryHref(post.category) },
    {
      title: subcategoryTitle(post.category, post.subcategory),
      href: subcategoryHref(post.category, post.subcategory),
    },
    { title: post.title },
  ];
  const url = absoluteUrl(postHref(post.slug));
  const jsonLd: JsonLdObject[] = [
    articleJsonLd({
      headline: post.title,
      description: post.description,
      url,
      datePublished: post.published,
      dateModified: post.updated,
      authorName: post.author,
      publisherName: SITE.publisher,
      image: absoluteUrl(`/${SITE.ogImage}`),
    }),
    breadcrumbListJsonLd([
      { name: 'Blog', url: 'https://oriz.in/blog/' },
      { name: 'Gov & Law', url: absoluteUrl('/') },
      { name: categoryTitle(post.category), url: absoluteUrl(categoryHref(post.category)) },
      {
        name: subcategoryTitle(post.category, post.subcategory),
        url: absoluteUrl(subcategoryHref(post.category, post.subcategory)),
      },
      { name: post.title, url },
    ]),
  ];
  if (faqs.length > 0) jsonLd.push(faqPageJsonLd(faqs));

  return (
    // Ads are off on sensitive pages (frontmatter `sensitive: true`), including Auto ads.
    <AdsProvider enabled={post.sensitive ? false : PUBLIC_ENV.adsEnabled} client={PUBLIC_ENV.adsClient}>
      <JsonLd data={jsonLd} />
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_16rem]">
        <article className="mx-auto w-full min-w-0 max-w-3xl">
          <Crumbs items={crumbs} />
          <div data-pagefind-body>
            <header>
              <p className="text-sm text-muted-foreground">
                {post.type === 'pillar' ? 'Pillar guide' : 'Guide'} ·{' '}
                <Link className="hover:underline" href={categoryHref(post.category)}>
                  {categoryTitle(post.category)}
                </Link>
              </p>
              <h1
                className="mt-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
                data-pagefind-meta="title"
              >
                {post.title}
              </h1>
              <p className="mt-3 text-lg text-muted-foreground">{post.description}</p>
              <p className="mt-4 text-sm text-muted-foreground" data-pagefind-ignore="all">
                By {post.author} · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time> ·
                Rules last checked <time dateTime={post.lastChecked}>{formatDate(post.lastChecked)}</time> ·{' '}
                {post.readingMinutes} min read
              </p>
            </header>

            <section aria-labelledby="tldr" className="mt-6 rounded-lg border bg-muted/50 p-4">
              <h2 id="tldr" className="text-sm font-semibold uppercase tracking-wide">
                In short
              </h2>
              <p className="mt-2 leading-relaxed">{post.tldr}</p>
            </section>

            {toc.length > 0 ? (
              <details className="mt-6 rounded-lg border p-4 xl:hidden" data-pagefind-ignore="all">
                <summary className="cursor-pointer font-semibold">Contents ({toc.length} sections)</summary>
                <ol className="mt-3 space-y-1 text-sm">
                  {toc.map((item) => (
                    <li key={item.id} className={item.depth === 3 ? 'pl-4' : ''}>
                      <a
                        className="text-muted-foreground hover:text-foreground hover:underline"
                        href={`#${item.id}`}
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            ) : null}

            <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert prose-headings:scroll-mt-6 prose-a:font-medium prose-table:text-sm">
              <Content components={COMPONENTS} />
            </div>
          </div>

          <section aria-labelledby="sources" className="mt-10 border-t pt-6" data-pagefind-ignore="all">
            <h2 id="sources" className="text-lg font-semibold">
              Sources
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Primary sources used for this guide, last checked {formatDate(post.lastChecked)}.
            </p>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
              {post.sources.map((source) => (
                <li key={source} className="break-words">
                  <a className="hover:underline" href={source} rel="noopener">
                    {hostname(source)}
                  </a>
                  <span className="text-muted-foreground"> · {source}</span>
                </li>
              ))}
            </ol>
          </section>

          {related.length > 0 ? (
            <section aria-labelledby="related" className="mt-10" data-pagefind-ignore="all">
              <h2 id="related" className="text-lg font-semibold">
                Related guides
              </h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {related.map((item) => (
                  <PostCard key={item.slug} post={item} compact />
                ))}
              </div>
            </section>
          ) : null}

          {post.sensitive ? null : <AdSlot slot={PUBLIC_ENV.adsSlot} />}
        </article>

        <aside className="hidden xl:block" data-pagefind-ignore="all">
          <Toc items={toc} />
        </aside>
      </div>
    </AdsProvider>
  );
}
