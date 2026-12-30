---
translationOf: optimal-stopping
title: "Choosing the Best Opportunity: The 37% Rule"
description: "Starting with the secretary problem, this post derives the 37% rule and explores when to stop looking and commit. House hunting, parking, and Kepler’s search for a wife illustrate where the rule works and where it falls short."
draft: false
sourceRevision: 61221b3844b106ec1e439a19aa969d049ca7edb6a84d9982c4080033fabcf7c1
---

# Choosing the Best Opportunity: The 37% Rule

You spend the weekend looking at apartments and visit three in a row. The first gets plenty of natural light, but the rent is a little high, so you decide to keep looking. You call the next day, only to hear from the agent that it has already been rented. The next two are worse, and you reluctantly sign for a fourth. On your first night there, you wonder why you did not take the first one.

The opposite happens too. Someone rushes to sign for the first apartment they see, then finds a better, cheaper one in the same neighborhood the very next day.

This dilemma extends far beyond renting. After interviewing several candidates, should you make an offer now? When you meet someone promising through a date, should you keep seeing them or keep looking? Buying a used car, finding a parking space, and considering successive offers from people who want to buy your house all share the same structure:

- Opportunities arrive **one at a time**.
- Each requires an **immediate decision** to accept or reject it.
- Once you pass, **you cannot go back**.

While reading *Algorithms to Live By*, I found that its first chapter explores precisely this question. Mathematicians call it **optimal stopping**. When the future is unknown and past opportunities cannot be recovered, when should we stop searching?

The difficulty is that either extreme can go wrong. Stop too early, and you risk a hasty decision based on too little information. Stop too late, and the best opportunities have already slipped away. Intuition suggests stopping somewhere in between, but does not tell us exactly where.

### So what should we do?

The mathematical strategy is surprisingly simple. It has two stages:

1. **Observation:** Reject an initial portion of the options. Look without choosing, but remember the best option you see. It becomes your benchmark.
2. **Selection:** After that, accept the first option that beats the benchmark.

For house hunting, the first few viewings are purely for learning the market and setting a benchmark. Do not sign for any of them. Afterward, sign for the first apartment that is better than every one you have seen before.

That raises the real question. With a fixed number of options, **what proportion should the observation stage occupy?** Too short, and you have no useful benchmark and may be impressed by an ordinary option. Too long, and you may leave the best opportunity behind.

The mathematical answer is **the first 37%**.

But the number itself is less interesting than why it works, and when we should not follow it.

## 1. Start with a field of corn

To see the problem more clearly, consider a simpler setting. Imagine a row of 100 corn plants of different sizes. Your task is to pick the best ear. The rules are straightforward. You can only walk forward along the row. At each plant, you must choose whether to pick its ear or pass. You cannot go back, and you may pick only one.

Pick immediately, and you may miss something better. Keep assuming the next one will be better, and you may reach the end with nothing.

This is a version of the classic **secretary problem**, originally framed as hiring the best candidate from a sequence of interviews. To turn it into a precisely calculable model, we make the following assumptions:

- The total number of candidates is known. They can be ranked strictly, with no ties.
- Their order is completely random. At each interview, you can compare the current candidate only with those already seen; you do not know an absolute score.
- You must accept or reject immediately, with no second chances. Accepting ends the search.
- There is just one objective: choose the single best candidate overall. Anything short of first place counts as failure.

Under these conditions, the observation-then-selection strategy described above can be proved optimal. When the total number of candidates is large, the observation stage should occupy about 37% of all opportunities.

