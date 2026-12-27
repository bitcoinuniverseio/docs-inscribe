---
title: Words you will meet
description: Short meanings of the words in Inscribe.
provenance:
  owner: bitcoinuniverseio/inscribe
  chain: Bitcoin
  network: mainnet
  release: Continuous, from a verified commit
  lifecycle: Stable
  lastVerified: 2026-12-27
---

## Things you make

| Word | It means |
| --- | --- |
| **Inscription** | A picture, text or file written on Bitcoin. It sits on one sat |
| **Deploy**, **Etch** | Create a new token. For Runes the word is etch |
| **Mint** | Take some of a token that already exists |
| **Parent and child** | The child proves that it belongs to a collection. You sign once more for it |
| **Delegate** | An inscription that shows the content of another one, so the file is stored once |

## Your wallet

| Word | It means |
| --- | --- |
| **Payment address** | Holds the bitcoin you spend. Often begins with `bc1q` or `3` |
| **Ordinals address** | Holds your items and tokens. Begins with `bc1p` |
| **Coin**, **UTXO** | One amount you received. Bitcoin always spends a coin whole, together with an item on it |
| **12 words** | The key to everything. Never show them to anybody |

## What you pay

| Word | It means |
| --- | --- |
| **Network fee** | What the miners get. It grows with the size of your content |
| **Service fee** | What Universe gets. [What it costs](/docs-inscribe/create/what-it-costs/) |
| **Mint UTXO Value** | The sats your item sits on, usually 546. **Not a fee**, they stay yours |
| **sat/vB** | The price for a piece of space in a block. Higher is faster |
| **Speed it up**, **RBF** | Pay a higher network fee for a payment that is stuck |

## Your order

| Word | It means |
| --- | --- |
| **Commit** | Your payment. It is the only one you sign |
| **Reveal** | The second transaction. It writes your content. Inscribe sends it for you |
| **Confirmed** | It is in a block |

[What each order state means](/docs-inscribe/reference/order-states/)

## What is on a coin?

| You see | It means |
| --- | --- |
| **No known risk** | Checked. Only bitcoin on it. Spent first |
| **Assets detected** | An item or token is on it. Never spent by itself |
| **Unverified** | Not checked. It may hold something |

## Easy to mix up

| This | Is not |
| --- | --- |
| **Taproot Assets** | TAP. They are two different protocols |
| **Taproot Assets address** | A Bitcoin address. It is for one asset and one amount |
| **Proof file** | Optional. You need it together with your key, so keep a copy |

## Next

- [Keep your items safe](/docs-inscribe/safety/asset-safety/)
- [What a message means](/docs-inscribe/troubleshooting/failure-states/)
