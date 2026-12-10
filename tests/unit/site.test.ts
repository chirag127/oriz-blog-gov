import { describe, expect, it } from 'vitest';
import { extractFaqs } from '@/lib/faq';
import { slugify } from '@/lib/mdx';
import { countWords, getAllPosts, paginate, parsePost, relatedPosts } from '@/lib/posts';
import { rewriteInternalHref } from '@/lib/remark-links';
import { allRoutes, resolveRoute } from '@/lib/routes';
import { absoluteUrl, withBase } from '@/lib/site';
import { CATEGORIES } from '@/lib/taxonomy';
import { resolveTool } from '@/lib/tools';

const VALID = `---
title: "A valid test post title"
description: "A description that is long enough to pass the schema check."
slug: "test-post"
hub: "gov"
category: "rti-grievances"
subcategory: "rti-filing"
tags: ["rti"]
type: "supporting"
tldr: "A short summary that is long enough to pass the check."
author: "Chirag Singhal"
published: "2026-12-11"
updated: "2026-12-11"
sources: ["https://rtionline.gov.in"]
ymyl: true
sensitive: false
lastChecked: "2026-12-11"
---

Body text here.
`;

describe('posts', () => {
  it('loads every committed post with valid frontmatter and unique slugs', () => {
    const posts = getAllPosts();
    expect(posts.length).toBeGreaterThan(0);
    expect(new Set(posts.map((post) => post.slug)).size).toBe(posts.length);
  });

  it('rejects a post whose folder does not match its frontmatter', () => {
    expect(() => parsePost(VALID, 'content/everyday-law/tenancy-rent/test-post.mdx')).toThrow(
      /does not match/,
    );
    expect(parsePost(VALID, 'content/rti-grievances/rti-filing/test-post.mdx').slug).toBe('test-post');
  });

  it('rejects invalid frontmatter with the field name', () => {
    const bad = VALID.replace('hub: "gov"', 'hub: "tax"');
    expect(() => parsePost(bad, 'content/rti-grievances/rti-filing/test-post.mdx')).toThrow(/hub/);
  });

  it('counts prose words but not code fences or components', () => {
    expect(
      countWords('One two three.\n\n```mermaid\nA --> B\n```\n\n<ToolLink app="x" tool="y" label="z" />'),
    ).toBe(3);
  });

  it('keeps prose between a container component and a later self-closing one', () => {
    expect(
      countWords('<Callout type="info">One two</Callout> three <ToolLink app="a" tool="b" label="c" />'),
    ).toBe(3);
  });

  it('paginates and rejects out-of-range pages', () => {
    const slice = paginate([1, 2, 3, 4, 5], 2, 2);
    expect(slice.items).toEqual([3, 4]);
    expect(slice.totalPages).toBe(3);
    expect(() => paginate([1], 2, 2)).toThrow();
  });

  it('puts the category pillar first in related posts', () => {
    const supporting = getAllPosts().find(
      (post) =>
        post.type === 'supporting' &&
        getAllPosts().some((other) => other.type === 'pillar' && other.category === post.category),
    );
    if (!supporting) return;
    const related = relatedPosts(supporting);
    expect(related[0]?.type).toBe('pillar');
    expect(related.every((post) => post.slug !== supporting.slug)).toBe(true);
  });
});

describe('routes', () => {
  it('resolves every generated route and nothing outside it', () => {
    for (const path of allRoutes()) expect(resolveRoute(path)).not.toBeNull();
    expect(resolveRoute(['no-such-post'])).toBeNull();
    expect(resolveRoute(['page', '1'])).toBeNull();
    expect(resolveRoute(['rti-grievances', 'page', '0'])).toBeNull();
  });

  it('has no post slug that clashes with a category', () => {
    const categories = new Set(CATEGORIES.map((category) => category.slug));
    expect(getAllPosts().some((post) => categories.has(post.slug))).toBe(false);
  });
});

describe('links and urls', () => {
  it('rewrites flat /blog/<slug>/ links only for posts in this hub', () => {
    const slugs = new Set(['rti-guide']);
    expect(rewriteInternalHref('/blog/rti-guide/', slugs)).toBe('/blog/gov/rti-guide/');
    expect(rewriteInternalHref('/blog/rti-guide/#fees', slugs)).toBe('/blog/gov/rti-guide/#fees');
    expect(rewriteInternalHref('/blog/other-hub-post/', slugs)).toBe('/blog/other-hub-post/');
    expect(rewriteInternalHref('https://example.org/', slugs)).toBe('https://example.org/');
  });

  it('adds the base path once', () => {
    expect(withBase('/x/')).toBe('/blog/gov/x/');
    expect(withBase('/blog/gov/x/')).toBe('/blog/gov/x/');
    expect(absoluteUrl('/')).toBe('https://oriz.in/blog/gov/');
  });

  it('maps tool links and rejects bad input', () => {
    expect(resolveTool('documents', 'merge-pdf').href).toBe('https://oriz.in/pdf/merge/');
    expect(resolveTool('money', 'emi').href).toBe('https://oriz.in/money/emi/');
    expect(() => resolveTool('Bad App', 'x')).toThrow();
  });

  it('slugifies headings like GitHub', () => {
    expect(slugify('Step 1: pick the right commission')).toBe('step-1-pick-the-right-commission');
    expect(slugify('RERA or the consumer commission?')).toBe('rera-or-the-consumer-commission');
  });
});

describe('faq', () => {
  it('turns question headings with a paragraph into FAQ items', () => {
    const body =
      '## RERA or the consumer commission?\n\nYou can use either forum for a delayed flat, but you cannot pursue both at once for the same relief.\n\n## Plain heading\n\nText.';
    const faqs = extractFaqs(body);
    expect(faqs).toHaveLength(1);
    expect(faqs[0]?.question).toBe('RERA or the consumer commission?');
  });
});
