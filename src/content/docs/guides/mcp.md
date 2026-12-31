---
title: MCP Server
description: Connect AI agents to Quidli Connect over remote HTTP MCP or local stdio.
---

Quidli Connect ships an official Model Context Protocol (MCP) server so AI agents can resolve handles, check social reputation, inspect balances, and send payouts across 12 chains.

## Remote HTTP MCP (recommended)

Point your MCP client to `https://mcp.connect.quid.li` (omit `headers` for keyless access under a shared anonymous quota; `Authorization: Bearer <key>` is also accepted):

```json
{
  "mcpServers": {
    "quidli-connect": {
      "url": "https://mcp.connect.quid.li",
      "headers": {
        "x-api-key": "<your-connect-api-key>"
      }
    }
  }
}
```

CLI one-liners:

```bash
# Claude Code
claude mcp add --transport http quidli https://mcp.connect.quid.li/ --header "x-api-key: <your-connect-api-key>"

# Codex
export QUIDLI_KEY=<your-connect-api-key>
codex mcp add quidli --url https://mcp.connect.quid.li/ --bearer-token-env-var QUIDLI_KEY

# Gemini CLI
gemini mcp add -s user -t http -H "x-api-key: <your-connect-api-key>" quidli https://mcp.connect.quid.li/
```

## Use from code

Point your agent SDK's Streamable HTTP MCP client at `https://mcp.connect.quid.li`. Omit `headers` for keyless lookups and reputation reads, or pass `x-api-key` for payouts and authenticated tools.

### Vercel AI SDK (`@ai-sdk/mcp`)

```ts
import { createMCPClient } from '@ai-sdk/mcp';

const quidli = await createMCPClient({
  transport: {
    type: 'http',
    url: 'https://mcp.connect.quid.li',
    headers: { 'x-api-key': process.env.CONNECT_API_KEY! }, // omit for keyless reads
  },
});

const tools = await quidli.tools(); // pass to generateText / streamText
// call await quidli.close() when done
```

### OpenAI Agents SDK (`@openai/agents`)

```ts
import { Agent, MCPServerStreamableHttp } from '@openai/agents';

const quidli = new MCPServerStreamableHttp({
  name: 'quidli',
  url: 'https://mcp.connect.quid.li',
  requestInit: {
    headers: { 'x-api-key': process.env.CONNECT_API_KEY! }, // omit for keyless reads
  },
});

await quidli.connect();
const agent = new Agent({ name: 'Payouts', mcpServers: [quidli] });
// call await quidli.close() when done
```

Building a deterministic backend integration, bot, or CI workflow without LLM tool calling? Call the plain HTTP [REST API](/reference/rest-api/) directly instead, or automate merged GitHub PR payouts with our [GitHub Action](/guides/payouts/#github-action-pr-payouts) (`Quidli/connect-payout-action@v1`).

## Local stdio & x402 (`@quidli/connect-mcp`)

Run the npm package locally (Node.js 20+) to keep credentials on your machine or pay per call with x402:

```json
{
  "mcpServers": {
    "quidli-connect": {
      "command": "npx",
      "args": ["-y", "@quidli/connect-mcp"],
      "env": {
        "CONNECT_API_KEY": "<your-connect-api-key>"
      }
    }
  }
}
```

To pay per request with USDC on Base (`8453`) instead of an API key, replace `CONNECT_API_KEY` with `"EVM_PRIVATE_KEY": "0x<your-wallet-key>"` and `"CONNECT_X402_EVM_NETWORK": "8453"` (`84532` for Base Sepolia). Never send private keys to the hosted endpoint. `connect_me`, `connect_drop`, `connect_drop_balance`, `connect_drop_status`, and trust writes still require `CONNECT_API_KEY`.

## Auth boundaries

- **No API key required (shared anonymous quota):**
  `connect_get_price`, `connect_get_chains`, `connect_lookup`, `connect_lookup_exposed`, `connect_scores_by_username`, `connect_scores_by_account`, `connect_scores_batch`, `connect_trust_check`, `connect_trust_graph`.
- **API key required (`x-api-key` or `CONNECT_API_KEY`):**
  `connect_me`, `connect_drop_balance`, `connect_drop`, `connect_drop_status`, `connect_trust_create`, `connect_trust_revoke`.

See the [MCP Tools Reference](/reference/mcp-tools/) for the full tool list and workflow rules.
