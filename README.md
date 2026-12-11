# oriz-blog-gov

The Oriz Gov & Law blog hub, served at <https://oriz.in/blog/gov/>.
It covers IDs and documents, schemes, RTI and grievances, consumer rights, everyday law,
study abroad, visas and NRI life. India first.

## Where it lives

- This repository is `chirag127/oriz-blog-gov`.
- It is the submodule `hubs/oriz-blog-gov` in the blog umbrella `chirag127/oriz-guides`.
- `oriz-guides` is the `guides/` submodule of the top umbrella `chirag127/oriz-root`.
- Shared blog pages, redirects and cross-hub checks live in `oriz-guides`.

## Stack

- Next.js 16 static export with MDX compiled at build time, plus Pagefind search.
- Served by an assets-only Cloudflare Worker.
- Shell, SEO, consent and ads come from the `@chirag127/*` tarballs in `vendor/`.

## Commands

```sh
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm check:budget
pnpm check:files
```

Posts live at `content/<category>/<subcategory>/<slug>.mdx`. See `AGENTS.md` and `okf/index.md` for the rules.

## License

MIT
