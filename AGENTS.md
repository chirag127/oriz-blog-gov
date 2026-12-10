# Oriz Gov & Law blog hub: agent instructions

The Government, law and NRI life hub, served at `oriz.in/blog/gov/`. Read `okf/index.md` first.

## Stack

- Next.js 16.5.1 App Router, `output: 'export'`, `trailingSlash: true`, `basePath: '/blog/gov'`.
- The build runs through webpack (`next build --webpack`), then `scripts/postbuild.ts`, Pagefind and the file-count check.
- MDX compiled at build time with `@mdx-js/mdx` (`lib/mdx.ts`). No MDX runtime ships to the browser.
- Shell from `@chirag127/layout` (oriz-kit): non-sticky header with oriz.in sections and the settings gear,
  left sidebar with this hub's categories and subcategories. Right sidebar: on-page TOC (`fumadocs-core/toc`).
- SEO from `@chirag127/seo`, consent and analytics from `@chirag127/consent`, ads from `@chirag127/ads`.
  The kit packages are vendored tarballs in `vendor/` (`file:` dependencies).
- Hosted as an assets-only Cloudflare Worker (`wrangler.jsonc`, `assets.base_path` `/blog/gov`). No main script.

## Commands

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Type-check | `pnpm typecheck` | no output, exit 0 |
| Lint | `pnpm lint` | `Checked N files ... No fixes applied.` |
| Unit tests | `pnpm test` | `Tests  N passed` |
| Build | `pnpm build` | `File count OK: N files in out/ (limit 19000).` |
| JS budget | `pnpm check:budget` | `Budget OK (limit 300 KB gzip per page, N pages)` |
| Local preview | `pnpm preview` | serves `out/` at `http://127.0.0.1:4322/blog/gov/` |
| Deploy | `pnpm deploy` | workers.dev URL only |

## Rules

- Posts live in `content/<category>/<subcategory>/<slug>.mdx`. Frontmatter is validated in `lib/posts.ts`.
  An invalid post fails the build.
- Post URLs are flat: `/blog/gov/<slug>/`. Posts link to siblings as `/blog/<slug>/`; `lib/remark-links.ts`
  rewrites links to posts in this hub.
- `sensitive: true` turns ads off on that page. Never place ads on AI output (this hub has none).
- No runtime AI. TL;DR, related posts and glossary popovers are built at build time.
- Heavy libraries (recharts, mermaid) load only when a chart or diagram scrolls into view.
- Deploy only to workers.dev from this repo. Routes on oriz.in are attached by the Finalize stage.
- Never create `log.md`. Update okf notes in place.
