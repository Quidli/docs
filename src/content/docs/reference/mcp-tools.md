---
title: MCP Tools Reference
description: Complete list of Quidli Connect MCP tools, auth requirements, and usage notes.
---

Server URL: `https://mcp.connect.quid.li` (or `npx -y @quidli/connect-mcp`).

## Keyless tools (no API key required)

| Tool | Purpose |
| :--- | :--- |
| `connect_get_chains` | List supported mainnet chains, chain IDs, and enabled features. |
| `connect_get_price` | List x402 reference prices for lookup and social reputation endpoints. |
| `connect_lookup_exposed` | Read-only lookup of publicly exposed profiles without provisioning wallets. |
| `connect_lookup` | Resolve social handles to EVM and Solana payout wallets (provisions a wallet if needed). |
| `connect_scores_by_username` | Fetch social reputation signals for a Quidli username. |
| `connect_scores_by_account` | Fetch social reputation signals for a specific social handle or ID. |
| `connect_scores_batch` | Batch-fetch social reputation signals for multiple recipients. |
| `connect_trust_check` | Check whether a depth-1 EAS trust attestation exists for a recipient. |
| `connect_trust_graph` | Inspect the onchain EAS trust graph for an account. |

## Authenticated tools (`x-api-key` required)

| Tool | Purpose |
| :--- | :--- |
| `connect_me` | Return the authenticated Connect account, linked handles, and wallets. |
| `connect_drop_balance` | Check token and native gas balances on your Agent wallet for a given `chainId`. |
| `connect_drop` | Send native tokens, ERC-20s, SPL tokens, or NFTs to handles or wallet addresses. |
| `connect_trust_create` | Create an onchain EAS trust attestation on Base (requires Base ETH gas). |
| `connect_trust_revoke` | Revoke an existing onchain EAS trust attestation on Base. |
