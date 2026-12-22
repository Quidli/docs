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

Pass your API key in the `x-api-key` header (or `Authorization: Bearer <key>`):

```bash
curl https://api.connect.quid.li/account/me \
  -H "x-api-key: $CONNECT_API_KEY"
```

Create, scope, or rotate your keys anytime at [connect.quidli.xyz/developers](https://connect.quidli.xyz/developers).

### Auth tiers and x402 pay-per-request

| Tier | Routes | Auth |
| :--- | :--- | :--- |
| **Public** | `GET /chains`, `GET /price`, `POST /trust/check`, `GET /trust/graph/*` | None |
| **API key or x402** | `POST /lookup`, `POST /lookup/exposed`, `/scores/*` | Valid `x-api-key` skips payment; when x402 pricing is enabled and no valid key is sent, the route accepts x402 USDC payment on Base (`8453`) |
| **API key or Privy Bearer** | `GET /account/me`, `GET /drop/balance`, `POST /drop`, `POST /trust`, `POST /trust/revoke`, `DELETE /trust/:uid` | Account identity required (no x402) |

To pay per request with a local wallet over stdio MCP, configure `EVM_PRIVATE_KEY` and `CONNECT_X402_EVM_NETWORK` as shown in [Local stdio & x402](/guides/mcp/#local-stdio--x402-quidliconnect-mcp) or [`@quidli/connect-mcp`](https://github.com/Quidli/connect-mcp#readme).

## Interactive OpenAPI Explorer

Browse every route, request schema, and response model in the live OpenAPI explorer:

- **Interactive API Explorer:** [docs.quidli.xyz/api/](https://docs.quidli.xyz/api/)
- **OpenAPI JSON:** `https://docs.quidli.xyz/openapi.json`

## Core endpoint groups

| Area | Capabilities |
| :--- | :--- |
| **Resolution** | Resolve social handles (`twitter`, `github`, `telegram`, `discord`, `farcaster`, `bluesky` for any ATProto handle or `did:plc`, `lens`, `linkedin`, `email`, `phone`, `slack`) to EVM and Solana wallets. |
| **Social reputation** | Fetch reputation signals by username, by social account, or in batch. |
| **Payouts (`/drop`)** | Check balances, send native tokens, ERC-20s, SPL tokens, or NFTs, and inspect payout history. |
| **Onchain rules** | Create, list, and revoke EIP-7702 delegations on the Agent wallet. |
| **Trust graph** | Check, list, create, and revoke onchain EAS trust attestations. |
| **Chains & prices** | Query supported chains (`GET /chains`) and x402 reference prices (`GET /price`). |
