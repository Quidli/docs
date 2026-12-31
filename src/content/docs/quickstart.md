---
title: Quickstart
description: Get an API key, resolve a handle, and send your first payout in minutes.
---

## 1. Create your Connect account and API key

1. Sign in at [connect.quidli.xyz](https://connect.quidli.xyz) with X, GitHub, Twitch, Google, Telegram, Discord, Farcaster, ATProto (Bluesky or any PDS), Lens, LinkedIn, email, phone, passkey, or a wallet.
2. Open the profile menu and click **Enable API access**, or create a key on the [Developers page](https://connect.quidli.xyz/developers).
3. Copy your `QC_...` API key and store it safely as `CONNECT_API_KEY`.

Keyless MCP tools (`connect_get_chains`, `connect_get_price`, `connect_lookup_exposed`, `connect_lookup`, `connect_scores_*`, `connect_trust_check`, `connect_trust_graph`) work without an API key under a shared anonymous quota. Use `connect_lookup_exposed` for read-only inspection (`connect_lookup` provisions a wallet when a handle does not have one yet). Authenticated endpoints (profile, balances, payouts, trust writes) require `x-api-key`.

## 2. Connect via MCP (fastest for AI agents)

Add Quidli Connect to your MCP client (`mcp_config.json`, Claude Desktop, or Cursor):

```json
{
  "mcpServers": {
    "quidli-connect": {
      "url": "https://mcp.connect.quid.li",
      "headers": {
        "x-api-key": "<your-connect-api-key>"
      }
    }
  }
}
```

Or run the official stdio server locally:

```bash
CONNECT_API_KEY=QC_... npx -y @quidli/connect-mcp
```

## 3. Add tokens to your Agent wallet

1. Go to the **Agents** page at [connect.quidli.xyz/agents](https://connect.quidli.xyz/agents).
2. Turn on **Payments**.
3. Click **Add tokens** on your **Agent wallet** (tokens plus gas). On chains that Payments does not cover, add **Onchain rules** instead.

See the [Payments & Agent Wallet](/guides/payouts/) guide for full details.

## 4. Resolve a handle and send a payout

Send payouts via MCP (`connect_drop`) or directly against the REST API (`https://api.connect.quid.li`).

Resolve a social handle to its wallet addresses:

```bash
curl -X POST https://api.connect.quid.li/lookup \
  -H "Content-Type: application/json" \
  -H "x-api-key: $CONNECT_API_KEY" \
  -d '{
    "recipients": [
      { "type": "twitter", "username": "quidli" }
    ]
  }'
```

Send a payout to a handle:

```bash
curl -X POST https://api.connect.quid.li/drop \
  -H "Content-Type: application/json" \
  -H "x-api-key: $CONNECT_API_KEY" \
  -d '{
    "chainId": 8453,
    "idempotencyKey": "550e8400-e29b-41d4-a716-446655440000",
    "tokenContract": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    "amountInWeiPerRecipient": "1000000",
    "recipients": [
      { "type": "twitter", "username": "quidli" }
    ]
  }'
```

Recipients can view balances, inspect NFTs, and transfer received tokens anytime using our free companion interface at [wallet.quidli.xyz](https://wallet.quidli.xyz), or manage handle routing and keys at [connect.quidli.xyz](https://connect.quidli.xyz).

Automating merged GitHub PR payouts from CI? See the [GitHub Action guide](/guides/payouts/#github-action-pr-payouts) (`Quidli/connect-payout-action@v1`).
