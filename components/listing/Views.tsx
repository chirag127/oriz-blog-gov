import Link from 'next/link';
import { activeTaxonomy, getAllPosts, paginate, postsInCategory, postsInSubcategory } from '@/lib/posts';
import { SITE } from '@/lib/site';
import { type Category, categoryHref, type Subcategory, subcategoryHref } from '@/lib/taxonomy';
import { Listing } from './Listing';

const HUB_CRUMBS = [{ title: 'Blog', href: 'https://oriz.in/blog/' }, { title: 'Gov & Law' }];

export function HubView({ page }: { readonly page: number }) {
  const slice = paginate(getAllPosts(), page);
  const taxonomy = activeTaxonomy();
  const pillars = getAllPosts().filter((post) => post.type === 'pillar');
  return (
    <Listing
      title={page === 1 ? SITE.hubTitle : `${SITE.hubTitle}: page ${page}`}
      description="Plain, sourced guides to Indian government services and the law: identity documents, schemes, RTI and grievances, consumer rights, everyday law, study abroad, visas and life as an NRI. General information, not legal advice."
      crumbs={HUB_CRUMBS}
      posts={slice.items}
      page={slice.page}
      totalPages={slice.totalPages}
      pageHref={(n) => (n === 1 ? '/' : `/page/${n}/`)}
      heading="Latest guides"
      before={
        page === 1 ? (
          <>
            <h2 className="mt-8 text-lg font-semibold">Topics</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {taxonomy.map(({ category, count }) => (
                <li key={category.slug}>
                  <Link
                    href={categoryHref(category.slug)}
                    className="flex h-full flex-col rounded-lg border p-4 transition-colors hover:bg-accent"
                  >
                    <span className="font-medium">{category.title}</span>
                    <span className="mt-1 text-sm text-muted-foreground">{category.description}</span>
                    <span className="mt-auto pt-2 text-xs text-muted-foreground">
                      {count} {count === 1 ? 'guide' : 'guides'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {pillars.length > 0 ? (
              <>
                <h2 className="mt-8 text-lg font-semibold">Start with a pillar guide</h2>
                <ul className="mt-3 grid gap-2 text-sm">
                  {pillars.map((post) => (
                    <li key={post.slug}>
                      <Link className="font-medium hover:underline" href={`/${post.slug}/`}>
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </>
        ) : null
      }
    />
  );
}

export function CategoryView({ category, page }: { readonly category: Category; readonly page: number }) {
  const slice = paginate(postsInCategory(category.slug), page);
  const subs = activeTaxonomy().find((item) => item.category.slug === category.slug)?.subcategories ?? [];
  return (
    <Listing
      title={page === 1 ? category.title : `${category.title}: page ${page}`}
      description={category.description}
      crumbs={[...HUB_CRUMBS.slice(0, 1), { title: 'Gov & Law', href: '/' }, { title: category.title }]}
      posts={slice.items}
      page={slice.page}
      totalPages={slice.totalPages}
      pageHref={(n) => categoryHref(category.slug, n)}
      before={
        subs.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Subtopics">
            {subs.map(({ sub, count }) => (
              <li key={sub.slug}>
                <Link
                  href={subcategoryHref(category.slug, sub.slug)}
                  className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm transition-colors hover:bg-accent"
                >
                  {sub.title} <span className="text-muted-foreground">({count})</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null
      }
    />
  );
}

export function SubcategoryView({
  category,
  sub,
  page,
}: {
  readonly category: Category;
  readonly sub: Subcategory;
  readonly page: number;
}) {
  const slice = paginate(postsInSubcategory(category.slug, sub.slug), page);
  return (
    <Listing
      title={page === 1 ? sub.title : `${sub.title}: page ${page}`}
      description={`Guides on ${sub.title.toLowerCase()} in the ${category.title.toLowerCase()} section.`}
      crumbs={[
        HUB_CRUMBS[0] ?? { title: 'Blog' },
        { title: 'Gov & Law', href: '/' },
        { title: category.title, href: categoryHref(category.slug) },
        { title: sub.title },
      ]}
      posts={slice.items}
      page={slice.page}
      totalPages={slice.totalPages}
      pageHref={(n) => subcategoryHref(category.slug, sub.slug, n)}
    />
  );
}
