'use client';

// Right-hand table of contents on wide screens, built on fumadocs-core's TOC primitives. It is not sticky
// (oriz.in layout rule); the active heading is highlighted while the reader is near the top of the page.
import { AnchorProvider, TOCItem } from 'fumadocs-core/toc';

export interface TocEntry {
  readonly id: string;
  readonly title: string;
  readonly depth: 2 | 3;
}

export function Toc({ items }: { readonly items: readonly TocEntry[] }) {
  if (items.length === 0) return null;
  const toc = items.map((item) => ({ title: item.title, url: `#${item.id}`, depth: item.depth }));
  return (
    <AnchorProvider toc={toc} single>
      <nav aria-label="On this page" className="text-sm">
        <p className="mb-2 font-semibold">On this page</p>
        <ul className="space-y-1 border-l">
          {items.map((item) => (
            <li key={item.id}>
              <TOCItem
                href={`#${item.id}`}
                className={`-ml-px block border-l border-transparent py-1 text-muted-foreground transition-colors hover:text-foreground data-[active=true]:border-foreground data-[active=true]:font-medium data-[active=true]:text-foreground ${item.depth === 3 ? 'pl-6' : 'pl-3'}`}
              >
                {item.title}
              </TOCItem>
            </li>
          ))}
        </ul>
      </nav>
    </AnchorProvider>
  );
}
