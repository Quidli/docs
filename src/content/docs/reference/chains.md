---
title: Supported Chains
description: Query live chain support and token standards across 12 mainnet chains.
---

Quidli Connect supports **12 mainnet chains** across EVM and Solana for handle resolution, wallet notifications, and automated payouts (native tokens, ERC-20, SPL, ERC-721, and ERC-1155).

## Query live chain configuration

Always use `connect_get_chains` (MCP) or the chains endpoint on `https://api.connect.quid.li` to get the current list of active `chainId` values, native gas tokens, and contract addresses:

```bash
curl https://api.connect.quid.li/chains
```

## Chain-specific notes

- **Solana (`1399811149`):** Supports native SOL and standard SPL tokens (not Token-2022). Unfunded recipient accounts require rent-exempt minimums (`>= 890880` lamports for SOL; ~`0.002039` SOL per new ATA for SPL drops).
- **Arc (`5042`):** Native gas token is USDC (18 decimals). Omit `tokenContract` to send native USDC.
- **EVM chains:** Native gas token transfers omit `tokenContract` (or pass `null`). ERC-20 and NFT (`erc721` / `erc1155`) transfers pass the token contract address.
