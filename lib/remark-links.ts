// Remark plugin: posts link to sibling posts as `/blog/<slug>/`. This hub is served under /blog/gov, so
// links to posts in this hub are rewritten to `/blog/gov/<slug>/`. Links to other hubs stay as written.
import type { Link, Root } from 'mdast';
import { visit } from 'unist-util-visit';
import { BASE_PATH } from './site';

const FLAT_POST = /^\/blog\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?(#[^\s]*)?$/;

export function rewriteInternalHref(href: string, hubSlugs: ReadonlySet<string>): string {
  const match = FLAT_POST.exec(href);
  if (!match) return href;
  const slug = match[1] ?? '';
  if (!hubSlugs.has(slug)) return href;
  return `${BASE_PATH}/${slug}/${match[2] ?? ''}`;
}

export function remarkInternalLinks(hubSlugs: ReadonlySet<string>) {
  return () => (tree: Root) => {
    visit(tree, 'link', (node: Link) => {
      node.url = rewriteInternalHref(node.url, hubSlugs);
    });
  };
}
