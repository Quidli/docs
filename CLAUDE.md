# quidli-docs (docs.quidli.xyz)

Astro Starlight documentation site for Quidli Connect.

## Rules
- Keep design tokens in `src/styles/custom.css` aligned with `quidli.xyz` (`#1433FF`, `#F6F4EF`, `#0F1124`, Inter for UI/docs, Instrument Serif for splash hero only).
- Say "social reputation" or "reputation", never "scores" in prose (tool names like `connect_scores_*` stay as is).
- Use the Connect app's labels in prose: `Agent wallet`, `Personal wallet`, `Payments` (the switch on the Agents page), `Trust`, `Onchain rules` (EIP-7702 delegations on the Agent wallet) and `Limits` (per API key, on the Developers page). A generic "payout" for a send is fine; never say "Smart Send" or "Spending caps".
- Do not single out one chain over others (12 mainnet chains, sends any token or NFT).
- No em dashes in copy or metadata.
- Keep `public/llms.txt` in sync whenever adding or renaming pages.
