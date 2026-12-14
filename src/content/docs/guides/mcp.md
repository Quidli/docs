---
title: MCP Server
description: Connect AI agents to Quidli Connect over remote HTTP MCP or local stdio.
---

Quidli Connect ships an official Model Context Protocol (MCP) server so AI agents can resolve handles, check social reputation, inspect balances, and send payouts across 12 chains.

## Remote HTTP MCP (recommended)

Point your MCP client to `https://mcp.connect.quid.li`:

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

## Local stdio (`@quidli/connect-mcp`)

Run the npm package directly if your client prefers stdio transport:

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

## Auth boundaries

- **No API key required (shared anonymous quota):**
  `connect_get_price`, `connect_get_chains`, `connect_lookup`, `connect_lookup_exposed`, `connect_scores_by_username`, `connect_scores_by_account`, `connect_scores_batch`, `connect_trust_check`, `connect_trust_graph`.
- **API key required (`x-api-key` or `CONNECT_API_KEY`):**
  `connect_me`, `connect_drop_balance`, `connect_drop`, `connect_trust_create`, `connect_trust_revoke`.

See the [MCP Tools Reference](/reference/mcp-tools/) for the full tool list and workflow rules.
