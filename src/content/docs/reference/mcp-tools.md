---
title: MCP Tools Reference
description: Complete list of Quidli Connect MCP tools, auth requirements, and usage notes.
---

- **Full MCP endpoint:** `https://mcp.connect.quid.li` (or local stdio via `npx -y @quidli/connect-mcp`)
- **Read-only MCP endpoint:** `https://mcp.connect.quid.li/read` (exposes only the 8 read-only tools below; no API key required and no wallet provisioning or writes)

## Read-only tools (no API key required)

Available on both `https://mcp.connect.quid.li` and the dedicated read-only endpoint `https://mcp.connect.quid.li/read` under a shared anonymous quota (or with `x-api-key` for higher limits):

| Tool | Purpose |
| :--- | :--- |
| `connect_get_chains` | List supported mainnet chains, chain IDs, and enabled features. |
| `connect_get_price` | List x402 and MPP reference prices for lookup and social reputation endpoints. |
| `connect_lookup_exposed` | Read-only lookup of publicly exposed profiles without provisioning wallets. |
| `connect_scores_by_username` | Fetch social reputation signals for a Quidli username. |
| `connect_scores_by_account` | Fetch social reputation signals for a specific social handle or ID. |
| `connect_scores_batch` | Batch-fetch social reputation signals for multiple recipients. |
| `connect_trust_check` | Check whether a depth-1 EAS trust attestation exists for a recipient. |
| `connect_trust_graph` | Inspect the onchain EAS trust graph for an account. |

## Payout lookup (provisions wallets)

Available on `https://mcp.connect.quid.li` and local stdio (`x-api-key` recommended; works keyless under the shared anonymous quota, or pay per call over x402 / MPP on REST). Excluded from `https://mcp.connect.quid.li/read` because it provisions a wallet when a handle does not have one yet. See [Handle Resolution](/guides/handle-resolution/).

| Tool | Purpose |
| :--- | :--- |
| `connect_lookup` | Resolve social handles and onchain names (ENS `.eth`, Basenames `.base.eth`, Solana `.sns` via `type: "wallet"`) to EVM and Solana payout wallets (provisions a wallet for new social handles). |

## Authenticated tools (`x-api-key` required)

Available on `https://mcp.connect.quid.li` and local stdio. Require `x-api-key` (or `CONNECT_API_KEY`).

| Tool | Purpose |
| :--- | :--- |
| `connect_me` | Return the authenticated Connect account, linked handles, and wallets. |
| `connect_drop_balance` | Check token and native gas balances on your Agent wallet for a given `chainId`. |
| `connect_drop` | Send native tokens, ERC-20s, TIP-20s (Tempo), SPL tokens, or NFTs to social handles, raw wallet addresses, or onchain names (`.eth`, `.base.eth`, `.sns`; supports `trustFilter`, `memo`, `referenceUrl`, and `202 awaiting_approval`). |
| `connect_drop_status` | Poll the status and details of a payout created by this API key (including `awaiting_approval`, `rejected`, `transferHash`, and `rejectionReason`). |
| `connect_trust_create` | Create an onchain EAS trust attestation on Base (requires Base ETH gas). |
| `connect_trust_revoke` | Revoke an existing onchain EAS trust attestation on Base. |
