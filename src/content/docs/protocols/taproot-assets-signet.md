---
title: 'Taproot Assets: try it and limits'
description: Practise with coins that have no value, let us pay the fee, use Lightning with assets, and look up every limit.
provenance:
  owner: bitcoinuniverseio/inscribe
  chain: Bitcoin
  network: Bitcoin mainnet and Signet
  release: Released on mainnet on 2026-09-26
  lifecycle: Released. Lightning with assets and fees paid by Universe run on Signet only
  lastVerified: 2026-12-27
---

Signet is a Bitcoin network for practice. Its coins have no value. Your address there starts with `tb1p`.

## What works where

| | Mainnet | Signet |
| --- | --- | --- |
| Hold, receive, send, proofs | Yes | Yes |
| Create a token, you pay the fee | Yes | Yes |
| Create or send, Universe pays the fee | No | Yes |
| Add units to a token later | No | Yes |
| Lightning with assets | Not yet | Yes |

## Let Universe pay the fee

1. Open **Mint** and choose **Universe pays**.
2. Enter the name and the units. Under **Supply**, **Can mint more later** lets you add units later with the same wallet.
   **Decimals (display)** only changes how the number looks.
3. Set **Max fee**. If the fee is higher, the mint is cancelled.
4. Press **Prepare mint**, then sign. You sign a message, and it spends nothing.
5. Press **Mint**. Before that, **Cancel mint** costs nothing.

## Lightning with assets

Get paid and pay over Lightning with a token balance. **Universe holds this balance for you**, not your own key.

- **Receive:** open **Receive**, choose Lightning, and press **Create invoice**.
- **Pay:** open **Lightning**, paste an invoice, choose the asset and press **Get quote**. You see the **Max cost** before
  you pay. If the quote runs out, press **New quote**.

## Mint inside Composer

Prepare the mint as **You pay**, then give Composer its mint ID and digest. You sign in Composer, and only there can this
mint be finished. The step is complete after 6 confirmations with a valid proof.

## Limits

| What | Limit |
| --- | --- |
| Wallet | Taproot only: `bc1p` or `tb1p` |
| Coins that can pay for one mint | Up to 8, confirmed |
| Bitcoin locked with a new token | 1,000 sats |
| Highest fee Universe pays for a send | 5,000 sats, unless you change it |
| Your receive address | One asset, one amount (version 1) |
| Sending to a version 2 address | Works |
| Proof file | Up to 1 MB |
| Units in one send | Some wallets refuse more than 2,100,000,000,000,000 |

## Good to know

- Other assets in the same output move to a new output of yours. If one belongs to someone else, the send is refused.
- If our service restarts, it finishes looking up your open mints and sends. It never signs anything new.
- **Index** shows the public records of an asset. **Sync** fetches the newest.

## More

- [Taproot Assets](/docs-inscribe/protocols/taproot-assets/)
