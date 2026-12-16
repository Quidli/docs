# Quidli Connect Docs (`docs.quidli.xyz`)

Developer documentation and interactive OpenAPI explorer for Quidli Connect, built with [Astro Starlight](https://starlight.astro.build/).

## What's Served

- `/` — Standard Starlight Overview doc page with quick links to Quickstart, MCP Server, REST API Reference, and Interactive API Explorer.
- `/guides/*` & `/reference/*` — Guides for MCP setup, handle resolution, payments, EIP-7702 onchain rules, social reputation, and supported chains.
- `/api/` (`public/api/index.html`) — Full-viewport native Scalar interactive OpenAPI explorer backed by `/openapi.json`.
- `/openapi.json` (`vercel.json` rewrite) — Proxies the sanitized live OpenAPI spec from `https://connect.quidli.xyz/api/openapi`.
- `/llms.txt` (`public/llms.txt`) — Concise LLM-friendly index of Quidli Connect endpoints and guides.

## Local Development

```bash
pnpm install
pnpm dev
```

Build static output:

```bash
pnpm build
```

## Deployment

Git-linked on Vercel (`Quidli` team -> `quidli-docs`, custom domain `docs.quidli.xyz`). Pushes to `main` build with `Astro` (`dist/`) and auto-deploy.
