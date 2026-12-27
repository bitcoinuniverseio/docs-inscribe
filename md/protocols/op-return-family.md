# OP_RETURN family

Write text and files, launch OP-20 tokens, register OP Names, and use Drops and OP_DROP, with the size limits and the price for each.

These write their data straight into a Bitcoin transaction.

- DROPS (bitcoin): inscribe, transfer
- OP_DROP (bitcoin): deploy, mint, transfer
- OP-20 (bitcoin): deploy, mint, inscribe, transfer

## Which one?

| You want | Use | Largest size |
| --- | --- | --- |
| Write text or a small file | [OP_RETURN](https://inscribe.bitcoinuniverse.io/op-return) | 25,000 bytes for a file |
| Launch, mint or send a token | [OP-20](https://inscribe.bitcoinuniverse.io/op-return) | A ticker has up to 12 characters |
| Register a name | [OP Names](https://inscribe.bitcoinuniverse.io/op-return) | 10 names in one order |
| Write something tiny with its own number | [Drops](https://inscribe.bitcoinuniverse.io/drops) | 256 bytes |
| Launch a token with a picture | [OP_DROP](https://inscribe.bitcoinuniverse.io/op-drop) | 256 KB for the picture |

**Drops** and **OP_DROP** may be off. The page tells you.

The service fee for OP_RETURN, OP-20 and OP Names is 1,500 sats for each order. Ten names in one
order pay it once. OP_DROP shows its own total before you pay.

## Find a Drop

Open [Drops](https://inscribe.bitcoinuniverse.io/drops) and use **Find**. It takes a number, a full
Drop ID, a mark, a file type or a transaction ID. Is the mark only digits? Write `mark:` in front of it.

- Images and plain text show on the page. Everything else is a download.
- The list did not load? Press **Refresh**. It does not mean that there are no Drops.

## Pay safely

An OP_DROP order picks the coins for you, and skips coins where it finds something of value.
[How your items are protected](/docs-inscribe/safety/asset-safety/)

## Related

- [Launch a token](/docs-inscribe/create/deploy-a-token/)
- [Write text](/docs-inscribe/create/inscribe-text/)
- [What it costs](/docs-inscribe/create/what-it-costs/)

---
Source: bitcoinuniverseio/docs-inscribe@b816c9f929dd (2026-12-27T13:48:55.851Z)
Last verified: 2026-12-27