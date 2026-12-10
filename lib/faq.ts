// Build-time FAQ extraction: a heading that ends with "?" plus the first paragraph under it becomes a
// question and answer. Both are visible on the page, so FAQPage JSON-LD stays truthful.

export interface Faq {
  readonly question: string;
  readonly answer: string;
}

function plain(markdown: string): string {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractFaqs(body: string, limit = 8): Faq[] {
  const lines = body.replace(/```[\s\S]*?```/g, '').split(/\r?\n/);
  const faqs: Faq[] = [];
  for (let i = 0; i < lines.length && faqs.length < limit; i += 1) {
    const heading = /^#{2,3}\s+(.+\?)\s*$/.exec(lines[i] ?? '');
    if (!heading?.[1]) continue;
    const paragraph: string[] = [];
    for (let j = i + 1; j < lines.length; j += 1) {
      const line = (lines[j] ?? '').trim();
      if (line === '') {
        if (paragraph.length > 0) break;
        continue;
      }
      if (/^(#|<|\||-|\*|\d+\.|>)/.test(line)) {
        if (paragraph.length > 0) break;
        if (line.startsWith('#')) break;
        continue;
      }
      paragraph.push(line);
    }
    const answer = plain(paragraph.join(' '));
    if (answer.length >= 40) faqs.push({ question: plain(heading[1]), answer });
  }
  return faqs;
}
