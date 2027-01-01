---
title: Payments & Agent Wallet
description: Send native tokens, ERC-20s, SPL tokens, or NFTs to any handle across 12 chains.
---

Payouts (`connect_drop` in MCP / `POST /drop` in REST) let your agents or backend send native tokens, ERC-20s, SPL tokens, or NFTs directly to social handles, workspace IDs, or wallet addresses from your **Agent wallet**. Turn on **Payments** on the [Agents page](https://connect.quidli.xyz/agents) and add tokens there; chains that Payments does not cover need [Onchain rules](/guides/onchain-rules/) instead.

Issue a dedicated, scoped API key per agent (with its own allowed tokens, rolling spend **Limits**, optional auto-approve thresholds, recipient allowlists, pause/resume toggle, and expiry, set on the [Developers page](https://connect.quidli.xyz/developers)). This works for open social payouts (X, GitHub, Twitch, Farcaster, ATProto / Bluesky or any PDS, Lens, Telegram) as well as internal Slack or Discord bots rewarding teammates and contributors without exposing treasury keys.

## Recommended payout workflow

1. **Verify chain support:** Call `connect_get_chains` if you need a `chainId` or supported token standards.
2. **Check balances first:** Call `connect_drop_balance` on the target `chainId`. Zero balances are omitted; confirm both token balance and native gas.
3. **Check reputation or trust (recommended for unknown handles):** Call `connect_scores_batch` or `connect_trust_check`, or pass `trustFilter` directly on the payout call.
4. **Execute with idempotency and optional context:** Always pass a fresh UUID as `idempotencyKey`. Optionally include `memo` (up to 280 characters) and `referenceUrl` (`http://` or `https://`, up to 512 characters) so activity logs and team alerts show why the payout was sent.
5. **Handle HTTP `202` responses:**
   - `status: "processing"`: recipients are still provisioning; retry with the **same** `idempotencyKey` and body.
   - `status: "awaiting_approval"`: the payout exceeded the token rule's `autoApproveMax` threshold and is queued for human review on the [Agents page](https://connect.quidli.xyz/agents#approvals). Poll `connect_drop_status` (`GET /drop/:id`) with the returned `id` to check whether it was approved, sent, or rejected.

## Example: send tokens to a handle (`POST /drop`)

```bash
curl -X POST https://api.connect.quid.li/drop \
  -H "Content-Type: application/json" \
  -H "x-api-key: $CONNECT_API_KEY" \
  -d '{
    "chainId": 8453,
    "idempotencyKey": "550e8400-e29b-41d4-a716-446655440000",
    "tokenContract": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    "amountInWeiPerRecipient": "1000000",
    "trustFilter": {
      "mode": "skip",
      "context": "team:quidli"
    },
    "memo": "Merged PR #42: fix retry backoff",
    "referenceUrl": "https://github.com/org/repo/pull/42",
    "recipients": [
      { "type": "farcaster", "username": "alice" },
      { "type": "twitter", "username": "quidli" }
    ]
  }'
```

### Example: send a native token

Omit `tokenContract` (or set it to `null`) to send the chain's native gas currency:

```bash
curl -X POST https://api.connect.quid.li/drop \
  -H "Content-Type: application/json" \
  -H "x-api-key: $CONNECT_API_KEY" \
  -d '{
    "chainId": 1399811149,
    "idempotencyKey": "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
    "tokenContract": null,
    "amountInWeiPerRecipient": "10000000",
    "recipients": [
      { "type": "twitter", "username": "quidli" }
    ]
  }'
```

## Platform & token rules

- **Native tokens:** Omit `tokenContract` or set it to `null`. Never pass the zero address (`0x000...000`).
- **Wallet addresses & onchain names:** `type: "wallet"` accepts raw EVM (`0x...`) or Solana (base58) addresses as well as ENS (`.eth`), Basenames (`.base.eth`), and Solana Name Service (`.sol` / `.sns`) names. You can mix raw addresses and onchain names in the same `wallet` batch (use `.eth`/`.base.eth` on EVM chains and `.sol`/`.sns` on Solana `1399811149`).
- **LinkedIn & Slack recipients:** Not accepted directly as social recipients on `/drop`. Resolve them with `connect_lookup` first, then send using `type: "wallet"` with `ethWalletAddress` (EVM) or `solWalletAddress` (Solana). Do not mix `wallet` and social recipient types in a single call.
- **NFTs (`erc721` / `erc1155`):** Set `tokenStandard`, `tokenContract`, and `tokenId` on each recipient (plus `tokenAmount` for `erc1155`). Do not pass `amountInWeiPerRecipient`.
- **Solana (`1399811149`):**
  - Native SOL drops to unfunded accounts require at least `890880` lamports plus ~`5000` lamports fee.
  - SPL token drops require ~`2039280` lamports (~`0.002039` SOL) per recipient needing a new Associated Token Account (ATA). Token-2022 is not supported.
- **Arc (`5042`):** Native gas and currency is USDC (18 decimals). Omit `tokenContract` to send native USDC.

## Approvals, pause controls, and team alerts

- **Auto-approve thresholds (`autoApproveMax`):** On any token rule for an API key ([Developers page](https://connect.quidli.xyz/developers)), optionally set **Auto-approve up to**. Leave blank (`null`) to auto-approve every payout within Limits, enter an amount to auto-approve up to that total and hold larger payouts as `awaiting_approval`, or enter `0` to require human approval for every payout of that token. Pending approvals reserve rolling-window Limits until rejected or failed.
- **Teammate Approvers:** Add up to 10 Connect teammates on the [Agents page](https://connect.quidli.xyz/agents) by Connect username, email, or linked EVM/Solana wallet. Approvers can approve or reject `awaiting_approval` payouts for your Agent wallet (even if they do not have an API key of their own), and cannot view or edit your API keys, Limits, Onchain rules, or withdraw tokens.
- **Per-key pause:** Pause or resume outbound payouts for an individual API key from the [Developers page](https://connect.quidli.xyz/developers) without revoking or rotating its secret. Paused keys return `403 API_KEY_PAUSED` on new `POST /drop` requests (while human approvals on already-queued payouts still succeed unless the key was revoked).
- **Slack & Discord team alerts:** Add a Slack or Discord incoming webhook on the [Agents page](https://connect.quidli.xyz/agents) to receive alerts when payouts need approval (with a direct link to `#approvals`), are sent, fail, or are rejected.

## GitHub Action (PR payouts)

To pay merged pull request authors automatically from CI without putting private keys in repository secrets, use [Quidli/connect-payout-action@v1](https://github.com/Quidli/connect-payout-action):

```yaml
name: PR Payout

on:
  pull_request_target:
    types: [closed]

permissions:
  pull-requests: write
  issues: read

jobs:
  payout:
    if: github.event.pull_request.merged == true
    runs-on: ubuntu-latest
    steps:
      - uses: Quidli/connect-payout-action@v1
        with:
          quidli-api-key: ${{ secrets.QUIDLI_CONNECT_API_KEY }}
          chain-id: '8453' # Base (or 1399811149 for Solana, 42161 for Arbitrum, etc.)
          token-contract: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913' # omit for native token
          token-decimals: '6'
          token-symbol: 'USDC'
          max-payout: '50'
```

- Resolves the PR author's stable GitHub account ID (`pr.user.id`), derives a deterministic UUIDv5 `idempotencyKey` per PR so re-runs cannot double-pay, and attaches the PR title as `memo` and PR URL as `referenceUrl`.
- Label a PR `payout:10` (or `payout:0.01`) and merge it to send the payout and post the onchain receipt as a PR comment.
- If the API key has an `autoApproveMax` threshold and the PR payout exceeds it, the Action exits cleanly with `paid=false`, `status=awaiting_approval`, and `drop-id`, and posts a PR comment linking to [connect.quidli.xyz/agents#approvals](https://connect.quidli.xyz/agents#approvals).

## What recipients see

When you pay someone by handle, tokens land immediately in the wallet tied to that handle. If your app does not provide its own recipient UI, you can point recipients to our free companion interface at [wallet.quidli.xyz](https://wallet.quidli.xyz) to inspect received tokens or NFTs and move them out anytime (or they can export their Personal wallet key to any EVM or Solana wallet from [connect.quidli.xyz](https://connect.quidli.xyz/wallets)).
