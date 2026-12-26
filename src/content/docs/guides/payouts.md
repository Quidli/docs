---
title: Payments & Agent Wallet
description: Send native tokens, ERC-20s, SPL tokens, or NFTs to any handle across 12 chains.
---

Payouts (`connect_drop` in MCP / `POST /drop` in REST) let your agents or backend send native tokens, ERC-20s, SPL tokens, or NFTs directly to social handles, workspace IDs, or wallet addresses from your **Agent wallet**. Turn on **Payments** on the [Agents page](https://connect.quidli.xyz/agents) and add tokens there; chains that Payments does not cover need [Onchain rules](/guides/onchain-rules/) instead.

Issue a dedicated, scoped API key per agent (with its own allowed tokens, rolling spend **Limits**, recipient allowlists, and expiry, set on the [Developers page](https://connect.quidli.xyz/developers)). This works for open social payouts (X, GitHub, Farcaster, ATProto / Bluesky or any PDS, Lens, Telegram) as well as internal Slack or Discord bots rewarding teammates and contributors without exposing treasury keys.

## Recommended payout workflow

1. **Verify chain support:** Call `connect_get_chains` if you need a `chainId` or supported token standards.
2. **Check balances first:** Call `connect_drop_balance` on the target `chainId`. Zero balances are omitted; confirm both token balance and native gas.
3. **Check reputation or trust (recommended for unknown handles):** Call `connect_scores_batch` or `connect_trust_check`, or pass `trustFilter` directly on the payout call.
4. **Execute with idempotency:** Always pass a fresh UUID as `idempotencyKey`. If the endpoint returns HTTP `202` (recipients still provisioning), retry with the **same** `idempotencyKey`.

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
- **LinkedIn & Slack recipients:** Not accepted directly as social recipients on `/drop`. Resolve them with `connect_lookup` first, then send using `type: "wallet"` with `ethWalletAddress` (EVM) or `solWalletAddress` (Solana). Do not mix `wallet` and social recipient types in a single call.
- **NFTs (`erc721` / `erc1155`):** Set `tokenStandard`, `tokenContract`, and `tokenId` on each recipient (plus `tokenAmount` for `erc1155`). Do not pass `amountInWeiPerRecipient`.
- **Solana (`1399811149`):**
  - Native SOL drops to unfunded accounts require at least `890880` lamports plus ~`5000` lamports fee.
  - SPL token drops require ~`2039280` lamports (~`0.002039` SOL) per recipient needing a new Associated Token Account (ATA). Token-2022 is not supported.
- **Arc (`5042`):** Native gas and currency is USDC (18 decimals). Omit `tokenContract` to send native USDC.

## What recipients see

When you pay someone by handle, tokens land immediately in the wallet tied to that handle. If your app does not provide its own recipient UI, you can point recipients to our free companion interface at [wallet.quidli.xyz](https://wallet.quidli.xyz) to inspect received tokens or NFTs and move them out anytime (or they can export their Personal wallet key to any EVM or Solana wallet from [connect.quidli.xyz](https://connect.quidli.xyz/wallets)).
