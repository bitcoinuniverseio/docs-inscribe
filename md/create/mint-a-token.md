# Mint a token

Claim your share of a token someone else has launched. See every screen first.

Pick a token that is still open. If it sells out before Bitcoin confirms your payment, you get nothing and the fee is gone.

  - <a href="https://inscribe.bitcoinuniverse.io/brc20"><ProtocolLogo id="brc20" label="BRC-20" size={56} />BRC-20</a>
  - <a href="https://inscribe.bitcoinuniverse.io/runes"><ProtocolLogo id="runes" label="Runes" size={56} />Runes</a>
  - <a href="https://inscribe.bitcoinuniverse.io/alkanes"><ProtocolLogo id="alkanes" label="Alkanes" size={56} />Alkanes</a>
  - <a href="https://inscribe.bitcoinuniverse.io/src20"><ProtocolLogo id="src20" label="SRC-20" size={56} />SRC-20</a>
  - <a href="https://inscribe.bitcoinuniverse.io/tap"><ProtocolLogo id="tap" label="TAP" size={56} />TAP</a>
  - <a href="https://inscribe.bitcoinuniverse.io/mezcal"><ProtocolLogo id="mezcal" label="Mezcal" size={56} />Mezcal</a>
  - <a href="https://inscribe.bitcoinuniverse.io/op-return"><ProtocolLogo id="op_return" label="OP-20" size={56} />OP-20</a>

[Every protocol and what works there](/docs-inscribe/protocols/coverage/)

  - <h2>1. Choose the token</h2>
    Look under Tokens for one with supply left. Tap Mint and the form fills itself in.
    <img class="ins-phone" src="/docs-inscribe/screens/vw-brc20-mint-1.webp" width="780" height="1560" alt="The BRC-20 Mint form on a phone, with the ticker, the quantity and the address that receives the tokens" />
  
  - <h2>2. Check fee and total</h2>
    Many people minting right now? Choose Fast. Otherwise Normal is enough.
    <img class="ins-phone" src="/docs-inscribe/screens/vw-brc20-mint-2.webp" width="780" height="1560" loading="lazy" alt="Normal, Fast and Custom fees, with the estimated total below them" />
  
  - <h2>3. Sign once</h2>
    Match these in your wallet. A confirmed payment is final.
    
- **Address**: Compare all of it.
- **Total**: The same number as in Inscribe.
- **Amount**: Not above the limit of the token.
    
  

  <a class="ins-cta ins-cta--primary" href="https://inscribe.bitcoinuniverse.io/brc20">Mint a BRC-20 token</a>
  <a class="ins-cta" href="/docs-inscribe/practice/">Practice first</a>

## Did you get it?

Open **Portfolio**. Your tokens are there once Bitcoin has confirmed the payment and Inscribe has read that block.

| What you see | What to do |
| --- | --- |
| Confirmed, but no tokens | Wait a few blocks and look again. Still nothing? The token was sold out, or the amount was above its limit. The fee is spent. |
| The payment does not confirm | [Raise its fee](/docs-inscribe/safety/order-recovery/#stuck-payment) soon. The token can sell out while you wait. |
| The form refuses the amount | Lower it to the limit of the token. |
| The token is not in the list | Check that you are on the page of the right protocol, then try again later. |
| **This list did not load** | You can still mint. Look up the limit elsewhere first: an amount above it gets nothing, and the fee is spent. |

## Good to know

- **DUST-20** puts more sats into the payment the more you mint. The form works out the number.
- **ARC-20** has no payment address. You sign one transaction directly.
- **SRC-101** gives you a name ending in `.sats` or `.btc`, not a token.
- **CAT-20** and **DRC-20** cannot be minted in Inscribe.

## On a phone

Switch between **Tokens** and **Mint** at the top. A shared link such as `/alkanes?ticker=2:27&action=mint` opens the form with that token filled in.

---
Source: bitcoinuniverseio/docs-inscribe@b816c9f929dd (2026-12-27T13:48:55.851Z)
Last verified: 2026-12-27