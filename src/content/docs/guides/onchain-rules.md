---
title: Onchain Rules (Delegations)
description: Let agents pay from your Agent wallet under EIP-7702 rules the chain itself enforces.
---

Autonomous agents should never hold raw private keys. With Connect, agents authenticate with a revocable API key and pay from your **Agent wallet**, either through **Payments** or through **Onchain rules**: EIP-7702 delegations on the Agent wallet that the chain itself enforces.

Onchain rules are needed to pay on chains that Payments does not cover (for example Arc, Celo, Monad and Robinhood Chain; `connect_get_chains` lists every chain that accepts a drop). Each rule works on its own, even with Payments off. Even if an agent misbehaves or is prompt-injected, the rules bound what it can send by chain, token, amount per transfer, recipient, and expiry.

## What you can restrict per rule

- **Chain:** Each rule is scoped to one EVM chain.
- **Tokens & amount per transfer:** Allow only specific token contracts, each with an optional maximum per transfer. This is not a cap on total spend.
- **Recipients:** Optionally restrict payouts to an allowlist of recipient addresses.
- **Expiry:** Stop allowing payouts after a chosen date and time (on most chains).

These limits apply only to sends made through that rule. They do not apply to sends made through Payments, or to Solana sends. For limits on every send an API key makes, use the key's **Limits** on the [Developers page](https://connect.quidli.xyz/developers).

## Setup & usage

1. Open **Onchain rules** on the Agents page: [connect.quidli.xyz/agents#onchain-rules](https://connect.quidli.xyz/agents#onchain-rules).
2. Click **Add rules**, choose the chain and limits, and approve the two signatures your Agent wallet asks for. Nothing is sent onchain yet: the rules are installed with the first payment that uses them, and that gas is paid from the Agent wallet's native balance on that chain.
3. Pass the rule's ID as `delegationId` to `POST /drop` (or omit `delegationId` when you have only one active rule on that chain).

## Removing a rule

Remove any rule at any time under **Onchain rules** on the Agents page. Connect deletes its key for the rule right away, so agents can no longer use it, and you can optionally uninstall the permission onchain in the same dialog.
