# Probability and Statistics Practice Problems (3rd Edition) — Detailed Solutions

> **How to use**
> - This solution manual covers all 178 problems in the 8 chapters of the workbook (38 in Chapter 1, 20 each in Chapters 2–8). Every problem has a **detailed solution** written in the style of the course slides, as required by the course: define the event/random variable → identify the model (classical probability, geometric probability, total probability, Bayes, independence, binomial/hypergeometric, normal approximation, etc.) → compute step by step → state the conclusion.
> - The **Note** after each problem explains the key point, common pitfalls, and “why do it this way”; a few problems include a second solution of the same type as the slides for comparison.
> - All numerical results have been checked problem by problem against the *Answer Key*. **Three points need attention** (also marked in the text):
>   1. **Chapter 1, Problem 30**: as written (transfer from A to B) the answer is $5/11$; the answer key's $129/275$ corresponds to the reverse transfer direction. Both calculations are given.
>   2. **Chapter 5, Problem 16**: the standard method gives $\Phi(1.67)\approx0.952$; the answer key's $0.9490$ reflects a difference in table versions.
>   3. **Chapter 7, Problem 13**: $\hat\theta_2$ is more efficient only when $n\ge8$ (a large-sample conclusion); for small samples $\hat\theta_1$ is better.
> - **Notation** (course requirement): every probability is written with a subscript, $P_{\text{subscript}}$, naming the event, e.g. $P_{\text{all white}}$, $P_{\{X=3\}}$, $P_{B|A}$; in PMF tables, $p_k$ means $P_{\{X=x_k\}}$.
> - A companion **Brief Edition** (only the essential steps) is available for quick pre-exam review; this Detailed Edition is for working through the workbook step by step.

## Contents

