// Remark plugin: wraps the first use of each glossary term in a post with <Term id="...">.
// Skips headings, links, code, and existing JSX text elements, so titles and URLs never change.
import type { Root, RootContent, Text } from 'mdast';
import type { GlossaryTerm } from './glossary';

interface Parent {
  children: RootContent[];
  type: string;
}

const SKIP = new Set([
  'heading',
  'link',
  'linkReference',
  'inlineCode',
  'code',
  'mdxJsxTextElement',
  'definition',
]);

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function remarkGlossary(terms: readonly GlossaryTerm[]) {
  const patterns = terms.map((entry) => ({
    id: entry.id,
    // Whole word: no letter, digit or hyphen on either side.
    regex: new RegExp(
      `(?<![\\p{L}\\p{N}-])(?:${entry.match.map(escapeRegex).join('|')})(?![\\p{L}\\p{N}-])`,
      'u',
    ),
  }));

  return () => (tree: Root) => {
    const used = new Set<string>();

    const splitText = (node: Text): RootContent[] | null => {
      for (const { id, regex } of patterns) {
        if (used.has(id)) continue;
        const match = regex.exec(node.value);
        if (!match) continue;
        used.add(id);
        const before = node.value.slice(0, match.index);
        const after = node.value.slice(match.index + match[0].length);
        const out: RootContent[] = [];
        if (before) out.push({ type: 'text', value: before });
        out.push({
          type: 'mdxJsxTextElement',
          name: 'Term',
          attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: id }],
          children: [{ type: 'text', value: match[0] }],
        } as unknown as RootContent);
        if (after) {
          const rest: Text = { type: 'text', value: after };
          out.push(...(splitText(rest) ?? [rest]));
        }
        return out;
      }
      return null;
    };

    const walk = (parent: Parent): void => {
      const next: RootContent[] = [];
      for (const child of parent.children) {
        if (child.type === 'text') {
          next.push(...(splitText(child) ?? [child]));
          continue;
        }
        if (!SKIP.has(child.type) && 'children' in child && Array.isArray(child.children)) {
          walk(child as unknown as Parent);
        }
        next.push(child);
      }
      parent.children = next;
    };

    walk(tree as unknown as Parent);
  };
}
