---
translationOf: bayes
title: "An Intuitive Explanation of Bayes' Theorem"
description: "An accessible introduction to Bayes' theorem, prior and posterior probabilities, with examples from facial recognition, workplace decisions, venture capital, and recommendation systems."
draft: false
sourceRevision: 99e4609cd1c5cd965fdff4a288193da0734529921173eac2b97d09c2726866f7
---

Imagine attending a concert with 50,000 people. As you pass through security, the facial recognition alarm suddenly goes off. Several guards rush over and pin you to the ground. The police solemnly inform you that their advanced security system has identified you as a wanted fugitive. They emphasize that its accuracy is as high as 99%.

You would probably be terrified. A system that is 99% accurate says you are a fugitive. Perhaps you look exactly like someone on the wanted list. Are you about to be thrown in jail with no way to clear your name?

In fact, you are probably just an unlucky ordinary person who has been misidentified.

This brings us to the famous Bayes' theorem.

When we study mathematics and probability at university, professors often begin by covering the board with complicated formulas. There are capital Ps, parentheses, and a vertical bar in the middle. They carry on deriving results while most students struggle to follow, then memorize enough to survive the final exam. Teaching detached from reality has let many people down. I struggled with those formulas myself. Only after graduating, joining an internet company, and spending years working with tens or hundreds of millions of user behavior records each day did I understand them through actual business problems. This theory was a powerful, scientific tool for making decisions under uncertainty.

Return to the concert. If the system is 99% accurate, why is the chance of a false accusation still so high? Most people overlook a crucial dimension when making judgments, the base rate.

Let us do some simple arithmetic.

There are 50,000 people at the concert. In the example, the proportion of wanted fugitives in the general population is extremely low, at most one in 10,000. That is the base rate. It means there would be only about five actual fugitives among the 50,000 concertgoers. The other 49,995 would be ordinary, law-abiding people.

Before any machine checks anyone, a randomly selected person therefore has a one-in-10,000 chance of being a fugitive.

Now all 50,000 people line up to pass through facial recognition security.

Start with the five actual fugitives. With a detection rate of 99%, the machine will probably flag all five. There are now about five genuine fugitives on the alarm list.

Next consider the other 49,995 innocent people. In this example, the machine also has a 1% false positive rate. It mistakenly flags one innocent person in every hundred. Across nearly 50,000 people, that produces about 500 false alarms.

After everyone has entered, the security computer has roughly 505 alarm records. Only five concern genuine fugitives. The other 500 concern ordinary people wrongly flagged by the machine.

You are one of those 505 people, pinned down by security. What is the probability that you are one of the five fugitives?

The answer is five divided by 505, or about 1%. There is about a 99% chance that you are innocent.

This is the striking part of Bayes' theorem. A guard who focuses only on the machine's 99% accuracy may assume that an alarm proves guilt. Someone thinking in Bayesian terms puts that evidence back into the context of a one-in-10,000 base rate. When the underlying population is heavily weighted toward one outcome, even a small error rate can produce enormous numbers of false positives that overwhelm the genuine cases.

Unfortunately, many people miss this point, both when reporting news and when following it. Hearing that a machine or expert has high accuracy is enough to inspire immediate belief, creating unnecessary fear and misunderstanding.

With the intuition established, we can lay out the core of Bayes' theorem without formulas. It asks how new evidence should change an existing belief.

There are three terms to understand.

The first is **prior probability**, the base rate discussed above. Before the security alarm sounds, it is the initial estimate of how likely a person in the crowd is to be a fugitive. That estimate generally comes from experience or broader statistical information.

The second is **likelihood**. This means the probability of observing the evidence if a particular hypothesis is true. For example, if someone really is a fugitive, the probability that the machine sounds an alarm is 99%.

The third is **posterior probability**. Combining the initial estimate with the new evidence produces an updated judgment. That updated probability is the posterior.

Think through the process. It resembles how we handle relationships and make choices every day, except that the calculations often happen unnoticed in the background.