- [Chapter 1 Random Events and Probability](#chapter-1-random-events-and-probability) (38 problems)
- [Chapter 2 Random Variables and Their Distributions](#chapter-2-random-variables-and-their-distributions) (20 problems)
- [Chapter 3 Multidimensional Random Variables and Their Distributions](#chapter-3-multidimensional-random-variables-and-their-distributions) (20 problems)
- [Chapter 4 Numerical Characteristics of Random Variables](#chapter-4-numerical-characteristics-of-random-variables) (20 problems)
- [Chapter 5 Laws of Large Numbers and the Central Limit Theorem](#chapter-5-laws-of-large-numbers-and-the-central-limit-theorem) (20 problems)
- [Chapter 6 Basic Concepts of Mathematical Statistics](#chapter-6-basic-concepts-of-mathematical-statistics) (20 problems)
- [Chapter 7 Parameter Estimation](#chapter-7-parameter-estimation) (20 problems)
- [Chapter 8 Hypothesis Testing](#chapter-8-hypothesis-testing) (20 problems)

# Chapter 1 Random Events and Probability

> **Chapter method overview** (matching the slides): ① classical model $P_{A}=\dfrac{|A|}{|\Omega|}$ (finite, equally likely); ② geometric model $P_{A}=\dfrac{|A|}{|\Omega|}$ (ratio of region measures); ③ addition rule $P_{A\cup B}=P_{A}+P_{B}-P_{AB}$ and its generalization (inclusion–exclusion); ④ multiplication rule $P_{A_1A_2\cdots A_n}=P_{A_1}P_{A_2|A_1}\cdots$ (sequential thinking); ⑤ law of total probability $P_{A}=\sum_i P_{B_i}P_{A|B_i}$ and Bayes' formula $P_{B_i|A}=\dfrac{P_{B_i}P_{A|B_i}}{\sum_k P_{B_k}P_{A|B_k}}$ (classification thinking); ⑥ independence.
> **Notation**: $P_n^k=n(n-1)\cdots(n-k+1)$ is the number of permutations, and $C_n^k=\dfrac{n!}{k!(n-k)!}$ is the number of combinations.

## Problem 1 (Phone number)

**Problem**: A phone number is chosen at random from a phone book. Find the probability that its last four digits are all different.

**Solution**: Let $A=$ “the last four digits are all different”. Each of the last four digits has $10$ choices, so by the multiplication principle the total number of sample points is $|\Omega|=10^4$. $A$ requires the four digits to be distinct, so by the multiplication principle $|A|=10\times9\times8\times7=5040$.

$$P_{A}=\frac{|A|}{|\Omega|}=\frac{5040}{10000}=0.504.$$

**【Note】** This is the classical model. The slides give two equivalent views: digit by digit, the product $1\times0.9\times0.8\times0.7=0.504$ (multiplication of conditional probabilities); globally, the ratio of permutations $\dfrac{P_{10}^4}{10^4}$. “Sequential” and “global counting” must refer to the same sample space.

## Problem 2 (Drawing defectives)

**Problem**: Among 10 products, 7 are good and 3 defective. (1) Draw three times without replacement; find the probability that all three are defective. (2) Draw three times with replacement; find the same probability.

**Solution**: Let $A=$ “all three draws are defective”.

(1) Without replacement: the sample points are ordered 3-tuples from 10 products, total $P_{10}^3=10\times9\times8=720$; the number of arrangements with all three defective is $P_3^3=3!=6$,

$$P_{A}=\frac{P_3^3}{P_{10}^3}=\frac{3!\,7!}{10!}=\frac{1}{120}\approx0.0083.$$

(2) With replacement: each draw has 10 choices, $|\Omega|=10^3$; all three defective has $3^3$ possibilities,

$$P_{A}=\frac{3^3}{10^3}=0.027.$$

**【Note】** The slides stress: without replacement use permutations (or combinations); with replacement use powers. The two sample spaces differ and must not be mixed. Without replacement can also be handled by the multiplication rule: $\dfrac{3}{10}\cdot\dfrac{2}{9}\cdot\dfrac{1}{8}=\dfrac{1}{120}$.

## Problem 3 (Divisible by 2 or 3)

**Problem**: Choose a two-digit number (10–99) at random. Find the probability that it is divisible by 2 or 3.

**Solution**: $|\Omega|=90$. Let $A=$ “divisible by 2” (45 numbers), $B=$ “divisible by 3” (30 numbers), and $AB=$ “divisible by 6” (15 numbers). By the addition rule (inclusion–exclusion):

$$P_{A\cup B}=P_{A}+P_{B}-P_{AB}=\frac{45+30-15}{90}=\frac{2}{3}.$$

**【Note】** “At least one” calls for the union; counting $A\cup B$ directly double-counts, so the intersection must be subtracted — this is the meaning of the slides' difference-to-intersection identity $A\cup B=A\cup(B-AB)$.

## Problem 4 (Drawing balls twice)

**Problem**: A bag contains 7 balls (5 red, 2 white). Draw twice without replacement. Find the probability that: (1) the first is white and the second red; (2) exactly one ball is red; (3) the two balls have the same color.

**Solution**: Let $R_i=$ “red on draw $i$”.

(1) Multiplication rule (sequential):
$$P_{\bar R_1R_2}=P_{\bar R_1}P_{R_2|\bar R_1}=\frac{2}{7}\times\frac{5}{6}=\frac{5}{21}.$$

(2) “Exactly one red” splits into the mutually exclusive cases red-white and white-red; add the cases:
$$P_{R_1\bar R_2}+P_{\bar R_1R_2}=\frac{5}{7}\cdot\frac{2}{6}+\frac{2}{7}\cdot\frac{5}{6}=\frac{10}{21}.$$

(3) “Same color” splits into red-red and white-white:
$$P_{R_1R_2}+P_{\bar R_1\bar R_2}=\frac{5}{7}\cdot\frac{4}{6}+\frac{2}{7}\cdot\frac{1}{6}=\frac{11}{21}.$$

**【Note】** The slides' “two most basic methods”: sequential (multiplication principle → conditional probability) and categorical (addition principle → add mutually exclusive cases). Parts (2) and (3) both use “classify first, then proceed step by step”.

## Problem 5 (Shoe pairing)

**Problem**: From $n$ pairs of shoes of different styles, choose $2r$ shoes at random ($2r\le n$). Find the probability that: (1) no pair is matched; (2) exactly one pair is matched; (3) exactly two pairs are matched; (4) exactly $r$ pairs are matched.

**Solution**: The total number of sample points is $C_{2n}^{2r}$ (choose $2r$ shoes from $2n$). Let $A_i=$ “exactly $i$ pairs are matched”. Construct the choices with exactly $i$ pairs in three steps:
① Choose $i$ complete pairs from the $n$ pairs: $C_n^i$ ways. ② From the remaining $n-i$ pairs, choose $2r-2i$ pairs and take one shoe from each (so they do not pair): $C_{n-i}^{2r-2i}$ ways. ③ For each of those shoes choose left or right (one of the two shoes): $2^{2r-2i}$ ways.

$$P_{A_i}=\frac{C_n^i\,C_{n-i}^{2r-2i}\,2^{2r-2i}}{C_{2n}^{2r}},\qquad i=0,1,\dots,r.$$

Substituting: $P_{A_0}=\dfrac{C_n^{2r}2^{2r}}{C_{2n}^{2r}}$, $P_{A_1}=\dfrac{C_n^1C_{n-1}^{2r-2}2^{2r-2}}{C_{2n}^{2r}}$, $P_{A_2}=\dfrac{C_n^2C_{n-2}^{2r-4}2^{2r-4}}{C_{2n}^{2r}}$, and $P_{A_r}=\dfrac{C_n^r}{C_{2n}^{2r}}$ (then the $2r$ shoes are exactly $r$ complete pairs, so steps ② and ③ disappear).

**【Note】** In sequential counting, each step must handle only the current constraint and must not overlap with earlier steps. The factor $2^{2r-2i}$ in step ③ is easy to miss; the denominator is always $C_{2n}^{2r}$, and numerator and denominator must count in the same sample space (the slides' discussion of the fairness of drawing lots).

## Problem 6 (Tossing a coin $2n$ times)

**Problem**: Toss a fair coin $2n$ times. Find the probability that the number of heads exceeds the number of tails.

**Solution**: Let $A=$ “more heads than tails”, $B=$ “more tails than heads”, $C=$ “equal heads and tails”. By symmetry $P_{A}=P_{B}$; $A,B,C$ are mutually exclusive and exactly one occurs, so $P_{A}+P_{B}+P_{C}=1$. Moreover,

$$P_{C}=\frac{C_{2n}^n}{2^{2n}}\quad(\text{exactly }n\text{ heads in }2n\text{ tosses}),$$

so $P_{A}=\dfrac{1-P_{C}}{2}$, i.e.

$$P_{A}=\frac{1}{2}-\frac{C_{2n}^n}{2^{2n+1}}=\frac{1}{2}\left(1-\frac{C_{2n}^n}{2^{2n}}\right).$$

**【Note】** Computing $P_{A}=\sum_{k=n+1}^{2n}C_{2n}^k/2^{2n}$ directly requires summing a long series; using symmetry $P_{A}=P_{B}$ to convert to the complementary event is the key simplification (the solution idea of Course Example 1.6).

## Problem 7 (Choosing digits)

**Problem**: Choose three distinct digits from $0,1,\dots,9$ (order ignored). Find the probability that: (1) the three digits contain neither 0 nor 5; (2) the three digits do not contain 0 or do not contain 5.

**Solution**: $|\Omega|=C_{10}^3=120$.

(1) Only the other 8 digits may be used: $P_{\text{neither 0 nor 5}}=\dfrac{C_8^3}{C_{10}^3}=\dfrac{56}{120}=\dfrac{7}{15}$.

(2) Let $A=$ “contains 0”, $B=$ “contains 5”. The desired event is $\overline A\cup\overline B=1-AB$. “Contains both 0 and 5” means both are chosen and the third digit is arbitrary: $|AB|=C_8^1=8$, so

$$P_{\text{no 0 or no 5}}=1-\frac{C_8^1}{C_{10}^3}=1-\frac{8}{120}=\frac{14}{15}.$$

**【Note】** “Does not contain 0 or does not contain 5” = “at least one is missing” = the De Morgan law $\overline{A}\cup\overline{B}=\overline{AB}$; using the complement $P_{\bar A}=1-P_{A}$ is the least effort (an application of De Morgan's laws from the slides).

## Problem 8 (Drawing 3 of 12 balls)

**Problem**: From 12 balls (8 white, 4 black), draw 3 at random. Find the probability that: (1) all are white; (2) exactly 2 white and 1 black; (3) at least one black; (4) all are the same color.

**Solution**: $|\Omega|=C_{12}^3=220$.

(1) $P_{\text{all white}}=\dfrac{C_8^3}{C_{12}^3}=\dfrac{56}{220}=\dfrac{14}{55}$;

(2) In steps: choose 2 white and 1 black: $P_{\text{exactly 2 white, 1 black}}=\dfrac{C_8^2C_4^1}{C_{12}^3}=\dfrac{112}{220}=\dfrac{28}{55}$;

(3) The complement of “at least one black” is “all white”: $P_{\text{at least one black}}=1-\dfrac{14}{55}=\dfrac{41}{55}$;

(4) All white or all black (mutually exclusive, add): $P_{\text{same color}}=\dfrac{C_8^3+C_4^3}{C_{12}^3}=\dfrac{60}{220}=\dfrac{3}{11}$.

**【Note】** Part (3) demonstrates the slides' “complement probability” trick: for problems containing “at least”, first think of $1-P_{\text{complement}}$.

## Problem 9 (Birthday problem)

**Problem**: Among 500 people, find the probability that at least one has a birthday on August 1 (a year has 365 days).

**Solution**: Let $A=$ “at least one birthday on August 1”; then $\bar A=$ “none of the 500 birthdays is on August 1”. Each person has 365 equally likely birthdays, and by independence

$$P_{\bar A}=\left(\frac{364}{365}\right)^{500},\qquad P_{A}=1-\left(\frac{364}{365}\right)^{500}\approx0.7463.$$

**【Note】** “At least one” → take the complement “none” → multiply the independent probabilities. This is the same technique as the slides' birthday problem (50 people all with different birthdays $\approx0.97$).

## Problem 10 (Round-table seating)

**Problem**: $n$ friends sit randomly around a round table. Find the probability that A and B sit next to each other.

**Solution**: Seat A first (round-table symmetry). B then has $n-1$ equally likely seats, of which only 2 are adjacent to A:

$$P_{A}=\frac{2}{n-1}.$$

**【Note】** “Fix one person, then count the other” is the standard simplification for circular arrangements (the method of Course Example 1.10); it is more direct than the ratio “total arrangements $(n-1)!$, adjacent arrangements $2(n-2)!$”, and the two agree.

## Problem 11 (Book matching)

**Problem**: Three books numbered 1, 2, 3 are placed randomly on a shelf. Find the probability that at least one book's left-to-right position matches its number.

**Solution**: The sample space is $\{123,213,132,321,231,312\}$, and the event is $A=\{123,213,132,321\}$,

$$P_{A}=\frac{4}{6}=\frac{2}{3}.$$

Another solution (inclusion–exclusion): let $A_i=$ “book $i$ is in its original position”. $P_{A_i}=\frac13$, $P_{A_iA_j}=\frac16$, $P_{A_1A_2A_3}=\frac16$,
$$P_{A_1\cup A_2\cup A_3}=3\cdot\frac13-3\cdot\frac16+\frac16=\frac23.$$

**【Note】** For small samples, direct enumeration is safest; for larger samples use the general addition formula (the three-term inclusion–exclusion in the slides' “Properties of probability” section).

## Problem 12 (Coins totaling more than 10 fen)

**Problem**: From 2 five-fen coins, 3 two-fen coins, and 5 one-fen coins, choose 5 at random. Find the probability that the total exceeds 10 fen.

**Solution**: $|\Omega|=C_{10}^5=252$. List all compositions with total $>10$ fen (mutually exclusive cases):
① two 5-fen + 3 others: $C_2^2C_8^3=56$; ② one 5-fen + two 2-fen + two 1-fen (9+2=11 fen): $C_2^1C_3^2C_5^2=60$; ③ one 5-fen + three 2-fen + one 1-fen (11+1=12 fen): $C_2^1C_3^3C_5^1=10$.

$$P_{\text{more than 10 fen}}=\frac{56+60+10}{252}=\frac{126}{252}=0.5.$$

**【Note】** The classification must be “no overlap, no omissions” (the slides' words): one 5-fen + one 2-fen + three 1-fen = 10 fen does not “exceed”; with no 5-fen the maximum is 8 fen. Both must be excluded.

## Problem 13 (At least 4 defectives)

**Problem**: A lot of 40 products contains 10 defectives. Choose 5 at random. Find the probability of at least 4 defectives.

**Solution**: $|\Omega|=C_{40}^5$. “At least 4 defectives” = exactly 4 + exactly 5 (mutually exclusive cases, hypergeometric):

$$P_{\text{at least 4 defectives}}=\frac{C_{10}^4C_{30}^1+C_{10}^5}{C_{40}^5}=\frac{6300+252}{658008}=\frac{6552}{658008}=\frac{7}{703}\approx0.00996.$$

**【Note】** A direct application of the sampling model “the number of defectives $X=k$ has probability $C_a^kC_b^{n-k}/C_{a+b}^n$” (the slides' hypergeometric distribution).

## Problem 14 (Drawing lots with replacement)

**Problem**: Three exam lots are drawn once each by three people, then put back. Find the probability that at least one lot is never drawn.

**Solution**: Each person draws independently, with 3 possibilities each, so $|\Omega|=3^3=27$. The complementary event “all three lots are drawn” = the three people draw distinct lots, $3!=6$ possibilities:

$$P_{\text{at least one lot never drawn}}=1-\frac{3!}{3^3}=1-\frac{6}{27}=\frac79.$$

**【Note】** With-replacement problems count sample points with powers; “every lot is drawn” is equivalent to “the draws form a permutation” — translating the abstract condition into a countable structure is the key.

## Problem 15 (Dialing a phone)

**Problem**: The last digit of a phone number is forgotten; digits are dialed at random without repetition. Find the probability of connecting within three attempts. What if the last digit is known to be odd?

**Solution**: Let $A=$ “connect within three attempts”; then $\bar A=$ “the first three attempts all fail”. The probabilities of failing in succession among the ten digits (multiplication rule):

$$P_{A}=1-P_{\bar A}=1-\frac{9}{10}\cdot\frac89\cdot\frac78=\frac{3}{10}.$$

If the last digit is known to be odd (5 possibilities): $P_{A}=1-\dfrac45\cdot\dfrac34\cdot\dfrac23=\dfrac35$.

**【Note】** Exactly as in Course Example 1.15: dialing without repetition = sampling without replacement. One can also compute directly $P_{A}=\frac1{10}+\frac9{10}\cdot\frac19+\cdots=\frac{3}{10}$ (by cases); the two methods are equivalent.

## Problem 16 (Student ID mix-up)

**Problem**: Three student IDs are distributed randomly to three students. Find the probability that nobody gets their own ID.

**Solution**: Let $A_i=$ “student $i$ gets their own ID”. Then $P_{A_i}=\frac13$, $P_{A_iA_j}=\frac16$, $P_{A_1A_2A_3}=\frac16$,

$$P_{A_1\cup A_2\cup A_3}=3\cdot\frac13-3\cdot\frac16+\frac16=\frac23,\qquad P_{\text{nobody gets their own}}=1-\frac23=\frac13.$$

**【Note】** For general $n$ students, the probability that nobody gets their own ID (a derangement) is $\sum_{i=0}^n\frac{(-1)^i}{i!}\approx e^{-1}\approx0.368$, the famous result given in the slides.

## Problem 17 (Two numbers in an interval)

**Problem**: Choose two numbers $x,y$ in $(0,1)$. Find the probability that: (1) $x+y<6/5$; (2) $xy<1/4$; (3) both.

**Solution**: Geometric model, $\Omega=\{(x,y)|0<x<1,0<y<1\}$, $|\Omega|=1$.

(1) The line $x+y=6/5$ cuts off a right triangle with legs $4/5$ inside the square (the region above it is the complement of $A$),

$$P_{A}=1-\frac12\left(\frac45\right)^2=\frac{17}{25}.$$

(2) $xy=1/4$ is a hyperbola; for $x\ge1/4$, $y<\frac{1}{4x}$:

$$P_{B}=\frac14+\int_{1/4}^{1}\frac{1}{4x}\,dx=\frac14\left(1+2\ln2\right)=\frac14(1+\ln4)\approx0.5966.$$

(3) $AB=\{x+y<6/5,\ xy<1/4\}$. The intersection's x-coordinates satisfy $x(6/5-x)=1/4$, i.e. $x=\frac{6\pm\sqrt{11}}{10}$. Integrate piecewise in $x$:

$$P_{AB}=\frac15+\int_{1/5}^{\frac{6-\sqrt{11}}{10}}\left(\frac65-x\right)dx+\int_{\frac{6-\sqrt{11}}{10}}^{\frac{6+\sqrt{11}}{10}}\frac{dx}{4x}+\int_{\frac{6+\sqrt{11}}{10}}^{1}\left(\frac65-x\right)dx=\frac{17-3\sqrt{11}}{25}+\frac12\ln\frac{6+\sqrt{11}}{5}\approx0.5932.$$

**【Note】** The three steps of the geometric model (slides): define $\Omega$ → write the event as inequalities → take the area ratio (possibly by integration). In (3), first find the curve intersections to determine the breakpoints, then take “whichever is smaller” at each point ($\min\{6/5-x,\ 1/(4x)\}$).

## Problem 18 (Three points on a circle forming an acute triangle)

**Problem**: Choose three points $A,B,C$ at random on a circle. Find the probability that $\triangle ABC$ is acute.

**Solution**: Take the unit circle. The three points split the circle into three arcs; let their lengths be $x,y,2\pi-x-y$. Then $\Omega=\{(x,y)|0<x,y,\ x+y<2\pi\}$. The triangle is acute $\Leftrightarrow$ every arc is $<\pi$ (an inscribed angle is half its intercepted arc), i.e.

$$D=\{(x,y)\in\Omega:\ x<\pi,\ y<\pi,\ x+y>\pi\},$$

a triangle with legs $\pi$, $|D|=\frac{\pi^2}{2}$, $|\Omega|=\frac{(2\pi)^2}{2}=2\pi^2$,

$$P_{D}=\frac{\pi^2/2}{2\pi^2}=\frac14.$$

**【Note】** Translate “triangle shape” into “three arc lengths” (the core modeling step of geometric probability); “acute $\Leftrightarrow$ every arc $<\pi$” comes from the inscribed-angle theorem.

## Problem 19 (Meeting while waiting for the bus)

**Problem**: A and B arrive independently and uniformly between 1:00 and 2:00. There are four buses: 1:15, 1:30, 1:45, 2:00. (1) They board the first bus that comes; find the probability that they take the same bus. (2) They are willing to let at most one bus pass; find the probability that they end up on the same bus — i.e. the probability that the later arrival misses at most one bus.

**Solution**: Divide the 60 minutes into four equal periods by the buses. Each person falls in each period with probability $\frac14$, independently (a discretization of the geometric model).

(1) Same bus $\Leftrightarrow$ both fall in the same period: $P_{\text{same bus}}=4\times\frac14\times\frac14=\frac14$.

(2) The later arrival misses at most one bus $\Leftrightarrow$ their periods are the same or adjacent (period index difference $\le1$): 4 same-period pairs and 6 adjacent pairs, each with probability $\frac1{16}$,

$$P_{\text{same or adjacent period}}=\frac{4+6}{16}=\frac58.$$

**【Note】** Continuous uniform arrivals + equally spaced buses = treat the periods as equally likely sample points (a discretization of the geometric model). This is the bus version of the meeting problem (the slides' 5/9).

## Problem 20 (Breaking a segment into a triangle)

**Problem**: Choose two points at random inside a segment of length $a$, splitting it into three parts. Find the probability that they can form a triangle.

**Solution**: Let the three parts be $x,y,a-x-y$; $\Omega=\{(x,y)|0<x,\ 0<y,\ x+y<a\}$, $|\Omega|=\frac{a^2}{2}$. They form a triangle $\Leftrightarrow$ every part is less than half the length (the sum of any two sides exceeds the third):

$$A=\{(x,y)\in\Omega:\ x+y>a/2,\ x<a/2,\ y<a/2\},$$

a triangle with legs $a/2$, $|A|=\frac{a^2}{8}$,

$$P_{A}=\frac{a^2/8}{a^2/2}=\frac14.$$

**【Note】** This is Course Example 1.20; “the triangle condition $\Rightarrow$ every part $<a/2$” has the same origin as Problem 18.

## Problem 21 (Mine alarm system)

**Problem**: System A works with probability 0.92, B with 0.93, and B works with probability 0.85 when A fails. Find (1) the probability that at least one works; (2) the probability that A works given that B fails.

**Solution**: $P_{A}=0.92$, $P_{B}=0.93$, $P_{B|\bar A}=0.85$.

(1) $A$ and $\bar AB$ are mutually exclusive; use addition + multiplication:
$$P_{A\cup B}=P_{A}+P_{\bar AB}=P_{A}+P_{\bar A}P_{B|\bar A}=0.92+0.08\times0.85=0.988.$$

(2) Definition of conditional probability:
$$P_{A|\bar B}=\frac{P_{A\bar B}}{P_{\bar B}}=\frac{P_{A\cup B}-P_{B}}{1-P_{B}}=\frac{0.988-0.93}{0.07}\approx0.8286.$$

**【Note】** In (1) we do not use $P_{A}+P_{B}-P_{AB}$ directly because $P_{AB}$ is unknown. In (2), $A\bar B=(A\cup B)-B$ (the difference-to-intersection identity $A\bar B=A-B$) is an application of the slides' identity.

## Problem 22 (Three boxes)

**Problem**: Box 1 has 5 balls labeled A and 3 labeled B; box 2 has 4 red and 4 white; box 3 has 6 red and 2 white. Draw one ball from box 1: if it is A, draw one ball from box 2; if it is B, draw from box 3. The experiment succeeds if the second ball is red. Find the success probability.

**Solution**: Law of total probability (classify by the first box result): $P_{C}=\frac58$ (get A → go to box 2), $P_{\bar C}=\frac38$ (get B → go to box 3),

$$P_{D}=P_{C}P_{D|C}+P_{\bar C}P_{D|\bar C}=\frac58\times\frac48+\frac38\times\frac68=\frac{19}{32}.$$

**【Note】** Course Example 1.22: different experimental paths (going to different boxes) → use the mutually exclusive “paths” as a complete set, compute each path's conditional probability, and add.

## Problem 23 (Glassware inspection)

**Problem**: Each box has 24 items; boxes with 0, 1, or 2 defectives account for 80%, 15%, and 5% respectively. Choose a box at random and inspect 4 items; the box passes if none is defective. Find (1) the probability of passing; (2) the probability that a passing box really has no defectives.

**Solution**: Let $A_i=$ “the box has $i$ defectives”, $P_{A_0}=0.8,P_{A_1}=0.15,P_{A_2}=0.05$; $B=$ “passes inspection”.

$$P_{B|A_i}=\frac{C_{24-i}^4}{C_{24}^4}:\quad P_{B|A_0}=1,\quad P_{B|A_1}=\frac{C_{23}^4}{C_{24}^4}=\frac56,\quad P_{B|A_2}=\frac{C_{22}^4}{C_{24}^4}=\frac{95}{138}.$$

(1) Total probability:
$$P_{B}=0.8\times1+0.15\times\frac56+0.05\times\frac{95}{138}=\frac{331}{345}.$$

(2) Bayes (reason backward from the result):
$$P_{A_0|B}=\frac{P_{A_0}P_{B|A_0}}{P_{B}}=\frac{0.8}{331/345}=\frac{276}{331}.$$

**【Note】** “Inspecting and passing to infer box quality” is the typical Bayes scenario (the slides' “reason backward from the result”); $P_{B|A_i}$ is the hypergeometric probability that the sample contains no defective.

## Problem 24 (New and old balls)

**Problem**: 15 balls (9 new, 6 old). First draw 3 at random and use them, then put them back; then draw 3 again. Find (1) the probability that the second draw is all new; (2) the probability that the first draw had exactly 2 new balls, given that the second draw is all new.

**Solution**: Let $A_i=$ “the first draw has $i$ new balls”, $B=$ “the second draw is all new”.

$$P_{A_i}=\frac{C_9^iC_6^{3-i}}{C_{15}^3},\qquad P_{B|A_i}=\frac{C_{9-i}^3}{C_{15}^3},$$

(after the first draw uses $i$ new balls, $9-i$ new balls remain in the box.)

(1) Total probability:
$$P_{B}=\sum_{i=0}^{3}\frac{C_9^iC_6^{3-i}}{C_{15}^3}\cdot\frac{C_{9-i}^3}{C_{15}^3}=\frac{20\times84+135\times56+216\times35+84\times20}{455^2}=\frac{18480}{207025}=\frac{528}{5915}\approx0.0893.$$

(2) Bayes:
$$P_{A_2|B}=\frac{P_{A_2}P_{B|A_2}}{P_{B}}=\frac{7560}{18480}=\frac{9}{22}.$$

**【Note】** The balls are put back “after the match”, but new balls have become old ones — the box composition changes with the first result, so the law of total probability is required; the denominator of the conditional probability is the answer to (1).

## Problem 25 (Three artillery pieces)

**Problem**: A, B, and C hit with probabilities 0.2, 0.3, and 0.5, independently. If 1, 2, or 3 shells hit, the target is destroyed with probability 0.2, 0.6, or 0.9 respectively. Find (1) the probability that the target is destroyed; (2) the probability that only A hit, given that the target was destroyed.

**Solution**: Let $H_i=$ “exactly $i$ hits” ($i=1,2,3$; a complete set), $D=$ “destroyed”.

$$P_{H_1}=0.2\times0.7\times0.5+0.8\times0.3\times0.5+0.8\times0.7\times0.5=0.47,$$
$$P_{H_2}=0.2\times0.3\times0.5+0.2\times0.7\times0.5+0.8\times0.3\times0.5=0.22,\qquad P_{H_3}=0.2\times0.3\times0.5=0.03.$$

(1) Total probability:
$$P_{D}=0.47\times0.2+0.22\times0.6+0.03\times0.9=0.253.$$

(2) “Only A hit” $=$ “$H_1$ and the one who hit is A” $=$ A hits while B and C miss (probability $0.2\times0.7\times0.5=0.07$); then exactly one shell hit:

$$P_{\text{only A hit}|D}=\frac{0.07\times0.2}{0.253}=\frac{0.014}{0.253}=\frac{14}{253}\approx0.0553.$$

**【Note】** The complete set is partitioned by “number of hits” rather than “who hit”, which reduces the number of events and clarifies the structure. The numerator in (2) is “the cause occurs” × “destroyed under that cause”, a further refinement of the Bayes numerator $P_{B_i}P_{D|B_i}$.

## Problem 26 (Ship damage rate)

**Problem**: The damage rate is 2%, 10%, or 90% with probabilities 0.8, 0.15, and 0.05. Three items are drawn and all are good. Infer the damage rate.

**Solution**: Let $A_i$ denote damage rate 2%, 10%, or 90%, and $B=$ “all 3 drawn items are good”. The lot is large, so each item's probability of being good is unchanged during sampling: $P_{B|A_0}=0.98^3=0.941192$, $P_{B|A_1}=0.9^3=0.729$, $P_{B|A_2}=0.1^3=0.001$.

$$P_{B}=0.8\times0.941192+0.15\times0.729+0.05\times0.001=0.8623536.$$

Bayes' formula:

$$P_{A_0|B}=\frac{0.8\times0.941192}{0.8623536}\approx0.8731,\quad P_{A_1|B}\approx0.1268,\quad P_{A_2|B}\approx0.0001.$$

**【Note】** Course Example 1.26; “(1 − damage rate)$^3$” uses independence and the binomial model (the “large lot” approximation in sampling).

## Problem 27 (Registration forms)

**Problem**: Three regions have 10, 15, and 25 registration forms, of which 3, 7, and 5 are from female applicants. Choose a region at random, then draw two forms in sequence. (1) Find the probability $p$ that the first form is female. (2) Given that the second form is male, find the probability $q$ that the first form is female.

**Solution**: Let $H_i=$ “region $i$ is chosen” ($P_{H_i}=\frac13$), $A=$ “the first form is female”, and $\bar B=$ “the second form is male”.

(1) Total probability:
$$p=P_{A}=\frac13\left(\frac{3}{10}+\frac{7}{15}+\frac{5}{25}\right)=\frac13\times\frac{29}{30}=\frac{29}{90}.$$

(2) First compute “female then male” and “second is male”:
$$P_{A\bar B}=\frac13\left(\frac{3}{10}\cdot\frac{7}{9}+\frac{7}{15}\cdot\frac{8}{14}+\frac{5}{25}\cdot\frac{20}{24}\right)=\frac13\times\frac23=\frac29,$$
$$P_{\bar B}=\frac13\left(\frac{7}{10}+\frac{8}{15}+\frac{4}{5}\right)=\frac13\times\frac{61}{30}=\frac{61}{90},$$
$$q=P_{A|\bar B}=\frac{P_{A\bar B}}{P_{\bar B}}=\frac{2/9}{61/90}=\frac{20}{61}.$$

**【Note】** Drawing in sequence without replacement uses the conditional probability $P_{\text{male second}|\text{female first}}=\frac{\text{males}-?}{\text{total}-1}$ for each region, then combines them by total probability. Part (2) applies the definition of conditional probability (and the Bayes idea).

## Problem 28 (Inferring a batch defect rate)

**Problem**: A batch of 50 items has 0 defectives with probability 0.35, and 1/2/3/4 defectives with probabilities 0.25/0.2/0.18/0.02. Ten items are drawn at random and exactly one defective is found. Find the probability that the batch has at most 2 defectives.

**Solution**: Let $A_k=$ “the batch has exactly $k$ defectives” ($k=0,1,2,3,4$), $B=$ “exactly 1 defective is found in 10 items” (hypergeometric):

$$P_{B|A_k}=\frac{C_k^1C_{50-k}^9}{C_{50}^{10}},$$

The terms $\dfrac{C_{50-k}^9C_k^1}{C_{50}^{10}}$: $k=1:\ 0.25\times\frac{10}{50}=0.05$; $k=2:\ 0.2\times\frac{2\cdot C_{48}^9}{C_{50}^{10}}=0.0653$; $k=3:\ 0.18\times\frac{3\cdot C_{47}^9}{C_{50}^{10}}=0.0716$; $k=4:\ 0.02\times\frac{4\cdot C_{46}^9}{C_{50}^{10}}=0.0086$. ($P_{B|A_0}=0$.)

$$P_{B}=0.05+0.0653+0.0716+0.0086\approx0.1955.$$

Bayes:
$$P_{A_0\cup A_1\cup A_2\ |\ B}=\frac{0.05+0.0653}{0.1955}\approx0.5897=\frac{23}{39}.$$

**【Note】** Same type as Course Example 1.26: infer batch quality from an inspection result. “At most 2” means adding the corresponding Bayes numerators and then dividing by $P_{B}$.

## Problem 29 (Transferring one ball from A to B)

**Problem**: Bag A has 6 red and 4 white balls; bag B has 4 red and 6 white. Draw one ball from A and put it into B; then draw one ball from B. (1) Find the probability that the drawn ball is red. (2) Given that a white ball is drawn, find the probability that the ball transferred from A was white.

**Solution**: Let $C=$ “a red ball is drawn from A” ($P_{C}=\frac6{10}$), $D=$ “a red ball is drawn from B”.

(1) Total probability (after the transfer B has 11 balls):
$$P_{D}=\frac{6}{10}\cdot\frac{5}{11}+\frac{4}{10}\cdot\frac{4}{11}=\frac{46}{110}=\frac{23}{55}.$$

(2) $P_{D}=\frac{23}{55}\Rightarrow P_{\bar D}=\frac{32}{55}$; “A white and B white” $=\frac{4}{10}\cdot\frac{7}{11}=\frac{14}{55}$,

$$P_{\bar C|\bar D}=\frac{P_{\bar C\bar D}}{P_{\bar D}}=\frac{14/55}{32/55}=\frac{7}{16}.$$

**【Note】** After the transfer the receiving bag's composition changes (red becomes 5 or 4), and the two paths are mutually exclusive — the most basic use of the law of total probability.

## Problem 30 (Drawing two same-colored balls after a transfer)

**Problem**: Bag A has 6 red and 4 white balls; bag B has 4 red and 6 white. Draw one ball from A and put it into B; then draw two balls from B. Find the probability that they have the same color.

**Solution**: As written (A→B). If a red ball is drawn from A (probability $\frac35$), B becomes 5 red and 6 white; if a white ball is drawn (probability $\frac25$), B becomes 6 red and 5 white.

$$P_{\text{two balls same color}}=\frac35\cdot\frac{C_5^2+C_6^2}{C_{11}^2}+\frac25\cdot\frac{C_6^2+C_5^2}{C_{11}^2}=\frac35\cdot\frac{25}{55}+\frac25\cdot\frac{25}{55}=\frac{25}{55}=\frac{5}{11}\approx0.4545.$$

**【Note】** ⚠️ **The stem and the answer key disagree**: as written, the result is $\frac{5}{11}$, while the answer key gives $\frac{129}{275}$. $\frac{129}{275}=\frac25\cdot\frac{C_7^2+C_4^2}{C_{11}^2}+\frac35\cdot\frac{C_6^2+C_5^2}{C_{11}^2}$ is exactly the result of “**transfer from B to A, then draw two balls from A**” (the reverse direction): when A becomes 7 red and 4 white, the same-color count is $C_7^2+C_4^2=27$; when it becomes 6 red and 5 white, it is 25. Learn both versions; in the exam, follow the direction actually stated.

## Problem 31 (Drawing sequentially after transferring two balls)

**Problem**: Bag A has 6 red and 4 white balls; bag B has 4 red and 6 white. Transfer two balls from A to B, then draw two balls from B sequentially without replacement. Find the probability of red then white.

**Solution**: Let $k$ be the number of red balls among the two transferred ($k=0,1,2$); then B becomes $4+k$ red and $6+(2-k)$ white (12 balls),

$$P_{\text{red then white}\,|\,k}=\frac{4+k}{12}\cdot\frac{6+(2-k)}{11}.$$

$$P_{\{k=2\}}=\frac{C_6^2}{C_{10}^2}=\frac13,\quad P_{\{k=1\}}=\frac{C_6^1C_4^1}{C_{10}^2}=\frac{8}{15},\quad P_{\{k=0\}}=\frac{C_4^2}{C_{10}^2}=\frac{2}{15}.$$

Total probability:

$$P_{\text{red then white}}=\frac13\cdot\frac{6}{12}\cdot\frac{6}{11}+\frac{8}{15}\cdot\frac{5}{12}\cdot\frac{7}{11}+\frac{2}{15}\cdot\frac{4}{12}\cdot\frac{8}{11}=\frac{180+280+64}{1980}=\frac{131}{495}.$$

(Exactly: $\frac13\cdot\frac{3}{11}+\frac{8}{15}\cdot\frac{35}{132}+\frac{2}{15}\cdot\frac{32}{132}=\frac{131}{495}\approx0.2646$.)

**【Note】** “$k$ red balls transferred” is itself hypergeometric and forms a complete set; the receiving bag's composition changes with $k$ → law of total probability (the sequential-drawing version of Problem 30).

## Problem 32 (Exchanging a black ball)

**Problem**: Bag A has 9 white and 1 black ball; bag B has 10 white balls. Each round, one ball is drawn at random from each bag and exchanged; three rounds are performed. Find the probability that the black ball ends up in bag A.

**Solution**: Let $p_n=$ “the black ball is in bag A after $n$ exchanges”. Black in A → still in A after the next exchange $\Leftrightarrow$ the ball drawn from A is not black (probability $\frac9{10}$); black in B → enters A next $\Leftrightarrow$ the ball drawn from B is black (probability $\frac1{10}$). Total-probability recursion:

$$p_{n+1}=\frac{9}{10}p_n+\frac{1}{10}(1-p_n)=\frac{1}{10}+\frac45p_n,\qquad p_0=1.$$

$$p_1=\frac9{10},\quad p_2=\frac{9}{10}\cdot\frac9{10}+\frac{1}{10}\cdot\frac1{10}=0.82,\quad p_3=0.82\times0.9+0.18\times0.1=0.756.$$

**【Note】** The black ball has only two states, “in A” or “in B”; recurse on the current state using total probability — the same method as Course Example 1.37 (the coin recursion for $P_{A_n}$).

## Problem 33 (Components leaving the factory)

**Problem**: Good components pass inspection with probability 0.99; defectives are correctly detected with probability 0.95. A lot of 100 components contains 4 defectives. Three components are inspected, and the lot leaves the factory if all three pass. Find the probability of leaving the factory.

**Solution**: Let $A_i=$ “exactly $i$ of the 3 drawn components are defective” (hypergeometric), $B=$ “all three pass inspection”. The probability that $i$ defectives are all misjudged as good is $0.05^i$, and good components pass with $0.99^{3-i}$:

$$P_{B|A_i}=0.99^{3-i}\times0.05^{i},\qquad P_{A_i}=\frac{C_4^iC_{96}^{3-i}}{C_{100}^3}.$$

$$P_{B}=\sum_{i=0}^{3}\frac{C_4^iC_{96}^{3-i}}{C_{100}^3}0.99^{3-i}\times0.05^{i}=0.85737+0.00553+0.00000+0.00000\approx0.8629.$$

**【Note】** Course Example 1.33; “inspection error” is captured by $P_{B|A_i}$, and the batch composition by $P_{A_i}$; after modeling the two layers independently, combine them by total probability.

## Problem 34 (First-grade refrigerators)

**Problem**: Among 10 refrigerators, 7 are first-grade and 3 are second-grade. After one is sold, two of the remaining 9 are chosen at random and both are first-grade. Find the probability that the sold unit was first-grade.

**Solution**: Let $A=$ “the sold unit was first-grade”, $B=$ “two randomly chosen remaining units are both first-grade”.

$$P_{AB}=\frac{7}{10}\cdot\frac{C_6^2}{C_9^2}=\frac7{10}\cdot\frac{15}{36}=\frac{7}{24}.$$

Classify by whether the sold unit was first- or second-grade: $P_{B}=\dfrac{1}{C_{10}^1}\cdot\dfrac{7C_6^2+3C_7^2}{C_9^2}=\dfrac{7\times15+3\times21}{10\times36}=\dfrac{168}{360}=\dfrac{7}{15}$,

$$P_{A|B}=\frac{P_{AB}}{P_{B}}=\frac{7/24}{7/15}=\frac{15}{24}=\frac58.$$

**【Note】** The numerator and denominator of Bayes' formula have clear meanings: the numerator is “a first-grade unit was sold and two first-grade units are then found”; the denominator is “two first-grade units are found” (total probability over the sold unit).

## Problem 35 (Bags A, B, and C)

**Problem**: Bag A has 2 white and 3 black balls; bag B contains only white balls. Draw two balls from A and one from B into an empty bag C, then draw two balls from C. Find the probability that both are white.

**Solution**: The ball from B is certainly white, so bag C = the 2 balls from A + 1 white ball. Classify by the number of white balls drawn from A:
- 2 white (probability $\frac{C_2^2}{C_5^2}=\frac1{10}$): C has 3 white, $P_{\text{both white}|\text{C has 3 white}}=\frac{C_3^2}{C_3^2}=1$;
- 1 white 1 black (probability $\frac{C_2^1C_3^1}{C_5^2}=\frac{6}{10}$): C has 2 white 1 black, $P_{\text{both white}|\text{C has 2 white 1 black}}=\frac{C_2^2}{C_3^2}=\frac13$;
- 2 black (probability $\frac{C_3^2}{C_5^2}=\frac3{10}$): C has 1 white 2 black, $P_{\text{both white}|\text{C has 1 white 2 black}}=0$.

$$P_{\text{both drawn balls white}}=\frac1{10}\times1+\frac6{10}\times\frac13+\frac3{10}\times0=0.3.$$

**【Note】** “Bag B is all white” makes the third source certainly white, immediately reducing the model to two sources; still use “the number of white balls from A” as the complete set.

## Problem 36 (Defectives in two boxes, then another draw)

**Problem**: Boxes A and B have defective rates $1/8$ and $1/4$. Choose a box at random and draw one item, which is defective. Put it back, then draw one more item from the same box. Find the probability that it is good.

**Solution**: Let $A_1,A_2$ denote that the first and second draws are from box A, $B=$ “the first item is defective”, $C=$ “the second item is good”.

$$P_{B}=\frac12\cdot\frac18+\frac12\cdot\frac14=\frac{3}{16}.$$

Bayes to infer the box:
$$P_{A_2}=P_{A_1|B}=\frac{P_{A_1}P_{B|A_1}}{P_{B}}=\frac{\frac12\cdot\frac18}{\frac{3}{16}}=\frac13.$$

The defective is put back, so the composition is unchanged; hence the probability of a good item from box A is $\frac78$, and from box B is $\frac34$:

$$P_{C}=\frac13\times\frac78+\frac23\times\frac34=\frac{7}{24}+\frac{12}{24}=\frac{19}{24}.$$

**【Note】** Course Example 1.36: the first part uses “a defective was drawn” as information to update the probability of “which box” by Bayes; the second part then uses total probability.

## Problem 37 (Coin recursion)

**Problem**: Toss a coin $n$ times. The first toss is heads with probability $c$; from the second toss on, each toss matches the previous one with probability $p$. Find the probability that the $n$-th toss is heads, and discuss $n\to\infty$.

**Solution**: Let $A_n=$ “heads on toss $n$”, $P_{A_1}=c$. The $n$-th toss depends only on the $(n-1)$-th; by total probability:

$$P_{A_n}=P_{A_{n-1}}p+\bigl(1-P_{A_{n-1}}\bigr)(1-p).$$

Rearrange (subtract $\frac12$ from both sides):
$$P_{A_n}-\frac12=(2p-1)\left(P_{A_{n-1}}-\frac12\right)\xlongequal{\text{recursion}}(2p-1)^{n-1}\left(c-\frac12\right),$$

$$\boxed{\,P_{A_n}=\frac12+(2p-1)^{n-1}\left(c-\frac12\right)\,}$$

Discussion: for $p=1$, $P_{A_n}=c$ (the first toss always repeats); for $p=0$ and $c\ne\frac12$, $P_{A_n}$ alternates between $c$ and $1-c$ and has no limit; for $0<p<1$, $|2p-1|<1$, so $\lim\limits_{n\to\infty}P_{A_n}=\frac12$.

**【Note】** Course Example 1.37: “subtract the fixed point $\frac12$, then recurse” is the standard technique for linear recursions.

## Problem 38 (Lead and wing aircraft bombing)

**Problem**: A lead aircraft and two wingmen bomb a target; only the lead has navigation. Passing over an anti-aircraft position, each aircraft is shot down with probability 0.2; if the lead is shot down, the wingmen cannot arrive. Each aircraft that arrives bombs independently and destroys the target with probability 0.3. Find the probability that the target is destroyed.

**Solution**: Let $D=$ “the target is destroyed”. Split into two layers:

First layer (arrival): the lead arrives with probability $0.8$; given that it arrives, each wingman arrives independently with probability $0.8$, so the number of wingmen arriving is $\sim B(2,0.8)$: two with $0.64$, exactly one with $0.32$, none with $0.04$.

Second layer (bombing): each arriving aircraft destroys the target independently; with $k$ aircraft, $P_{D\mid\text{k arrived}}=1-0.7^k$.

$$P_{D}=0.8\left[0.64\times(1-0.7^3)+0.32\times(1-0.7^2)+0.04\times0.3\right]$$
$$=0.8\times\left[0.64\times0.657+0.32\times0.51+0.04\times0.3\right]=0.8\times0.59568\approx0.4765.$$

**【Note】** “The lead is shot down ⇒ nobody can attack” is handled by multiplying by the lead's arrival probability 0.8; whether the wingmen arrive is then classified by a binomial distribution — a nested use of independence (the slides' “system reliability”) and total probability.

# Chapter 2 Random Variables and Their Distributions

> **Chapter method overview**: ① Discrete case: determine the possible values, then compute each probability (classical model/multiplication rule); present the PMF as a table, and $F(x)=\sum_{x_k\le x}p_k$ is a step function. ② Continuous case: determine the constant by normalizing $\int f=1$; $F(x)=\int_{-\infty}^xf(t)dt$; $P_{\{a<X\le b\}}=F(b)-F(a)$. ③ Three major distributions: binomial, Poisson, normal (standardize $Z=\frac{X-\mu}{\sigma}$). ④ Distribution of a function of a random variable: $Y=g(X)$; find $F_Y$ first and then differentiate (or use $f_Y(y)=f_X(h(y))|h'(y)|$).

## Problem 1 (Sum of two dice)

**Problem**: Roll two dice; let $X$ be the sum. Find the PMF.

**Solution**: $X$ takes $2,\dots,12$. The two dice give $36$ equally likely sample points; the number of points with sum $k$ is the number of positive integer solutions of $x+y=k$: $k-1$ for $k\le7$, and $13-k$ for $k\ge7$.

| $X$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $p_k$ | $\frac1{36}$ | $\frac1{18}$ | $\frac1{12}$ | $\frac19$ | $\frac5{36}$ | $\frac16$ | $\frac5{36}$ | $\frac19$ | $\frac1{12}$ | $\frac1{18}$ | $\frac1{36}$ |

**【Note】** A typical “enumerate + count” classical model; the probabilities are symmetric ($2\leftrightarrow12$, etc.), which is useful as a self-check.

## Problem 2 (Maximum number)

**Problem**: Balls numbered 1–5; choose 3 at random. Let $X=$ the maximum number. Find the PMF and the distribution function, and draw the graph.

**Solution**: $X\in\{3,4,5\}$, $|\Omega|=C_5^3=10$. “Maximum is $k$” means $k$ is chosen and the other 2 come from $1..k-1$: $P_{\{X=k\}}=\dfrac{C_{k-1}^2}{C_5^3}$.

| $X$ | 3 | 4 | 5 |
|---|---|---|---|
| $p_k$ | 0.1 | 0.3 | 0.6 |

$$F(x)=\begin{cases}0, & x<3\\ 0.1, & 3\le x<4\\ 0.4, & 4\le x<5\\ 1, & x\ge5\end{cases}$$

(A staircase graph, with jumps of $0.1,0.3,0.6$ at $3,4,5$ respectively.)

**【Note】** “Fix the maximum, choose the rest arbitrarily” is the basic counting technique for order statistics; the distribution function takes the value after the jump at a jump point (right-continuous).

## Problem 3 (Number of new balls)

**Problem**: 5 balls (2 new, 3 old); choose 3 at random. Let $X=$ the number of new balls. Find the PMF, the distribution function, and draw the graph.

**Solution**: Hypergeometric distribution: $P_{\{X=k\}}=\dfrac{C_2^kC_3^{3-k}}{C_5^3}$.

| $X$ | 0 | 1 | 2 |
|---|---|---|---|
| $p_k$ | 0.1 | 0.6 | 0.3 |

$$F(x)=\begin{cases}0, & x<0\\ 0.1, & 0\le x<1\\ 0.7, & 1\le x<2\\ 1, & x\ge2\end{cases}$$

**【Note】** A direct application of the slides' “sampling model (without replacement) → hypergeometric distribution”.

## Problem 4 (Balls with repeated labels)

**Problem**: 6 balls labeled 1, 2, 2, 2, 3, 3. Draw one at random; let $X=$ the label. Find the distribution function and draw the graph.

**Solution**: $P_{\{X=1\}}=\frac16$, $P_{\{X=2\}}=\frac36=\frac12$, $P_{\{X=3\}}=\frac26=\frac13$.

| $X$ | 1 | 2 | 3 |
|---|---|---|---|
| $p_k$ | $\frac16$ | $\frac12$ | $\frac13$ |

$$F(x)=\begin{cases}0, & x<1\\ 1/6, & 1\le x<2\\ 2/3, & 2\le x<3\\ 1, & x\ge3\end{cases}$$

**【Note】** Balls with the same label must have their probabilities merged (count label values, not physical balls).

## Problem 5 (Until a good item is drawn)

**Problem**: 10 good and 3 defective items are drawn one by one until a good one appears; let $X=$ the number of draws. Find the distribution when (1) without replacement; (2) with replacement; (3) each defective drawn is replaced by a good item.

**Solution**: Let $A_i=$ “the $i$-th draw is good”.

(1) Without replacement (at most 4 draws):
$$P_{\{X=1\}}=\frac{10}{13},\quad P_{\{X=2\}}=\frac3{13}\cdot\frac{10}{12}=\frac5{26},\quad P_{\{X=3\}}=\frac3{13}\cdot\frac2{12}\cdot\frac{10}{11}=\frac5{143},\quad P_{\{X=4\}}=\frac3{13}\cdot\frac2{12}\cdot\frac1{11}\cdot1=\frac1{286}.$$

(2) With replacement: the success probability is always $\frac{10}{13}$, a geometric distribution:
$$P_{\{X=n\}}=\left(\frac{3}{13}\right)^{n-1}\frac{10}{13},\quad n=1,2,\dots$$

(3) Each defective drawn is replaced by a good item: the number of defectives decreases and the success probability increases:
$$P_{\{X=1\}}=\frac{10}{13},\ P_{\{X=2\}}=\frac3{13}\cdot\frac{11}{13}=\frac{33}{13^2},\ P_{\{X=3\}}=\frac3{13}\cdot\frac2{13}\cdot\frac{12}{13}=\frac{72}{13^3},\ P_{\{X=4\}}=\frac3{13}\cdot\frac2{13}\cdot\frac1{13}=\frac6{13^3}.$$

**【Note】** The “success probability” differs from draw to draw in the three sampling schemes ((1) denominator decreases; (3) numerator increases while the denominator stays fixed). Write the multiplication rule draw by draw; do not force one formula onto all three.

## Problem 6 (Finding all defectives)

**Problem**: 5 transistors (2 defective, 3 good) are tested one by one without replacement until both defectives are found. Find the PMF of $X=$ the number of tests, and $P_{\{2<X<5\}}$.

**Solution**: $X\in\{2,3,4,5\}$ (the second defective can appear as early as test 2 and as late as test 5). “The second defective is found on test $k$” $=$ exactly one defective among the first $k-1$ tests and a defective on test $k$:

$$P_{\{X=2\}}=\frac25\cdot\frac14=\frac{1}{10},\quad P_{\{X=3\}}=\frac{2\times3\times1}{5\times4\times3}=\frac15,\quad P_{\{X=4\}}=\frac{2\cdot C_3^2}{C_5^3}\cdot\frac12=\frac3{10},\quad P_{\{X=5\}}=1-\frac{1}{10}-\frac15-\frac3{10}=\frac25.$$

(The last term can also be checked directly from “exactly one defective among the first 4” $=P_{\{X=4\}}=\frac{C_2^1C_3^3}{C_5^4}=\frac25$.)

$$P_{\{2<X<5\}}=P_{\{X=3\}}+P_{\{X=4\}}=\frac15+\frac3{10}=\frac12.$$

**【Note】** First determine the possible range of $X$, then compute probabilities; filling the last probability with $1-\sum$ provides a self-check.

## Problem 7 (Recovering a discrete distribution from F)

**Problem**: $F(x)=\begin{cases}0,&x<-1\\ a,&-1\le x<1\\ \frac23-a,&1\le x<2\\ a+b,&x\ge2\end{cases}$, with $P_{\{X=2\}}=\frac12$. Find $a,b$ and the PMF.

**Solution**: Property of a distribution function: $F(+\infty)=1\Rightarrow a+b=1$. Jump: $P_{\{X=2\}}=F(2)-F(2^-)=(a+b)-(\frac23-a)=\frac12\Rightarrow 2a+b=\frac76$. Solving gives $a=\frac16$, $b=\frac56$.

Hence $P_{\{X=-1\}}=a-0=\frac16$, $P_{\{X=1\}}=(\frac23-a)-a=\frac12-\frac16=\frac13$, $P_{\{X=2\}}=\frac12$:

| $X$ | $-1$ | 1 | 2 |
|---|---|---|---|
| $p_k$ | $\frac16$ | $\frac13$ | $\frac12$ |

**【Note】** Two key points for discrete distribution functions: $F(\infty)=1$; and $P_{\{X=x_k\}}=F(x_k)-F(x_k^-)$ (the jump height).

## Problem 8 (Determining constants for a continuous distribution function)

**Problem**: $F(x)=\begin{cases}a+\frac{b}{(1+x)^2},&x>0\\ c,&x\le0\end{cases}$. (1) Find $a,b,c$. (2) Find the probability that the equation $4y^2+4yX+X+2=0$ has no real root.

**Solution**: (1) $F(+\infty)=a=1$; $F(-\infty)=c=0$; continuity at $x=0$ (continuous variable): $a+b=c\Rightarrow b=-1$. Hence $F(x)=1-\frac{1}{(1+x)^2}$ ($x>0$).

(2) The discriminant $\Delta=16X^2-16(X+2)<0\Leftrightarrow X^2-X-2<0\Leftrightarrow-1<X<2$. From $F$, $P_{\{-1<X\le2\}}=F(2)-F(-1)=1-\frac19=\frac89$.

**【Note】** A continuous distribution function is continuous everywhere; this is the basis for determining the constants. “The discriminant condition for roots” turns the probability problem into the probability that $X$ falls in an interval.

## Problem 9 (Sine-type distribution function)

**Problem**: $F(x)=\begin{cases}0,&x<0\\ A\sin x,&0\le x\le\frac\pi2\\ 1,&x>\frac\pi2\end{cases}$. Find (1) $A$; (2) $P_{\{|X|<\frac\pi6\}}$; (3) the density.

**Solution**: (1) Continuity requires $F(\frac\pi2^-)=F(\frac\pi2)=1\Rightarrow A\sin\frac\pi2=A=1$.

(2) $P_{\{|X|<\frac\pi6\}}=P_{\{0\le X<\frac\pi6\}}=F(\frac\pi6)-F(0)=\sin\frac\pi6=\frac12$.

(3) $f(x)=F'(x)=\begin{cases}\cos x,&0\le x\le\frac\pi2\\ 0,&\text{otherwise}\end{cases}$.

**【Note】** The density is the derivative of $F$ (differentiate piecewise; endpoint values do not affect probabilities).

## Problem 10 (Sine-type density)

**Problem**: $f(x)=\begin{cases}A\sin x,&0\le x\le\pi\\0,&\text{otherwise}\end{cases}$. Find (1) $A$; (2) $F(x)$; (3) $P_{\{\frac\pi2\le X\le\frac{3\pi}4\}}$.

**Solution**: (1) $\int_0^\pi A\sin x\,dx=2A=1\Rightarrow A=\frac12$.

(2) $F(x)=\int_0^x\frac12\sin t\,dt=\frac{1-\cos x}{2}$ ($0\le x<\pi$), so
$$F(x)=\begin{cases}0,&x<0\\ \frac{1-\cos x}{2},&0\le x<\pi\\ 1,&x\ge\pi.\end{cases}$$

(3) $P_{\{\frac\pi2\le X\le\frac{3\pi}4\}}=F(\frac{3\pi}4)-F(\frac\pi2)=\frac{1-\cos(3\pi/4)}2-\frac{1-\cos(\pi/2)}2=\frac{1+\sqrt2/2}{2}-\frac12=\frac{\sqrt2}{4}$.

**【Note】** For a continuous variable, $P_{\{a\le X\le b\}}=F(b)-F(a)$; whether endpoints are included does not affect the result.

## Problem 11 (Arcsine distribution)

**Problem**: $f(x)=\begin{cases}\frac{A}{\sqrt{1-x^2}},&|x|<1\\0,&|x|\ge1\end{cases}$. Find (1) $A$; (2) $P_{\{-0.5\le X<0.5\}}$; (3) $F(x)$.

**Solution**: (1) $\int_{-1}^{1}\frac{dx}{\sqrt{1-x^2}}=\pi\Rightarrow A=\frac1\pi$.

(2) $P_{\{-0.5\le X<0.5\}}=\int_{-1/2}^{1/2}\frac{dx}{\pi\sqrt{1-x^2}}=\frac{2}{\pi}\arcsin\frac12=\frac{2}{\pi}\cdot\frac\pi6=\frac13$.

(3) $F(x)=\frac1\pi\arcsin x+\frac12$ ($-1\le x<1$), i.e.
$$F(x)=\begin{cases}0,&x<-1\\ \frac1\pi\arcsin x+\frac12,&-1\le x<1\\ 1,&x\ge1.\end{cases}$$

**【Note】** The antiderivative $\arcsin$ is available directly (no need to integrate from $-1$ and then adjust the constant; use $F(+\infty)=1$, or verify $F(-1)=0$).

## Problem 12 (Binomial distribution)

**Problem**: $X\sim b(2,p)$, $P_{\{X\ge1\}}=\frac59$. Find the probability of at least one success in 4 Bernoulli trials.

**Solution**: $P_{\{X\ge1\}}=1-(1-p)^2=\frac59\Rightarrow(1-p)^2=\frac49\Rightarrow p=\frac13$.

At least one success in 4 trials: $P_{\text{at least one success}}=1-(1-\frac13)^4=1-(\frac23)^4=\frac{65}{81}$.

**【Note】** “At least once” → the complement “all fail” multiplied out is the most common binomial technique (same origin as Chapter 1, Problem 9).

## Problem 13 (Normal quantiles)

**Problem**: $X\sim N(5,4)$. Find $a$ such that (1) $P_{\{X<a\}}=0.903$; (2) $P_{\{|X-5|>a\}}=0.01$.

**Solution**: Standardize $Z=\frac{X-5}{2}\sim N(0,1)$.

(1) $P_{\{Z<\frac{a-5}2\}}=0.903\Rightarrow\frac{a-5}2=1.3\Rightarrow a=7.6$.

(2) $P_{\{|X-5|>a\}}=2\left[1-\Phi(\frac a2)\right]=0.01\Rightarrow\Phi(\frac a2)=0.995\Rightarrow\frac a2=2.58\Rightarrow a=5.16$.

**【Note】** Always standardize before computing normal probabilities; (2) uses the symmetry $P_{\{|Z|>c\}}=2[1-\Phi(c)]$.

## Problem 14 (Maximum probability for a normal variable)

**Problem**: $X\sim N(0,\sigma^2)$. Find $\sigma$ that maximizes $P_{\{a<X<b\}}$ ($0<a<b$).

**Solution**: $P_{\{a<X<b\}}=\Phi(\frac b\sigma)-\Phi(\frac a\sigma)$. Differentiate with respect to $\sigma$:
$$\frac{dP}{d\sigma}=-\frac{b}{\sigma^2}\varphi\!\left(\frac b\sigma\right)+\frac{a}{\sigma^2}\varphi\!\left(\frac a\sigma\right)\stackrel{!}{=}0\ \Rightarrow\ a\,e^{-a^2/2\sigma^2}=b\,e^{-b^2/2\sigma^2},$$
Take logarithms: $\ln\frac ab=\frac{a^2-b^2}{2\sigma^2}$, giving
$$\sigma=\sqrt{\frac{b^2-a^2}{2(\ln b-\ln a)}}\ (\sigma>0).$$

**【Note】** This is a “maximum of a probability containing a parameter” problem: write the probability → differentiate → stationary point. The derivative changes sign around the stationary point (increases then decreases), so it is the maximum.

## Problem 15 (Door height)

**Problem**: Men's heights $X\sim N(170,36)$. (1) How high should a door be so that the probability of bumping one's head is less than 0.01? (2) If the door is 182 cm high, find the probability that at most 2 of 100 men bump their heads.

**Solution**: (1) Require $P_{\{X>h\}}<0.01$, i.e. $P_{\{X\le h\}}\ge0.99$. $\frac{h-170}{6}=z_{0.01}=2.33$, $h=170+6\times2.33\approx184$ (cm).

(2) One man's bump probability is $p=P_{\{X>182\}}=1-\Phi(\frac{182-170}{6})=1-\Phi(2)\approx0.0228$. The number of men bumping their heads is $Y\sim b(100,0.0228)$; with large $n$ and small $p$, use the Poisson approximation ($\lambda=np=2.28$):

$$P_{\{Y\le2\}}\approx e^{-2.28}\left(1+2.28+\frac{2.28^2}{2}\right)\approx0.6005.$$

**【Note】** (1) is “find a quantile from a probability”; (2) is the “Poisson theorem for the binomial distribution” (large $n$, small $p$, $\lambda=np$), a standard application of the slides' sampling and distribution convergence.

## Problem 16 (PMF of a sine function)

**Problem**: $P_{\{X=k\}}=\frac1{2^k}$ ($k=1,2,\dots$). Find the PMF of $Y=\sin\frac{\pi X}2$.

**Solution**: Classify by $k\bmod 4$: $k\equiv1:\sin=\ 1$; $k\equiv2:0$; $k\equiv3:-1$; $k\equiv0:0$. Sum the geometric series (ratio $\frac1{16}$):

$$P_{\{Y=1\}}=\sum_{j=0}^\infty\frac1{2^{4j+1}}=\frac{1/2}{1-1/16}=\frac8{15},\quad P_{\{Y=-1\}}=\frac{1/8}{1-1/16}=\frac2{15},\quad P_{\{Y=0\}}=\sum_{j=1}^\infty\frac1{2^{2j}}=\frac{1/4}{1-1/4}=\frac13.$$

| $Y$ | $-1$ | 0 | 1 |
|---|---|---|---|
| $p_k$ | $\frac2{15}$ | $\frac13$ | $\frac8{15}$ |

**【Note】** For a many-to-one function $Y=g(X)$, group the values of $X$ by the value of $g$ and then sum ($\sum p_k=1$ provides a self-check).

## Problem 17 (Density of a cosine)

**Problem**: $X\sim U(-\frac\pi2,\frac\pi2)$. Find the density of $Y=\cos X$.

**Solution**: $y=\cos x\in(0,1]$, and $y$ has one inverse point in each of $(0,\pi/2)$ and $(-\pi/2,0)$: $x_{1,2}=\mp\arccos y$, $|x_i'|=\frac{1}{\sqrt{1-y^2}}$:

$$f_Y(y)=f_X(-\arccos y)\frac1{\sqrt{1-y^2}}+f_X(\arccos y)\frac1{\sqrt{1-y^2}}=\frac{1}{\pi}\cdot\frac{2}{\sqrt{1-y^2}}=\frac{2}{\pi\sqrt{1-y^2}},\ 0<y<1.$$

**【Note】** For a non-monotone transformation, either apply the formula method separately on each interval or find the distribution function first and differentiate; each branch contributes one density term.

## Problem 18 (Density of $e^{-X}$)

**Problem**: $f_X(x)=2x$ ($0<x<1$). Find the density of $Y=e^{-X}$.

**Solution**: $y=e^{-x}$ is strictly decreasing on $(0,1)$, inverse $x=-\ln y$, $\left|\frac{dx}{dy}\right|=\frac1y$; $y\in(e^{-1},1)$.

$$f_Y(y)=2(-\ln y)\cdot\frac1y=-\frac{2\ln y}{y},\qquad e^{-1}<y<1.$$

**【Note】** Three steps of the formula method: determine the range, find the inverse, multiply by $|h'|$; monotonicity guarantees a one-to-one correspondence.

## Problem 19 (Density of $\ln X$)

**Problem**: $f_X(x)=\frac{2}{\pi(1+x^2)}$ ($x>0$). Find the density of $Y=\ln X$.

**Solution**: $y=\ln x$ is strictly increasing, $x=e^y$, $\frac{dx}{dy}=e^y$, $y\in(-\infty,+\infty)$:

$$f_Y(y)=f_X(e^y)e^y=\frac{2e^y}{\pi(1+e^{2y})},\qquad-\infty<y<+\infty.$$

**【Note】** When the range is the whole line, the transformation no longer needs piecewise treatment; one can numerically verify $\int f_Y=1$.

## Problem 20 (Distribution function of $\min(X,2)$)

**Problem**: $X\sim e(3)$ (density $3e^{-3x}$, $x\ge0$). Find the distribution function of $Y=\min(X,2)$.

**Solution**: $Y\le2$ always holds ($Y$ is always 2 once $x\ge2$). For $y<0$: $F_Y=0$; for $0\le y<2$: $\{Y\le y\}=\{X\le y\}$,

$$F_Y(y)=P_{\{X\le y\}}=1-e^{-3y};\qquad y\ge2:\ F_Y(y)=1.$$

That is,
$$F_Y(y)=\begin{cases}0,&y<0\\ 1-e^{-3y},&0\le y<2\\ 1,&y\ge2.\end{cases}$$

**【Note】** For the truncated variable $Y=\min(X,c)$: the continuous part follows $X$'s distribution, and an atom of probability $P_{\{X\ge c\}}=e^{-3c}$ is placed at $c$ — $F_Y$ jumps at $y=2$ ($Y$ is no longer continuous).

# Chapter 3 Multidimensional Random Variables and Their Distributions

> **Chapter method overview**: ① Joint PMF: $p_{ij}=P_{\{X=i,Y=j\}}$ (a table; rows and columns give the marginals). ② Joint density: determine the constant by normalization $\iint f=1$; marginal $f_X=\int f\,dy$; conditional $f_{X|Y}=\dfrac{f}{f_Y}$. ③ Independence $\Leftrightarrow f(x,y)=f_X(x)f_Y(y)$ (or $p_{ij}=p_{i\cdot}p_{\cdot j}$). ④ $Z=X+Y$: convolution $f_Z(z)=\int f(x,z-x)\,dx$ (limits determined by the support).

## Problem 1 (Two draws with and without replacement)

**Problem**: A box contains 12 balls, 2 of them red. Let $X,Y$ indicate whether the first and second draws are red (1 = yes, 0 = no). Write the joint PMF, marginal PMFs, and joint distribution function for both with-replacement and without-replacement sampling.

**Solution**: (1) With replacement (draws independent, $P_{\text{red}}=\frac16$):

| $X\backslash Y$ | 0 | 1 | $p_{i\cdot}$ |
|---|---|---|---|
| 0 | $\frac{25}{36}$ | $\frac{5}{36}$ | $\frac56$ |
| 1 | $\frac{5}{36}$ | $\frac1{36}$ | $\frac16$ |
| $p_{\cdot j}$ | $\frac56$ | $\frac16$ | 1 |

$$F(x,y)=\begin{cases}0,&x<0\text{ or }y<0\\ \frac{25}{36},&0\le x<1,0\le y<1\\ \frac56,&0\le x<1,y\ge1\ \text{or}\ x\ge1,0\le y<1\\ 1,&x\ge1,y\ge1\end{cases}$$

(2) Without replacement (multiplication rule):

| $X\backslash Y$ | 0 | 1 | $p_{i\cdot}$ |
|---|---|---|---|
| 0 | $\frac{10}{12}\cdot\frac9{11}=\frac{45}{66}$ | $\frac{10}{12}\cdot\frac2{11}=\frac{5}{33}$ | $\frac56$ |
| 1 | $\frac{2}{12}\cdot\frac{10}{11}=\frac{5}{33}$ | $\frac{2}{12}\cdot\frac1{11}=\frac1{66}$ | $\frac16$ |
| $p_{\cdot j}$ | $\frac56$ | $\frac16$ | 1 |

$F(x,y)$ has the same structure as above, replacing $\frac{25}{36}$ by $\frac{45}{66}$; the $\frac56$ entries are unchanged (same marginals, different joint!), so the breakpoints are $\frac{45}{66},\frac56,\frac56,1$.

**【Note】** With replacement, $p_{ij}=p_{i\cdot}p_{\cdot j}$ (independent); without replacement this fails (e.g. $\frac{45}{66}\ne\frac56\cdot\frac56$) — “same marginals, different joint” is the core phenomenon of multidimensional distributions.

## Problem 2 (Drawing numbered balls without replacement)

**Problem**: Four balls are labeled 1, 2, 2, 3. Draw two without replacement; $X,Y$ are the numbers on the first and second draws. Find the joint and marginal PMFs and test independence.

**Solution**: $P_{\{X{=}1\}}=P_{\{X{=}3\}}=\frac14$, $P_{\{X{=}2\}}=\frac12$; the conditional distribution of the second draw is determined by the remaining balls:

| $X\backslash Y$ | 1 | 2 | 3 | $p_{i\cdot}$ |
|---|---|---|---|---|
| 1 | 0 | $\frac16$ | $\frac1{12}$ | $\frac14$ |
| 2 | $\frac16$ | $\frac16$ | $\frac16$ | $\frac12$ |
| 3 | $\frac1{12}$ | $\frac16$ | 0 | $\frac14$ |
| $p_{\cdot j}$ | $\frac14$ | $\frac12$ | $\frac14$ | 1 |

For example, $P_{\{X=1,Y=2\}}=\frac14\times\frac23=\frac16$ (after removing ball 1, $\{2,2,3\}$ remain).

**Not independent**: $P_{\{X=1,Y=1\}}=0\ne P_{\{X=1\}}P_{\{Y=1\}}=\frac1{16}$.

**【Note】** To test independence, one counterexample cell suffices: joint ≠ product of marginals. The zeros on the diagonal reflect “without replacement necessarily has an influence”.

## Problem 3 (Counting on dice)

**Problem**: Roll a die twice. Let $X=$ the number of even outcomes (2, 4, 6) and $Y=$ the number of outcomes equal to 3 or 6. Find the joint and marginal PMFs.

**Solution**: One trial has four categories: counts only toward $X$ (2, 4): $\frac13$; only toward $Y$ (3): $\frac16$; toward both (6): $\frac16$; toward neither (1, 5): $\frac13$. Use the multinomial distribution (the two counts can overlap) and compute cell by cell:

| $X\backslash Y$ | 0 | 1 | 2 | $p_{i\cdot}$ |
|---|---|---|---|---|
| 0 | $\frac19$ | $\frac19$ | $\frac1{36}$ | $\frac14$ |
| 1 | $\frac29$ | $\frac29$ | $\frac1{18}$ | $\frac12$ |
| 2 | $\frac19$ | $\frac19$ | $\frac1{36}$ | $\frac14$ |
| $p_{\cdot j}$ | $\frac49$ | $\frac49$ | $\frac19$ | 1 |

For example, $P_{\{X=1,Y=1\}}=\underbrace{2\cdot\frac13\cdot\frac16}_{\{2,4\}\text{ and }\{3\}}+\underbrace{2\cdot\frac16\cdot\frac13}_{\{6\}\text{ and }\{1,5\}}=\frac29$.

**【Note】** Cell $(1,1)$ has two realization paths (“only X + only Y” or “both + neither”), which must be added — the only pitfall in this problem. The marginal of $X$ is $B(2,\frac12)$ (the probability of an even outcome is $\frac12$).

## Problem 4 (Three-category counting)

**Problem**: First-, second-, and third-grade products account for 30%, 50%, and 20%. Draw 5 with replacement; $X,Y$ are the numbers of first- and second-grade items. Find the joint and marginal PMFs of $(X,Y)$.

**Solution**: Three-category multinomial ($n=5$, $p_1=0.3,p_2=0.5,p_3=0.2$):

$$p_{ij}=\frac{5!}{i!\,j!\,(5-i-j)!}\,0.3^i\,0.5^j\,0.2^{5-i-j},\quad i,j\ge0,\ i+j\le5;$$

$$p_{i\cdot}=C_5^i\,0.3^i\,0.7^{5-i},\qquad p_{\cdot j}=C_5^j\,0.5^j\,0.5^{5-j}.$$

**【Note】** “With replacement” = independent repeated trials = multinomial distribution; each marginal is binomial (the marginals of a multinomial are binomial).

## Problem 5 (Three categories without replacement)

**Problem**: 10 products contain 2 first-grade, 7 second-grade, and 1 defective. Draw 3 without replacement; $X,Y$ are the numbers of first- and second-grade items. Find (1) the PMF; (2) the marginals; (3) independence; (4) $Y|X=0$.

**Solution**: (1) $p_{ij}=\dfrac{C_2^iC_7^jC_1^{3-i-j}}{C_{10}^3}$ (constraint $3-i-j\le1$):

| $X\backslash Y$ | 0 | 1 | 2 | 3 | $p_{i\cdot}$ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | $\frac{21}{120}$ | $\frac{35}{120}$ | $\frac{56}{120}$ |
| 1 | 0 | $\frac{14}{120}$ | $\frac{42}{120}$ | 0 | $\frac{56}{120}$ |
| 2 | $\frac1{120}$ | $\frac7{120}$ | 0 | 0 | $\frac8{120}$ |
| $p_{\cdot j}$ | $\frac1{120}$ | $\frac{21}{120}$ | $\frac{63}{120}$ | $\frac{35}{120}$ | 1 |

(2) See the last row and last column of the table. (3) **Not independent**: $P_{\{X=2,Y=0\}}=\frac1{120}\ne\frac8{120}\cdot\frac1{120}$. (4)

$$P_{\{Y=2|X=0\}}=\frac{21/120}{56/120}=\frac38,\qquad P_{\{Y=3|X=0\}}=\frac58.$$

**【Note】** There is only 1 defective, so the “number of defectives” is $\le1$, which determines which cells are zero; a conditional distribution is the joint divided by the row sum.

## Problem 6 (Polynomial density on a rectangle)

**Problem**: $f(x,y)=x^2+\frac{xy}{3}$ ($0\le x\le1,0\le y\le2$). Find the marginal densities and test independence; find $P_{\{X+Y\ge1\}}$.

**Solution**: (1)
$$f_X(x)=\int_0^2\!\Bigl(x^2+\frac{xy}{3}\Bigr)dy=2x^2+\frac{2x}{3}\ (0<x<1),\qquad f_Y(y)=\int_0^1\!\Bigl(x^2+\frac{xy}{3}\Bigr)dx=\frac13+\frac{y}{6}\ (0<y<2).$$

$f(x,y)\ne f_X(x)f_Y(y)$ (e.g. at $x=\frac12,y=1$), so they are **not independent**.

(2)
$$P_{\{X+Y\ge1\}}=\int_0^1\!\!\int_{1-x}^{2}\Bigl(x^2+\frac{xy}{3}\Bigr)dy\,dx=\int_0^1\Bigl[\frac56x^3+\frac43x^2+\frac12x\Bigr]dx=\frac{65}{72}.$$

**【Note】** The intersection of the event region $x+y\ge1$ with the support gives the lower limit $y=1-x$; integrate inner first, then outer.

## Problem 7 (Linearly decaying density on a disk)

**Problem**: $f(x,y)=C\bigl(R-\sqrt{x^2+y^2}\bigr)$ ($x^2+y^2\le R^2$). (1) Find $C$. (2) For $R=2$, find $P_{\{X^2+Y^2\le1\}}$.

**Solution**: (1) Polar coordinates $x=r\cos\theta$: $1=\int_0^{2\pi}\!\!\int_0^RC(R-r)r\,dr\,d\theta=2\pi C\Bigl[\frac{Rr^2}2-\frac{r^3}3\Bigr]_0^R=\frac{\pi CR^3}{3}\Rightarrow C=\frac{3}{\pi R^3}.$

(2) For $R=2$: $P_{\{X^2+Y^2\le1\}}=\int_0^{2\pi}\!\!\int_0^1\frac{3}{8\pi}(2-r)r\,dr\,d\theta=\frac34\Bigl[r^2-\frac{r^3}3\Bigr]_0^1=\frac34\cdot\frac23=\frac12.$

**【Note】** A disk plus a density containing $\sqrt{x^2+y^2}$ → polar coordinates (area element $r\,dr\,d\theta$); the probability is the integral over the small disk, using the same method as (1).

## Problem 8 (Exponential-type joint density)

**Problem**: $f(x,y)=Ae^{-(2x+y)}$ ($x>0,y>0$). (1) Find $A$. (2) Find $P_{\{X<2,Y<1\}}$. (3) Find the marginal densities.

**Solution**: (1) $1=A\int_0^\infty e^{-2x}dx\int_0^\infty e^{-y}dy=\frac A2\Rightarrow A=2$.

(2) Separation of variables: $P_{\{X<2,\ Y<1\}}=(1-e^{-4})(1-e^{-1})=1-e^{-1}-e^{-4}+e^{-5}$.

(3) $f_X(x)=2e^{-2x}\ (x>0)$, $f_Y(y)=e^{-y}\ (y>0)$; since $f=f_Xf_Y$, $X,Y$ are independent.

**【Note】** $e^{-(2x+y)}=e^{-2x}e^{-y}$ is separable ⇒ the constant, the probability, and the marginals all factorize; this is the fastest way to test independence.

## Problem 9 (Exponential type: distribution function and region probability)

**Problem**: $f(x,y)=ke^{-(x+y)}$ ($x,y>0$). Find (1) $k$; (2) $F(x,y)$; (3) $P_{\{(X,Y)\in G\}}$ for $G=\{0\le y\le2-2x,0\le x\le1\}$.

**Solution**: (1) $k=1$. (2) $F(x,y)=(1-e^{-x})(1-e^{-y})$ ($x,y>0$; zero otherwise).

(3) The line $y=2-2x$ passes through $(0,2)$ and $(1,0)$:
$$P_{\{(X,Y)\in G\}}=\int_0^1\!\!\int_0^{2-2x}e^{-x-y}\,dy\,dx=\int_0^1 e^{-x}\bigl(1-e^{-(2-2x)}\bigr)dx=1-2e^{-1}+e^{-2}=1+e^{-2}-2e^{-1}.$$

**【Note】** In (3), one could compute $F$ first and take a rectangle difference, but for a slanted triangular region a direct double integral is more straightforward.

## Problem 10 (Density on a triangular domain)

**Problem**: $f(x,y)=ky$ ($|x|<y<1$). (1) Find $k$. (2) Find the marginal densities. (3) Test independence.

**Solution**: (1) $\displaystyle\int_0^1\!\!\int_{-y}^{y}ky\,dx\,dy=\int_0^1 2ky^2dy=\frac{2k}3=1\Rightarrow k=\frac32.$

(2) $f_X(x)=\displaystyle\int_{|x|}^{1}\frac32y\,dy=\frac34(1-x^2)\ (|x|<1)$; $f_Y(y)=\displaystyle\int_{-y}^{y}\frac32y\,dx=3y^2\ (0<y<1)$.

(3) **Not independent** (the support is a triangle, not a rectangle; $f\ne f_Xf_Y$).

**【Note】** The shape of the support ($|x|<y$) determines the integration limits; “non-rectangular support ⇒ certainly not independent” is a quick test.

## Problem 11 (2×2 contingency table)

**Problem**: The joint PMF contains parameters $a,b,c$, with 0.5 at $(1,1)$, and $P_{\{Y=1|X=0\}}=\frac12$, $P_{\{X=1|Y=0\}}=\frac13$. Find $a,b,c$.

**Solution**: $P_{\{Y=1|X=0\}}=\dfrac{b}{a+b}=\frac12\Rightarrow a=b$; $P_{\{X=1|Y=0\}}=\dfrac{c}{a+c}=\frac13\Rightarrow a=2c$. Normalization $a+b+c+0.5=1$:

$$2a+\frac a2=\frac12\Rightarrow a=0.2,\quad b=0.2,\quad c=0.1.$$

**【Note】** A conditional probability on a table is “cell / row sum (column sum)”; three equations (two conditions + normalization) solve three unknowns.

## Problem 12 (Conditional uniform distribution)

**Problem**: $X\sim U(0,1)$; given $X=x$, $Y\sim U(0,\frac1x)$. Find (1) the joint density; (2) $f_Y$; (3) $P_{\{X>Y\}}$.

**Solution**: (1) $f_{Y|X}(y|x)=x$ ($0<y<\frac1x$), so $f(x,y)=f_X(x)f_{Y|X}(y|x)=x$, $0<x<1,\ 0<y<\frac1x$.

(2) $f_Y(y)=\int_{\{x:\,x<1/y\}}x\,dx$: for $0<y<1$ the upper limit $1/y>1$, so $f_Y=\int_0^1x\,dx=\frac12$; for $y\ge1$, $f_Y=\int_0^{1/y}x\,dx=\frac{1}{2y^2}$.

(3) $P_{\{X>Y\}}=\displaystyle\int_0^1\!\!\int_0^x x\,dy\,dx=\int_0^1x^2dx=\frac13.$

**【Note】** “The distribution of $Y$ given $X=x$” is the conditional density — the continuous version of the multiplication rule $f=f_X\cdot f_{Y|X}$; in (2), the support boundary $y=\frac1x$ determines the upper integration limit.

## Problem 13 (Exponential conditional distribution)

**Problem**: $f(x,y)=e^{-y}$ ($x>0,\ y>x$). Find the marginals, conditional densities, and $P_{\{X>2|Y<4\}}$.

**Solution**: (1) $f_X(x)=\int_x^\infty e^{-y}dy=e^{-x}\ (x>0)$; $f_Y(y)=\int_0^y e^{-y}dx=ye^{-y}\ (y>0)$ (Gamma(2,1)).

(2) $f_{X|Y}(x|y)=\dfrac{e^{-y}}{ye^{-y}}=\dfrac1y$ ($0<x<y$, uniform!); $f_{Y|X}(y|x)=\dfrac{e^{-y}}{e^{-x}}=e^{-(y-x)}$ ($y>x$).

(3) $P_{\{X>2|Y<4\}}=\dfrac{P_{\{2<X<4,\ X<Y<4\}}}{P_{\{Y<4\}}}$. Numerator $=\displaystyle\int_2^4\!\!\int_x^4e^{-y}dy\,dx=e^{-2}-3e^{-4}$; denominator $=\displaystyle\int_0^4ye^{-y}dy=1-5e^{-4}$:

$$P_{\{X>2|Y<4\}}=\frac{e^{-2}-3e^{-4}}{1-5e^{-4}}=\frac{e^2-3}{e^4-5}\approx0.0885.$$

**【Note】** The conditional distribution Uniform$(0,y)$ is the structural highlight of this problem; (3) directly uses the definition $P_{A|B}=P_{AB}/P_{B}$.

## Problem 14 (Conditional density and convolution combined)

**Problem**: $f(x,y)=3x$ ($0\le x\le1,\ 0\le y\le x$). Find (1) the marginals; (2) the conditional densities; (3) independence; (4) $P_{\{X<\frac14|Y=\frac18\}}$; (5) $P_{\{Y<\frac18|X<\frac14\}}$; (6) the density of $Z=X+Y$.

**Solution**: (1) $f_X(x)=\int_0^x3x\,dy=3x^2\ (0<x<1)$; $f_Y(y)=\int_y^13x\,dx=\frac32(1-y^2)\ (0<y<1)$.

(2) $f_{X|Y}(x|y)=\dfrac{3x}{\frac32(1-y^2)}=\dfrac{2x}{1-y^2}$ ($y\le x\le1$); $f_{Y|X}(y|x)=\dfrac{3x}{3x}=\dfrac1x$ ($0\le y\le x$, uniform).

(3) **Not independent**.

(4) $P_{\{X<\frac14|Y=\frac18\}}=\displaystyle\int_{1/8}^{1/4}\frac{2x}{1-1/64}dx=\frac{\frac1{16}-\frac1{64}}{\frac{63}{64}}=\frac{3}{63}=\frac1{21}.$

(5) $P_{\{Y<\frac18|X<\frac14\}}=\dfrac{P_{\{Y<\frac18,X<\frac14\}}}{P_{\{X<\frac14\}}}$. $P_{\{X<\frac14\}}=\int_0^{1/4}3x^2dx=\frac1{64}$; numerator $=\displaystyle\int_0^{1/8}\!\!\int_0^x3x\,dy\,dx+\int_{1/8}^{1/4}\!\!\int_0^{1/8}3x\,dy\,dx=\frac1{512}+\frac9{1024}=\frac{11}{1024}$, so $P_{\{Y<\frac18|X<\frac14\}}=\dfrac{11/1024}{1/64}=\frac{11}{16}$.

(6) $z-x\in[0,x]\Rightarrow x\in[\frac z2,z]$, and $x\le1$: $f_Z(z)=\displaystyle\int_{z/2}^{\min(z,1)}3x\,dx=\begin{cases}\dfrac98z^2,&0<z<1\\[4pt] \dfrac38(4-z^2),&1\le z<2\\[4pt] 0,&\text{otherwise}\end{cases}$

**【Note】** (6) Convolution limits: solve all constraints $0\le z-x\le x\le1$ simultaneously for the range of $x$; the breakpoints $z=1,2$ come from the vertices of the support. Compare (4) and (5): given a **value** of $Y$, use the conditional density; given an **event** involving $X$, use the definition of conditional probability — reading the question carefully is the key.

## Problem 15 (Sum of geometric distributions)

**Problem**: $X,Y$ are i.i.d. geometric with $P_{\{X=k\}}=q^{k-1}p$. Find (1) the PMF of $Z=X+Y$; (2) $Y|Z=k$.

**Solution**: (1) $P_{\{Z=k\}}=\displaystyle\sum_{i=1}^{k-1}q^{i-1}p\cdot q^{k-i-1}p=(k-1)p^2q^{k-2},\quad k=2,3,\dots$

(2) $P_{\{Y=j|Z=k\}}=\dfrac{P_{\{X=k-j\}}P_{\{Y=j\}}}{P_{\{Z=k\}}}=\dfrac{q^{k-j-1}p\cdot q^{j-1}p}{(k-1)p^2q^{k-2}}=\dfrac1{k-1},\quad j=1,\dots,k-1.$

**【Note】** In the numerator the exponents of $q$ add to exactly $q^{k-2}$, independent of $j$ ⇒ the conditional distribution is uniform. “Negative binomial (Pascal)” and “uniform conditional distribution” are famous properties of the geometric distribution.

## Problem 16 (Normal + uniform convolution)

**Problem**: $X\sim N(\mu,\sigma^2)$ and $Y\sim U(-b,b)$ are independent. Find the density of $Z=X+Y$.

**Solution**: $f_Z(z)=\displaystyle\int_{-b}^{b}\frac1{2b}\cdot\frac1\sigma\varphi\Bigl(\frac{z-y-\mu}\sigma\Bigr)dy=\frac{1}{2b}\Bigl[\Phi\Bigl(\frac{z+b-\mu}\sigma\Bigr)-\Phi\Bigl(\frac{z-b-\mu}\sigma\Bigr)\Bigr].$

**【Note】** When integrating over $y$, substitute $t=\frac{z-y-\mu}{\sigma}$; the exponent integral becomes a difference of normal distribution functions — the typical case where “the convolution of a normal has a closed form”.

## Problem 17 (Distance between two points)

**Problem**: Two points are thrown at random onto $(0,a)$ (independent uniform coordinates). Find the distribution function and density of the distance $X$ between them.

**Solution**: Let the coordinates be $U,V\sim U(0,a)$, $X=|U-V|$. Geometric model (the area of $|u-v|\le x$ in the square $=a^2-(a-x)^2$):

$$F_X(x)=\begin{cases}0,&x<0\\[2pt] 1-\dfrac{(a-x)^2}{a^2},&0\le x<a\\[4pt] 1,&x\ge a\end{cases}\qquad f_X(x)=\frac{2(a-x)}{a^2},\ 0<x<a.$$

**【Note】** Same geometric model as the slides' meeting problem; differentiate the distribution function to get the density.

## Problem 18 (min and max)

**Problem**: $X,Y$ are i.i.d. $U(0,2)$. (1) For $Z=\min(X,Y)$, find $P_{\{0<Z<1\}}$. (2) Find the density of $U=\max(X,Y)$.

**Solution**: (1) $P_{\{Z>1\}}=P_{\{X>1\}}P_{\{Y>1\}}=\frac12\cdot\frac12=\frac14\Rightarrow P_{\{0<Z<1\}}=\frac14-\underbrace{P_{\{Z\le0\}}}_{=0}=\frac14$.

(2) $F_U(u)=P_{\{X\le u\}}P_{\{Y\le u\}}=\frac{u^2}4$ ($0\le u\le2$) $\Rightarrow f_U(u)=\dfrac u2\ (0<u<2)$.

**【Note】** For $\min$ use “both greater” (survival function); for $\max$ use “both smaller” (distribution function) — do not reverse the directions.

## Problem 19 (Difference of uniform and exponential)

**Problem**: $X\sim U[0,1]$ and $Y$ (density $e^{-y},y>0$) are independent. Find the density of $Z=X-Y$.

**Solution**: First find $F_Z(z)=P_{\{X-Y\le z\}}=\displaystyle\int_0^1P_{\{Y\ge x-z\}}dx=\int_0^1 e^{-(x-z)}_+\,dx$ (the probability is 1 when $x\le z$).

For $z<0$: $F_Z=e^{z}(1-e^{-1})\Rightarrow f_Z=e^{z}(1-e^{-1})$;
for $0\le z<1$: $F_Z=z+1-e^{z-1}\Rightarrow f_Z=1-e^{z-1}$;
for $z\ge1$: $F_Z=1\Rightarrow f_Z=0$.

**【Note】** The distribution of a “difference” can also be found by convolution $f_Z(z)=\int f_X(x)f_Y(x-z)dx$; the integration limits agree with both methods; the breakpoints $z=0,1$ come from the support of $X$.

## Problem 20 (Discrete + continuous)

**Problem**: $P_{\{X=i\}}=\frac13$ ($i=-1,0,1$), $Y\sim U(0,1)$, independent. Let $Z=X+Y$. Find (1) $P_{\{Z\le\frac12|X=0\}}$; (2) $f_Z$.

**Solution**: (1) When $X=0$, $Z=Y$: $P_{\{Y\le\frac12\}}=\frac12$.

(2) Total probability (mixed discrete case):
$$f_Z(z)=\sum_{i=-1}^{1}\frac13 f_Y(z-i)=\begin{cases}\dfrac13,&-1<z<2\ (z\ne0,1\text{; the density value at those points is irrelevant})\\[2pt] 0,&\text{otherwise}\end{cases}$$

because for any $z$, at most one of the three shifted intervals $(i,i+1)$ contains $z$, each contributing $\frac13$.

**【Note】** The convolution of a discrete and a continuous variable = weight and shift the density by the discrete values; $Z$ is uniform on an interval of length 3 — the discreteness of $X$ has been “continuous-ized”.

# Chapter 4 Numerical Characteristics of Random Variables

> **Chapter method overview**: ① $E(X)=\sum x_kp_k$ or $\int xf\,dx$; for a “function of $X$” substitute directly: $E[g(X)]=\sum g(x_k)p_k$, and in two dimensions $E[g(X,Y)]=\iint g f\,dxdy$. ② $D(X)=E(X^2)-E^2(X)$. ③ Covariance $cov(X,Y)=E(XY)-EX\cdot EY$, $\rho=\dfrac{cov}{\sqrt{DX\cdot DY}}$. ④ Common results: binomial $E=np,D=np(1-p)$; geometric $E=\frac1p,D=\frac{1-p}{p^2}$; Poisson $E=D=\lambda$; uniform $E=\frac{a+b}2,D=\frac{(b-a)^2}{12}$; exponential $E=\frac1\lambda,D=\frac1{\lambda^2}$; normal $N(\mu,\sigma^2)$. ⑤ $D(aX+bY)=a^2DX+b^2DY+2ab\,cov(X,Y)$; when independent, the covariance term is 0.

## Problem 1 (Expectation and variance of the geometric distribution)

**Problem**: Hit probability $p$; shoot independently until the first hit. Let $X=$ the number of shots. Find $E(X),D(X)$.

**Solution**: $P_{\{X=k\}}=(1-p)^{k-1}p$ (geometric distribution). Differentiate the series term by term:

$$E(X)=\sum_{k=1}^\infty kq^{k-1}p=p\Bigl(\sum q^k\Bigr)'_q\Big|_{q=1-p}=\frac{p}{(1-q)^2}=\frac1p,$$
$$E(X^2)=\sum k^2q^{k-1}p=\frac{p(1+q)}{(1-q)^3}=\frac{2-p}{p^2},\qquad D(X)=\frac{2-p}{p^2}-\frac1{p^2}=\frac{1-p}{p^2}.$$

**【Note】** Differentiating under the sum is the standard technique for geometric/exponential-type series; one can also use the recursion $E(X)=p+(1-p)(1+E(X))$.

## Problem 2 (Expectation of a sine)

**Problem**: $P_{\{X=k\}}=\frac1{2^k}$ ($k\ge1$). Find (1) $E(X)$; (2) $E\bigl(\sin\frac{\pi X}2\bigr)$.

**Solution**: (1) $E(X)=\sum_{k\ge1}\frac{k}{2^k}=\frac{1/2}{(1-1/2)^2}=2$.

(2) $\sin\frac{\pi k}{2}$ takes $1,0,-1,0,\dots$ as $k=1,2,3,4,\dots$:
$$E=\sum_{j\ge0}\frac{1}{2^{4j+1}}-\sum_{j\ge0}\frac{1}{2^{4j+3}}=\frac{1/2}{1-1/16}-\frac{1/8}{1-1/16}=\frac{3/8}{15/16}=\frac25.$$

**【Note】** $E[g(X)]$ does not require the distribution of $g(X)$; weight directly over the PMF of $X$ — that is the meaning of the “expectation of a function” formula.

## Problem 3 (Difference of two numbers)

**Problem**: Choose two distinct numbers from $0,1,\dots,n$. Find the expectation of the absolute difference.

**Solution**: There are $C_{n+1}^2$ equally likely pairs. $\sum_{i<j}(j-i)=\sum_{d=1}^{n}d(n+1-d)$ (there are $n+1-d$ pairs with difference $d$)

$$=\,(n+1)\frac{n(n+1)}{2}-\frac{n(n+1)(2n+1)}{6}=\frac{n(n+1)(n+2)}{6},$$

$$E(X)=\frac{n(n+1)(n+2)/6}{n(n+1)/2}=\frac{n+2}{3}.$$

**【Note】** Counting by “difference $d$” (changing the order of summation) is much faster than enumerating pairs.

## Problem 4 (Sum of balls drawn with replacement)

**Problem**: 9 balls are labeled $1,\dots,9$. Draw 4 with replacement; $X=$ the sum of the numbers. Find $E(X)$.

**Solution**: Let $X_i=$ the number on the $i$-th ball, $E(X_i)=\frac{1+9}{2}=5$. $X=\sum X_i$:

$$E(X)=4\times5=20.$$

**【Note】** Linearity of expectation does not require independence — “the expectation of a sum = the sum of expectations” is always the first step.

## Problem 5 (Power-type PMF)

**Problem**: $P_{\{X=k\}}=\dfrac{a^k}{(1+a)^{k+1}}$ ($a>0$, $k=0,1,\dots$). Find $E(X),D(X)$.

**Solution**: Let $q=\frac{a}{1+a}$; then $P_{\{X=k\}}=(1-q)q^k$ — a geometric distribution with parameter $p=\frac{1}{1+a}$ (values start at 0). Hence

$$E(X)=\frac{q}{p}=a,\qquad D(X)=\frac{q}{p^2}=a(1+a)=a^2+a.$$

**【Note】** Recognizing the distribution and applying known results is faster than summing the series; the geometric $D=\frac{1-p}{p^2}$ was derived in Problem 1.

## Problem 6 (Upper bound on the variance of a 0–1 distribution)

**Problem**: Prove that the variance of the number of occurrences of an event in one trial does not exceed $\frac14$.

**Proof**: The count is $X\sim b(1,p)$, so $D(X)=p(1-p)\le\left(\frac{p+1-p}{2}\right)^2=\frac14$ (mean inequality; equality at $p=\frac12$). ∎

**【Note】** A direct application of $ab\le\left(\frac{a+b}2\right)^2$ from the slides' “Properties of probability”.

## Problem 7 (Determining parameters for a sine density)

**Problem**: $f(x)=a\sin x+b$ ($0\le x\le\frac\pi2$, zero elsewhere), $E(X)=\frac{\pi+4}{8}$. Find $a,b$.

**Solution**: Normalization: $\int_0^{\pi/2}(a\sin x+b)dx=a+\frac{b\pi}2=1$.
Expectation: $\int_0^{\pi/2}x(a\sin x+b)dx=a\underbrace{\left[-x\cos x+\sin x\right]_0^{\pi/2}}_{=1}+b\cdot\frac{(\pi/2)^2}{2}=a+\frac{b\pi^2}{8}=\frac{\pi+4}8$.

Eliminate $a$: $1+\frac{b}8(\pi^2-4\pi)=\frac{\pi+4}8\Rightarrow b\cdot\frac{\pi(\pi-4)}8=\frac{\pi-4}8\Rightarrow b=\frac1\pi$, $a=1-\frac12=\frac12$.

**【Note】** “Normalization + expectation” gives exactly two equations for two unknowns; $\int x\sin x\,dx$ uses integration by parts.

## Problem 8 (Determining parameters for a piecewise density)

**Problem**: $f(x)=\begin{cases}ax,&0<x<2\\ cx+b,&2\le x<4\\0,&\text{otherwise}\end{cases}$, with $E(X)=2$ and $P_{\{1<X<3\}}=\frac34$. Find $a,b,c$.

**Solution**: Three conditions give three equations:

$$\text{Normalization:}\ \int_0^2ax\,dx+\int_2^4(cx+b)dx=2a+6c+2b=1;$$
$$E(X)=\int_0^2ax^2dx+\int_2^4(cx^2+bx)dx=\frac{8a}3+\frac{56c}3+6b=2;$$
$$P_{\{1<X<3\}}=\int_1^2ax\,dx+\int_2^3(cx+b)dx=\frac{3a}2+\frac{5c}2+b=\frac34.$$

From the first equation $a=\frac12-3c-b$; substituting into the other two gives $16c+5b=1$ and $b=-4c$, so $c=-\frac14$, $b=1$, $a=\frac14$.

**【Note】** The density only needs to be nonnegative and piecewise continuous. A common slip: $\int_2^4x(cx+b)dx$ has an $x^2$ term $\frac{4^3-2^3}3=\frac{56}3$, not $18$ (self-check: the answer makes the density equal to 0.5 on both sides of $x=2$).

## Problem 9 (Expectations of max and min)

**Problem**: $X,Y$ are i.i.d. with $P_{\{X=0\}}=P_{\{X=1\}}=\frac12$. Find $E(\max),E(\min)$.

**Solution**: $P_{\{\max=1\}}=1-P_{\{X=0,Y=0\}}=\frac34$, $P_{\{\min=1\}}=P_{\{X=1,Y=1\}}=\frac14$:

$$E(\max)=\frac34,\qquad E(\min)=\frac14.$$

**【Note】** For two-valued variables, first find the probability of “takes 1”; symmetry self-check: $E(\max)+E(\min)=E(X)+E(Y)=1$ ✓.

## Problem 10 (Variance of $\sqrt{X}$)

**Problem**: $X\sim e(\lambda)$. Find $D(\sqrt X)$.

**Solution**: $E(\sqrt X)=\int_0^\infty x^{1/2}\lambda e^{-\lambda x}dx=\frac{\Gamma(3/2)}{\sqrt\lambda}=\frac{\sqrt\pi}{2\sqrt\lambda}$; $E(X)=\frac1\lambda$.

$$D(\sqrt X)=E(X)-\bigl[E(\sqrt X)\bigr]^2=\frac1\lambda-\frac{\pi}{4\lambda}=\frac{4-\pi}{4\lambda}.$$

**【Note】** $\int_0^\infty x^{s-1}e^{-\lambda x}dx=\frac{\Gamma(s)}{\lambda^s}$, $\Gamma(\frac32)=\frac{\sqrt\pi}2$; “$E(\sqrt X)^2\ne E(X)$” is exactly why this must be computed.

## Problem 11 (Linear distribution function)

**Problem**: $F(x)=\begin{cases}0,&x<0\\ kx+b,&0\le x\le\pi\\1,&x>\pi\end{cases}$. Find (1) $k,b$; (2) $E(X),D(X)$; (3) $E(Y)$ for $Y=\sin X$.

**Solution**: (1) Continuous variable: $F(0)=0,F(\pi)=1\Rightarrow b=0,\ k=\frac1\pi$. Thus $X\sim U(0,\pi)$.

(2) $E(X)=\frac\pi2$, $D(X)=\frac{\pi^2}{12}$ (uniform formulas).

(3) $E(Y)=\int_0^\pi\sin x\cdot\frac1\pi dx=\frac2\pi$.

**【Note】** First recognize the distribution from $F$, then apply formulas; $E[g(X)]$ weights directly with the density.

## Problem 12 (Covariance under conditional selection)

**Problem**: $X$ is equally likely to be $1,2,3,4$; $Y$ is chosen uniformly from $\{X,\dots,4\}$. Find (1) the joint PMF; (2) the marginals; (3) $cov(X,Y)$.

**Solution**: (1) $P_{\{X=i,Y=j\}}=\dfrac14\cdot\dfrac1{5-i}=\dfrac{1}{4(5-i)}$ ($i\le j$; zero otherwise).

(2) $p_X=\frac14$ ($i=1..4$); $p_Y=\Bigl(\frac1{16},\frac7{48},\frac{13}{48},\frac{25}{48}\Bigr)$ (e.g. $p_Y(2)=\frac1{16}+\frac1{12}$).

(3) $E(X)=\frac52$, $E(Y)=\frac{13}4$, $E(XY)=\sum_i\frac i4\cdot\frac{1}{5-i}\sum_{j=i}^4j=\frac{35}{4}$:

$$cov(X,Y)=\frac{35}{4}-\frac52\cdot\frac{13}{4}=\frac{5}{8}.$$

**【Note】** The conditional distribution $Y|X=i$ is uniform on $\{i,\dots,4\}$ — write the joint first, then everything follows; (3) can use the stratified formula $E(XY)=\sum_i i\,E(Y|X=i)P_{\{X=i\}}$.

## Problem 13 (Full set for a symmetric density)

**Problem**: $f(x,y)=\frac18(x+y)$ ($0<x<2,0<y<2$). Find $EX,DX,EY,DY,\rho_{XY}$.

**Solution**: $f_X(x)=\displaystyle\int_0^2\frac{x+y}8dy=\frac{x+1}4$ ($0<x<2$).

$$EX=\int_0^2\frac{x(x+1)}4dx=\frac76,\qquad E(X^2)=\int_0^2\frac{x^2(x+1)}4dx=\frac53,\qquad DX=\frac53-\frac{49}{36}=\frac{11}{36}.$$

By symmetry in $x,y$: $EY=\frac76,\ DY=\frac{11}{36}$. $E(XY)=\displaystyle\iint\frac{xy(x+y)}8dxdy=\frac2{8}\Bigl(\int_0^2x^2dx\Bigr)\Bigl(\int_0^2y\,dy\Bigr)=\frac43$:

$$cov=\frac43-\frac{49}{36}=-\frac1{36},\qquad \rho_{XY}=\frac{-1/36}{11/36}=-\frac1{11}.$$

**【Note】** Use symmetry to compute only one variable; $E(XY)$ splits into two terms, one of which carries a symmetry factor of 2.

## Problem 14 ($X$ and $|X-1|$ are uncorrelated)

**Problem**: $X\sim U[0,2]$, $Y=|X-1|$. Find $\rho$.

**Solution**: $EX=1$; $E(Y)=\frac12\int_0^2|x-1|dx=\frac12$; $E(XY)=\frac12\Bigl[\int_0^1x(1-x)dx+\int_1^2x(x-1)dx\Bigr]=\frac12\Bigl(\frac16+\frac56\Bigr)=\frac12$.

$cov=0\Rightarrow\rho=0$.

**【Note】** Integrate the absolute-value function piecewise; “uncorrelated” means zero covariance and is different from independence (here they are clearly not independent).

## Problem 15 (Expectation of a Rayleigh variable)

**Problem**: $X,Y$ are i.i.d. $N(0,\sigma^2)$, $Z=\sqrt{X^2+Y^2}$. Find $E(Z)$.

**Solution**: Polar coordinates:

$$E(Z)=\iint\sqrt{x^2+y^2}\cdot\frac{1}{2\pi\sigma^2}e^{-\frac{x^2+y^2}{2\sigma^2}}dxdy=\frac{1}{\sigma^2}\int_0^\infty r^2e^{-r^2/2\sigma^2}dr=\frac{\sqrt{2\pi}}{2}\sigma.$$

(The last step uses $\int_0^\infty r^2e^{-r^2/2\sigma^2}dr=\frac{\sqrt\pi}{2\sqrt2}\sigma^3$, a $\Gamma$ integral.)

**【Note】** Use polar coordinates for radial functions of a bivariate normal; $Z$ has a Rayleigh distribution.

## Problem 16 (Constructing uncorrelated standardized variables)

**Problem**: $X,Y$ are standardized with $\rho_{XY}=\frac12$. Let $Z_1=aX$, $Z_2=bX+cY$. Determine $a,b,c$ so that $D(Z_1)=D(Z_2)=1$ and $Z_1,Z_2$ are uncorrelated.

**Solution**: $a^2=1\Rightarrow a=\pm1$.
$cov(Z_1,Z_2)=ab+\frac{ac}2=a\bigl(b+\frac c2\bigr)=0\Rightarrow b=-\frac c2$.
$D(Z_2)=b^2+c^2+bc=\frac{c^2}4+c^2-\frac{c^2}2=\frac{3c^2}4=1\Rightarrow c=\pm\frac2{\sqrt3},\ b=\mp\frac1{\sqrt3}$.

**【Note】** Reduce everything to covariance algebra: $\rho=\frac12\Rightarrow cov(X,Y)=\frac12$ (already standardized); “uncorrelated” gives a linear equation, and the variance gives a quadratic equation.

## Problem 17 (Correlation coefficient of linear combinations)

**Problem**: Independent, $EX=2,DX=1,EY=1,DY=4$. Let $U=X-2Y$, $V=2X-Y$. Find $\rho_{UV}$.

**Solution**: $cov(U,V)=2DX-4cov(Y,X)-cov(X,Y)+2DY=2+8=10$ (independence $\Rightarrow cov(X,Y)=0$);
$D(U)=1+4\times4=17$, $D(V)=4\times1+4=8$:

$$\rho_{UV}=\frac{10}{\sqrt{17\times8}}=\frac{5}{\sqrt{34}}.$$

**【Note】** Expand bilinearly and multiply coefficients term by term; do not forget that cross terms in $cov$ multiply their coefficients.

## Problem 18 (Expectation of $F(X)$)

**Problem**: $F(x)=\begin{cases}0,&x\le0\\ x/4,&0<x<4\\1,&x\ge4\end{cases}$. Find $E(X),E(F(X))$.

**Solution**: $X\sim U(0,4)$, $E(X)=2$. For a continuous $X$, $F(X)\sim U(0,1)$ (probability integral transform), so $E(F(X))=\frac12$.

(Check: $E(F(X))=\int_0^4\frac x4\cdot\frac14dx=\frac12$.)

**【Note】** “The distribution function applied to its own variable” has expectation $\frac12$ for a continuous variable, a direct consequence of the probability integral transform.

## Problem 19 (Minimum mean-square coefficient)

**Problem**: $W=(aX+3Y)^2$, $EX=EY=0$, $DX=4$, $DY=16$, $\rho_{XY}=-0.5$. Find $a$ that minimizes $E(W)$ and the minimum.

**Solution**: $E(W)=E(aX+3Y)^2=D(aX+3Y)=4a^2+144+6a\,cov(X,Y)$, and $cov(X,Y)=\rho\sqrt{DX\,DY}=-0.5\times8=-4$:

$$E(W)=4a^2-24a+144=4(a-3)^2+108.$$

The minimum occurs at $a=3$, $E(W)_{\min}=108$.

**【Note】** $E(Z^2)=D(Z)+E^2(Z)$; when the mean is 0, the expectation of the square equals the variance; complete the square for the minimum.

## Problem 20 (The fixed point that makes them uncorrelated)

**Problem**: $a$ is a fixed number in $(0,1)$, $X\sim U(0,1)$, $Y=|X-a|$. For which $a$ are $X,Y$ uncorrelated?

**Solution**: $E(X)=\frac12$; $E(Y)=\frac{a^2+(1-a)^2}2$; $E(XY)=\displaystyle\int_0^ax(a-x)dx+\int_a^1x(x-a)dx=\frac{a^3}3+\frac13-\frac a2$.

$$cov=\frac{a^3}3+\frac13-\frac a2-\frac{2a^2-2a+1}4=0\ \Longleftrightarrow\ 4a^3-6a^2+1=(2a-1)(2a^2-2a-1)=0.$$

The only root in $(0,1)$ is $a=\dfrac12$.

**【Note】** Integrate the piecewise absolute value; for the cubic, first try the special root $a=\frac12$ (the symmetric position), then factor to eliminate the other roots.

# Chapter 5 Laws of Large Numbers and the Central Limit Theorem

> **Chapter method overview**: ① Chebyshev's inequality $P_{\{|X-EX|\ge\varepsilon\}}\le\dfrac{DX}{\varepsilon^2}$: knowing only the expectation and variance gives a lower bound on a probability — for “at least how large”, use $1-\dfrac{DX}{\varepsilon^2}$. ② Khinchin's law of large numbers: for i.i.d. variables with an existing expectation, $\bar X\to E X$ (in probability). ③ De Moivre–Laplace / Lévy–Lindeberg central limit theorem: $\dfrac{\sum X_i-n\mu}{\sqrt{n}\sigma}\approx N(0,1)$; for $X\sim b(n,p)$, $P_{\{a\le X\le b\}}\approx\Phi\bigl(\frac{b-np}{\sqrt{npq}}\bigr)-\Phi\bigl(\frac{a-np}{\sqrt{npq}}\bigr)$.

## Problem 1 (A Chebyshev proof)

**Problem**: $X_i$ are i.i.d. with $f(x)=xe^{-x}$ ($x\ge0$). Prove $P_{\Bigl\{0<\sum\limits_{i=1}^nX_i<4n\Bigr\}}\ge\dfrac{2n-1}{2n}$.

**Proof**: $E(X)=\int_0^\infty x^2e^{-x}dx=2$, $E(X^2)=\int_0^\infty x^3e^{-x}dx=6$, $D(X)=2$. Let $Y=\sum X_i$: $E(Y)=2n$, $D(Y)=2n$ (independent variances add).

$$P_{\{0<Y<4n\}}=P_{\{|Y-2n|<2n\}}\ge1-\frac{D(Y)}{(2n)^2}=1-\frac{2n}{4n^2}=\frac{2n-1}{2n}.\ \blacksquare$$

**【Note】** Three-step routine: compute $E,D$ → write the event as $|Y-EY|<\varepsilon$ → apply Chebyshev.

## Problem 2 (A Chebyshev estimate)

**Problem**: $f(x)=12x(1-x)^2$ ($0<x<1$). Find a lower bound for $P_{\{|X-EX|<\frac13\}}$.

**Solution**: $E(X)=\int_0^112x^2(1-x)^2dx=\frac25$, $E(X^2)=\frac15$, $D(X)=\frac15-\frac4{25}=\frac1{25}$.

$$P_{\{|X-EX|<\frac13\}}\ge1-\frac{D(X)}{(1/3)^2}=1-\frac{9}{25}=\frac{16}{25}.$$

**【Note】** The words “at least” signal a Chebyshev lower bound; the denominator is $\varepsilon^2$, not $\varepsilon$.

## Problem 3 (Sample size)

**Problem**: $\bar X=\frac1n\sum X_i$, $EX_i=m,DX_i=\sigma^2$. To make $P_{\{|\bar X-m|<0.1\sigma\}}\ge95\%$, estimate the minimum $n$.

**Solution**: $E(\bar X)=m$, $D(\bar X)=\frac{\sigma^2}n$. $1-\dfrac{\sigma^2/n}{0.01\sigma^2}\ge0.95\Rightarrow1-\dfrac{100}{n}\ge0.95\Rightarrow n\ge\mathbf{2000}$.

**【Note】** Solve Chebyshev backward for $n$; improving the precision by a factor of 10 at the same confidence → $n$ grows quadratically.

## Problem 4 (Tossing a coin 1000 times)

**Problem**: Toss a fair coin 1000 times. Estimate a lower bound for the probability that the number of heads is between 400 and 600.

**Solution**: $X\sim b(1000,\tfrac12)$: $E=500$, $D=250$. $P_{\{400<X<600\}}=P_{\{|X-500|<100\}}\ge1-\dfrac{250}{100^2}=0.975$.

**【Note】** If only “at least” is asked → Chebyshev; if an approximate value is asked, use the normal approximation (here $0.975$ is a lower bound; the true value is $\approx0.9986$).

## Problem 5 (Sum of dice)

**Problem**: Roll a die 4 times; let $X$ be the total. Estimate $P_{\{10<X<18\}}$.

**Solution**: For one roll $E=\frac72$, $D=\frac{35}{12}$; $E(X)=14$, $D(X)=\frac{35}{3}$. $P_{\{10<X<18\}}=P_{\{|X-14|<4\}}\ge1-\dfrac{35/3}{16}=\dfrac{13}{48}$.

**【Note】** The endpoints 10 and 18 are symmetric about $E=14$, so apply directly.

## Problem 6 (Convergence in probability of a weighted average)

**Problem**: $Y_n=\dfrac{2}{n(n+1)}\sum_{i=1}^niX_i$, $EX_i=\mu,DX_i=\sigma^2$. Prove $Y_n\xrightarrow{\ P\ }\mu$.

**Proof**: $E(Y_n)=\dfrac{2\mu}{n(n+1)}\cdot\dfrac{n(n+1)}2=\mu$;
$$D(Y_n)=\frac{4\sigma^2}{n^2(n+1)^2}\sum_{i=1}^ni^2=\frac{4\sigma^2}{n^2(n+1)^2}\cdot\frac{n(n+1)(2n+1)}6=\frac{2\sigma^2(2n+1)}{3n(n+1)}\xrightarrow[n\to\infty]{}0.$$

By Chebyshev's inequality, for any $\varepsilon>0$: $P_{\{|Y_n-\mu|\ge\varepsilon\}}\le\dfrac{D(Y_n)}{\varepsilon^2}\to0$. ∎

**【Note】** The routine for proving convergence in probability: compute the expectation (the limit should be $\mu$) + compute the variance (tends to 0) → finish with Chebyshev.

## Problem 7 (100 artillery shots)

**Problem**: The number of shells hitting per shot, $X_k$, is i.i.d. with $E=4$, $D=2.25$. Find the approximate probability that between 380 and 420 shells hit the target in 100 shots.

**Solution**: $\sum X_k\approx N(400,\ 100\times2.25=225)$, $\sigma=15$:

$$P_{\{380\le\textstyle\sum\le420\}}\approx\Phi\Bigl(\frac{20}{15}\Bigr)-\Phi\Bigl(-\frac{20}{15}\Bigr)=2\Phi(1.33)-1\approx0.8164.$$

**【Note】** The standard Lévy–Lindeberg CLT format: center, divide by $\sqrt n\,\sigma$, and use the table.

## Problem 8 (Sum of Poissons)

**Problem**: $X_i$ are i.i.d. $P(0.1)$, $n=1000$. Find $P_{\{110<\sum X_k<130\}}$.

**Solution**: $E=100$, $D=100$, $\sigma=10$:

$$P_{\{110<\sum X_k<130\}}\approx\Phi\Bigl(\frac{30}{10}\Bigr)-\Phi\Bigl(\frac{10}{10}\Bigr)=\Phi(3)-\Phi(1)=0.9987-0.8413\approx0.1574.$$

**【Note】** For a Poisson distribution $E=D=\lambda$; a sum of independent Poissons still follows the CLT; note that the interval is open, but this makes no difference in a continuous approximation.

## Problem 9 (Solving backward for N)

**Problem**: The number of hits per shot has $E=2,D=2.25$. The probability that the total number of hits in 100 shots exceeds $N$ is at least 0.8. Find the maximum $N$.

**Solution**: $\sum\approx N(200,225)$, $\sigma=15$. Require $P_{\{\sum>N\}}\ge0.8$, i.e. $P_{\{\sum\le N\}}\le0.2$:

$$\frac{N-200}{15}\le z_{0.2}=-0.84\ \Rightarrow\ N\le200-15\times0.84=187.4.$$

Take $N=\mathbf{187}$.

**【Note】** “Probability at least” → solve backward for the quantile; $z_{0.2}=-z_{0.8}=-0.84$ (symmetry).

## Problem 10 (Theater seating)

**Problem**: Two theaters compete for 1000 spectators, each choosing independently and equally likely. How many seats should a theater provide so that the probability of turning spectators away due to a full house is less than 1%?

**Solution**: The number going to that theater is $X\sim b(1000,0.5)$: $E=500$, $\sigma=\sqrt{250}\approx15.81$. Let the number of seats be $N$; require $P_{\{X>N\}}<0.01$:

$$\frac{N-500}{15.81}\ge z_{0.99}=2.33\ \Rightarrow\ N\ge500+2.33\times15.81\approx536.8.$$

Take $N=\mathbf{537}$.

**【Note】** “Short of seats” $=$ arrivals exceed the number of seats; this is an application model for the law of large numbers explaining “frequency settles at probability”.

## Problem 11 (Number of terminals in use)

**Problem**: 120 terminals, each in use independently 5% of the time. Find the probability that between 10 and 20 terminals are in use at the same time.

**Solution**: $X\sim b(120,0.05)$: $E=6$, $D=5.7$, $\sigma\approx2.39$:

$$P_{\{10\le X\le20\}}\approx\Phi\Bigl(\frac{20-6}{2.39}\Bigr)-\Phi\Bigl(\frac{10-6}{2.39}\Bigr)\approx\Phi(5.86)-\Phi(1.67)\approx1-0.9525\approx0.047.$$

(The answer key gives $0.0475$, a table difference.)

**【Note】** De Moivre–Laplace theorem: for $b(n,p)$ with large $n$, use the normal approximation.

## Problem 12 (Machine failures)

**Problem**: 400 identical machines, each failing with probability 0.02, independently. Use the central limit theorem to compute the probability that more than 2 machines fail.

**Solution**: The number of failures $X\sim b(400,0.02)$: $E=8$, $D=7.84$, $\sigma=2.8$:

$$P_{\{X>2\}}=1-P_{\{X\le2\}}\approx1-\Phi\Bigl(\frac{2-8}{2.8}\Bigr)=1-\Phi(-2.14)\approx0.9838.$$

**【Note】** The complement of “more than 2” is “at most 2”; then standardize. $\Phi(-2.14)=1-\Phi(2.14)$.

## Problem 13 (Range of the number of defectives)

**Problem**: The defective rate is $\frac16$. Draw 300 items at random. Find the probability that the number of defectives is between 40 and 60.

**Solution**: $X\sim b(300,\tfrac16)$: $E=50$, $D=\frac{125}3$, $\sigma\approx6.46$:

$$P_{\{40\le X\le60\}}\approx2\Phi\Bigl(\frac{10}{6.46}\Bigr)-1\approx2\Phi(1.55)-1\approx0.8788.$$

**【Note】** The interval is symmetric about $E=50$ → $2\Phi-1$.

## Problem 14 (Proportion of good seeds)

**Problem**: Good seeds account for $\frac16$. Choose 6000 seeds at random. Find the probability that the proportion of good seeds differs from $\frac16$ by less than 1%.

**Solution**: $X\sim b(6000,\tfrac16)$: $E=1000$, $\sigma=\sqrt{6000\cdot\frac16\cdot\frac56}\approx28.87$. $|X-1000|<60$:

$$P_{\{|X-1000|<60\}}\approx2\Phi\Bigl(\frac{60}{28.87}\Bigr)-1=2\Phi(2.08)-1\approx0.9624.$$

**【Note】** A “1% proportional deviation” multiplied by $n$ becomes a deviation of 60 items; this quantifies how fast a frequency converges to a probability.

## Problem 15 (Interval of shell hits)

**Problem**: The number of shells hitting the target per shot has expectation 2 and standard deviation 1.5. Find the probability that between 18 and 220 shells hit the target in 100 shots.

**Solution**: $\sum\approx N(200,100\times1.5^2=225)$, $\sigma=15$:

$$P_{\{18\le\textstyle\sum\le220\}}\approx\Phi\Bigl(\frac{220-200}{15}\Bigr)-\Phi\Bigl(\frac{18-200}{15}\Bigr)=\Phi(1.33)-\Phi(-12.1)\approx0.9082.$$

**【Note】** The lower endpoint 18 is more than 12 standard deviations from the mean, so $\Phi(-12.1)\approx0$; the actual probability is determined by the upper bound 220.

## Problem 16 (Probability that a system works)

**Problem**: 100 independent components, each with failure probability 0.10; the system works if at least 85 components work. Use the central limit theorem to find the probability that the system works.

**Solution**: The number working is $X\sim b(100,0.9)$: $E=90$, $\sigma=\sqrt9=3$:

$$P_{\{X\ge85\}}=1-P_{\{X<85\}}\approx1-\Phi\Bigl(\frac{85-90}3\Bigr)=\Phi(1.67)\approx0.9525.$$

(The answer key gives $0.9490$, a difference in table versions; the method is the same, and the approximate value is about $0.95$.)

**【Note】** One can also compute $P_{\{Y\le15\}}$ for the number of failures $Y\sim b(100,0.1)$; the result is the same. Large-$n$ binomial → normal.

## Problem 17 (Insurance losing money)

**Problem**: 10,000 people are insured; each pays 40 yuan per year, the death benefit is 2000 yuan, and the death rate is 0.017. Find the probability that the insurance company loses money.

**Solution**: The number of deaths $X\sim b(10^4,0.017)$: $E=170$, $\sigma=\sqrt{10^4\times0.017\times0.983}\approx12.93$. Revenue is 400,000 yuan; losing money $\Leftrightarrow2000X>400000\Leftrightarrow X>200$:

$$P_{\{X>200\}}\approx1-\Phi\Bigl(\frac{200-170}{12.93}\Bigr)=1-\Phi(2.32)\approx0.0101.$$

**【Note】** First translate “losing money” into the death-count threshold $400000/2000=200$, then apply De Moivre–Laplace.

## Problem 18 (Packing screws)

**Problem**: The defective rate is 0.01. How many items should a box contain so that the probability of having at least 100 good items is at least 95%?

**Solution**: Pack $n$ items; the number good is $X\sim b(n,0.99)$: $E=0.99n$, $\sigma=\sqrt{0.0099n}$. Require $P_{\{X\ge100\}}\ge0.95$:

$$\frac{0.99n-100}{\sqrt{0.0099n}}\ge1.645.$$

Let $t=\sqrt n$: $0.99t^2-1.645\times0.0995\,t-100\ge0$, giving $t\ge10.13$, $n\ge102.7$, so take $n=\mathbf{103}$.

**【Note】** A normal-approximation inequality for “at least 100 good”; solve the quadratic and round up.

## Problem 19 (Estimating the defective rate from a frequency)

**Problem**: 395 items are sampled to estimate the defective rate $p$ (unknown) by frequency, with confidence greater than 95%. (1) Find the absolute estimation error. (2) If one tenth are defective, find the range of $p$.

**Solution**: (1) The confidence of $|\frac Xn-p|<\varepsilon$ is $\ge0.95$. By the CLT, $\frac Xn\approx N\bigl(p,\frac{p(1-p)}n\bigr)$; in the worst case $p(1-p)=\frac14$:

$$2\Phi\Bigl(\frac{\varepsilon}{\sqrt{1/(4n)}}\Bigr)-1\ge0.95\ \Rightarrow\ \varepsilon\ge\frac{1.96\times0.5}{\sqrt{395}}\approx0.05.$$

(2) The range of $p$ $=$ estimate $\pm$ maximum error: $\hat p=0.1$, $0.1\pm0.05$, i.e. $\mathbf{0.05<p<0.15}$.

**【Note】** When $p$ is unknown, use $p(1-p)\le\frac14$ to enlarge the variance; this is a conservative (safest) estimate.

## Problem 20 (Device budget)

**Problem**: Device lifetimes are $e(0.1)$ ($\text{h}^{-1}$); a failed device is replaced immediately. Each device costs $a$ yuan. How much money should be budgeted for one year (306 working days × 8 h) so that it suffices with 95% probability?

**Solution**: Annual demand is $T=306\times8=2448$ h. Buy $n$ devices; the total lifetime $\sum X_i\approx N(10n,\ 100n)$ (one device has $E=10,D=100$). Require $P_{\{\sum X_i\ge2448\}}\ge0.95$:

$$\frac{2448-10n}{10\sqrt n}\le-1.645\ \Longrightarrow\ 10n-16.45\sqrt n-2448\ge0.$$

Let $t=\sqrt n$: $t\ge\frac{16.45+\sqrt{16.45^2+4\times10\times2448}}{20}\approx16.48$, $n\ge271.6$, so take $n=272$. Cost $=\mathbf{272a}$ yuan.

**【Note】** A sum of exponential lifetimes is approximated by a normal via the CLT; “sufficient with 95% probability” means the total lifetime exceeds the required time, so mind the sign of the quantile (left-tail probability 0.05).

# Chapter 6 Basic Concepts of Mathematical Statistics

> **Toolbox for this chapter**: ① Joint sample distribution $=\prod f(x_i)$. ② Normal population: $\bar X\sim N(\mu,\tfrac{\sigma^2}n)$; $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$, and $\bar X\perp S^2$; $\dfrac{\bar X-\mu}{S/\sqrt n}\sim t(n-1)$; $\dfrac{(m-1)S_1^2/\sigma_1^2}{(n-1)S_2^2/\sigma_2^2}\sim F(m-1,n-1)$. ③ Distribution of the maximum/minimum: $F_{\max}(y)=F(y)^n$, $f_{\max}=nF^{n-1}f$. ④ Constructing distributions: make the numerator $N(0,1)$, the denominator $\chi^2$, and match the degrees of freedom in the ratio.

## Problem 1 (0–1 population)

**Problem**: Each shot hits with probability $p$, repeated independently $n$ times. Write the population distribution and the sample distribution.

**Solution**: Population $X\sim b(1,p)$: $P_{\{X=x\}}=p^x(1-p)^{1-x}$, $x=0,1$.

Joint sample distribution (independence):
$$P_{\{X_1=x_1,\dots,X_n=x_n\}}=\prod_{i=1}^np^{x_i}(1-p)^{1-x_i}=p^{\sum x_i}(1-p)^{n-\sum x_i},\quad x_i\in\{0,1\}.$$

**【Note】** The sample distribution = the joint distribution; for i.i.d. variables it is the product of the marginals — the prototype of the likelihood function.

## Problem 2 (Uniform population)

**Problem**: $X\sim U(a,b)$, $X_1,\dots,X_n$ is a sample. Find (1) the joint density; (2) the density of $Y=\max$; (3) the density of $Z=\min$.

**Solution**: (1) $f^*(x_1,\dots,x_n)=\dfrac{1}{(b-a)^n}$ ($a<x_i<b$; zero otherwise).

(2) $F_Y(y)=\Bigl(\dfrac{y-a}{b-a}\Bigr)^{\!n}$, $f_Y(y)=\dfrac{n(y-a)^{n-1}}{(b-a)^n}$ ($a<y<b$).

(3) $F_Z(z)=1-\Bigl(\dfrac{b-z}{b-a}\Bigr)^{\!n}$, $f_Z(z)=\dfrac{n(b-z)^{n-1}}{(b-a)^n}$ ($a<z<b$).

**【Note】** For max use “all $\le y$”; for min use “all $>z$” — opposite directions, then differentiate by the chain rule.

## Problem 3 (Probability of the sample mean)

**Problem**: Population $N(52,6.3^2)$, $n=36$. Find $P_{\{50.8\le\bar X\le53.8\}}$.

**Solution**: $\bar X\sim N\bigl(52,\tfrac{6.3^2}{36}\bigr)$, $\sigma_{\bar X}=6.3/6=1.05$:

$$P_{\{50.8\le\bar X\le53.8\}}=\Phi\Bigl(\frac{53.8-52}{1.05}\Bigr)-\Phi\Bigl(\frac{50.8-52}{1.05}\Bigr)=\Phi(1.71)-\Phi(-1.14)\approx0.8293.$$

**【Note】** The key is the standard deviation of the mean $\sigma/\sqrt n$; do not mistakenly use $\sigma$.

## Problem 4 (Difference of two sample means)

**Problem**: $X\sim N(10,4)$ ($n_1=10$), $Y\sim N(20,4)$ ($n_2=5$), independent. Find $P_{\{\bar X-\bar Y\ge-11\}}$.

**Solution**: $\bar X-\bar Y\sim N\bigl(10-20,\ \tfrac4{10}+\tfrac45\bigr)=N(-10,\ 1.2)$, $\sigma=1.095$:

$$P_{\{\bar X-\bar Y\ge-11\}}=1-\Phi\Bigl(\frac{-11+10}{1.095}\Bigr)=\Phi(0.91)\approx0.8186.$$

**【Note】** When independent, variances add (not standard deviations).

## Problem 5 (Sample mean and maximum)

**Problem**: $X_1,\dots,X_5$ come from $N(12,4)$. Find (1) $P_{\{|\bar X-12|>1\}}$; (2) $P_{\{\max X_i>15\}}$.

**Solution**: (1) $\bar X\sim N(12,0.8)$, $\sigma=0.894$:
$$P_{\{|\bar X-12|>1\}}=2\Bigl[1-\Phi\Bigl(\frac{1}{0.894}\Bigr)\Bigr]=2[1-\Phi(1.12)]=2(1-0.8686)=0.2628.$$

(2) $P_{\{\max\le15\}}=\Bigl[\Phi\Bigl(\frac{15-12}2\Bigr)\Bigr]^5=0.9332^5$:
$$P_{\{\max>15\}}=1-0.9332^5\approx0.2923.$$

**【Note】** (2) uses the complement of “all do not exceed”; the sample size here is 5 (matching the answers 0.2628 and 0.2923).

## Problem 6 (Sample size: precision of the mean)

**Problem**: Population $N(7.6,4)$. Require $\bar X$ to fall in $(5.6,9.6)$ with probability at least 0.95. Find the minimum $n$.

**Solution**: $\dfrac{2}{2/\sqrt n}=\sqrt n\ge z_{0.975}=1.96\Rightarrow n\ge3.84$, so take $n=\mathbf4$.

**【Note】** Symmetric interval → $2\Phi(\cdot)-1\ge0.95$ → quantile 1.96.

## Problem 7 (Sample size: 99.7% guarantee)

**Problem**: $\sigma^2=0.5$. To guarantee $|\bar X-\mu|<0.1$ with probability 99.7%, find $n$.

**Solution**: $2\Phi\Bigl(\dfrac{0.1}{\sqrt{0.5/n}}\Bigr)-1=0.997\Rightarrow\dfrac{0.1\sqrt{2n}}{1}=2.97\Rightarrow n=\dfrac{29.7^2}2\approx441.1$, so take $n=\mathbf{442}$.

**【Note】** Solve backward for $n$ and round up; $z_{0.9985}=2.97$.

## Problem 8 (Independence of $\bar X$ and $S^2$)

**Problem**: $\bar X=\frac1n\sum X_i$, $D_n^2=\sum(X_i-\bar X)^2$, population $N(\mu,\sigma^2)$. Find $E(\bar X\cdot D_n^2)$.

**Solution**: For a normal population, $\bar X$ and $S^2$ ($D_n^2$) are independent, and $E(\bar X)=\mu$, $E(D_n^2)=(n-1)\sigma^2$:

$$E(\bar X D_n^2)=\mu(n-1)\sigma^2.$$

**【Note】** “Independent ⇒ the expectation factors” is the entire content; $E\bigl[\sum(X_i-\bar X)^2\bigr]=(n-1)\sigma^2$ is the source of the sample variance's degrees of freedom.

## Problem 9 (Matching χ²(2))

**Problem**: $X_1,\dots,X_7\sim N(\mu,1)$. Find $a,b$ such that $a(X_1-2X_2+X_3)^2+b(X_4-X_5+X_6-X_7)^2\sim\chi^2(2)$.

**Solution**: $X_1-2X_2+X_3\sim N(0,6)$, so $a=\dfrac16$; $X_4-X_5+X_6-X_7\sim N(0,4)$, so $b=\dfrac14$. (The two squared terms use disjoint samples and are independent; their sum is $\chi^2(1)+\chi^2(1)=\chi^2(2)$.)

**【Note】** The linear combination $N(0,\sum c_i^2)$ divided by its own standard deviation is $N(0,1)$; squaring gives $\chi^2(1)$ — the coefficient is the reciprocal of the variance.

## Problem 10 (Matching χ²(20) and χ²(4))

**Problem**: An $X$ sample ($n=21$, $\sigma^2=4$) and a $Y$ sample ($n=5$, $\sigma^2=1$). $Z_1=aS_1^2\sim\chi^2(20)$, $Z_2=(a+b)S_2^2\sim\chi^2(4)$. Find $a,b$.

**Solution**: $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$: $\dfrac{20S_1^2}4\sim\chi^2(20)\Rightarrow a=\dfrac{20}{4}=5$; $\dfrac{4S_2^2}{1}\sim\chi^2(4)\Rightarrow a+b=4\Rightarrow b=-1$.

**【Note】** Match the target $Z=cS^2$ against $\frac{(n-1)S^2}{\sigma^2}$ to determine the coefficients.

## Problem 11 (χ² quantile)

**Problem**: $X\sim\chi^2(5)$. Find $b$ such that $P_{\{X\le b\}}=0.05$.

**Solution**: $b=\chi^2_{0.05}(5)=\mathbf{1.145}$ (the lower 5% quantile, from the table).

**【Note】** For a “lower quantile”, note that the subscript is 0.05 (left-tail probability).

## Problem 12 (Sample variance inequality)

**Problem**: Find the minimum $n$ such that $P_{\{\tfrac{S^2}{\sigma^2}\le1.5\}}\ge0.95$.

**Solution**: $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$; the condition becomes $P_{\{\chi^2(n-1)\le1.5(n-1)\}}\ge0.95$, i.e. $1.5(n-1)\ge\chi^2_{0.95}(n-1)$. Try values: $n-1=25$: $37.5<37.652$ ✗; $n-1=26$: $39>38.885$ ✓. Hence the minimum is $n=\mathbf{27}$.

**【Note】** Convert both sides of the inequality to the $\chi^2(n-1)$ scale, then probe the table.

## Problem 13 (Constructing a t distribution)

**Problem**: Population $N(0,1)$, $X_1,\dots,X_5$ a sample. Find $a$ such that $Y=\dfrac{a(X_1+X_3)}{\sqrt{X_2^2+X_4^2+X_5^2}}\sim t$.

**Solution**: $X_1+X_3\sim N(0,2)$, $X_2^2+X_4^2+X_5^2\sim\chi^2(3)$, independent:

$$Y=\frac{\sqrt{2}a\,Z}{\sqrt{\chi^2_3}}=\frac{a\sqrt{2/3}\,Z}{\sqrt{\chi^2_3/3}}\sim t(3)\iff a\sqrt{\tfrac23}=1\Rightarrow a=\pm\sqrt{\tfrac32}.$$

**【Note】** Construction of a t distribution: $\dfrac{N(0,1)}{\sqrt{\chi^2_k/k}}$; standardize the numerator coefficient, divide the denominator by its degrees of freedom, and match term by term.

## Problem 14 (Constructing an F distribution)

**Problem**: Population $N(0,1)$, $Y=\dfrac{(n-5)}{5}\cdot\dfrac{\sum_{i=1}^{5}X_i^2}{\sum_{i=6}^{n}X_i^2}$ ($n>5$). What is the distribution of $Y$?

**Solution**: The numerator $\sim\chi^2(5)$, the denominator $\sim\chi^2(n-5)$, independent:

$$Y=\frac{\chi^2(5)/5}{\chi^2(n-5)/(n-5)}\sim F(5,\ n-5).$$

**【Note】** An F distribution is the ratio of two independent χ² variables, each divided by its own degrees of freedom; the coefficient $(n-5)/5$ exists precisely to match the degrees of freedom (if the problem prints $(n-1)/5$, that is a typo).

## Problem 15 (Square of a sample difference)

**Problem**: $X_1,X_2$ come from $N(1,2)$. Find $P_{\{(X_1-X_2)^2\le0.408\}}$.

**Solution**: $X_1-X_2\sim N(0,4)$, $\dfrac{(X_1-X_2)^2}4\sim\chi^2(1)$:

$$P_{\{\chi^2(1)\le\frac{0.408}{4}=0.102\}}=2\Phi(\sqrt{0.102})-1=2\Phi(0.32)-1\approx0.25.$$

**【Note】** $\chi^2(1)$ is the square of a normal; $P_{\{|Z|\le c\}}=2\Phi(c)-1$, $c=\sqrt{0.102}\approx0.319$.

## Problem 16 (Matching t to find a probability)

**Problem**: $X\sim N(5,15)$, $Y\sim\chi^2(5)$, independent. Find $P_{\{X-5>3.5\sqrt Y\}}$.

**Solution**: $\dfrac{X-5}{\sqrt{15}}\sim N(0,1)$; divide by $\sqrt{Y/5}$:

$$\frac{(X-5)/\sqrt{15}}{\sqrt{Y/5}}=\frac{X-5}{\sqrt{3Y}}\sim t(5).$$

The event $X-5>3.5\sqrt Y\iff\dfrac{X-5}{\sqrt{3Y}}>2.02$, so $P_{\{X-5>3.5\sqrt Y\}}\approx P_{\{t(5)>2.015\}}=0.05$.

**【Note】** Divide both sides of the event inequality by the same positive quantity to assemble the statistic with a known distribution.

## Problem 17 (t distribution and quantiles)

**Problem**: $X\sim N(2,1)$, $Y_1,\dots,Y_4\sim N(0,4)$, all independent. $T=\dfrac{4(X-2)}{\sqrt{\sum Y_i^2}}$. Find the distribution of $T$ and $t_0$ such that $P_{\{|T|>t_0\}}=0.01$.

**Solution**: $X-2\sim N(0,1)$, $\sum Y_i^2\sim4\chi^2(4)$:

$$T=\frac{4(X-2)}{2\sqrt{\chi^2_4}}=\frac{X-2}{\sqrt{\chi^2_4/4}}\sim t(4).$$

$P_{\{|T|>t_0\}}=0.01\Rightarrow t_0=t_{0.005}(4)=4.6041$.

**【Note】** A two-sided 0.01 → 0.005 per side; $\sqrt{4\chi^2}=2\sqrt{\chi^2}$ factors out and cancels with the 4 in the numerator.

## Problem 18 (The contrast with unknown μ)

**Problem**: $X_1,\dots,X_{10}$ come from $N(\mu,0.5^2)$. (1) If $\mu=0$, find $P_{\{\sum X_i^2\ge4\}}$. (2) If μ is unknown, find $P_{\{\sum(X_i-\bar X)^2\ge2.85\}}$.

**Solution**: (1) $\dfrac{\sum X_i^2}{0.5^2}\sim\chi^2(10)$: $P_{\{\sum X_i^2\ge4\}}=1-F_{\chi^2(10)}(16)\approx0.0996$.

(2) $\dfrac{\sum(X_i-\bar X)^2}{0.5^2}\sim\chi^2(9)$: $P_{\{\sum(X_i-\bar X)^2\ge2.85\}}=1-F_{\chi^2(9)}(11.4)\approx0.2493$.

**【Note】** With μ known, use $\sum(X_i-\mu)^2\sim\sigma^2\chi^2(n)$ (df $n$); with μ unknown, use the sum of squared deviations (df $n-1$) — the one-degree difference is the most important detail in this chapter.

## Problem 19 (Probability and variance of the sample variance)

**Problem**: $N(\mu,\sigma^2)$, $n=16$. (1) Find $P_{\{\tfrac{S^2}{\sigma^2}\le2.04\}}$. (2) Find $D(S^2)$.

**Solution**: (1) $\dfrac{15S^2}{\sigma^2}\sim\chi^2(15)$: $P_{\{S^2/\sigma^2\le2.04\}}=F_{\chi^2(15)}(15\times2.04)=F_{\chi^2(15)}(30.6)\approx0.99$.

(2) $S^2=\dfrac{\sigma^2}{15}\chi^2(15)$, $D(\chi^2(k))=2k$:

$$D(S^2)=\frac{\sigma^4}{225}\times30=\frac{2\sigma^4}{15}.$$

**【Note】** $S^2$ is a linear function of a χ² variable, so the variance scales directly; $E(\chi^2)=k,D(\chi^2)=2k$.

## Problem 20 (Orthogonal transformation of normal samples)

**Problem**: $X_1,X_2$ come from $N(0,1)$. (1) Prove that $X_1+X_2$ and $X_1-X_2$ are independent. (2) Find the distribution of $\dfrac{(X_1-X_2)^2}{(X_1+X_2)^2}$. (3) Find $k$ such that $P_{\{\dfrac{(X_1+X_2)^2}{(X_1-X_2)^2+(X_1+X_2)^2}>k\}}=0.10$.

**Solution**: (1) $(X_1+X_2,\ X_1-X_2)$ is bivariate normal, and $cov(X_1+X_2,\ X_1-X_2)=DX_1-DX_2=0$ ⇒ independent (normal + uncorrelated = independent).

(2) $\dfrac{X_1+X_2}{\sqrt2},\dfrac{X_1-X_2}{\sqrt2}\sim N(0,1)$ are independent; squaring gives $\chi^2(1)$ each, so

$$\frac{(X_1-X_2)^2}{(X_1+X_2)^2}=\frac{\chi^2(1)/1}{\chi^2(1)/1}\sim F(1,1).$$

(3) Let $F=\dfrac{(X_1+X_2)^2}{(X_1-X_2)^2}$; the desired event is $\dfrac{F}{1+F}>k\iff F>\dfrac k{1-k}$. Since $F(1,1)=t^2(1)$: $P_{\{F>c\}}=0.10\iff P_{\{|t|>\sqrt c\}}=0.10\Rightarrow\sqrt c=t_{0.05}(1)=6.314$, $c=39.86$:

$$k=\frac{c}{1+c}=\frac{39.86}{40.86}\approx0.9756.$$

**【Note】** Orthogonal transformations preserve independence (bivariate normal + zero covariance); both degrees of freedom of $F(1,1)$ are 1, so it has the same distribution as $t^2(1)$ — $t^2=F(1,k)$ is a commonly used relation.

# Chapter 7 Parameter Estimation

> **Chapter method overview**: ① Method of moments: set sample moments equal to population moments ($E(X)=\bar X$, $E(X^2)=\frac1n\sum X_i^2$) and solve for the parameters. ② Maximum likelihood: $L(\theta)=\prod f(x_i;\theta)$; differentiate $\ln L$ and set to zero (or inspect the maximum of $L$ directly). ③ Unbiasedness $E(\hat\theta)=\theta$; efficiency = compare variances among unbiased estimators. ④ Confidence intervals: for the mean, $\bar X\pm z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$ (σ known) or $\bar X\pm t_{\alpha/2}(n-1)\dfrac{S}{\sqrt n}$ (σ unknown); solve the interval length backward for the sample size.

## Problem 1 (Binomial b(m,p), m known)

**Problem**: Find the method-of-moments and maximum-likelihood estimators of $p$.

**Solution**: Method of moments: $E(X)=mp$; set $mp=\bar X$: $\hat p=\dfrac{\bar X}{m}$.

MLE: $L(p)=\Bigl(\prod_i C_m^{x_i}\Bigr)p^{\sum x_i}(1-p)^{mn-\sum x_i}$,
$$\ln L=\text{const}+n\bar X\ln p+(mn-n\bar X)\ln(1-p),\quad \frac{d\ln L}{dp}=\frac{n\bar X}p-\frac{mn-n\bar X}{1-p}=0\ \Rightarrow\ \hat p=\frac{\bar X}{m}.$$

**【Note】** The two methods agree — the binomial distribution is a typical exponential family where “method of moments = MLE”.

## Problem 2 (b(m,p), both m and p unknown)

**Problem**: Find the method-of-moments estimators of $m,p$.

**Solution**: Two unknowns require the first two moments: $mp=\bar X$, $mp(1-p)=S_n^2$ ($S_n^2=\frac1n\sum(X_i-\bar X)^2$). Divide the two equations: $1-\hat p=\dfrac{S_n^2}{\bar X}$:

$$\hat p=1-\frac{S_n^2}{\bar X},\qquad \hat m=\frac{\bar X}{\hat p}=\frac{\bar X^2}{\bar X-S_n^2}.$$

**【Note】** “$k$ parameters need the first $k$ moments”; when solving the system, dividing first to eliminate $m$ is the easiest route.

## Problem 3 (Discrete uniform: estimating N)

**Problem**: $P_{\{X=k\}}=\frac1N$ ($k=1,\dots,N$); sample values $1,3,2,3,2,N-1,2,N$. Find the method-of-moments estimator of $N$.

**Solution**: $E(X)=\dfrac{N+1}2$. The sample sum $=1+3+2+3+2+2+(N-1)+N=2N+12$, so $\bar X=\dfrac{2N+12}8$.

Set $\dfrac{2N+12}8=\dfrac{N+1}2$: $N+6=2N+2\Rightarrow\hat N=\mathbf4$ (then $\bar X=2.5$, and $2\times2.5-1=4$ checks ✓).

**【Note】** When a sample value contains $N$, treat $N$ as an unknown and solve the resulting equation.

## Problem 4 (θ for a three-point distribution)

**Problem**: $P_{\{X=1\}}=\theta^2$, $P_{\{X=2\}}=2\theta(1-\theta)$, $P_{\{X=3\}}=(1-\theta)^2$; sample $x_1=1,x_2=2,x_3=1$. Find the method-of-moments and MLE estimators of $\theta$.

**Solution**: Method of moments: $E(X)=\theta^2+4\theta(1-\theta)+3(1-\theta)^2=3-2\theta$, $\bar X=\frac43$: $3-2\hat\theta=\frac43\Rightarrow\hat\theta=\frac56$.

MLE: $L(\theta)=\theta^2\cdot2\theta(1-\theta)\cdot\theta^2=2\theta^5(1-\theta)$,
$$\frac{d\ln L}{d\theta}=\frac5\theta-\frac1{1-\theta}=0\ \Rightarrow\ 5(1-\theta)=\theta\ \Rightarrow\ \hat\theta=\frac56.$$

**【Note】** The essence of MLE: the probability of $x=3$ is $(1-\theta)^2$ and of $x=1$ is $\theta^2$ — the combination of two “1”s and one “2” is most likely at $\theta=\frac56$.

## Problem 5 (Piecewise distribution function)

**Problem**: $F(x)=0\,(x<1)$, $\theta\,(1\le x<2)$, $2\theta\,(2\le x<3)$, $1\,(x\ge3)$ ($0<\theta<\frac12$). Sample $1,1,3,2,1,2,3,3$. Find the method-of-moments and MLE estimators of $\theta$.

**Solution**: $P_{\{X=1\}}=\theta,\ P_{\{X=2\}}=\theta,\ P_{\{X=3\}}=1-2\theta$.

Method of moments: $E(X)=\theta+2\theta+3(1-2\theta)=3-3\theta=\bar X=2\ \Rightarrow\ \hat\theta=\dfrac13$.

MLE: counts $n_1=3,n_2=2,n_3=3$: $L=\theta^5(1-2\theta)^3$,
$$\frac{d\ln L}{d\theta}=\frac5\theta-\frac6{1-2\theta}=0\ \Rightarrow\ 5(1-2\theta)=6\theta\ \Rightarrow\ \hat\theta=\frac5{16}.$$

**【Note】** First read the PMF from $F$, then follow the standard procedure; the denominator $1-2\theta$ in the likelihood equation comes from the constrained last category.

## Problem 6 (Method of moments for a Laplace distribution)

**Problem**: $f(x,\theta)=\dfrac1{2\theta}e^{-|x|/\theta}$ ($\theta>0$). Find the method-of-moments estimator of $\theta$.

**Solution**: The distribution is symmetric, $E(X)=0$, so the first moment fails; $E(|X|)=\theta$, $E(X^2)=2\theta^2$. Use the second moment: $\dfrac1n\sum X_i^2=2\theta^2$:

$$\hat\theta=\sqrt{\frac{1}{2n}\sum_{i=1}^nX_i^2}.$$

**【Note】** When the first moment does not contain the parameter, go one order higher; check the units: $\sqrt{\text{sample second moment}/2}$ has the same units as $\theta$ ✓.

## Problem 7 (Power-function density)

**Problem**: $f(x,\alpha)=\alpha x^{\alpha-1}$ ($0<x<1$, $\alpha>0$). Find the method-of-moments and MLE estimators of $\alpha$.

**Solution**: Method of moments: $E(X)=\displaystyle\int_0^1\alpha x^{\alpha}dx=\frac{\alpha}{\alpha+1}=\bar X\ \Rightarrow\ \hat\alpha=\frac{\bar X}{1-\bar X}$.

MLE: $L=\alpha^n\bigl(\prod x_i\bigr)^{\alpha-1}$, $\ln L=n\ln\alpha+(\alpha-1)\sum\ln x_i$:
$$\frac{n}\alpha+\sum\ln x_i=0\ \Rightarrow\ \hat\alpha=-\frac{n}{\sum\ln X_i}.$$

**【Note】** The likelihood equation contains $\sum\ln X_i$; note that $x_i\in(0,1)$ makes $\ln x_i<0$, which ensures $\hat\alpha>0$.

## Problem 8 (A variant of the power-function density)

**Problem**: $f(x,\alpha)=(\alpha+1)x^{\alpha}$ ($0<x<1$, $\alpha>-1$). Find the method-of-moments and MLE estimators of $\alpha$.

**Solution**: Method of moments: $E(X)=\dfrac{\alpha+1}{\alpha+2}=\bar X\ \Rightarrow\ \hat\alpha=\dfrac{2\bar X-1}{1-\bar X}$.

MLE: $L=(\alpha+1)^n\bigl(\prod x_i\bigr)^{\alpha}$: $\dfrac{n}{\alpha+1}+\sum\ln x_i=0\ \Rightarrow\ \hat\alpha=-1-\dfrac{n}{\sum\ln X_i}$.

**【Note】** This differs from Problem 7 only by the normalizing constant: the method-of-moments solution becomes a shifted fraction, and the MLE differs by a constant term — be careful to distinguish them.

## Problem 9 (Uniform distribution U(θ−1/2, θ+1/2))

**Problem**: Find the method-of-moments and MLE estimators of $\theta$.

**Solution**: Method of moments: $E(X)=\theta\ \Rightarrow\ \hat\theta=\bar X$.

MLE: $L=1$ (when $\theta-\frac12\le x_{(1)}\le\cdots\le x_{(n)}\le\theta+\frac12$), i.e. for any $\theta\in\bigl[x_{(n)}-\tfrac12,\ x_{(1)}+\tfrac12\bigr]$ the likelihood is identically 1:

$$\hat\theta\ \text{can be any value in that interval, e.g.}\ \hat\theta=\frac{x_{(1)}+x_{(n)}}2.$$

**【Note】** When the support of a uniform distribution contains the parameter, $L$ is not continuously differentiable and the likelihood-equation method fails — analyze the maximum of $L$ directly.

## Problem 10 (Pareto-type density)

**Problem**: $f(x,\theta)=\theta c^{\theta}x^{-(\theta+1)}$ ($x>c$, $\theta>1$, $c$ known). Find the method-of-moments and MLE estimators of $\theta$.

**Solution**: $E(X)=\displaystyle\int_c^\infty x\,\theta c^{\theta}x^{-(\theta+1)}dx=\frac{\theta c}{\theta-1}$. Set $=\bar X$: $\hat\theta=\dfrac{\bar X}{\bar X-c}$.

MLE: $\ln L=n\ln\theta+n\theta\ln c-(\theta+1)\sum\ln x_i$: $\dfrac n\theta+n\ln c-\sum\ln x_i=0$:

$$\hat\theta=\frac{n}{\sum\ln X_i-n\ln c}.$$

**【Note】** The denominator $=\sum\ln(X_i/c)>0$ (since $x_i>c$), ensuring $\hat\theta>0$; the method of moments automatically requires $\bar X>c$.

## Problem 11 (Beta-type density)

**Problem**: $f(x,\theta)=\dfrac{6x(\theta-x)}{\theta^3}$ ($0<x<\theta$). Find (1) the method-of-moments estimator of the form $\hat\theta=2\bar X$; (2) $D(\hat\theta)$.

**Solution**: (1) $E(X)=\displaystyle\int_0^\theta x\cdot\frac{6x(\theta-x)}{\theta^3}dx=\frac6{\theta^3}\Bigl[\frac{\theta^4}3-\frac{\theta^4}4\Bigr]=\frac\theta2\ \Rightarrow\ \hat\theta=2\bar X$.

(2) $E(X^2)=\dfrac6{\theta^3}\Bigl[\theta\cdot\dfrac{\theta^4}4-\dfrac{\theta^5}5\Bigr]=\dfrac{3\theta^2}{10}$, $D(X)=\dfrac{3\theta^2}{10}-\dfrac{\theta^2}4=\dfrac{\theta^2}{20}$:

$$D(\hat\theta)=D(2\bar X)=\frac{4D(X)}{n}=\frac{\theta^2}{5n}.$$

**【Note】** The general three steps for “find $D(\hat\theta)$”: $E(X^2)\to D(X)\to$ scale the variance of the sample mean by $1/n$.

## Problem 12 (MLE of a function of the Poisson parameter)

**Problem**: $X\sim P_{\lambda}$. Find the maximum-likelihood estimator of $P_{\{X=0\}}$.

**Solution**: The MLE of $\lambda$ is $\hat\lambda=\bar X$ (standard result). $P_{\{X=0\}}=e^{-\lambda}$ is a function of $\lambda$, so by the “substitution principle” (invariance):

$$\widehat{P_{\{X=0\}}}=e^{-\bar X}.$$

**【Note】** The MLE of a function $g(\theta)$ is simply $g(\hat\theta)$ — there is no need to write a separate likelihood for $e^{-\lambda}$.

## Problem 13 (Two unbiased estimators for U[θ, θ+1])

**Problem**: (1) Prove that $\hat\theta_1=\bar X-\frac12$ and $\hat\theta_2=X_{(1)}-\frac1{n+1}$ are both unbiased estimators of $\theta$. (2) Compare their efficiency.

**Solution**: (1) $E(\bar X)=\theta+\frac12\Rightarrow E(\hat\theta_1)=\theta$ ✓. $X_{(1)}=\min$: $E(X_{(1)})=\theta+\dfrac1{n+1}$ (the minimum of $U[0,1]$ has expectation $\frac1{n+1}$, shifted), so $E(\hat\theta_2)=\theta$ ✓.

(2) $D(\hat\theta_1)=D(\bar X)=\dfrac1{12n}$; $D(X_{(1)})=\dfrac{n}{(n+1)^2(n+2)}$:

$$\frac{D(\hat\theta_2)}{D(\hat\theta_1)}=\frac{12n^2}{(n+1)^2(n+2)}\xrightarrow[n\to\infty]{}\frac{12}n<1\ (\text{already less than 1 for}\ n\ge8).$$

For moderately large samples ($n\ge8$), $\hat\theta_2$ is more efficient than $\hat\theta_1$ (the answer key adopts this conclusion; for small samples $\hat\theta_1$ is better).

**【Note】** Unbiased + compare variances is the definition of “efficiency”; the mean and variance of the order statistic $X_{(1)}$ come from the standard $U[0,1]$ results by shifting.

## Problem 14 (Unbiasedness coefficients for U[0, θ])

**Problem**: $\bar X$ and $X_{(n)}=\max$. Find $a,b$ such that $\hat\theta_1=a\bar X,\hat\theta_2=bX_{(n)}$ are unbiased, and compare their efficiency.

**Solution**: $E(X)=\frac\theta2\Rightarrow a=2$; $E(X_{(n)})=\dfrac{n}{n+1}\theta\Rightarrow b=\dfrac{n+1}n$.

$$D(\hat\theta_1)=\frac{4\theta^2}{12n}=\frac{\theta^2}{3n},\qquad D(\hat\theta_2)=\frac{(n+1)^2}{n^2}\cdot\frac{n\theta^2}{(n+1)^2(n+2)}=\frac{\theta^2}{n(n+2)}<\frac{\theta^2}{3n}.$$

So $\hat\theta_2$ is more efficient.

**【Note】** The density of the maximum $n y^{n-1}/\theta^n$ gives $E=\frac{n}{n+1}\theta,\ D=\frac{n\theta^2}{(n+1)^2(n+2)}$ — the two most commonly used order-statistic results.

## Problem 15 (Unbiasedness of the minimum)

**Problem**: $f(x,\theta)=\dfrac1\theta e^{-x/\theta}$ ($x>0$). $Z=\min\{X_1,\dots,X_n\}$. Prove that $nZ$ is an unbiased estimator of $\theta$.

**Proof**: $Z$ follows an exponential distribution with parameter $n/\theta$ (the minimum of $n$ independent exponentials): $f_Z(z)=\dfrac n\theta e^{-nz/\theta}$,

$$E(nZ)=n\cdot\frac{\theta}{n}=\theta.\ \blacksquare$$

**【Note】** “The minimum of exponentials is still exponential, with parameters added” — the series-system model in reliability.

## Problem 16 (Unbiased coefficient for a sum of squared differences)

**Problem**: $n\ge2$. Find $C$ such that $Q=C\displaystyle\sum_{i=1}^{n-1}(X_{i+1}-X_i)^2$ is an unbiased estimator of $\sigma^2$.

**Solution**: $X_{i+1}-X_i\sim N(0,2\sigma^2)$: $E\bigl[(X_{i+1}-X_i)^2\bigr]=2\sigma^2$.

$$E(Q)=C(n-1)\cdot2\sigma^2=\sigma^2\ \Rightarrow\ C=\frac{1}{2(n-1)}.$$

**【Note】** Adjacent differences construct a variance estimator that does not need $\bar X$; each difference contributes $2\sigma^2$.

## Problem 17 (Optimal weighted average)

**Problem**: Two independent sample means $\bar X_1,\bar X_2$ (sizes $n_1,n_2$), $Y=a\bar X_1+b\bar X_2$ ($a+b=1$). Find $a,b$ that minimize $D(Y)$.

**Solution**: Unbiasedness is guaranteed by $a+b=1$. $D(Y)=a^2\dfrac{\sigma^2}{n_1}+(1-a)^2\dfrac{\sigma^2}{n_2}$; differentiate:

$$\frac a{n_1}=\frac{1-a}{n_2}\ \Rightarrow\ a=\frac{n_1}{n_1+n_2},\quad b=\frac{n_2}{n_1+n_2}.$$

**【Note】** “Weight by the reciprocal of the variance” (higher precision gets more weight); with equal sample sizes this reduces to $a=b=\frac12$.

## Problem 18 (Confidence interval with σ known)

**Problem**: $X\sim N(\mu,0.09)$; observations $12.6,13.2,13.4,12.8$. Find the 99% confidence interval for $\mu$.

**Solution**: $\bar x=13$, $\sigma=0.3$, $n=4$, $z_{0.005}=2.575$:

$$\bar x\pm z_{0.005}\frac{\sigma}{\sqrt n}=13\pm2.575\times\frac{0.3}{2}=\bigl(12.614,\ 13.386\bigr).$$

**【Note】** σ known → use $z$, not $t$; a 99% confidence level corresponds to the two-sided quantile $z_{0.005}$.

## Problem 19 (Confidence interval with σ unknown)

**Problem**: Item weights are approximately normal; $n=25$, $\bar x=504.75$, $s=6.2$. Find the 98% confidence interval for $\mu$.

**Solution**: σ unknown, use the t distribution: $t_{0.01}(24)=2.492$:

$$504.75\pm2.492\times\frac{6.2}{\sqrt{25}}=504.75\pm3.090=\bigl(501.660,\ 507.840\bigr).$$

**【Note】** Unknown σ → replace by $S$ and use $t_{\alpha/2}(n-1)$ — this and Problem 18 form a “known vs. unknown” pair.

## Problem 20 (Solving backward for n from the interval length)

**Problem**: $\sigma^2$ is known. How large must $n$ be so that the 95% confidence interval for $\mu$ has length at most $L$?

**Solution**: Length $=2z_{0.025}\dfrac{\sigma}{\sqrt n}=\dfrac{3.92\sigma}{\sqrt n}\le L$:

$$n\ge\frac{(2\times1.96)^2\sigma^2}{L^2}=\frac{15.3664\,\sigma^2}{L^2}.$$

**【Note】** Doubling the precision requirement (halving $L$) → quadruple $n$; “length $\le L$” problems follow a fixed routine.

# Chapter 8 Hypothesis Testing

> **Five-step testing method** (matching the slides): ① State $H_0$ (and $H_1$). ② Choose the statistic ($\sigma$ known → $Z=\dfrac{\bar X-\mu_0}{\sigma/\sqrt n}$; unknown → $t=\dfrac{\bar X-\mu_0}{S/\sqrt n}$; variance test → $\chi^2=\dfrac{(n-1)S^2}{\sigma_0^2}$). ③ Determine the rejection region (two-sided $\pm z_{\alpha/2}$; one-sided $z_\alpha$ in the direction of $H_1$). ④ Substitute the data and compute. ⑤ Draw the conclusion (reject = significant; otherwise “cannot conclude”).
> **Quantiles**: $z_{0.025}=1.96$, $z_{0.05}=1.645$, $z_{0.025}$ for a two-sided 95% interval. Common $t$: $t_{0.05}(4)=2.1318$, $t_{0.025}(8)=2.306$, $t_{0.05}(5)=2.015$, $t_{0.05}(19)=1.729$. Common $\chi^2$: $\chi^2_{0.95}(9)=16.919$, $\chi^2_{0.95}(24)=36.415$, $\chi^2_{0.975}(14)=26.119$, $\chi^2_{0.025}(14)=5.629$, $\chi^2_{0.01}(25)=44.314$, $\chi^2_{0.90}(12)=18.549$, $\chi^2_{0.005}(4)=0.207$, $\chi^2_{0.995}(4)=14.860$.

## Problem 1 (Is the quality index 1600?)

**Problem**: A quality index follows a normal distribution with known $\sigma=150$. A sample of 26 items gives $\bar x=1637$. Can we consider the index to be 1600?

**Solution**: $H_0:\mu=1600\leftrightarrow H_1:\mu\ne1600$ (two-sided; σ known, use the Z test):

$$Z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}=\frac{1637-1600}{150/\sqrt{26}}=\frac{37}{29.42}\approx1.258.$$

$|Z|=1.258<z_{0.025}=1.96$, so it does not fall in the rejection region: **cannot rule out that the index is 1600**.

**【Note】** “Can we consider / is it” defaults to two-sided; known σ is the signal to choose the Z test.

## Problem 2 (Canned food net weight)

**Problem**: The net weight of export cans is $X\sim N(\mu,3^2)$, with a standard of 250 g. A sample of 100 cans gives $\bar x=251$. Does it meet the standard ($\alpha=0.05$)?

**Solution**: $H_0:\mu=250\leftrightarrow H_1:\mu\ne250$:

$$Z=\frac{251-250}{3/\sqrt{100}}=\frac{10}{3}\approx3.33>1.96.$$

Reject $H_0$: the net weight differs significantly from the standard, **so it does not meet the export standard**.

**【Note】** With a large sample, $\sigma/\sqrt n=0.3$ is small, so a 1 g deviation is already highly significant — the sensitivity of a test increases with $n$.

## Problem 3 (Carbon content of molten iron)

**Problem**: Normally the carbon content is $N(4.55,0.108^2)$. After maintenance, 5 heats give 4.28, 4.40, 4.42, 4.35, 4.37, with the variance unchanged. Is production normal ($\alpha=0.05$)?

**Solution**: $H_0:\mu=4.55\leftrightarrow H_1:\mu\ne4.55$. $\bar x=4.364$, $\sigma=0.108$ known:

$$Z=\frac{4.364-4.55}{0.108/\sqrt5}=\frac{-0.186}{0.0483}\approx-3.85,\qquad |Z|=3.85>1.96.$$

Reject $H_0$: the mean carbon content has dropped significantly, **so production is abnormal**.

**【Note】** “The variance has not changed” is the prerequisite for using the Z test; the small sample $n=5$ is no obstacle (normal + known variance).

## Problem 4 (Packing machine)

**Problem**: Each bag should weigh 100 kg, $X\sim N(\mu,0.9^2)$. Nine bags give 99.3, 98.7, 100.5, 101.2, 98.3, 99.7, 105.1, 102.6, 100.5. Is the packing machine working normally ($\alpha=0.05$)?

**Solution**: $H_0:\mu=100\leftrightarrow H_1:\mu\ne100$. $\bar x=100.656$:

$$Z=\frac{100.656-100}{0.9/3}=\frac{0.656}{0.3}\approx2.19>1.96.$$

Reject $H_0$: **the packing machine is not working normally** (significantly too heavy).

**【Note】** Same type as Problem 3: a two-sided Z test with known σ; compute $\bar x$ accurately before substituting.

## Problem 5 (Octane rating, one-sided)

**Problem**: Fuel octane ratings follow a normal distribution with mean 98.0 and $\sigma=0.8$. A new fuel sample has $n=25$, $\bar x=97.7$. Is the new fuel's mean octane rating lower than that of the original fuel ($\alpha=0.05$)?

**Solution**: $H_0:\mu=98\leftrightarrow H_1:\mu<98$ (left one-sided):

$$Z=\frac{97.7-98}{0.8/\sqrt{25}}=-1.875<-\ z_{0.05}=-1.645.$$

Reject $H_0$: **the new fuel's mean octane rating is lower**.

**【Note】** The question asks “is it lower” → left one-sided; the one-sided critical value $z_\alpha=1.645$ (smaller than the two-sided 1.96, so rejection is easier).

## Problem 6 (Are the components up to standard?)

**Problem**: The required lifetime is at least 1000 h. A sample of 25 gives $\bar x=950$ h, $X\sim N(\mu,100^2)$. Judge whether they are up to standard ($\alpha=0.05$).

**Solution**: $H_0:\mu\ge1000\leftrightarrow H_1:\mu<1000$:

$$Z=\frac{950-1000}{100/\sqrt{25}}=-2.5<-1.645.$$

Reject $H_0$: **this batch of components is not up to standard**.

**【Note】** “Not lower than” is placed in $H_0$; only by rejecting it can we judge the batch as nonconforming — the direction of a one-sided test is determined by $H_1$.

## Problem 7 (Is the hardness tester low? t test)

**Problem**: The exact value is 179. Five measurements: 175, 173, 178, 174, 176. Is the measured value significantly low ($\alpha=0.05$)?

**Solution**: σ unknown → t test. $H_0:\mu=179\leftrightarrow H_1:\mu<179$. $\bar x=175.2$, $s^2=3.7$ ($s=1.924$):

$$t=\frac{175.2-179}{1.924/\sqrt5}=\frac{-3.8}{0.860}\approx-4.42<-\ t_{0.05}(4)=-2.1318.$$

Reject $H_0$: **the hardness measured by this instrument is significantly low**.

**【Note】** “σ unknown + small sample” necessitates $t$; $s^2$ divides by $n-1=4$, and each squared deviation should be checked by hand.

## Problem 8 (Does the new system reduce time?)

**Problem**: The current system averages 45 s. Nine programs take 30, 37, 42, 35, 36, 40, 47, 48, 45 s on the new system. $\alpha=0.025$. Can we assert that the new system reduces the average time?

**Solution**: $H_0:\mu=45\leftrightarrow H_1:\mu<45$. $\bar x=40$, $s^2=36.5$ ($s=6.04$):

$$t=\frac{40-45}{6.04/\sqrt9}=\frac{-5}{2.014}\approx-2.48<-\ t_{0.025}(8)=-2.306.$$

Reject $H_0$: **we can assert that the new system reduces the average time**.

**【Note】** A one-sided $\alpha=0.025$ ↔ a two-sided $\alpha=0.05$; look up the critical value $t_{0.025}(8)$. The data mean is exactly 40, convenient for hand calculation.

## Problem 9 (Battery lifetime lower bound)

**Problem**: A company claims an average battery lifetime of at least 21.5 h. Six batteries are tested: 19, 18, 22, 20, 16, 25. $\alpha=0.05$, $H_0:\mu\ge21.5\leftrightarrow H_1:\mu<21.5$.

**Solution**: $\bar x=20$, $s^2=10$ ($s=3.162$):

$$t=\frac{20-21.5}{3.162/\sqrt6}=\frac{-1.5}{1.291}\approx-1.16>-\ t_{0.05}(5)=-2.015.$$

Fail to reject $H_0$: **there is no reason to believe the battery lifetime is below the claimed 21.5 h**.

**【Note】** Failure to reject ≠ acceptance — it only means the sample evidence is insufficient; the sum of squared deviations $1+4+4+0+16+25=50$ is easy to check by hand.

## Problem 10 (Log diameter, large sample)

**Problem**: $n=100$, $\bar x=11.6$ cm, $s^2=5.76$. Normal population. Can the mean small-end diameter be considered less than 12 cm ($\alpha=0.05$)?

**Solution**: σ unknown but $n=100$ is large, so use $s$ in place of σ (the t distribution approximates $N(0,1)$). $H_0:\mu=12\leftrightarrow H_1:\mu<12$:

$$t=\frac{11.6-12}{2.4/10}=\frac{-0.4}{0.24}\approx-1.67<-1.645.$$

Reject $H_0$: **the mean can be considered less than 12.00 cm**.

**【Note】** For large samples, use the normal critical value 1.645 with the t statistic; the sample variance's square root is $\sqrt{5.76}=2.4$.

## Problem 11 (Bulb lifetime)

**Problem**: $n=20$, $\bar x=1700$, $s=490$. At $\alpha=0.05$, can we assert that the mean lifetime is less than 2000 h?

**Solution**: $H_0:\mu=2000\leftrightarrow H_1:\mu<2000$:

$$t=\frac{1700-2000}{490/\sqrt{20}}=\frac{-300}{109.6}\approx-2.74<-\ t_{0.05}(19)=-1.729.$$

Reject $H_0$: **we can assert that this batch of bulbs has a mean lifetime less than 2000 h**.

**【Note】** The t statistic and the critical value both use $n-1=19$ degrees of freedom.

## Problem 12 (Harmful substances in wastewater)

**Problem**: Emissions of harmful substances must not exceed 0.5‰. Five samples: 0.530, 0.542, 0.510, 0.495, 0.515‰. Normal population. Can we conclude that the content exceeds the regulation ($\alpha=0.05$)?

**Solution**: σ unknown, right one-sided. $H_0:\mu=0.5\leftrightarrow H_1:\mu>0.5$. $\bar x=0.5184$, $s=0.01817$:

$$t=\frac{0.5184-0.5}{0.01817/\sqrt5}=\frac{0.0184}{0.008128}\approx2.26>t_{0.05}(4)=2.1318.$$

Reject $H_0$: **we can conclude that the harmful substance content exceeds the regulation**.

**【Note】** Common pitfall: the deviations for $s^2$ must be taken about $\bar x=0.5184$ (not 0.5); the difference between the two calculations can change the conclusion, so compute carefully.

## Problem 13 (Two-sided χ² test for a variance)

**Problem**: Bulb lifetimes have $\sigma^2=1(\text{kh}^2)$. Five bulbs give 10.5, 11.0, 11.2, 12.5, 12.8. At $\alpha=0.10$, test whether the variance meets the requirement.

**Solution**: $H_0:\sigma^2=1\leftrightarrow H_1:\sigma^2\ne1$. $\bar x=11.6$, $\sum(x_i-\bar x)^2=3.98$:

$$\chi^2=\frac{(n-1)s^2}{\sigma_0^2}=\frac{\sum(x_i-\bar x)^2}{\sigma_0^2}=\frac{3.98}{1}=3.98.$$

Rejection region: $\chi^2\le\chi^2_{0.05}(4)=0.711$ or $\chi^2\ge\chi^2_{0.95}(4)=9.488$. Since $0.711<3.98<9.488$, fail to reject: **the lifetime variance meets the requirement**.

**【Note】** The numerator of the χ² statistic is exactly the sum of squared deviations $\sum(x_i-\bar x)^2$ (because of $(n-1)s^2$); the two-sided rejection region has $\alpha/2$ probability in each tail.

## Problem 14 (Change in battery variance)

**Problem**: Long-run lifetime variance is $\sigma^2=5000$. A sample of 26 gives $s^2=9200$. Has the volatility changed significantly compared with the past ($\alpha=0.02$)?

**Solution**: $H_0:\sigma^2=5000\leftrightarrow H_1:\sigma^2\ne5000$:

$$\chi^2=\frac{25\times9200}{5000}=46>\chi^2_{0.01}(25)=44.314.$$

It falls in the right-tail rejection region: **there is a significant change** (volatility increased).

**【Note】** A two-sided test uses $n-1=25$; the null is rejected when the χ² value exceeds the upper $\alpha/2=0.01$ quantile.

## Problem 15 (Ovality variance)

**Problem**: A lathe produces $n=15$ with $s^2=0.025$. Is there a significant difference from the specified $\sigma_0^2=0.04$ ($\alpha=0.05$)?

**Solution**: $H_0:\sigma^2=0.04\leftrightarrow H_1:\sigma^2\ne0.04$:

$$\chi^2=\frac{14\times0.025}{0.04}=8.75,\qquad \chi^2_{0.025}(14)=5.629,\ \chi^2_{0.975}(14)=26.119.$$

Since $5.629<8.75<26.119$: fail to reject — **no significant difference**.

**【Note】** The observed value 8.75 is closer to the lower side but does not cross it; a two-sided χ² test must give both the upper and lower critical values.

## Problem 16 (Has the storage battery variance increased?)

**Problem**: Historically $\sigma=0.80$ (years). A sample of 13 gives $s=0.92$. At $\alpha=0.10$, has the lifetime variance increased significantly?

**Solution**: Right one-sided. $H_0:\sigma^2\le0.64\leftrightarrow H_1:\sigma^2>0.64$:

$$\chi^2=\frac{12\times0.92^2}{0.64}=\frac{12\times0.8464}{0.64}=15.87<\chi^2_{0.10}(12)=18.549.$$

Fail to reject $H_0$: **no significant increase in variance**.

**【Note】** The problem gives a standard deviation but tests a variance — square it before substituting; a one-sided test uses only the upper quantile.

## Problem 17 (Variance of wire breaking strength)

**Problem**: The variance used to stay at 64 or below. Ten wires give 578, 572, 570, 568, 572, 570, 572, 596, 584, 570. Has the variance increased ($\alpha=0.05$)?

**Solution**: $H_0:\sigma^2\le64\leftrightarrow H_1:\sigma^2>64$. $\bar x=575.2$, $\sum(x_i-\bar x)^2=681.6$, $s^2=75.73$:

$$\chi^2=\frac{681.6}{64}=10.65<\chi^2_{0.05}(9)\text{'s upper quantile }16.919.$$

Fail to reject $H_0$: **the breaking-strength variance has not increased**.

**【Note】** Although $s^2=75.7>64$, it is not significant at $\alpha=0.05$ — the sample is small, and a few large values (596) inflate $s^2$.

## Problem 18 (Fineness variance)

**Problem**: $\sigma=0.048$. Five samples give 1.32, 1.55, 1.36, 1.40, 1.44. Has the variance changed significantly ($\alpha=0.01$)?

**Solution**: $H_0:\sigma^2=0.048^2=0.002304\leftrightarrow H_1:\sigma^2\ne0.002304$. $\bar x=1.414$, $\sum(x_i-\bar x)^2=0.03112$:

$$\chi^2=\frac{0.03112}{0.002304}\approx13.51,\qquad \chi^2_{0.005}(4)=0.207,\ \chi^2_{0.995}(4)=14.860.$$

Since $0.207<13.51<14.860$: fail to reject — **no significant change in variance**.

**【Note】** The two-sided rejection region at $\alpha=0.01$ is $[0,\ 0.207]\cup[14.860,\infty)$; 13.51 is close to the upper boundary but does not enter it.

## Problem 19 (Upper limit for fuse variance)

**Problem**: The variance of melting time must not exceed 400. $n=25$, $s^2=388.58$. Normal. Verify whether it meets the requirement ($\alpha=0.05$).

**Solution**: $H_0:\sigma^2\le400\leftrightarrow H_1:\sigma^2>400$:

$$\chi^2=\frac{24\times388.58}{400}=23.31<\chi^2_{0.05}(24)\text{'s upper quantile }36.415.$$

Fail to reject $H_0$: **this batch's variance meets the requirement**.

**【Note】** “Must not exceed 400” is the null hypothesis; the data provide no evidence to reject it.

## Problem 20 (Three questions about the significance level)

**Problem**: $X\sim N(\mu,1)$, $x_1,\dots,x_{10}$. Test $H_0:\mu=0$ with rejection region $R=\{|\bar x|\ge C\}$. (1) Find $C$ for $\alpha=0.05$. (2) If $\bar x=1$, can we infer $\mu=0$? (3) If $R=\{|\bar x|\ge1.15\}$, find the significance level $\alpha$.

**Solution**: $\bar X\sim N(0,1/10)$, $\sigma_{\bar X}=\dfrac1{\sqrt{10}}\approx0.3162$.

(1) $P_{\{|\bar X|\ge C\}}=0.05\Rightarrow\dfrac{C}{0.3162}=1.96\Rightarrow C=1.96\times0.3162\approx\mathbf{0.6198}$.

(2) $|\bar x|=1>0.6198$ falls in the rejection region: **cannot** infer $\mu=0$ from this (we should reject $H_0$).

(3) $\alpha=P_{\{|\bar X|\ge1.15\}}=2\Bigl[1-\Phi\bigl(1.15/0.3162\bigr)\Bigr]=2[1-\Phi(3.64)]\approx\mathbf{0.0003}$.

**【Note】** (1) determines the critical value from the significance level; (3) reverses the process to find the actual significance level from the rejection region — the two are inverse applications of the same normal probability calculation; $P_{\{|Z|\ge3.64\}}=2(1-0.99986)=0.00028$.
