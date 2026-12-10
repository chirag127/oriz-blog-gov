// Build-time post index: reads content/<category>/<subcategory>/<slug>.mdx, validates the frontmatter
// contract from okf/decisions.md, and offers listing, pagination and related-post helpers.
// Runs only on the server during `next build` (Node fs).
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import matter from 'gray-matter';
import * as v from 'valibot';
import { PAGE_SIZE } from './site';
import { CATEGORIES, findCategory, findSubcategory } from './taxonomy';

const DATE = v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/, 'expected YYYY-MM-DD'));
const SLUG = v.pipe(v.string(), v.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'expected a kebab-case slug'));

export const FrontmatterSchema = v.object({
  title: v.pipe(v.string(), v.minLength(10)),
  description: v.pipe(v.string(), v.minLength(30)),
  slug: SLUG,
  hub: v.literal('gov'),
  category: SLUG,
  subcategory: SLUG,
  tags: v.pipe(v.array(SLUG), v.minLength(1)),
  type: v.picklist(['pillar', 'supporting']),
  tldr: v.pipe(v.string(), v.minLength(30)),
  author: v.string(),
  published: DATE,
  updated: DATE,
  sources: v.pipe(v.array(v.pipe(v.string(), v.url())), v.minLength(1)),
  ymyl: v.boolean(),
  sensitive: v.boolean(),
  lastChecked: DATE,
});

export type Frontmatter = v.InferOutput<typeof FrontmatterSchema>;

export interface Post extends Frontmatter {
  /** Repo-relative path, for error messages. */
  readonly file: string;
  readonly body: string;
  readonly words: number;
  readonly readingMinutes: number;
}

export const CONTENT_DIR = join(process.cwd(), 'content');

function mdxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return mdxFiles(full);
    return entry.name.endsWith('.mdx') ? [full] : [];
  });
}

/** Prose word count: frontmatter, code fences, JSX tags and markdown punctuation removed. */
export function countWords(body: string): number {
  const prose = body
    .replace(/```[\s\S]*?```/g, ' ')
    // A self-closing component may span lines, but must not run across another tag.
    .replace(/<[A-Z][^<]*?\/>/g, ' ')
    .replace(/<\/?[A-Za-z][^>]*>/g, ' ')
    .replace(/[#>*_|`[\]()-]/g, ' ');
  return prose.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

export function parsePost(source: string, file: string): Post {
  const { data, content } = matter(source);
  const result = v.safeParse(FrontmatterSchema, data);
  if (!result.success) {
    const issues = result.issues.map((issue) => `${v.getDotPath(issue) ?? '(root)'}: ${issue.message}`);
    throw new Error(`Invalid frontmatter in ${file}:\n  ${issues.join('\n  ')}`);
  }
  const fm = result.output;
  const parts = file.split('/');
  const folderCategory = parts.at(-3);
  const folderSub = parts.at(-2);
  if (folderCategory !== fm.category || folderSub !== fm.subcategory) {
    throw new Error(
      `${file}: folder ${folderCategory}/${folderSub} does not match frontmatter ${fm.category}/${fm.subcategory}`,
    );
  }
  if (!findSubcategory(fm.category, fm.subcategory)) {
    throw new Error(`${file}: ${fm.category}/${fm.subcategory} is not in lib/taxonomy.ts`);
  }
  const words = countWords(content);
  return { ...fm, file, body: content, words, readingMinutes: Math.max(1, Math.round(words / 220)) };
}

let cache: readonly Post[] | null = null;

/** Every post, newest update first, then title. Throws on any invalid post or duplicate slug. */
export function getAllPosts(): readonly Post[] {
  if (cache) return cache;
  const posts = mdxFiles(CONTENT_DIR).map((full) => {
    const file = relative(process.cwd(), full).split(sep).join('/');
    return parsePost(readFileSync(full, 'utf8'), file);
  });
  const seen = new Map<string, string>();
  const reserved = new Set<string>(['page', ...CATEGORIES.map((category) => category.slug)]);
  for (const post of posts) {
    const other = seen.get(post.slug);
    if (other) throw new Error(`Duplicate slug "${post.slug}" in ${other} and ${post.file}`);
    if (reserved.has(post.slug))
      throw new Error(`${post.file}: slug "${post.slug}" clashes with a listing URL`);
    seen.set(post.slug, post.file);
  }
  cache = [...posts].sort((a, b) => b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title));
  return cache;
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

/** Pillars first, then newest. */
export function sortForListing(posts: readonly Post[]): Post[] {
  return [...posts].sort(
    (a, b) =>
      Number(b.type === 'pillar') - Number(a.type === 'pillar') ||
      b.updated.localeCompare(a.updated) ||
      a.title.localeCompare(b.title),
  );
}

export function postsInCategory(category: string): Post[] {
  return sortForListing(getAllPosts().filter((post) => post.category === category));
}

export function postsInSubcategory(category: string, subcategory: string): Post[] {
  return sortForListing(
    getAllPosts().filter((post) => post.category === category && post.subcategory === subcategory),
  );
}

export interface PageSlice<T> {
  readonly items: readonly T[];
  readonly page: number;
  readonly totalPages: number;
}

export function paginate<T>(items: readonly T[], page: number, size = PAGE_SIZE): PageSlice<T> {
  const totalPages = Math.max(1, Math.ceil(items.length / size));
  if (!Number.isInteger(page) || page < 1 || page > totalPages) {
    throw new Error(`Page ${page} is out of range 1..${totalPages}`);
  }
  return { items: items.slice((page - 1) * size, page * size), page, totalPages };
}

export function pageCount(total: number, size = PAGE_SIZE): number {
  return Math.max(1, Math.ceil(total / size));
}

/**
 * Related posts at build time: same subcategory scores 4, same category 2, each shared tag 1.
 * The category pillar is always included first when the post is not itself that pillar.
 */
export function relatedPosts(post: Post, limit = 4): Post[] {
  const tags = new Set(post.tags);
  const scored = getAllPosts()
    .filter((other) => other.slug !== post.slug)
    .map((other) => {
      let score = other.tags.filter((tag) => tags.has(tag)).length;
      if (other.category === post.category) score += 2;
      if (other.category === post.category && other.subcategory === post.subcategory) score += 2;
      return { other, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.other.updated.localeCompare(a.other.updated));
  const pillar = getAllPosts().find(
    (other) => other.type === 'pillar' && other.category === post.category && other.slug !== post.slug,
  );
  const picked = pillar ? [pillar] : [];
  for (const { other } of scored) {
    if (picked.length >= limit) break;
    if (!picked.includes(other)) picked.push(other);
  }
  return picked;
}

/** Categories and subcategories that have at least one post, in taxonomy order. */
export function activeTaxonomy() {
  const posts = getAllPosts();
  return CATEGORIES.map((category) => ({
    category,
    count: posts.filter((post) => post.category === category.slug).length,
    subcategories: category.subcategories
      .map((sub) => ({
        sub,
        count: posts.filter((post) => post.category === category.slug && post.subcategory === sub.slug)
          .length,
      }))
      .filter(({ count }) => count > 0),
  })).filter(({ count }) => count > 0);
}

export function categoryTitle(slug: string): string {
  return findCategory(slug)?.title ?? slug;
}

export function subcategoryTitle(category: string, sub: string): string {
  return findSubcategory(category, sub)?.title ?? sub;
}