Here is a familiar workplace example.

Suppose you manage a department and have an employee named Wang. Over the past six months, he has generally worked diligently, occasionally slacking off but remaining fairly dependable. Your initial assessment is an 80% chance that he is reliable and a 20% chance that he is unreliable. That 20% is your prior probability of unreliability.

This morning, Wang arrives half an hour late for an important meeting. His lateness is new evidence.

At this point your brain automatically starts running through a Bayesian update. You’ll be weighing two possibilities.

First, if Wang really is unreliable and careless about the rules, how likely is he to be late for an important meeting? Perhaps as high as 70%.

The second possibility takes more effort. If Wang is a reliable employee, how likely is he to be late today? There was heavy rain this morning and apparently a subway disruption. Even a reliable employee might have a 30% chance of being late under those circumstances.

Now you’ve got all the pieces. You put the chance that Wang was unreliable at just 20% to begin with. Even if he’s very likely to be late in that case, multiplying by such a small base rate gives you a fairly small number. On the other hand, you gave him an 80% chance of being reliable. Even with only a 30% chance of a reliable employee being late, that much larger base rate counts for a lot.

Considering his record and the weather together, a manager may still conclude that Wang is probably reliable and that this incident was an exception. After the Bayesian update, the probability that he is unreliable rises from 20% to about 36.8%. One late arrival does not automatically justify dismissing him.

But suppose it keeps happening. Over the next week, in clear weather and normal traffic, Wang arrives late three more times. Each incident is new evidence. The updated estimate of about 36.8% becomes the starting point for the next update. Repeated lateness without an external explanation becomes increasingly unlikely for a dependable employee. Eventually, confidence in his reliability falls sharply. A manager might conclude that his attitude has changed or that something else is taking his attention, and arrange a serious conversation or let him go.

At a mathematical level, observing behavior and building or losing trust can be understood as repeated Bayesian updating. We collect small pieces of evidence and continually revise our views of other people.

Once you really get this, take another look at the internet. You’ll see how naive people can be when a public figure’s image falls apart. Many people judge others without any sense of prior probability. One screenshot or recording and they throw out everything they used to think about someone, going straight from absolute trust to absolute hatred. Making a black-and-white judgment on a single piece of evidence is incredibly crude and foolish. A mature person weighs each new incident against what they know of the person’s history and lets their views shift gradually as the evidence comes in.

Now move from workplace relationships to the business world and consider how Bayesian thinking can inform investment decisions.

Many people treat business and investing like a single gamble. They find a promising trend, go all in, and imagine either instant wealth or complete ruin. The most sophisticated investors subject each move to rigorous Bayesian reasoning.

Consider venture capital. Leading investment firms see countless business plans. A recent graduate might pitch an app that will supposedly transform an industry and earn billions. What goes through an investor's mind?

An attractive presentation and an impassioned speech do little to change the harsh industry base rates. Most startups do not survive their first three years. Before any meaningful business evidence exists, the investor might put this graduate's chance of success below 1%.

An all-or-nothing investor might simply decline because the probability is so low. A venture investor can instead use capital to obtain evidence and update the estimate.

The investor offers RMB 2 million in seed funding. Relative to the investor's resources, this is a small amount. The immediate aim is to learn what the team can actually do.

Six months later, the team has built the app, promoted it around a university district, attracted 50,000 genuine registered users, and shown encouraging retention.

That is new evidence. Analysts ask how likely such early results would be from a weak project compared with a promising one. The evidence may raise their estimated probability of eventual success from 1% to 10%.

Once the odds change, the venture capital firm follows up with a second investment. This time it puts in RMB 20 million, up from RMB 2 million. That’s the Series A round.

Another year passes. The app reaches two million users, begins monetizing, and generates hundreds of thousands of yuan in positive monthly cash flow. Customers are demonstrating a willingness to pay. Further updating might raise the estimated probability of becoming a major industry player above 40%.

The investor then commits RMB 200 million in a Series B round and brings media resources to the project.

