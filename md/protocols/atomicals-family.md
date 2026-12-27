# Atomicals

ARC-20 tokens, Atomicals NFTs, Realms and Subrealms, containers and DMINT items in Inscribe, and what AVM Studio can do today.

- ARC-20 (bitcoin): deploy, mint, transfer
- Atomicals (bitcoin): mint, transfer
- Atomicals NFTs (bitcoin): mint, transfer
- AVM (bitcoin): deploy
- Realms (bitcoin): mint, transfer
- Subrealms (bitcoin): mint, transfer

All of these may be off. The page tells you.

## What do you want to make?

| You want | Open |
| --- | --- |
| A token | [ARC-20](https://inscribe.bitcoinuniverse.io/arc20) |
| A picture or a file | [Atomicals NFTs](https://inscribe.bitcoinuniverse.io/atomicals-nfts) |
| A name, like `+alice` | [Realms](https://inscribe.bitcoinuniverse.io/atomicals-realms) |
| A name under a name, like `+alice.shop` | [Subrealms](https://inscribe.bitcoinuniverse.io/atomicals-subrealms) |
| A collection | [Containers](https://inscribe.bitcoinuniverse.io/atomicals-containers) |
| An item from a collection | [DMINT](https://inscribe.bitcoinuniverse.io/atomicals-dmint) |

Each page has **Browse**, **My assets** and **Create**.

## ARC-20: the bitcoin is the token

One token sits on each satoshi. You sign one transaction, and there is no address to pay first.

:::caution
Do not spend these coins as normal bitcoin. You would lose the tokens. [How your items are protected](/docs-inscribe/safety/asset-safety/)
:::

## Subrealms

- **You own the name above it:** press **Claim my Subrealm**. Both names stay on one coin until you separate them.
- **Somebody else owns it:** press **Claim Subrealm**. Their rules can ask for a payment. Then pay with **Pay Subrealm** in time, or you lose the claim.

## Make a collection

1. **Register container.** You choose the name.
2. **Set up DMINT.** You set the first block, the list of items and the rules.
3. **Seal container.** People can mint only after this.

:::danger[You cannot undo the seal]
After it, nobody can move or change the container or its rules.
:::

## Mint an item

You need the item file and its proof. Press **Mint item**. Inscribe checks both, and that nobody has it yet, before you sign.

Does the item cost something? Pay with **Pay item**, **3 to 15 blocks** after the claim. It is yours when the payment is confirmed.

Not possible yet: items that ask for a payment in ARC-20, and items that ask for *reveal Bitwork*.

## AVM Studio

Write a contract, test it and learn. You cannot put one on Bitcoin yet, so do not plan a launch with it.
[Open AVM Studio](https://inscribe.bitcoinuniverse.io/avm-studio)

## Related

- [What works today](/docs-inscribe/start/status/)
- [Launch a token](/docs-inscribe/create/deploy-a-token/)

---
Source: bitcoinuniverseio/docs-inscribe@b816c9f929dd (2026-12-27T13:48:55.851Z)
Last verified: 2026-12-27