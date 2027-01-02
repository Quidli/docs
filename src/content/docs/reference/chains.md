---
title: Supported Chains
description: Query live chain support and token standards across 13 mainnet chains.
---

Quidli Connect supports **13 mainnet chains** across **Solana** and **12 EVM chains** for handle resolution and automated payouts (native tokens, SPL, ERC-20, TIP-20, ERC-721, and ERC-1155).

## Solana

| Chain | Chain ID | CAIP-2 | Native token |
| :--- | :--- | :--- | :--- |
| Solana | `1399811149` | `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp` | SOL |

## EVM chains

| Chain | Chain ID | Native token |
| :--- | :--- | :--- |
| Ethereum | `1` | ETH |
| OP Mainnet | `10` | ETH |
| Polygon | `137` | POL |
| Monad | `143` | MON |
| World Chain | `480` | ETH |
| Tempo | `4217` | TIP-20 (USD) |
| Robinhood Chain | `4663` | ETH |
| Arc | `5042` | USDC |
| Base | `8453` | ETH |
| Arbitrum One | `42161` | ETH |
| Celo | `42220` | CELO |
| Avalanche | `43114` | AVAX |

World Chain Sepolia (`4801`) is also available as a testnet.

## Query live chain configuration

Always use `connect_get_chains` (MCP) or the chains endpoint on `https://api.connect.quid.li` to get the current list of active `chainId` values, CAIP-2 identifiers, native gas tokens, and supported features (`lookup` and `drop`):

```bash
curl https://api.connect.quid.li/chains
```

## Chain-specific notes

- **Solana (`1399811149`):** Supports native SOL and standard SPL tokens (not Token-2022). Unfunded recipient accounts require rent-exempt minimums (`>= 890880` lamports for SOL; ~`0.002039` SOL per new ATA for SPL drops).
- **Arc (`5042`):** Native gas token is USDC (18 decimals). Omit `tokenContract` to send native USDC.
- **Tempo (`4217`):** No native gas token; gas is paid directly from the sent TIP-20 stablecoin (`OUSD`, `USDC.e`, or `USDT0`, 6 decimals). Always pass `tokenContract`. NFT (`erc721` / `erc1155`) payouts are not supported on Tempo.
- **EVM chains:** Native gas token transfers omit `tokenContract` (or pass `null`). ERC-20 and NFT (`erc721` / `erc1155`) transfers pass the token contract address.
