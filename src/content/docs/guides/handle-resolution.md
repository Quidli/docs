---
title: Handle Resolution
description: Resolve social handles to EVM and Solana wallets cleanly without creating unnecessary accounts.
---

Connect provides two lookup modes depending on whether you are inspecting a profile or preparing to send a payout.

## Passive lookup (`connect_lookup_exposed`)

Use `connect_lookup_exposed` when you only want to inspect publicly exposed profiles and linked accounts. It **does not** provision new wallets.

- Best for directory lookups, displaying linked handles, or checking if a user already has a public Connect profile.
- An unexposed social account (such as a private Telegram handle) may return `profile: null` here even if it resolves on `connect_lookup`.

## Payout resolution (`connect_lookup`)

Use `connect_lookup` when you need a payout address. If the recipient does not have a Connect wallet yet, `connect_lookup` provisions one so you can pay them immediately. Recipients can later sign in with that same handle to view or move received tokens via our free companion interface at [wallet.quidli.xyz](https://wallet.quidli.xyz), or manage routing and export keys at [connect.quidli.xyz](https://connect.quidli.xyz).

### Recipient schema

Every recipient object takes `type` plus **exactly one** of `id` or `username` (`slack` accepts `id` only):

```json
{ "type": "twitter", "username": "quidli" }
```

Supported `type` values: `twitter`, `github`, `twitch`, `telegram`, `discord`, `farcaster`, `bluesky` (any ATProto handle or `did:plc`), `lens`, `linkedin`, `email`, `phone`, `slack`, and `wallet` (for onchain names: ENS `.eth`, Basenames `.base.eth`, and Solana `.sol` / `.sns`).

- **Public handles** (`twitter`, `github`, `twitch`, `farcaster`, `bluesky`, `lens`, `telegram`, `linkedin`, `email`, `phone`): resolve anyone openly across the internet. For `bluesky`, Connect resolves any ATProto handle (Bluesky or any custom PDS) or `did:plc` using bidirectional DNS TXT / `/.well-known/atproto-did` and `plc.directory` verification.
- **Onchain names** (`wallet` with `.eth`, `.base.eth`, `.sol`, or `.sns`): resolve ENS, Basenames, and Solana Name Service domains directly to EVM or Solana addresses with no recipient signup. Raw wallet addresses are rejected on `POST /lookup` and accepted directly on `POST /drop`.
- **Workspace & community IDs** (`slack`, `discord`): ideal for internal team bots and community agents that already know members by Slack or Discord ID and want to pay teammates or contributors directly without collecting wallet addresses.

### Example request (`curl`)

```bash
curl -X POST https://api.connect.quid.li/lookup \
  -H "Content-Type: application/json" \
  -H "x-api-key: $CONNECT_API_KEY" \
  -d '{
    "recipients": [
      { "type": "twitter", "username": "quidli" },
      { "type": "github", "username": "octocat" }
    ]
  }'
```

### Example request (JavaScript)

```js
const res = await fetch('https://api.connect.quid.li/lookup', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': process.env.CONNECT_API_KEY,
  },
  body: JSON.stringify({
    recipients: [{ type: 'twitter', username: 'quidli' }],
  }),
});
const data = await res.json();
```

> **Tip:** Key your own records on stable platform IDs (`id`) whenever possible, since usernames and handles can change over time.