![The observation and selection stages of the 37% rule](https://img.harkerx.com/optimal-stopping/01-stages.svg)

*Figure 1: Use approximately the first 37% of opportunities to establish a benchmark. Use the remaining 63% to find the first opportunity that beats it.*

For 100 corn plants, pass the first 37 and remember the best ear among them. Starting with plant 38, pick the first ear that is better. If none of the remaining ears beats the benchmark, you leave empty-handed.

![Decision flow for the classic optimal stopping strategy](https://img.harkerx.com/optimal-stopping/02-decision-flow.svg)

*Figure 2: Observe, compare, and either accept or continue. This is the classic version in which leaving empty-handed is allowed.*

With 100 opportunities, choosing one at random gives you only a 1% chance of picking the best. The optimal strategy raises that probability to about 37.10%.

There are actually **two different 37s** here. One says to observe the first 37% without choosing. The other says the probability of success is about 37%. These are different quantities that happen to have the same limiting value. Section 2 explains why.

![Success probabilities for different observation proportions with 100 opportunities](https://img.harkerx.com/optimal-stopping/03-strategy-comparison.svg)

*Figure 3: Success probabilities for different observation proportions when N = 100, calculated using the exact formula. Too little observation leads to premature choices; too much risks passing the best opportunity.*

This is a mathematical result that can be derived, rather than a mysterious piece of life advice.

## 2. Where does 37% come from? (Feel free to skip the derivation)

The intuition comes first. Observe too little, and the benchmark is weak. Observe too long, and good opportunities have already passed. There must be a suitable point in between. We will now locate it mathematically.

If you would rather skip the derivation, remember the result: **observe a fraction 1/e, or about 37%, of the candidates. The resulting probability of success is also 1/e, or about 37%.**

### 2.1 Define the variables

We will use the following notation:

| Variable | Meaning |
| --- | --- |
| $N$ | Total number of candidates |
| $r$ | Number of candidates observed and rejected at the start |
| $k$ | Position at which the best candidate overall appears |
| $P_N(r)$ | Probability of choosing the best overall by rejecting the first $r$ candidates, then accepting the first new record |

A new record means **someone better than every candidate seen so far**. Our goal is to find the value of $r$ that maximizes $P_N(r)$.

Why study only strategies that observe for a while and then accept the first new record? Only a record can be the best overall. Choosing anyone else guarantees failure. Proving that this form of strategy is optimal takes more mathematics than we will cover here. We will focus on calculating how long the observation stage should last.

### 2.2 When do we succeed?

Suppose there are 10 candidates. We observe and reject the first three, and the best candidate overall happens to appear in position 8.

![Bar chart showing the relative quality of ten candidates](https://img.harkerx.com/optimal-stopping/04-candidate-example.svg)

*Figure 4: Candidate 2 is the best in the observation stage. Candidates 4 through 7 do not beat that benchmark, allowing us to wait until candidate 8, the best overall. Taller bars indicate better candidates. In the actual decision process, only relative rankings are known, not numerical scores.*

To select candidate 8, we must avoid accepting candidates 4, 5, 6, or 7 first. What guarantees that? Just one condition: **the best of the first seven candidates must be among the first three**.

More generally, if the best overall appears at position $k$, success requires both $k>r$ and that the best of the first $k-1$ candidates appears within the first $r$ positions.

### 2.3 Calculate the probability of success

Because the order is completely random, the probability that the best candidate appears at any specified position $k$ is

$$
\Pr(K=k)=\frac{1}{N}.
$$

Here $K$ is the position of the best candidate, and $k$ is one possible value of that position.

Given that the best candidate appears at position $k$, the best of the preceding $k-1$ candidates is equally likely to occupy any of those positions. The first $r$ positions lead to success. Therefore,

$$
\Pr(\text{success}\mid K=k)=\frac{r}{k-1},\qquad k>r.
$$

Multiplying the two probabilities gives the probability that the best candidate appears at position $k$ and we successfully choose them:

$$
\Pr(\text{success},K=k)=\frac{1}{N}\cdot\frac{r}{k-1}.
$$

The best candidate may appear in position $r+1$, $r+2$, and so on through $N$. If they appear among the first $r$ candidates, we necessarily fail. Adding all successful cases gives

$$
P_N(r)=\sum_{k=r+1}^{N}\frac{1}{N}\cdot\frac{r}{k-1}.
$$

Rearranging yields the exact formula:

$$
\boxed{P_N(r)=\frac{r}{N}\sum_{j=r}^{N-1}\frac{1}{j}}.
$$

For example, when $N=100$, comparing the possible values of $r$ gives an optimum of $r=37$, with a success probability of approximately 37.10%.

### 2.4 When there are many candidates

For a large number of candidates, we can approximate the sum with an integral:

$$
\sum_{j=r}^{N-1}\frac{1}{j}
\approx \int_r^N\frac{1}{t}\,\mathrm{d}t
=\ln N-\ln r
=\ln\frac{N}{r}.
$$

Substitute this into the probability formula:

$$
P_N(r)\approx\frac{r}{N}\ln\frac{N}{r}.
$$

Let $x=r/N$, the fraction of opportunities used for observation. The success probability becomes a simple function:

$$
\boxed{P(x)=-x\ln x},\qquad 0<x<1.
$$

We now only need to find the maximum of this function.

### 2.5 Differentiate: why exactly 37%?

Differentiate $P(x)$:

$$
P'(x)=-\ln x-1.
$$

Set the derivative equal to zero:

$$
\ln x=-1
\quad\Longrightarrow\quad
\boxed{x=\frac{1}{e}\approx36.79\%}.
$$

Here $e$ is the mathematical constant approximately equal to 2.718. Since

$$
P''(x)=-\frac{1}{x}<0,
$$

this point is a maximum.

![Success probability as a function of the observation proportion](https://img.harkerx.com/optimal-stopping/05-probability-curve.svg)

*Figure 5: The solid green curve is $P(x)=-x\ln x$. The dashed blue curve gives the exact probabilities for N = 100. Both rise and then fall, peaking near 37%.*

Substitute the optimal proportion back into the success function:

$$
P\left(\frac{1}{e}\right)
=-\frac{1}{e}\ln\frac{1}{e}
=\boxed{\frac{1}{e}}.
$$

We reach an elegant conclusion: **with very many candidates, observing the first approximately 37% gives us about a 37% chance of choosing the best overall**. The two percentages coincide.

## 3. From a mathematical model to everyday life

A cornfield is a tidy laboratory. In real life, options rarely line up neatly, and choosing the single best is seldom our only concern. Still, when opportunities **arrive sequentially, require an immediate decision, and cannot be revisited**, this way of thinking can be useful. Of the three examples below, one fits the formula directly, another borrows only the underlying idea, and the third is a real historical story.

One conversion will be useful. Since 1/e is about 0.368, or 37%, the observation stage is approximately the total number divided by e, or the total multiplied by 37%. If you skipped Section 2, that is all you need to remember.

### 3.1 House hunting: should you keep looking?

Return to the opening story, this time with more options. Suppose you plan to view 30 homes within your budget over the next few months, whether to rent or buy. The agent shows you one at a time, and popular properties do not wait. Saying that you will think it over usually means passing up the opportunity.

If the properties arrive in random order, your evaluation criteria remain stable, and your goal is to choose the best of the 30, the classic strategy applies. Multiplying 30 by 37% gives about 11. More precisely,

$$
30/e\approx11.04.
$$

The exact formula also gives 11 as the optimal number to observe. For those first 11 homes, your task is simply to **look without signing**.

Those viewings matter. They teach you what your budget buys: which prices go with which neighborhoods, which apartment has a convenient commute but poor light, and which attractive interior sits next to a noisy road. Without that background, you have little idea what a good option looks like.

At the twelfth property, the rules change. You already have a benchmark, perhaps property 9, five minutes from the subway and well ventilated, the best of the first 11. From now on, make an offer as soon as a property **beats that benchmark**. Suppose properties 12 through 14 do not. At property 15, you open the door to a sunlit living room, and the price is slightly lower than your benchmark. There is no need to hesitate further. This is the one.

![Observation and selection across 30 properties](https://img.harkerx.com/optimal-stopping/06-house-search.svg)

*Figure 6: The first 11 properties, shown in gray, establish the benchmark. Properties 12 through 14, shown in blue, do not meet it. Property 15, shown in orange, beats it, so the remaining properties are not viewed.*

What if you reach the last property without finding one that beats the benchmark? In practice, you may have to take the last one. In the classic model, that outcome counts as failure.

This approach gives you about a 37.87% chance of choosing the best of the 30 properties. A random choice gives only about 3.33%, less than one-tenth as much.

Success is far from guaranteed. Even with the optimal strategy, the chance of missing the best property exceeds 60%. But under these assumptions, with no knowledge of the future, this is the highest success probability available.

### 3.2 Parking: keep going or take what you can get?

Consider another familiar situation. You are driving to a restaurant when you spot an empty space 400 meters away from it. Cars are following, so you cannot reverse.

Park here, and you have farther to walk. Keep driving, and you might find a spot right outside the restaurant, or you might pass it without finding anything and have to make a long loop to a backup lot.

This resembles the secretary problem. Spaces appear one at a time, and you cannot go back. But the objective is different. We want to minimize total cost, including walking and detours, rather than pick the single best space. The 37% rule therefore does not apply directly, although the idea of passing early opportunities and accepting later ones remains useful.

A simple approach is to set a **distance threshold** in advance. For example, pass every space more than 200 meters from the restaurant, then take the first available space within 200 meters.

Why use a threshold like this? Farther away, there may be plenty of spaces, so missing one is unlikely to be costly. Closer to the restaurant, spaces become scarcer. Once you are within 200 meters, being too selective may leave you with nothing, so you take the first available space.

![Distance threshold for choosing a parking space along a street](https://img.harkerx.com/optimal-stopping/07-parking.svg)

*Figure 7: Pass distant spaces, then accept the first available space after crossing the threshold. The 200-meter distance is only an example.*

The right threshold depends on how busy the street is, how much you dislike walking, and how far away the backup lot lies. With plenty of spaces, you can be more selective. In a busy shopping district on a weekend, it may be wiser to park earlier.

### 3.3 Kepler's search for a spouse: a historical coincidence with 37%

The final example is a true story about Johannes Kepler, the astronomer who discovered the laws of planetary motion.

Kepler's first wife died in 1611. Over roughly the next two years, he pursued a project unrelated to astronomy: finding a new spouse. He considered 11 women before returning to the fifth, Susanna Reuttinger. They married in 1613. Kepler left an account of the experience in his correspondence.

Mathematics enthusiasts often mention this story because of an intriguing coincidence with the secretary problem. For 11 candidates, the classic approximation gives

$$
11/e\approx4.05.
$$

The exact formula gives four as the optimal number to observe. Observe the first four without choosing, then accept the first new record from candidate 5 onward. If the fifth really was better than the first four, as Kepler apparently believed, this strategy would tell him to choose her. The theoretical success probability is about 39.84%, compared with about 9.09% for a random choice.

![Kepler considered 11 potential spouses and eventually returned to the fifth](https://img.harkerx.com/optimal-stopping/08-kepler.svg)

*Figure 8: The fifth candidate comes immediately after the classic model's observation stage. Historically, however, Kepler continued considering later candidates before returning to the fifth.*

This is only an interesting coincidence. Kepler was not following a formula. He did not stop immediately after meeting the fifth woman. He continued considering others and eventually **went back**, something the classic model forbids. Real decisions are often more complicated than the model.

That leads to the next question. If reality differs from the model in so many ways, how useful is the strategy?

## 4. Why should we avoid applying the 37% rule mechanically?

By now, you may be eager to try it. Next time you rent, spend the first third of your search looking without signing. Next time you date, begin with a period of observation.

Pause first. The 37% rule is an elegant mathematical result derived under demanding assumptions. Reality differs from the cornfield in several important ways. Here are four cautions.

### 4.1 Even the optimal strategy can leave you empty-handed

Start with a counterintuitive fact: **even the optimal strategy fails more often than it succeeds**.

The reason is straightforward. If the best candidate appears during the observation stage, you watch them go by. They become the benchmark, but the benchmark itself cannot be selected. No later candidate can beat them, so you reject everyone and finish empty-handed.

How likely is this? The probability of choosing nobody is exactly the observation fraction $r/N$, or about 37%.

The outcomes are approximately:

- Choose the best overall: 37%.
- Choose nobody: 37%.
- Choose someone who is not the best: 26%.

Thus, the classic optimal strategy has about a 37% chance of finding the best and a 63% chance of missing them. The latter includes both choosing someone else and choosing nobody. Could you avoid the empty-handed outcome by forcing yourself to accept the final candidate? Yes, but that cannot improve the probability of choosing the best. The only reason you would otherwise choose nobody is that the best appeared in the observation stage, so the last candidate cannot be the best.

Optimal means that no other strategy has a higher success probability under these rules. It does not guarantee a satisfying result.

### 4.2 Seek practical value rather than insisting on first place

The classic secretary problem uses a demanding scoring rule, where $U$ denotes the payoff:

$$
U=\begin{cases}
1, & \text{if the best overall is selected},\\
0, & \text{otherwise}.
\end{cases}
$$

In this model, choosing the runner-up is no different from choosing the worst candidate. Both count as failure.

Real life is different. Imagine three jobs rated 99, 98, and 85. In the classic model, only the 99-point job counts as a win, while 98 and 85 both count as losses. Yet the difference between 98 and 99 may barely matter. What would really hurt is passing up 98 in pursuit of that extra point and ending up with 85.

![Comparison between the classic secretary problem and a practical utility function](https://img.harkerx.com/optimal-stopping/09-payoff-models.svg)

*Figure 9: On the left, only first place earns a payoff. On the right, opportunities at different ranks have different practical values. Being first is not essential.*

Information matters too. In the classic problem, you know that a candidate is better than those seen before, but not by how much. If you can estimate an opportunity's actual value, the strategy can be more flexible. Set a **high but attainable** threshold early on. An exceptional opportunity can be accepted before the observation period would otherwise end. As fewer opportunities remain, gradually lower the threshold because the risk of ending up with nothing is rising.

![A dynamic acceptance threshold that allows early stopping](https://img.harkerx.com/optimal-stopping/10-dynamic-threshold.svg)

*Figure 10: The threshold falls as opportunities run out. An early opportunity above the initial high threshold can be accepted immediately. Faded points show opportunities that might appear later if the search continued. The curve and scores are illustrative only.*

Once we change the rules this way, we are solving a different problem. The 37% rule is no longer the standard answer; the strategy must be recalculated.

### 4.3 Account for mutual choice, waiting costs, and uncertainty

The cornfield has an important property. Corn does not reject you, get picked by someone else while you observe, or turn into a different kind of corn over time.

Dating is different. Both people have a say. Someone you consider a good match may not choose you, and a relationship changes as you spend time together. In a job search, the company you want may make an offer to someone else. While you hesitate over a property for a week, its price or mortgage rates may change, or the home may disappear from the market.

Waiting is never free. It can mean more travel, more effort, and a longer period without a secure income. Rejecting the current option involves more than the risk of missing it.

For more general optimal stopping problems, the decision principle can be summarized as follows: **stop when the value of accepting the current option is at least as high as the expected value of continuing, after subtracting the cost of searching further**. In symbols,

$$
\boxed{U_{\text{current}}\geq\mathbb{E}[V_{\text{future}}\mid I]-C}.
$$

Here $U_{\text{current}}$ is the value of accepting now, $I$ is the information currently available, and $V_{\text{future}}$ is the value obtainable by continuing the search and making optimal choices afterward. The symbol $\mathbb{E}$ denotes an expectation, or what we can anticipate on average, and $C$ is the cost of continuing.

There is another, subtler uncertainty. We often do not know what we want at the beginning. Exploration reveals our own preferences as well as the available options. After viewing ten apartments, you may realize that quiet matters more to you than location. The criteria themselves evolve through exploration.

### 4.4 Find ways to make decisions reversible

If irreversibility makes a decision difficult, the smartest response may be to **change the conditions of the decision** rather than seek a more complicated algorithm. Look for ways to turn a one-way choice into something revisitable.

- Negotiate a longer deadline for a job offer, giving yourself more time to compare.
- Run a small experiment before starting a business, testing the idea at low cost.
- Rent for a while before settling permanently, so you can experience what a city is really like.
- Build trust gradually in a relationship rather than treating it as a single all-or-nothing bet.

These approaches turn a one-time, irreversible commitment into a sequence of smaller choices that can be tested and adjusted.

Ultimately, the 37% rule is worth learning because it clarifies **the tradeoff between exploration and commitment**. Early exploration has value, and waiting has costs. When a suitable opportunity appears, there is no reason to reject it merely to obey a percentage.

**Some value is discovered through searching; other value is created through commitment and effort.** Optimal stopping can help us choose our starting conditions. What happens in life also depends on what we do after the choice.
