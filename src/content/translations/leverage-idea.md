---
translationOf: leverage-idea
title: Some Thoughts on Leverage
description: A thought experiment comparing an all-in spot purchase with a series of smaller leveraged positions, and what happens when the price rebounds or the cash runs out.
draft: false
sourceRevision: abf2089cd7f4241f7613383bf308e10549d3fb8e270068cbfd41f305dd98b1b0
---

Suppose I like an asset at today's price, but I can imagine it falling by half, or even to an eighth of that price, before it recovers. It could also go straight to five or ten times its price. Buying spot with all my spare cash gives me the exposure I want, but leaves me with nothing to buy a dip. Could leverage give me the same initial exposure while keeping some cash in reserve?

Imagine dividing the cash into 100 equal parts. I put one part into a long position at 100× leverage and set the other 99 aside. If the price rises immediately, my position makes roughly the same amount as an all-in spot purchase, before costs. Most of my cash is still in reserve.

Now suppose a 1% decline wipes out that first part. In this model, I immediately open another long with the next part at the new, lower price. If the price rebounds, this position gives me exposure to more units of the asset, though its gains first have to cover what I lost on earlier attempts.

There is an interesting limit here. With `z` equal parts and `z` times leverage, each liquidation occurs at a fraction `1 − 1/z` of the previous entry price. After `z` consecutive liquidations, the price is `(1 − 1/z)^z` times its starting price. As the number of parts grows, that fraction approaches `1/e`, or about 36.8%. That means a fall of about 63.2% can exhaust the entire reserve. At that point, even a full recovery does me no good.

Three things could go wrong:

1. The asset could eventually recover, but only after a drawdown deep enough to wipe me out. Fewer entries at lower leverage would give each position more room to survive.
2. My original judgment could be wrong. If the asset keeps losing value, changing how I enter the position cannot fix that.
3. I assume I can reopen at the liquidation price every time. A fast rebound could make me miss that entry. Fees and financing costs also add up with each attempt, and the extreme leverage used to explore the limit may not even be available.

That is the trade I wanted to understand. Keeping cash in reserve could let me buy more exposure ahead of a V-shaped recovery. The price is the possibility of losing everything before the recovery arrives. That is why I framed the example around money I could afford to lose.
