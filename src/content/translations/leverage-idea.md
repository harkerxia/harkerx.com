---
translationOf: leverage-idea
title: Some Thoughts on Leverage
description: A thought experiment comparing an all-in spot purchase with a series of smaller leveraged positions, and what happens when the price rebounds or the cash runs out.
draft: false
sourceRevision: abf2089cd7f4241f7613383bf308e10549d3fb8e270068cbfd41f305dd98b1b0
---

Suppose an asset I am optimistic about over the long term currently costs x. I have y in spare cash and can take a position worth up to z × y, where z might be 100. How could I manage the balance between risk and return?

The price could fall to x/2 or x/8, or it might rise straight to 5x or 10x. Given that I believe in it over the long term, could I use the same capital to earn more than an all-in spot purchase while managing drawdowns and potential gains?

I am afraid of missing out and want exposure equivalent to investing all my cash, or some other amount I choose. But what happens if the price falls? Buying spot with everything leaves nothing to buy the dip. Could leverage let me keep some cash in reserve and retain useful options during a decline?

For comparison, imagine investing all y at price x. The asset might then crash or take off. Is there a better way to manage that exposure with the money already available?

One interesting number is 1/e. If z is 100, divide the capital into 100 equal parts. Use 1% at a time to open a position at 100× leverage, obtaining the same initial exposure as investing all y in spot. If the price immediately rises, that exposure produces roughly the same gain, while most of the cash remains available.

If a 1% fall liquidates that first part, immediately use the next 1% to reopen the same direction at 100× leverage, or perhaps a lower leverage. Repeat if it is liquidated again. There are 100 portions to work with. If one survives the decline and the price returns to its starting level or begins a large rally, that position could produce a substantial gain.

As the number of portions grows toward infinity, the limit involves 1/e. In this simplified model, after z consecutive liquidations the price is x × (1 − 1/z)^z, approaching x/e, or about 36.8% of the original price. That corresponds to a decline of about 63.2%. If a recovery begins before the reserve is exhausted, the lower entry may offer an advantage over buying spot at x. If the decline goes far enough to exhaust every portion, the entire principal is lost.

For now, I am setting aside oscillation and assuming sufficient liquidity and continuous execution. A liquidated position is immediately replaced at the liquidation price. That assumption avoids repeatedly reopening only after the price has already bounced. Real-world complications are being left out so that the model can be explored.

The main risks are:

1. The asset is so volatile that it falls far enough from x to exhaust all the capital, leaving no position to benefit from a later recovery.
2. The original investment thesis is wrong, perhaps because the fundamentals deteriorate. The price keeps falling and never returns to its starting point.
3. Real-world frictions matter. Leverage of 10,000× is generally unavailable, though such an extreme can still serve as a modeling assumption. At 100× leverage, each attempt uses 1% of the original capital, and high entry fees can cause severe cumulative losses. Financing costs also matter. This is mainly a thought experiment.

The first two risks alone are substantial. That is why I frame the example around spare money whose complete loss would not affect everyday life.

The first risk could be explored by reducing the number of portions, using spot or lower leverage, and allowing each position to withstand a larger drawdown.

The second risk has no such remedy. If the direction is wrong, changing the position structure cannot rescue the thesis. Once the right elevator has been chosen, the remaining discussion is about how to optimize the ride, whether by doing push-ups inside it or simply leaning against the wall. I still think this line of inquiry could apply fairly broadly.

The idea is to introduce outside financing through a sequence of leveraged positions, accept the extreme tail risk of losing the entire principal, and seek additional convexity in the payoff from a V-shaped recovery after a moderate or deep pullback.
