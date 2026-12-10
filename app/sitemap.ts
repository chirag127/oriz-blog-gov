import { buildSitemap, type SitemapPage } from '@chirag127/seo';
import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';
import { allRoutes } from '@/lib/routes';
import { ORIGIN, withBase } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = new Map(getAllPosts().map((post) => [post.slug, post]));
  const pages: SitemapPage[] = [{ path: withBase('/') }];
  for (const path of allRoutes()) {
    if (path.includes('page')) continue;
    const post = path.length === 1 && path[0] ? posts.get(path[0]) : undefined;
    pages.push({ path: withBase(`/${path.join('/')}/`), lastModified: post?.updated });
  }
  return buildSitemap(pages, { baseUrl: ORIGIN });
}
