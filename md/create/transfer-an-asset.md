# Send something

Send an inscription, a token or a rune to somebody else. Which button to use, what to check, and why some tokens need two steps.

Nobody can bring it back from a wrong address. Take ten seconds to compare it.

  - <h2>1. Open Send and pick it</h2>
    Connect the wallet that holds it.
    <img class="ins-phone" src="/docs-inscribe/screens/vw-ordinals-transfer-1.webp" width="780" height="1560" alt="The Send page on a phone, with the button to connect a wallet and a sample list of an inscription and a token" />
  
  - <h2>2. Paste the address</h2>
    Never type it.
    
- **Does that wallet know inscriptions?**: If not, it may spend yours as normal bitcoin.
- **Not an exchange**: Things sent there are usually lost.
    
  
  - <h2>3. Compare, then sign</h2>
    Look at the address in your wallet too, not only in Inscribe.
  

  <a class="ins-cta ins-cta--primary" href="https://inscribe.bitcoinuniverse.io/send">Open Send</a>
  <a class="ins-cta" href="/docs-inscribe/practice/">Practice first</a>

## Tokens

| You send | How |
| --- | --- |
| **BRC-20** | Two steps. First **Transfer** on the BRC-20 page, **to your own address**. When Bitcoin has confirmed it, send that inscription with **Send**. |
| **BLOCK-20** | Two steps too. **Transfer** on the BLOCK-20 page always goes to your connected wallet. When Bitcoin has confirmed it, send that inscription with **Send**. |
| **TAP** | Two steps on the TAP page. Inscribe asks you for the second signature. |
| **SRC-20**, **OP-20**, **ARC-20**, **Mezcal** | **Transfer** on the page of that protocol. |
| **A part of your runes** | [Split them first](/docs-inscribe/create/etch-a-rune/#split-a-balance), then send one part. |
| **Taproot Assets** | [Its own page and its own addresses](/docs-inscribe/protocols/taproot-assets/). |
| **DUST-20**, **Bitmap**, **UNAT** | Inscribe has no form for these. |

:::danger[BRC-20: do not enter the other person's address in the first step]
You would pay the fee, and your tokens would stay where they are.
Does your wallet have two addresses, like Xverse? Then use the one that holds the tokens.
:::

## The fee

It comes from plain bitcoin in your wallet. Inscribe does not use coins where it found an inscription, a rune or a token. [How your items are protected](/docs-inscribe/safety/asset-safety/)

## Did it arrive?

Paste the other address into **Explore**. You need no wallet for that.

| What you see | What to do |
| --- | --- |
| Not enough bitcoin, but you have some | Those coins hold items, or are too new. Send a little plain bitcoin to your payment address. |
| The address is refused | It cannot hold this. For inscriptions, ask for an address that starts with `bc1p`. |
| Tokens did not move | The second step is missing. |
| Confirmed, but the balance is the same | Wait a few blocks and look again. |
| Not confirmed for a long time | [Raise the fee](/docs-inscribe/safety/order-recovery/#stuck-payment) |

---
Source: bitcoinuniverseio/docs-inscribe@b816c9f929dd (2026-12-27T13:48:55.851Z)
Last verified: 2026-12-27