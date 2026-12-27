# Taproot Assets

Create, receive and send Taproot Assets tokens with your own wallet. What you sign, what it costs, and the one file you must keep.

Tokens and collectibles on Bitcoin. Your own key holds them. Each one comes with a **proof file** that shows where it
came from.

[Open Taproot Assets](https://inscribe.bitcoinuniverse.io/taproot-assets)

You need a wallet with an address that starts with `bc1p`, and some bitcoin there for the fee. Want to try it without
real money? Use [Signet](/docs-inscribe/protocols/taproot-assets-signet/).

:::danger[Keep the proof file]
Without it you may not be able to show or move your tokens later. Open **Proofs**, export it, and save it somewhere safe.
:::

## Create a token

1. Open **Mint** and pick **Token** or **Collectible (one)**.
2. Enter a name of up to 27 characters and the number of units. The note is optional, public and permanent.
3. Press **Prepare**. You see the exact transaction. **Cancel** still costs nothing.
4. Press **Sign and mint**.

You cannot undo it or add units later. After Bitcoin confirms it, the token is under **Overview**.

## Receive

1. Open **Receive**, choose the asset and the units.
2. Press **Create address** and give the address or the QR code to the sender.
3. Wait for **Received**.

The address is only for this asset and this amount. **Never send bitcoin to it.**

## Send

1. Open **Send** and paste the address from the other person. It already names the asset and the units.
2. Press **Review**, then **Sign and send**.
3. Your wallet asks a second time, for the Bitcoin fee. Press **Sign fee**.
4. Wait for **Delivered with proof**.

Your wallet shows the token units where it normally shows bitcoin. You do not send that much bitcoin.

After it is sent, nobody can take it back.

## Check a proof

Under **Proofs**, choose a `.proof` file of up to 1 MB and press **Check proof**.

## If something is not right

| You see | What to do |
| --- | --- |
| **Connect a Taproot wallet** | Switch to the account whose address starts with `bc1p`. |
| **This address is for a different asset** | Ask the other person for an address for your asset. |
| **The wallet changed** | Start again with the wallet that is connected now. |
| Your wallet refuses to sign | The number of units may be too high for it. Send it in smaller parts. |
| Something is unavailable | Try again later. The other tabs keep working. |

## Which coins pay the fee

Inscribe never picks coins where it found an inscription, a rune or a token. It cannot recognise everything, so use an
account with plain bitcoin only, and read the inputs in your wallet.
[How your items are protected](/docs-inscribe/safety/asset-safety/)

## More

- [Try it on Signet, and all limits](/docs-inscribe/protocols/taproot-assets-signet/)
- [Which wallets work](/docs-inscribe/reference/wallets/)

---
Source: bitcoinuniverseio/docs-inscribe@b816c9f929dd (2026-12-27T13:48:55.851Z)
Last verified: 2026-12-27