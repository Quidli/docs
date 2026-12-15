---
title: Accounts & Wallets
description: How handles, pre-made accounts, Personal wallets, and Agent wallets work in Quidli Connect.
---

## Handles resolve to wallets

In Quidli Connect, any supported handle (X, GitHub, Telegram, Discord, Farcaster, Bluesky, Lens, LinkedIn, email, or phone) resolves to an EVM and Solana wallet chosen by its owner.

If someone is paid on a handle that has not signed up on Connect yet:

1. Connect creates a pre-made account and wallet for that handle.
2. Payouts land in that wallet immediately.
3. When the owner later signs in at [connect.quidli.xyz](https://connect.quidli.xyz) with that same social account, they land directly in that account and control the wallet.

> **Tip for recipients:** Always sign in with the social account you were paid on, then link your other handles under **Home** so future payouts across all of your accounts land in one place.

## Personal wallets vs. Agent wallet

Connect separates where you receive payouts from what your agents spend:

- **Personal wallets (`Personal EVM` / `Personal Solana`):** Built-in wallets created for you by default so you can receive payouts immediately. You can also connect your own external wallets (MetaMask, Phantom, hardware wallets) and star any wallet as your default.
- **Per-handle routing:** Every linked handle pays into your default wallet unless you click **Customize** on that handle to route it to a different wallet.
- **Agent wallet (`Payouts`):** A dedicated wallet for automated payouts via the Connect API or MCP. Only funds you add to your Agent wallet can be spent by your agents, leaving your personal wallets untouched.
- **Spending caps (optional):** If you prefer to spend directly from your own external wallet instead of funding the Agent wallet, set an EIP-7702 spending cap under **Payouts -> Spending caps**.
