---
type: Reference
description: How the gov hub site is built and hosted (Next.js static export under /blog/gov, assets-only Worker).
tags: [architecture, nextjs, cloudflare, mdx, pagefind]
generated:
  by: claude
  at: 2026-12-11
---

# Architecture

## Build

- Next.js 16.5.1, `output: 'export'`, `trailingSlash: true`, `basePath: '/blog/gov'`. Webpack build.
- `lib/posts.ts` reads every MDX file, validates the frontmatter with valibot and fails the build on any error
  (bad field, folder and frontmatter mismatch, duplicate slug, slug that clashes with a category).
- `lib/mdx.ts` compiles each post with `@mdx-js/mdx` at build time. Remark plugins: GFM, mermaid fences to
  `<Mermaid>`, internal link rewrite (`/blog/<slug>/` to `/blog/gov/<slug>/` for posts in this hub), glossary
  popovers (first use per post, native `popover`, no JS) and heading ids plus TOC.
- Build-time extras, no AI: TL;DR from frontmatter, related posts by subcategory, category and tags (pillar first),
  FAQPage JSON-LD only from visible "question?" headings.

## Routes

- `app/page.tsx`: hub home. `app/[...path]/page.tsx`: one catch-all for posts, category, subcategory and
  paginated listings (`lib/routes.ts`). Only categories and subcategories with posts get pages.
- Left sidebar: categories and subcategories with posts. Right sidebar (xl): on-page TOC from `fumadocs-core/toc`.
  Below xl: an in-content collapsible TOC.
- Shell: `@chirag127/layout` 0.2.1 (kit HEAD 4c246dd). The desktop sidebar collapses to a 56 px rail
  (`collapsible` default true, choice kept in `localStorage` key `oriz:sidebar-collapsed`). Hover or keyboard focus
  peeks a 256 px overlay without moving main; Escape closes it. Tooltips are Base UI in their own chunk.
  The hub has no AI features, so it vendors no `oz-ai` or `ai-settings` tarball.

## Location (2026-12-11)

- Submodule `hubs/oriz-blog-gov` of `chirag127/oriz-guides` (blog umbrella), itself `guides/` in `chirag127/oriz-root`.
  Moved there from `repos/own/public/oriz-blog-gov`. The build uses no paths outside the repo; kit packages
  are the `vendor/` tarballs, so the move needed no config change.

## Hosting

- Assets-only Worker `oriz-blog-gov` (`wrangler.jsonc`): no main script, `run_worker_first` default off,
  `not_found_handling: 404-page`, `assets.base_path: /blog/gov`. workers.dev preview only; oriz.in routes
  are attached in the Finalize stage.
- `scripts/postbuild.ts` flattens Next 16 RSC segment files. Pagefind indexes `out/` into `out/pagefind/`;
  the shell loads `/blog/gov/pagefind/pagefind.js` with `baseUrl` `/blog/gov/`.
- `scripts/check-files.ts` fails above 19,000 output files. `scripts/check-budget.ts` fails above 300 KB gzip
  first-load JS per page.
- Ads (`@chirag127/ads`) and analytics (`@chirag127/consent`) are off unless the `NEXT_PUBLIC_*` env vars in
  `lib/site.ts` are set at build time. `sensitive: true` posts never get ads.

## Open items

- ToolLink targets for apps other than documents follow `/<app>/<tool>/` and must be re-checked when those apps ship.
