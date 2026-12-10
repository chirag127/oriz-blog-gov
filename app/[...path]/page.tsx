import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CategoryView, HubView, SubcategoryView } from '@/components/listing/Views';
import { PostView } from '@/components/post/PostView';
import { pageMetadata } from '@/lib/meta';
import { allRoutes, resolveRoute } from '@/lib/routes';
import { SITE } from '@/lib/site';
import { categoryHref, postHref, subcategoryHref } from '@/lib/taxonomy';

export const dynamicParams = false;

export function generateStaticParams(): { path: string[] }[] {
  return allRoutes().map((path) => ({ path }));
}

interface Props {
  readonly params: Promise<{ path: string[] }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params;
  const route = resolveRoute(path);
  if (!route) return {};
  switch (route.kind) {
    case 'post':
      return pageMetadata({
        title: route.post.title,
        description: route.post.description,
        path: postHref(route.post.slug),
        type: 'article',
        publishedTime: route.post.published,
        modifiedTime: route.post.updated,
        keywords: route.post.tags,
      });
    case 'hub':
      return pageMetadata({
        title: `${SITE.hubTitle}: page ${route.page}`,
        description: SITE.tagline,
        path: `/page/${route.page}/`,
      });
    case 'category':
      return pageMetadata({
        title: route.page > 1 ? `${route.category.title}: page ${route.page}` : route.category.title,
        description: route.category.description,
        path: categoryHref(route.category.slug, route.page),
      });
    case 'subcategory':
      return pageMetadata({
        title: route.page > 1 ? `${route.sub.title}: page ${route.page}` : route.sub.title,
        description: `Guides on ${route.sub.title.toLowerCase()} in ${route.category.title.toLowerCase()}.`,
        path: subcategoryHref(route.category.slug, route.sub.slug, route.page),
      });
  }
}

export default async function Page({ params }: Props) {
  const { path } = await params;
  const route = resolveRoute(path);
  if (!route) notFound();
  switch (route.kind) {
    case 'post':
      return <PostView post={route.post} />;
    case 'hub':
      return <HubView page={route.page} />;
    case 'category':
      return <CategoryView category={route.category} page={route.page} />;
    case 'subcategory':
      return <SubcategoryView category={route.category} sub={route.sub} page={route.page} />;
  }
}
