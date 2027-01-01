---
title: Accounts & Wallets
description: How handles, pre-made accounts, Personal wallets, Agent wallets, and the free companion wallet work in Quidli Connect.
---

## Handles resolve to wallets

In Quidli Connect, any supported handle (X, GitHub, Twitch, Telegram, Discord, Farcaster, ATProto / Bluesky or any PDS, Lens, LinkedIn, email, or phone) resolves to an EVM and Solana wallet chosen by its owner.

If someone is paid on a handle that has not signed up on Connect yet:

1. Connect creates a pre-made account and wallet for that handle.
2. Payouts land in that wallet immediately.
3. When the owner later signs in with that same social account, they immediately control that wallet. They can view balances, NFTs, and transfer tokens using our free companion interface at [wallet.quidli.xyz](https://wallet.quidli.xyz), or manage handle routing, default wallets, and keys at [connect.quidli.xyz](https://connect.quidli.xyz).

> **Tip for recipients:** Always sign in with the social account you were paid on, then link your other handles under **Socials** so future payouts across all of your accounts land in one place. You can also sign in or link a **Google** account (kept private on your profile by default, just like email and phone).

## Personal wallets vs. Agent wallet

Connect separates where you receive payouts from what your agents spend on both EVM and Solana:

- **Personal wallets (built-in EVM and Solana):** Built-in wallets created for you by default so you can receive payouts immediately. You can also connect your own external wallets (MetaMask, Phantom, Solflare, Backpack, hardware wallets) and set any wallet as your default.
- **Per-handle routing:** Every linked handle pays into your default wallet unless you choose a different EVM or Solana wallet for that handle on the **Socials** page.
- **Agent wallet:** The dedicated EVM and Solana wallets your agents pay from through the Connect API or MCP, managed on the [Agents page](https://connect.quidli.xyz/agents). Agents send from it only when **Payments** is on, or through **Onchain rules** you set. Both addresses are separate from your Personal wallets, and you can export either key anytime from the Agents page. Legacy accounts that turned on Solana Payments before dedicated Solana Agent wallets shipped can click **Separate wallet** on the Agents page to migrate without interrupting existing setups.
- **Onchain rules (optional):** EIP-7702 delegations on the EVM Agent wallet that the chain itself enforces. They are needed on EVM chains that Payments does not cover. See [Onchain Rules](/guides/onchain-rules/).

## Free companion interface (`wallet.quidli.xyz`)

Quidli Connect is built so apps, bots, and agents can design their own payment flows. If a recipient just wants a simple, free way to check what landed in their wallet without an app building a custom UI (or before exporting their key into another wallet), we keep a lightweight companion interface running at [wallet.quidli.xyz](https://wallet.quidli.xyz):

- View token balances and NFTs (ERC-721, ERC-1155, Solana) across EVM chains and Solana.
- Send tokens (EVM and Solana) or EVM NFTs out to any handle, ENS name, or wallet address.
- Claim incoming payout links and view payment history.

It uses the same Quidli account as [connect.quidli.xyz](https://connect.quidli.xyz) and is provided as a free utility rather than a full consumer wallet product. Developers are encouraged to build tailored interfaces for their own users using the Connect API and MCP.
