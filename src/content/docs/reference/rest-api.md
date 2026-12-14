---
title: REST API Reference
description: Endpoints, authentication headers, and interactive OpenAPI specification for Quidli Connect.
---

## Base URL

```text
https://api.connect.quid.li
```

## Authentication

Pass your API key in the `x-api-key` header:

```bash
curl https://api.connect.quid.li/me \
  -H "x-api-key: $CONNECT_API_KEY"
```

Create or rotate your key anytime at [connect.quidli.xyz/dashboard](https://connect.quidli.xyz/dashboard).

## Interactive OpenAPI Explorer

Browse every route, request schema, and response model in the live OpenAPI explorer:

- **Interactive Swagger UI:** [connect.quidli.xyz/docs](https://connect.quidli.xyz/docs)
- **OpenAPI JSON:** `https://connect.quidli.xyz/api/openapi`

## Core endpoint groups

| Area | Capabilities |
| :--- | :--- |
| **Resolution** | Resolve social handles (`twitter`, `github`, `telegram`, `discord`, `farcaster`, `linkedin`, `email`, `phone`, `slack`) to EVM and Solana wallets. |
| **Social reputation** | Fetch reputation signals by username, by social account, or in batch. |
| **Payouts (`/drop`)** | Check balances, send native tokens, ERC-20s, SPL tokens, or NFTs, and inspect payout history. |
| **Spending caps** | Create, list, and revoke EIP-7702 delegations for external EVM wallets. |
| **Trust graph** | Check, list, create, and revoke onchain EAS trust attestations. |
| **Chains & prices** | Query supported chains, token metadata, and live token prices. |