The idea is to begin with a small commitment while the prior probability is low, then wait for real-world feedback. Good evidence supports larger commitments. Weak results justify stopping further investment and containing the initial loss. This is the logic of incremental experimentation.

Compare that with people who borrow from everyone they know to open a business and bet everything they own on an idea they’ve never tested in the market. They’ll pay hundreds of thousands of yuan for a bubble tea franchise without even checking how many people walk past the shop. That’s a textbook failure to apply basic Bayesian thinking. Make bets like that without gathering evidence and updating the odds, and you might get lucky once. In the long run you’ll lose everything, because the way you make decisions is flawed to begin with.

Bayesian thinking can help you make money. It’s even better at keeping you from getting scammed. With most everyday rip-offs and Ponzi schemes, a little Bayesian reasoning in reverse is enough to expose the con.

That brings me to a deeply counterintuitive mistake in Bayesian reasoning, one that can be fatal. I call it “ignoring the opposite case.”

Consider consultants who sell management systems to business owners. They point to several companies with revenues exceeding RMB 10 billion and claim that those companies succeeded because they used the consultant's management approach or preferred corporate culture. Owners see those prominent examples and pay enormous consulting fees.

A business owner who understood Bayes' theorem might feel like walking up and giving that supposed guru a couple of slaps.

What the consultant has shown is that the management system is common among companies that are already highly successful. That observation may be true.

But before we draw a conclusion, Bayes’ theorem demands that we look just as closely at the opposite case. Of the thousands of businesses that went bankrupt because they were doing so badly, how many had also jumped on the bandwagon and adopted this supposedly advanced management system?

A thorough survey might reveal that many struggling small and medium-sized businesses adopted it in an attempt to save themselves, then failed anyway.

A practice can be common among both successful and unsuccessful companies. All business owners drink water, but seeing Tencent's founder Ma Huateng drink water would hardly establish drinking water as the secret of founding Tencent. The consultant's examples suffer from survivorship bias. The much larger denominator has been hidden.

The same pattern appears in videos promising overnight wealth, losing dozens of jin in three months, or effortlessly resolving conflicts between mothers-in-law and daughters-in-law. They showcase isolated cases of people who followed a method and succeeded. Ask how many people paid for the same course, followed the same instructions, and failed completely. Include those failures in the denominator, and the supposedly miraculous method might have a success rate below 5%, perhaps even worse than experimenting on your own. A jin is half a kilogram.

This raises another question. If Bayesian thinking is so useful, why do so many people still fall into unthinking enthusiasm and endless arguments? Bayes' theorem itself offers an explanation, even a mathematical argument for why debating people online can be such a foolish use of time.

Two groups may be furiously debating children's nutrition or a celebrity scandal. Someone who considers themselves rational may think that gathering authoritative data and presenting objective evidence will surely persuade the other side.

Reality often disappoints. More data may only convince the other person that you are arguing in bad faith, or lead them to block you.

Why does this happen? Think back to how Bayesian updating works. Your posterior probability, the judgment you ultimately reach, depends on both your starting point (the prior) and the new evidence.

When someone’s thinking is so extreme that a prejudice has taken over completely, they assign a prior probability of exactly 100% or exactly zero. Take someone with deeply entrenched views who’s decided that people of a certain kind are no good. In their mind, that’s a 100% certainty.

In the mathematics, multiplying by zero still produces zero. Where a Bayesian update is defined, a hypothesis assigned zero prior probability cannot gain posterior probability from ordinary evidence.

A committed argumentative person may therefore dismiss every unfavorable observation as fabricated news or paid propaganda. Their defenses shut off the route by which evidence could change their belief.

Someone who really thinks in Bayesian terms avoids speaking in absolutes. They keep even the most absurd possibility open, giving it a 1% chance. In other words, avoid assigning a prior probability of exactly zero or one. Even if I am completely convinced that the Earth is round, I would leave a tiny question open in my mind. What if all the satellite photographs were fabricated by some extraordinarily advanced civilization? That possibility might be vanishingly small, but allowing for it means that genuinely overturning evidence could still restart my reasoning and let me accept a new reality.

