# Quidli Connect Docs (`docs.quidli.xyz`)

External developer documentation for Quidli Connect, built with [Astro Starlight](https://starlight.astro.build/).

## Local Development

```bash
pnpm install
pnpm dev
```

Build static output:

```bash
pnpm build
```

## Deploying to `docs.quidli.xyz` (Free)

- **Vercel:** Import `Quidli/docs` -> Framework Preset: `Astro` -> Output Directory: `dist` -> Add domain `docs.quidli.xyz`.
- **Cloudflare Pages:** Connect `Quidli/docs` -> Build command: `pnpm build` -> Output directory: `dist` -> Custom domain: `docs.quidli.xyz`.

Static `/llms.txt` is served automatically from `public/llms.txt`.
