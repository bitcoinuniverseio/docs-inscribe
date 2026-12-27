# Launch a token

Create your own token on Bitcoin in three steps. What you fix forever, what it costs, and how to see that it worked.

You choose a name, how many exist, and how many one mint may take. **None of it can be changed later.**

  - <a href="https://inscribe.bitcoinuniverse.io/brc20"><ProtocolLogo id="brc20" label="BRC-20" size={56} />BRC-20</a>
  - <a href="/docs-inscribe/create/etch-a-rune/"><ProtocolLogo id="runes" label="Runes" size={56} />Runes</a>
  - <a href="https://inscribe.bitcoinuniverse.io/src20"><ProtocolLogo id="src20" label="SRC-20" size={56} />SRC-20</a>
  - <a href="https://inscribe.bitcoinuniverse.io/tap"><ProtocolLogo id="tap" label="TAP" size={56} />TAP</a>
  - <a href="https://inscribe.bitcoinuniverse.io/op-return"><ProtocolLogo id="op_return" label="OP-20" size={56} />OP-20</a>

[Every protocol and what works there](/docs-inscribe/protocols/coverage/)

  - <h2>1. Pick a free name</h2>
    Search it under Tokens first. A name that is taken costs you the fee and gives you nothing.
    <img class="ins-phone" src="/docs-inscribe/screens/vw-brc20-deploy-1.webp" width="780" height="1560" alt="The BRC-20 Deploy form on a phone, with the ticker, the maximum supply, the limit per mint and the receiving address" />
  
  - <h2>2. Check fee and total</h2>
    No hurry? Normal is enough.
    <img class="ins-phone" src="/docs-inscribe/screens/vw-brc20-deploy-2.webp" width="780" height="1560" loading="lazy" alt="Normal, Fast and Custom fees, with the estimated total below them" />
  
  - <h2>3. Read it once more, then sign</h2>
    This is your last chance to change something.
    
- **Name**: Every letter.
- **Max supply**: Count the zeros.
- **Limit per mint**: Too low, and minting gets expensive.
    
  

  <a class="ins-cta ins-cta--primary" href="https://inscribe.bitcoinuniverse.io/brc20">Launch a BRC-20 token</a>
  <a class="ins-cta" href="/docs-inscribe/practice/">Practice first</a>

## Did it work?

Find your token under **Tokens** on the page of its protocol. That counts more than a confirmed payment: it shows that the protocol accepted it.

| What you see | What to do |
| --- | --- |
| Confirmed, but not in the list | Wait a few blocks and look again. Still missing? The launch was most likely invalid. The fee is spent. |
| The name is refused | It is taken, or too short or too long for this protocol. |
| Still waiting for the payment | Wait. Do not pay twice. |

## Good to know

- Launching does not put your token on a market.
- The same name on two protocols is two different tokens.
- **ARC-20** has no payment address. You sign one transaction directly.
- **BLOCK-20** writes the newest block into every mint. **DUST-20** counts tokens in sats.
- **brc2.0** tokens cannot be launched in Inscribe, only minted and sent.
- AVM tokens are not available yet.

## Next

- [Mint a token](/docs-inscribe/create/mint-a-token/)
- [Send something](/docs-inscribe/create/transfer-an-asset/)

---
Source: bitcoinuniverseio/docs-inscribe@b816c9f929dd (2026-12-27T13:48:55.851Z)
Last verified: 2026-12-27