So when you meet people online or in real life who speak in absolutes, forever saying “everyone,” “definitely,” or “absolutely,” the only sensible thing to do is stop talking and walk away. Mathematically speaking, their brains have frozen. You can keep feeding data into a frozen computer all day. All you’ll do is waste time and wear yourself out.

After these social and psychological examples, consider technology. Bayes' theorem also played an important role in the development of the internet.

How does a shopping app anticipate that you want shoes? How does a video feed keep finding clips you enjoy? Bayesian classifiers were an important early foundation for such data-driven systems.

A machine cannot simply look at you and know your preferences. When an account is new, the system has little individual information. It can begin with population-level priors. Suppose 60% of users enjoy dance videos, 20% gaming commentary, and 10% cooking. It serves you a mix of videos in roughly those proportions. That’s what you see during the cold start.

Then you begin scrolling. You skip a dance video after one second, but finish a cooking video and like it.

Every little flick of your finger gives the algorithm just the evidence it’s been waiting for. The server starts updating its estimates at lightning speed. You watched the whole cooking video and liked it, and more than half the people who love cooking videos are homebodies. The system immediately raises the probability that you like cooking from 10% to 50%. Next it shows you a video on organizing your home. You watch that one all the way through, too. Another update, and now it puts the probability that you’re a homebody at 80%.

After half an hour, thousands of updates may have occurred. The system's estimates of your preferences can become remarkably precise, even distinguishing a likely preference for Sichuan cuisine over Cantonese cuisine. The example illustrates how continually revising probabilities from large amounts of data can make recommendations compelling, without establishing a complete causal explanation.

Facial recognition alarms, recommendation feeds, staged venture investments, workplace judgments, and assessments of dubious business claims all involve combining starting assumptions with new evidence.

Why, then, do many people still find this way of thinking difficult after centuries of development?

Consider humanity's harsh evolutionary history. Our brains are, by instinct, resistant to Bayesian thinking.

Imagine our ancestors hunting naked on the African savannah hundreds of thousands of years ago. Nearby bushes suddenly shake. One hunter happens to be a mathematical genius and stops to calculate. Based on the distribution of predators in the area, they estimate a 5% probability of a tiger, 60% of wind, and 25% of a passing rabbit. They conclude that danger is relatively unlikely and decide to walk closer to investigate.

What do you think happened to our prehistoric friend? Chances are, a tiger really did leap out of the grass and kill him with a single bite before he ever got to pass on his genes.

In harsh conditions, a crude shortcut could be safer. The bushes move, the brain immediately assumes danger, and the person runs. This produces many false alarms, but it can improve survival. Such intuitive shortcuts are described in psychology as heuristics.

We modern humans are, essentially, the descendants of the ones who ran for their lives at the slightest rustle in the grass. Our brains hate uncertainty, loathe complicated probability calculations, and crave a single, definitive answer. So when we face the tangled economics, social conflicts, and sheer volume of information in modern society, we instinctively reach for our prehistoric brains. We rush to conclusions and slap labels on things before we’ve even thought to gather evidence and update the odds.

Practicing Bayesian thinking therefore requires resisting some deeply ingrained instincts.

I suggest pausing for thirty seconds when confronted with sensational news, a persuasive sales pitch, or an important personal decision.

Before reacting, work through three steps. First, set aside the rhetoric and identify the base rate. Second, ask whether the offered evidence would also appear if the opposite explanation were true. Third, keep conclusions open to revision and adjust them when reliable data conflicts with expectations.

This can feel unnatural. With deliberate practice, however, the habit can compound. Events become less strictly black and white and more a shifting range of probabilities. Eventually, instead of being easily swept along by emotion, you may become an observer who can remain rational amid confusion and noise. That is the most precious gift Bayes' theorem has left humanity.
