# Accessibility

Use Inscribe with a keyboard, a screen reader or a magnifier. What you can change, what we check before each release, and how to tell us about a barrier.

You can use Inscribe with a keyboard, a screen reader or a magnifier, on a phone or a computer.

**Something is in your way?** [Tell us](https://github.com/bitcoinuniverseio/docs-inscribe/issues). Say what you wanted to
do and what you use. You do not need to know any rules.

## Make it fit you

Open **Settings** in the app.

| You want | What helps |
| --- | --- |
| Less glare | Light or dark. It follows your device until you choose. |
| Clearer edges | High contrast |
| Colours you can tell apart | Colour-blind safe colours. A state always has words or a symbol too. |
| Less movement | Turn movement down. If your device asks for less, the app already does it. |
| More on the screen | The compact layout |

You can zoom with your browser. Pages still fit at 320 pixels, without scrolling sideways.

## Keyboard

| Key | What it does |
| --- | --- |
| `Tab` | Next control. The first one on each page jumps to the content. |
| `Ctrl` + `K`, on a Mac `Cmd` + `K` | Search for any page and open it |
| `Esc` | Close a window. You are back where you opened it. |

## Screen reader

Important changes are read out: an order moves on, or something cannot be loaded.

## What we check before each change

Automatic tests open the real pages in Chromium, Firefox and WebKit, light and dark, from 320 to 1440 pixels wide. A
change is stopped by any of these:

- a serious finding of axe-core against WCAG 2.0, 2.1 or 2.2, levels A and AA,
- text with too little contrast (below 4.5:1, or 3:1 for large text),
- text smaller than 11 pixels,
- a button or link smaller than 24 by 24 pixels. The main buttons are 44 pixels tall,
- a page that scrolls sideways, or jumps while it loads.

## What we do not know

Nobody outside our team has tested the app for accessibility yet. Automatic tests find only a part of all barriers. They
cannot tell whether a label makes sense to you. That is why your message helps.

---
Source: bitcoinuniverseio/docs-inscribe@b816c9f929dd (2026-12-27T13:48:55.851Z)
Last verified: 2026-12-27