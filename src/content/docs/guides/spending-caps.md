---
title: Spending Caps (Delegations)
description: Let agents send directly from your external EVM wallet with EIP-7702 spending limits.
---

Autonomous agents should never hold raw private keys. With Connect, agents authenticate using a revocable API key against either an isolated **Agent wallet** (pre-funded budget) or an onchain **Spending cap** (EIP-7702 delegation) on your own external EVM wallet.

Even if an agent misbehaves or is prompt-injected, onchain EIP-7702 limits strictly bound the blast radius by chain, token, amount, recipient, and expiry.

## What you can restrict per spending cap

- **Chain:** Scoped to a specific EVM chain.
- **Tokens & amount limits:** Allow only specific token contracts and maximum spend limits.
- **Recipients:** Optionally restrict payouts to an allowlist of recipient addresses.
- **Expiry:** Automatically stop allowing payouts after a chosen date and time.

## Setup & usage

1. Open [connect.quidli.xyz/autosend?t=delegations](https://connect.quidli.xyz/autosend?t=delegations).
2. Click **New spending cap**, choose your chain and limits, and sign with your wallet.
3. Pass the resulting `delegationId` to `POST /drop` (or omit `delegationId` when you only have one active cap on that chain).

## Revoking a spending cap

Delete any spending cap at any time from **Payouts -> Spending caps**. Quidli immediately destroys its session key, and you can optionally uninstall the permission onchain in the same dialog.
