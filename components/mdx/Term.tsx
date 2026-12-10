import type { ReactNode } from 'react';
import { glossaryTerm } from '@/lib/glossary';

interface TermProps {
  readonly id: string;
  readonly children?: ReactNode;
}

/**
 * Glossary popover built on the native HTML `popover` attribute: no JavaScript is shipped for it.
 * The remark plugin adds at most one Term per glossary entry per post, so the ids are unique.
 */
export function Term({ id, children }: TermProps) {
  const entry = glossaryTerm(id);
  if (!entry) return <>{children}</>;
  const popoverId = `term-${entry.id}`;
  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        className="cursor-help rounded-sm underline decoration-dotted underline-offset-4 hover:decoration-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {children}
      </button>
      <span id={popoverId} popover="auto" className="term-popover" data-pagefind-ignore="all">
        <strong className="block text-base">{entry.term}</strong>
        <span className="mt-1 block">{entry.definition}</span>
        <span className="mt-3 block text-xs text-muted-foreground">Press Esc or tap outside to close.</span>
      </span>
    </>
  );
}
