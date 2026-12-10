// One catch-all route serves every page except the hub home. This keeps every generateStaticParams list
// non-empty (an empty list fails a static export) and keeps posts at flat /blog/gov/<slug>/ URLs.
//
//   [slug]                      a category listing, or a post
//   page/<n>                    hub listing page n (n >= 2)
//   <category>/<sub>            a subcategory listing
//   <category>/page/<n>         a category listing page n
//   <category>/<sub>/page/<n>   a subcategory listing page n
import { getAllPosts, getPost, type Post, pageCount, postsInCategory, postsInSubcategory } from './posts';
import { CATEGORIES, type Category, findCategory, findSubcategory, type Subcategory } from './taxonomy';

export type Route =
  | { readonly kind: 'post'; readonly post: Post }
  | { readonly kind: 'hub'; readonly page: number }
  | { readonly kind: 'category'; readonly category: Category; readonly page: number }
  | {
      readonly kind: 'subcategory';
      readonly category: Category;
      readonly sub: Subcategory;
      readonly page: number;
    };

function laterPage(value: string | undefined, total: number): number | null {
  if (!value || !/^[1-9]\d*$/.test(value)) return null;
  const page = Number(value);
  return page >= 2 && page <= total ? page : null;
}

export function resolveRoute(path: readonly string[]): Route | null {
  const [a, b, c, d] = path;
  if (!a) return null;
  if (path.length === 1) {
    const category = findCategory(a);
    if (category && postsInCategory(a).length > 0) return { kind: 'category', category, page: 1 };
    const post = getPost(a);
    return post ? { kind: 'post', post } : null;
  }
  if (a === 'page' && path.length === 2) {
    const page = laterPage(b, pageCount(getAllPosts().length));
    return page ? { kind: 'hub', page } : null;
  }
  const category = findCategory(a);
  if (!category || !b) return null;
  if (path.length === 3 && b === 'page') {
    const page = laterPage(c, pageCount(postsInCategory(a).length));
    return page ? { kind: 'category', category, page } : null;
  }
  const sub = findSubcategory(a, b);
  const count = postsInSubcategory(a, b).length;
  if (!sub || count === 0) return null;
  if (path.length === 2) return { kind: 'subcategory', category, sub, page: 1 };
  if (path.length === 4 && c === 'page') {
    const page = laterPage(d, pageCount(count));
    return page ? { kind: 'subcategory', category, sub, page } : null;
  }
  return null;
}

/** Every path segment list the catch-all route must export. */
export function allRoutes(): string[][] {
  const routes: string[][] = getAllPosts().map((post) => [post.slug]);
  for (let page = 2; page <= pageCount(getAllPosts().length); page += 1) routes.push(['page', String(page)]);
  for (const category of CATEGORIES) {
    const inCategory = postsInCategory(category.slug).length;
    if (inCategory === 0) continue;
    routes.push([category.slug]);
    for (let page = 2; page <= pageCount(inCategory); page += 1) {
      routes.push([category.slug, 'page', String(page)]);
    }
    for (const sub of category.subcategories) {
      const inSub = postsInSubcategory(category.slug, sub.slug).length;
      if (inSub === 0) continue;
      routes.push([category.slug, sub.slug]);
      for (let page = 2; page <= pageCount(inSub); page += 1) {
        routes.push([category.slug, sub.slug, 'page', String(page)]);
      }
    }
  }
  return routes;
}
