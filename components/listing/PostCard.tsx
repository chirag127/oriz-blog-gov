import Link from 'next/link';
import { formatDate } from '@/lib/meta';
import type { Post } from '@/lib/posts';
import { categoryTitle, subcategoryTitle } from '@/lib/posts';
import { postHref } from '@/lib/taxonomy';

export function PostCard({ post, compact = false }: { readonly post: Post; readonly compact?: boolean }) {
  return (
    <article className="group relative flex flex-col rounded-lg border bg-card p-4 text-card-foreground transition-colors hover:bg-accent/60">
      <p className="text-xs text-muted-foreground">
        {post.type === 'pillar' ? (
          <span className="mr-2 rounded bg-primary px-1.5 py-0.5 font-medium text-primary-foreground">
            Pillar guide
          </span>
        ) : null}
        {categoryTitle(post.category)} · {subcategoryTitle(post.category, post.subcategory)}
      </p>
      <h3 className="mt-2 text-base font-semibold leading-snug">
        <Link
          href={postHref(post.slug)}
          className="after:absolute after:inset-0 focus-visible:outline-none group-focus-within:underline"
        >
          {post.title}
        </Link>
      </h3>
      {compact ? null : <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{post.description}</p>}
      <p className="mt-auto pt-3 text-xs text-muted-foreground">
        Updated {formatDate(post.updated)} · {post.readingMinutes} min read
      </p>
    </article>
  );
}
