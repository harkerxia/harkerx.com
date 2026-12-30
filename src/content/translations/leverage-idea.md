---
translationOf: leverage-idea
title: Some Thoughts on Leverage
description: A thought experiment comparing an all-in spot purchase with a series of smaller leveraged positions, and what happens when the price rebounds or the cash runs out.
draft: false
sourceRevision: 87736e538c20324fab4ad5716855cd92cd1afecc8be756c328c05c738beab3e3
---

Suppose you’ve got $100$ dollars to spare. There’s an asset you like for the long haul, and as luck would have it, it costs exactly $100$ dollars today.

Do you buy it?

Buy now and it might drop to $50$ tomorrow. You’d be staring at a half-price sale with no money left to spend. Wait, and it might go straight to $500$, leaving you kicking yourself for not buying when you had the chance.

I’m a little greedy. I don’t want to miss the rally, but I’d also like to keep some cash handy so I can buy more if the price does fall.

So I started wondering. Could I put up just half the money and still make as much on the way up as I would if I’d gone all in?

## The other half of my money

The simplest way is to put up $50$ dollars as margin and go long with $2\times$ leverage. I still have $50$ dollars in cash, but my position gives me $100$ dollars’ worth of exposure. That’s one unit of the asset, exactly what I’d have if I’d spent everything buying it outright.

Let’s keep things simple for now. Suppose each position can lose only the margin I put up for it. The rest of my cash stays untouched. I’ll ignore trading fees, funding payments, and slippage, and assume the position gets liquidated the moment its margin runs out.

Say the price goes straight from $100$ to $150$ as soon as I buy. Which way makes me more money?

Buying outright earns me $50$. The leveraged position also earns me $50$. Add back the original $50$ in margin and the $50$ in cash I never touched, and I end up with $150$ either way.

So what did I go to all that trouble for?

## Down by half, then all the way back

Suppose the price falls straight from $100$ to $50$.

If I bought outright, I still own one unit worth $50$. If I used leverage, my first position has just been liquidated. All I have left is $50$ in cash.

So far, I’ve lost exactly the same amount either way.

Now I take the remaining $50$ and go long again with $2\times$ leverage. Once again, the position is worth $100$. Only this time, that same $100$ gives me exposure to **$2$ units** of the asset.

For every $1$ the price goes up, I make $1$ if I bought outright and $2$ if I reopened the leveraged position. Of course, I also lose money twice as fast on the way down.

If the price climbs from $50$ back to $100$, I break even on the outright purchase. What about the leveraged position? Here’s how much I earn on the second trade.

$$
2 \times (100 - 50) = 100
$$

Add the $50$ I put up as margin this time and I have $150$ in my account. Subtract the $100$ I started with and I’m up $50$.

**The price started at $100$ and ended at $100$, and somehow I made money.**

What did that cost me?

Change the price path just a little. After hitting $50$, the price keeps falling to $25$ before climbing back to $100$.

Here’s where it gets interesting. I still break even if I bought outright. With leverage, I lost the last of my margin at $25$. At that point, who cares if the price gets back to $100$? It could go to $1{,}000$ and I wouldn’t see a penny of it.

## Would splitting the money into more pieces help?

Splitting my money into $2$ equal parts left me broke at $25$. What if I split it into $100$ parts instead?

Suppose I start with capital $y$ and the initial price is $x$. I divide the money into $n$ equal parts. Each time, I put up one part as margin and use $n\times$ leverage. The notional value of each position when I open it is

$$
\frac{y}{n} \times n = y
$$

After each liquidation I use the next part to open a new position at the going price. To keep the math simple, suppose the price falls steadily and I can always get back in immediately at the exact price where the last position was liquidated.

For example, if $n=100$, I put up $1\%$ of my original capital each time and use $100\times$ leverage. Under the assumptions above, a drop of $1\%$ from the new entry price wipes out that part of my money.

Hang on. If I can take a $1\%$ drop $100$ times, shouldn’t I be able to hold out all the way to zero?

The catch is that **each $1\%$ drop is measured from the price at which I opened that particular position.**

Start at $100$. The first drop takes the price to $99$, the second to $98.01$. Each time, I multiply the previous price by $0.99$.

Now replace the number of parts, $100$, with $n$. Each liquidation now happens at $1-\frac{1}{n}$ times the entry price of the position I just lost. By the time I’ve used up all $n$ parts of my capital, the price is

$$
P_n = x\left(1-\frac{1}{n}\right)^n
$$

Plug in the numbers from earlier. With $2$ parts, the price has to fall to $25\%$ of its starting value before I lose everything. With $100$ parts, I’m already broke when the price is still at about $36.6\%$ of where it started.

Keep dividing the money into smaller and smaller pieces and an interesting number turns up.

$$
\lim_{n\to\infty}\frac{P_n}{x} = \frac{1}{e} \approx 36.8\%
$$

In other words, as $n$ goes to infinity, the price decline that wipes out all my capital in this model approaches

$$
1-\frac{1}{e} \approx 63.2\%
$$

I’d figured that splitting the money into more pieces would make it last longer. With the rule I picked, I actually run out sooner. On second thought, that makes sense. Every time I increased the number of pieces, I cranked up the leverage too.

## I still have to pick the right elevator

Back to the first example. When the price hit $50$, I looked at the $50$ in cash I still had and thought I’d kept my options open.

But if my rule says I have to put the next chunk of money to work the moment I’m liquidated, I’ve already decided what to do with that cash. Once the price actually hits $50$, do I still want to open another position? That’s the very decision I wanted to leave open.

Real trades come with a few more complications. Even with isolated margin, there’s a maintenance margin requirement, so I could be liquidated before my margin runs out. Each new trade brings fees and slippage into the picture, and I may have to pay funding while I hold the position. The more pieces I split my money into, the less margin I put up each time. A fee charged on the full value of the position doesn’t get any smaller.

Here’s the harder question. When the price hits $50$, how do I know whether I’m getting a temporary half-price deal or whether the reason I liked the asset in the first place no longer holds?

In the first case, I can give myself more breathing room by splitting the money into fewer pieces and lowering the leverage, or simply by buying outright. In the second, if I was wrong about the asset all along, no amount of arithmetic will save me.

That’s why I have a very simple definition of spare cash. I could lose every penny of it and still go about my life as usual.

After going through all that, here’s what I’ve figured out. If the price drops and then makes a V-shaped recovery, I do have a chance to earn more than I would by going all in on the spot market. But I’ve also found a new way to lose money. **I can be right about where the price is headed and still go broke on the way there.**

As for squeezing a little more out of the ride, I think I’d better make sure I’ve picked the right elevator first. Then we can talk about whether to do push-ups in it or just lean against the wall and wait.
