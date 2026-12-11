---
okf_version: "0.3"
title: Oriz gov blog hub knowledge
description: Content layout, frontmatter contract, migration record and editorial decisions for the Government, law and NRI life hub (oriz.in/blog/gov/).
license: "MIT"
---

# Oriz gov blog hub knowledge

- [Decisions](decisions.md): taxonomy, layout, frontmatter, YMYL rules, migration mapping and what is pending.
- [Architecture](architecture.md): the Next.js static site, routes, MDX pipeline, hosting and checks.

Location: repository `chirag127/oriz-blog-gov`, the submodule `hubs/oriz-blog-gov` of the blog umbrella
`chirag127/oriz-guides`, which is the `guides/` submodule of the top umbrella `chirag127/oriz-root` (2026-12-11).
Shared blog assets (`/blog/` index, RSS, redirects, cross-hub checks, taxonomy) live in `oriz-guides`.

Repo layout:

- `content/<category>/<subcategory>/<slug>.mdx`: posts. Post URLs are flat `/blog/gov/<slug>/` from the `slug` field.
- `migration.json`: every old item that belongs to this hub, with its new slug and status.
- `app/`, `components/`, `lib/`, `scripts/`: the Next.js site (see architecture.md). Commands are in `AGENTS.md`.
