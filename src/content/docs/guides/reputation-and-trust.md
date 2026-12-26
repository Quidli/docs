---
title: Social Reputation & Trust
description: Evaluate social reputation signals and manage onchain EAS trust graphs before paying recipients.
---

Connect helps agents verify who is on the other end of a handle before sending payouts.

## Social reputation

Query reputation signals across linked accounts using:

- `connect_scores_by_username` (by Quidli username)
- `connect_scores_by_account` (by platform + handle/ID)
- `connect_scores_batch` (batch check before a multi-recipient payout)

Signals aggregate multiple identity and network sources (including Quidli social reputation, Farcaster/Neynar, Lens, Ethos, and linked wallet activity). Responses include `confidence` (`high`, `medium`, or `low`), positive identity `facets`, and caution `flags` alongside individual provider signals. Linking more accounts on [connect.quidli.xyz](https://connect.quidli.xyz) makes a profile easier to trust.

## Onchain EAS trust graph

Connect supports Ethereum Attestation Service (EAS) trust attestations on Base so your account or agent can maintain an explicit allowlist of trusted recipients:

- **Read (no gas, no API key required):** `connect_trust_check`, `connect_trust_graph`.
- **Write (requires API key + Base ETH gas):** `connect_trust_create`, `connect_trust_revoke`.

### Gating payouts with `trustFilter`

Pass `trustFilter` on `connect_drop` / `POST /drop` to enforce your trust graph automatically:

```json
{
  "chainId": 8453,
  "idempotencyKey": "550e8400-e29b-41d4-a716-446655440000",
  "tokenContract": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  "amountInWeiPerRecipient": "1000000",
  "trustFilter": {
    "mode": "skip",
    "context": "team:quidli"
  },
  "recipients": [
    { "type": "twitter", "username": "quidli" }
  ]
}
```

- `mode: "skip"` pays only the recipients who have an active depth-1 trust attestation and skips the rest.
- `mode: "require"` fails the entire payout if any recipient is outside your trust graph.

> **Note:** `connect_trust_check` and `trustFilter` check whether an active depth-1 attestation exists (matching `context` if provided). If you want level-weighted gating, inspect `level` via `connect_trust_check` or `connect_trust_graph` before executing the payout.
