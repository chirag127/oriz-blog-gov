---
type: Reference
description: Editorial and structural decisions for the gov blog hub (taxonomy, frontmatter, YMYL rules, migration).
tags: [decisions, blog, gov, ymyl, migration]
generated:
  by: claude
  at: 2026-12-11
---

# Decisions

## Taxonomy (2026-12-11)

- 8 categories from the round 21 16-hub taxonomy: `ids-documents`, `schemes-benefits`, `rti-grievances`, `consumer-rights`, `everyday-law`, `study-abroad`, `visas-immigration`, `nri-life`.
- Subcategory slugs follow the taxonomy file exactly (for example `everyday-law/cyber-fraud-1930`).
- Layout: `content/<category>/<subcategory>/<slug>.mdx`. Post URL is `/blog/<slug>/`, so moving a post between subcategories never breaks its URL.

## Frontmatter contract (2026-12-11)

Required on every post: `title`, `description`, `slug`, `hub` (`gov`), `category`, `subcategory`, `tags`, `type` (`pillar` or `supporting`), `tldr`, `author` (`Chirag Singhal`), `published`, `updated`, `sources` (URLs), `ymyl`, `sensitive`, `lastChecked`.

- `sensitive: true` turns ads off on that page. No current gov post is sensitive.
- MDX components used: `<Callout type title>`, `<Chart type title xKey series data source>`, `<ToolLink app tool label>`, and fenced `mermaid` blocks. The site shell stage must provide these.

## YMYL rules (2026-12-11)

- Every post opens with a "General information, not legal advice" callout and a last-checked date.
- Facts come from primary sources (gov.in, RBI, SEBI, indiacode, Sansad, Supreme Court orders). Foreign comparisons that were not checked on a primary page carry `[LIKELY]` inline.
- Tax references use the Income-tax Act 2025 (in force 1 April 2026). Old 1961 section numbers are kept only as search aids.

## Migration (2026-12-11)

- Sources are read-only: `oriz-site/src/content/library` and `personal-finance-encyclopedia/legacy`. Nothing was deleted.
- 13 library articles belong to gov (6 scams, 6 financial crime, 1 portals). 2 were rewritten as their own posts (benami, portals). 11 were merged into the cyber-fraud pillar or the grey-zone money post.
- The 13 matching legacy copies in `personal-finance-encyclopedia` are recorded as `merged` into the same new slugs.
- Fixes made while rewriting: LRS limit is USD 250,000 (old text said Rs 2,50,000); Benami Act Section 53 fine is up to 25% of fair market value (old text said Section 70 penalty); Ganpati Dealcom was recalled on 18 Oct 2024; the four Labour Codes took effect on 21 Nov 2025; banks moved to `.bank.in` by 31 Oct 2025; SEBI `@valid` UPI and SEBI Check from 1 Oct 2025.
- Not taken here: the old blog `india-drug-scheduling` series (NDPS Act, Schedule H/H1/X) is left to the health hub, which owns medicines. The 5 library NRI money articles are left to the tax and banking hubs per `round21-prep.md`.

## Pending (2026-12-11)

- No gov item in migration.json is `pending`.
- New-writing backlog: Aadhaar, PAN and passport identity stack; DPDP Act and Rules 2025; visas, study abroad and OCI posts. Folders `everyday-law/data-privacy-dpdp`, `nri-life/oci-citizenship-renunciation`, `ids-documents/pan` and `everyday-law/contracts-notices-courts` exist but are empty, so Git does not track them.
