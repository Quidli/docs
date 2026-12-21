---
title: Accounts & Wallets
description: How handles, pre-made accounts, Personal wallets, and Agent wallets work in Quidli Connect.
---

## Handles resolve to wallets

In Quidli Connect, any supported handle (X, GitHub, Telegram, Discord, Farcaster, ATProto / Bluesky or any PDS, Lens, LinkedIn, email, or phone) resolves to an EVM and Solana wallet chosen by its owner.

If someone is paid on a handle that has not signed up on Connect yet:

1. Connect creates a pre-made account and wallet for that handle.
2. Payouts land in that wallet immediately.
3. When the owner later signs in at [connect.quidli.xyz](https://connect.quidli.xyz) with that same social account, they land directly in that account and control the wallet.

> **Tip for recipients:** Always sign in with the social account you were paid on, then link your other handles under **Socials** so future payouts across all of your accounts land in one place.

## Personal wallets vs. Agent wallet

Connect separates where you receive payouts from what your agents spend (on Solana, see the note under Agent wallet):

- **Personal wallets (`Personal EVM` / `Personal Solana`):** Built-in wallets created for you by default so you can receive payouts immediately. You can also connect your own external wallets (MetaMask, Phantom, hardware wallets) and star any wallet as your default.
- **Per-handle routing:** Every linked handle pays into your default wallet unless you choose a different EVM or Solana wallet for that handle on the **Socials** page.
- **Agent wallet:** The wallet your agents pay from through the Connect API or MCP, managed on the [Agents page](https://connect.quidli.xyz/agents). Agents send from it only when **Payments** is on, or through **Onchain rules** you set. On EVM it is separate from your Personal wallet. On Solana your Personal and Agent wallet are the same address, so with Payments on, agents can spend what lands there.
- **Onchain rules (optional):** EIP-7702 delegations on the Agent wallet that the chain itself enforces. They are needed on chains that Payments does not cover. See [Onchain Rules](/guides/onchain-rules/).
