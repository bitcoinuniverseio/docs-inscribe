---
title: Order states
description: The four states of an Inscribe order, what each one means, and the exact times and limits behind them.
provenance:
  owner: bitcoinuniverseio/inscribe
  chain: Bitcoin
  network: mainnet
  release: Continuous, from a verified commit
  lifecycle: Stable
  lastVerified: 2026-12-27
---

| State | What it means | Your turn? |
| --- | --- | --- |
| **Waiting for payment** | Nobody has paid the address yet. | **Yes.** Pay it, or leave it. |
| **In progress** | Paid. Your item is being made, sent and confirmed. | No. |
| **Done** | The item shows in your wallet. | No. |
| **Failed** | Something needs you. | **Yes.** [Get it going](/docs-inscribe/safety/order-recovery/) |

The app may word a state a little differently.

## An order does not disappear

One hour is how long the **price** is good. After it, the order is not deleted, its key is kept, and its address is
still checked, less and less often. A late payment is still found.

## Times and limits

| What | Value |
| --- | --- |
| Universe looks for a payment | Every 10 seconds |
| Confirmations for one inscription | None |
| Price is good for | 1 hour, a gallery 24 hours |
| Your approval for a child inscription | 15 minutes |
| First new try after a failed broadcast | 30 seconds |
| Items sent in one group | Up to 24 |

| Items in one order | Blocks to wait before they are made |
| --- | --- |
| Up to 22 | None |
| 23 to 500 | 1 |
| More than 500 | 3 |

## Too little or too much

- **Too little:** the order does not start. Do not send the missing part, because payments are not added up. [Ask us](/docs-inscribe/safety/order-recovery/#ask-us)
- **Too much:** the rest comes back to the address that paid. If it is only a few sats, it stays with your item.
- **Several payments:** only one is used: the one that matches the price, or else the smallest that covers it.

## A failed broadcast

The same signed transaction is sent again, never a new one. You cannot be charged twice.

## Next

- [How an order works](/docs-inscribe/concepts/order-lifecycle/)
- [Orders you started](/docs-inscribe/manage/pending-orders/)
