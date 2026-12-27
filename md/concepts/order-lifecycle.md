# How an order works

From the price to the item in your wallet. What happens when, how often you sign, and what the one-hour limit really means.

You pay once. The rest happens by itself, even if you close the tab.

- **Price**: You get one address and one total.
- **You pay**: Your wallet opens once.
- **Payment seen**: Universe checks every 10 seconds.
- **Item sent**: You can close the tab from here.
- **Bitcoin confirms**: A miner adds it to a block.
- **In your wallet**: The item shows at your address.

  <a class="ins-cta ins-cta--primary" href="/docs-inscribe/manage/pending-orders/">Find my order</a>
  <a class="ins-cta" href="/docs-inscribe/safety/order-recovery/">Something is stuck</a>

## The hour

The price is good for **one hour**. After that:

| Did you pay? | What to do |
| --- | --- |
| No | Start a new order. The old address may no longer get you into a block at that price. |
| Yes | **Do not pay again.** Your order still exists, and late payments are still found. [Get it going](/docs-inscribe/safety/order-recovery/) |

A gallery order has 24 hours.

## Why it still says "in progress"

Your payment is confirmed, but the item is not in your wallet yet. Inscribe says it is done only when the item really
shows at your address. Usually that is a matter of a few blocks.

## When you sign twice

- **Child of an inscription you own.** You approve using the parent. You have 15 minutes for it.
- **Your own satoshi.** You pay one address and send the satoshi to a second one.
- **Sending a TAP token.** First you prepare it, then you send it.

## Many items in one order

| Items | Blocks to wait before they are made |
| --- | --- |
| Up to 22 | None |
| 23 to 500 | 1 |
| More than 500 | 3 |

## How it works inside

An inscription takes two transactions. The first is your payment to an address made only for this order. The second
writes your content to Bitcoin and sends it to you. Universe signs the second one with the key of that address, so you
do not have to.

- Paid too much? The rest comes back in the second transaction. If it is only a few sats, it stays with your item.
- If sending fails, the same signed transaction is sent again, never a new one. You cannot be charged twice.
- The key of an order is kept until the order is safely finished.

## Next

- [What it costs](/docs-inscribe/create/what-it-costs/)
- [Every order state](/docs-inscribe/reference/order-states/)

---
Source: bitcoinuniverseio/docs-inscribe@b816c9f929dd (2026-12-27T13:48:55.851Z)
Last verified: 2026-12-27