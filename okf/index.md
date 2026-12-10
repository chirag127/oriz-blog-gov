---
okf_version: "0.3"
title: Oriz gov blog hub knowledge
description: Content layout, frontmatter contract, migration record and editorial decisions for the Government, law and NRI life hub (oriz.in/blog/gov/).
license: "MIT"
---

# Oriz gov blog hub knowledge

- [Decisions](decisions.md): taxonomy, layout, frontmatter, YMYL rules, migration mapping and what is pending.

Repo layout:

- `content/<category>/<subcategory>/<slug>.mdx`: posts. Post URLs are flat `/blog/<slug>/` from the `slug` field.
- `migration.json`: every old item that belongs to this hub, with its new slug and status.
- The Next.js site shell is built in a later stage by another agent in this same repo.
