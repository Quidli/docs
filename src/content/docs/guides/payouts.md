---
title: Payouts & Agent Wallet
description: Send native tokens, ERC-20s, SPL tokens, or NFTs to any handle across 12 chains.
---

Payouts (`connect_drop` in MCP / `POST /drop` in REST) let your agents or backend send tokens or NFTs directly to social handles or wallet addresses from your **Agent wallet** (or a delegated external wallet).

## Recommended payout workflow

1. **Verify chain support:** Call `connect_get_chains` if you need a `chainId` or supported token standards.
2. **Check balances first:** Call `connect_drop_balance` on the target `chainId`. Zero balances are omitted; confirm both token balance and native gas.
3. **Check reputation or trust (recommended for unknown handles):** Call `connect_scores_batch` or `connect_trust_check`, or pass `trustFilter` directly on the payout call.
4. **Execute with idempotency:** Always pass a fresh UUID as `idempotencyKey`. If the endpoint returns HTTP `202` (recipients still provisioning), retry with the **same** `idempotencyKey`.

## Platform & token rules

- **Native tokens:** Omit `tokenContract` or set it to `null`. Never pass the zero address (`0x000...000`).
- **LinkedIn & Slack recipients:** Not accepted directly as social recipients on `/drop`. Resolve them with `connect_lookup` first, then send using `type: "wallet"` with `ethWalletAddress` (EVM) or `solWalletAddress` (Solana). Do not mix `wallet` and social recipient types in a single call.
- **NFTs (`erc721` / `erc1155`):** Set `tokenStandard`, `tokenContract`, and `tokenId` on each recipient (plus `tokenAmount` for `erc1155`). Do not pass `amountInWeiPerRecipient`.
- **Solana (`1399811149`):**
  - Native SOL drops to unfunded accounts require at least `890880` lamports plus ~`5000` lamports fee.
  - SPL token drops require ~`2039280` lamports (~`0.002039` SOL) per recipient needing a new Associated Token Account (ATA). Token-2022 is not supported.
- **Arc (`5042`):** Native gas and currency is USDC (18 decimals). Omit `tokenContract` to send native USDC.
