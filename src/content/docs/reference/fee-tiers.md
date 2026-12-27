---
title: Fee tiers
description: What Normal, Fast, Custom and Sub 1 mean, the lowest and highest rate, how often prices change, and why two speeds can cost the same.
provenance:
  owner: bitcoinuniverseio/inscribe
  chain: Bitcoin
  network: mainnet
  release: Continuous, from a verified commit
  lifecycle: Stable. The Sub 1 control is marked Beta
  lastVerified: 2026-12-27
---

| Speed | Usual wait | Good for |
| --- | --- | --- |
| **Normal** | About half an hour | Most people. It is chosen for you. |
| **Fast** | The next block, about ten minutes | When you are in a hurry |
| **Custom** | Depends on your rate | When you know what you want |
| **Sub 1** (Beta) | Days, or never | When it does not matter if it arrives |

Waits are averages. Nobody can promise the next block. Do not use **Sub 1** for a mint that others want too.

## Why do Normal and Fast cost the same?

| Reason | What it means |
| --- | --- |
| **Blocks have room** | Normal is as quick as Fast right now. |
| **Whole numbers only** | Some protocols allow no decimals, so both are rounded to the same rate. |
| **A higher minimum** | The protocol asks for more than both. |

Paying more would then buy you nothing.

## Limits

| What | Value |
| --- | --- |
| Lowest rate | 0.1 sat/vB. Some protocols ask for more. |
| Highest rate | 10,000 sat/vB |
| New prices | Every 30 seconds |
| Child of an inscription | About 101 virtual bytes more, for the parent and back |

The final price is the one in your order. The price before that is an estimate.

## Where the rates come from

From our own Bitcoin nodes. If they do not answer, you see **Cached fees** instead of the countdown, so you know that the
price may be old. If there is no price that we can trust, Inscribe shows none.

## Next

- [What it costs](/docs-inscribe/create/what-it-costs/)
- [Your payment is stuck](/docs-inscribe/manage/recovery/#the-payment-is-stuck)
