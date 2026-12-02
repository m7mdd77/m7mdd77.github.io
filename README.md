# Mohammed's portfolio

A public page presenting selected products, security research, and automation work.

## Local development

Use Node.js 22.13 or newer and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm test
```

`pnpm test` builds the site and checks rendered content, metadata, navigation, and project links.

The page and styles are in `app/`. The Cloudflare Worker serves the vinext app;
`.openai/hosting.json` preserves the existing Sites project identity. The page
does not need a database, account system, or image transformation service.
Publishing remains a separate action from local builds.
