// Build-time MDX: compiles one post body to a React component and collects its table of contents.
// Nothing here ships to the browser; the compiled output is rendered to static HTML during `next build`.
import { compile, type RunOptions, run } from '@mdx-js/mdx';
import type { Code, Heading, Root, RootContent } from 'mdast';
import type { MDXContent } from 'mdx/types';
import * as runtime from 'react/jsx-runtime';
import remarkGfm from 'remark-gfm';
import { visit } from 'unist-util-visit';
import { GLOSSARY } from './glossary';
import { remarkGlossary } from './remark-glossary';
import { remarkInternalLinks } from './remark-links';

export interface TocItem {
  readonly id: string;
  readonly title: string;
  readonly depth: 2 | 3;
}

function nodeText(node: unknown): string {
  if (!node || typeof node !== 'object') return '';
  const record = node as { value?: unknown; children?: unknown[] };
  if (typeof record.value === 'string') return record.value;
  return Array.isArray(record.children) ? record.children.map(nodeText).join('') : '';
}

/** GitHub-style heading slug. Keeps letters and digits from any script. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Adds ids to h2 and h3 and pushes them into `toc`. Duplicate slugs get -1, -2 suffixes. */
export function remarkHeadings(toc: TocItem[]) {
  return () => (tree: Root) => {
    const seen = new Map<string, number>();
    visit(tree, 'heading', (node: Heading) => {
      if (node.depth !== 2 && node.depth !== 3) return;
      const title = nodeText(node).trim();
      const base = slugify(title) || 'section';
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count}`;
      node.data = { ...node.data, hProperties: { ...(node.data?.hProperties ?? {}), id } };
      toc.push({ id, title, depth: node.depth });
    });
  };
}

/** Turns ```mermaid fences into <Mermaid chart="..." />, which renders on the client when scrolled into view. */
export function remarkMermaid() {
  return (tree: Root) => {
    visit(tree, 'code', (node: Code, index, parent) => {
      if (node.lang !== 'mermaid' || !parent || index === undefined) return;
      const element = {
        type: 'mdxJsxFlowElement',
        name: 'Mermaid',
        attributes: [{ type: 'mdxJsxAttribute', name: 'chart', value: node.value }],
        children: [],
      } as unknown as RootContent;
      parent.children[index] = element;
    });
  };
}

export interface CompiledPost {
  readonly Content: MDXContent;
  readonly toc: readonly TocItem[];
}

export async function compilePost(
  body: string,
  file: string,
  hubSlugs: ReadonlySet<string>,
): Promise<CompiledPost> {
  const toc: TocItem[] = [];
  let code: string;
  try {
    const result = await compile(
      { value: body, path: file },
      {
        outputFormat: 'function-body',
        remarkPlugins: [
          remarkGfm,
          remarkMermaid,
          remarkInternalLinks(hubSlugs),
          remarkGlossary(GLOSSARY),
          remarkHeadings(toc),
        ],
      },
    );
    code = String(result);
  } catch (error) {
    throw new Error(
      `MDX compile failed in ${file}: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
  const mod = await run(code, { ...(runtime as unknown as RunOptions), baseUrl: import.meta.url });
  return { Content: mod.default, toc };
}
