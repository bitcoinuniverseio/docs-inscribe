---
title: Compare the wallets
description: The five wallets that connect to Inscribe, what each one is good at, how often you sign, and what your wallet decides on its own.
provenance:
  owner: bitcoinuniverseio/inscribe
  chain: Bitcoin
  network: mainnet
  release: Continuous, from a verified commit
  lifecycle: Stable. All five integrations are production
  lastVerified: 2026-12-27
---

| Wallet | Good for | Know this first |
| --- | --- | --- |
| **Universe** | All of Bitcoin Universe | Not installed? Inscribe opens the store page |
| **UniSat** | Ordinals, BRC-20, Runes | Locked? You connect again |
| **Xverse** | Ordinals, Stamps, Runes | |
| **OKX** | Many chains | It may show one address only |
| **Wizz** | Ordinals, Atomicals, Runes | One address for everything |

[What the two addresses are for](/docs-inscribe/concepts/wallets-and-addresses/)

## How often do I sign?

| You do this | You sign |
| --- | --- |
| Create, launch, mint | **Once.** You pay the order |
| Create a child of your inscription | **Twice.** You pay, then you move the parent. The second one waits 15 minutes, then Inscribe asks again |
| Use your own rare satoshi | **Twice** |
| Send TAP | **Twice** |
| Send BRC-20 or BLOCK-20 | **Twice**, with a confirmation in between |
| Taproot Assets | A message first, then each action |

## Connecting is not paying

When you connect, Inscribe sees your addresses. It cannot spend. Each payment opens your wallet and you approve it there.

Another network, or a wallet that does not answer? Look under **Connection options**.

:::caution[Sending from the wallet itself]
There your wallet picks the coins, not Inscribe. It could pick one that carries an inscription.
[How your items are protected](/docs-inscribe/safety/asset-safety/)
:::

## Related

- [Your first inscription](/docs-inscribe/create/first-inscription/)
- [Taproot Assets](/docs-inscribe/protocols/taproot-assets/): your wallet must use a `bc1p` address
