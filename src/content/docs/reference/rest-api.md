---
title: REST API Reference
description: Endpoints, authentication headers, and interactive OpenAPI specification for Quidli Connect.
---

:::tip[Try it live]
Browse every route, schema, and test requests against `api.connect.quid.li` in the [Interactive API Explorer](/api/) (or fetch the raw [OpenAPI JSON](/openapi.json)).
:::

## Base URL

```text
https://api.connect.quid.li
```

## Authentication

Pass your API key in the `x-api-key` header (on the REST API, `Authorization: Bearer` is for Privy session tokens only; for Bearer API keys, use the hosted MCP server at `https://mcp.connect.quid.li`):

```bash
curl https://api.connect.quid.li/account/me \
  -H "x-api-key: $CONNECT_API_KEY"
```

Create, scope, or rotate your keys anytime at [connect.quidli.xyz/developers](https://connect.quidli.xyz/developers).

### Auth tiers and pay-per-request (x402 & MPP)

| Tier | Routes | Auth |
| :--- | :--- | :--- |
| **Public** | `GET /chains`, `GET /price` | None |
| **API key, x402, or MPP** | `POST /lookup`, `/scores/*`, `POST /trust/check`, `GET /trust/graph/*` | Valid `x-api-key` skips payment; without a key, routes return HTTP `402` accepting either **x402** (Base USDC) or **MPP** (Tempo `4217` `OUSD` / `USDC.e` `charge`, e.g. via `tempo request`). (`POST /lookup/exposed` accepts API key or x402.) |
| **API key** | `GET /account/me`, `GET /drop/balance` | `x-api-key` required (no x402 or MPP) |
| **API key or Privy Bearer** | `POST /drop`, `GET /drop/:id`, `POST /trust`, `POST /trust/revoke`, `DELETE /trust/:uid` | Account identity required via `x-api-key` or Privy Bearer token (no x402 or MPP). `GET /drop/:id` is scoped to the creating API key, wallet owner, or authorized Approver. |
| **Privy Bearer (web app)** | `GET /drop/history`, `GET /drop/approvals`, `POST /drop/:id/approve`, `POST /drop/:id/reject`, `/drop/approvers*`, `POST /drop/alerts/test`, `/user/api-keys*`, `/delegations*` | Privy session auth only (API keys cannot approve payouts or modify their own rules) |

To pay per request with a local wallet over stdio MCP (x402), configure `EVM_PRIVATE_KEY` and `CONNECT_X402_EVM_NETWORK` as shown in [Local stdio & x402](/guides/mcp/#local-stdio--x402-quidliconnect-mcp) or [`@quidli/connect-mcp`](https://github.com/Quidli/connect-mcp#readme). To pay per request over MPP on Tempo (`4217`), use any MPP client such as `tempo request`.

## Interactive OpenAPI Explorer

Browse every route, request schema, and response model in the live OpenAPI explorer:

- **Interactive API Explorer:** [docs.quidli.xyz/api/](https://docs.quidli.xyz/api/)
- **OpenAPI JSON:** `https://docs.quidli.xyz/openapi.json`

## Core endpoint groups

| Area | Capabilities |
| :--- | :--- |
| **Resolution** | Resolve social handles (`twitter`, `github`, `twitch`, `telegram`, `discord`, `farcaster`, `bluesky` for any ATProto handle or `did:plc`, `lens`, `linkedin`, `email`, `phone`, `slack`) and onchain names (`wallet` with `.eth`, `.base.eth`, `.sns`) to EVM and Solana wallets. |
| **Social reputation** | Fetch reputation signals by username, by social account, or in batch. |
| **Payouts (`/drop`)** | Check Agent wallet balances (`GET /drop/balance`), send native tokens, ERC-20s, TIP-20s (Tempo), SPL tokens, or NFTs (`POST /drop`, with optional `memo` and `referenceUrl`), poll payout status (`GET /drop/:id`), and review pending approvals (`GET /drop/approvals`, `POST /drop/:id/approve`, `POST /drop/:id/reject`). |
| **Onchain rules** | Configure EIP-7702 delegations on your Agent wallet at [connect.quidli.xyz/agents](https://connect.quidli.xyz/agents#onchain-rules), then pass `delegationId` on `POST /drop`. |
| **Trust graph** | Check, list, create, and revoke onchain EAS trust attestations. |
| **Chains & prices** | Query supported chains (`GET /chains`) and x402 / MPP reference prices (`GET /price`). |
