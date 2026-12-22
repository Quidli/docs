import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.quidli.xyz',
  integrations: [
    starlight({
      title: 'Quidli Docs',
      description: 'Developer documentation for Quidli Connect: resolve social handles to wallets, check social reputation, and send agentic payouts across 12 chains.',
      favicon: '/favicon.svg',
      logo: {
        light: './src/assets/quidli-logo-light.svg',
        dark: './src/assets/quidli-logo-dark.svg',
        replacesTitle: true,
      },
      customCss: ['./src/styles/custom.css'],
      head: [
        {
          tag: 'link',
          attrs: {
            rel: 'preconnect',
            href: 'https://fonts.googleapis.com',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'preconnect',
            href: 'https://fonts.gstatic.com',
            crossorigin: '',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: 'https://docs.quidli.xyz/og-docs.png?v=2',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:width',
            content: '1200',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:height',
            content: '630',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:type',
            content: 'image/png',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'Quidli Connect Docs: build agentic payments. Let AI agents resolve social handles to wallets, check social reputation, and send payouts across 12 chains.',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image',
            content: 'https://docs.quidli.xyz/og-docs.png?v=2',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image:alt',
            content: 'Quidli Connect Docs: build agentic payments. Let AI agents resolve social handles to wallets, check social reputation, and send payouts across 12 chains.',
          },
        },
      ],
      social: {
        github: 'https://github.com/Quidli/connect-mcp',
        'x.com': 'https://x.com/quidli',
        discord: 'https://discord.gg/quidli',
      },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Overview', slug: 'index' },
            { label: 'Quickstart', slug: 'quickstart' },
            { label: 'Accounts & Wallets', slug: 'concepts/accounts-and-wallets' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'MCP Server', slug: 'guides/mcp' },
            { label: 'Handle Resolution', slug: 'guides/handle-resolution' },
            { label: 'Payments & Agent Wallet', slug: 'guides/payouts' },
            { label: 'Onchain Rules (Delegations)', slug: 'guides/onchain-rules' },
            { label: 'Social Reputation & Trust', slug: 'guides/reputation-and-trust' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'REST API Reference', slug: 'reference/rest-api' },
            { label: 'MCP Tools Reference', slug: 'reference/mcp-tools' },
            { label: 'Supported Chains', slug: 'reference/chains' },
            { label: 'For AI Agents (llms.txt)', link: '/llms.txt' },
          ],
        },
      ],
    }),
  ],
});
