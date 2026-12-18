# Probability Theory and Mathematical Statistics — Final Exam Key Points (Chapters 1–7)

> **How to use**
> - This handout is based on the companion review materials *Probability and Statistics — Integrated Course Slides* and *Probability and Statistics Practice Problems (Brief/Detailed Solutions)*. The syllabus covers **Chapters 1–7**; Chapter 8 (hypothesis testing) is not tested.
> - Each chapter follows the sequence “plain-language intuition → formula translation → worked examples → must-know patterns”, and ends with a **must-know checkpoint list** keyed to the practice-problem numbers.
> - **Notation requirement:** following the course requirement, write every probability with a subscript, e.g. $P_{\text{all white}}$, $P_{B|A}$. Do not write bare $P(A)$ in the exam — you lose marks for nothing.
> - Companion material: full calculations are in *Practice Problems (Detailed Solutions).md*.

## Contents

1. Chapter 1 Random Events and Probability — seven patterns cover everything
2. Chapter 2 Random Variables and Their Distributions — “registering” a random variable
3. Chapter 3 Multidimensional Random Variables — a joint registration for a pair
4. Chapter 4 Numerical Characteristics — center, spread, and association
5. Chapter 5 Laws of Large Numbers and the Central Limit Theorem — stability and normality
6. Chapter 6 Basic Concepts of Mathematical Statistics — a toolbox for inferring the population from a sample
7. Chapter 7 Parameter Estimation — point estimation and interval estimation
8. Whole-book summary (the last-three-minutes version)

---

# Chapter 1 Random Events and Probability

This chapter is the foundation of the entire subject. It contributes a full 38 exam questions — the largest question count in the course. Don't panic: those 38 questions keep testing **seven patterns**:

1. Counting (classical probability) — if you can count, you can compute
2. Area ratios (geometric probability) — when counting fails, use areas
3. Addition rule and complementary events — arithmetic with probabilities
4. Conditional probability and the multiplication rule — “given that it already happened”
5. Law of total probability — case analysis
6. Bayes' formula — working backward to the cause
7. Independence — no influence on each other

## 1.1 Three basic terms (the “jargon” behind everything that follows)

- **Random experiment**: an experiment whose outcome is a matter of chance, but whose possible outcomes can all be listed. Rolling a die, drawing balls, and drawing lots all qualify.
- **Sample space $\Omega$**: the complete list of all possible outcomes. For one roll of a die, $\Omega=\{1,2,3,4,5,6\}$.
- **Event**: a small subset circled out of that list. For example, $A=$ “roll an even number” $=\{2,4,6\}$.

> 🗣️ **Plain-language intuition**: think of $\Omega$ as the class roster and an event as a group on that roster. The experiment opens a blind box; whichever group the drawn person belongs to, that group's event “has occurred”.

Two special cases exams love to ask about: $\Omega$ itself is the **certain event** (it must occur), and the empty set $\varnothing$ is the **impossible event** (it never occurs).

## 1.2 Relations and operations on events (the “grammar” behind every expression)

Let $A=$ roll an even number $\{2,4,6\}$ and $B=$ roll a number less than 4 $\{1,2,3\}$:

| Symbol | Name | Plain meaning | Example |
|---|---|---|---|
| $A\subset B$ | Subset | $A$ occurs $\Rightarrow$ $B$ must occur | $\{2,4\}\subset\{2,4,6\}$ |
| $A\cup B$ | Union | At least one occurs | $\{1,2,3,4,6\}$ |
| $AB$ ($A\cap B$) | Intersection | Both occur | $\{2\}$ |
| $A-B$ | Difference | $A$ occurs but $B$ does not | $\{4,6\}$ |
| $AB=\varnothing$ | **Mutually exclusive** | They can never occur together | odd vs. even |
| $\bar A$ | **Complement** | $A$ does not occur | $\{1,3,5\}$ |

**Exam-critical distinction: mutually exclusive ≠ complementary!**
- Complementary = mutually exclusive **and** together they fill the whole space ($A\cup\bar A=\Omega$).
- Two mutually exclusive events can **both fail to occur** (rolling 1 and rolling 2 are mutually exclusive, but you can roll 3). Two complementary events must have exactly one occur.

**De Morgan's laws** (essential for writing event expressions in exams):
$$\overline{A\cup B}=\bar A\,\bar B \qquad \overline{AB}=\bar A\cup\bar B$$

> 🗣️ Translation: the opposite of “at least one occurs” is “none occurs”; the opposite of “both occur” is “at least one does not occur”. Mnemonic: **break the long bar, negate each part, swap $\cup$ and $\cap$.**

**Difference-to-intersection identity** (turns a subtraction into a product; used constantly when deriving formulas): $A-B=A\bar B$.

## 1.3 Four frequently used probability properties (tested directly as objective questions)

1. **Complement**: $P_{\bar A}=1-P_A$ — the single most important key in this chapter.
2. **Addition rule**: $P_{A\cup B}=P_A+P_B-P_{AB}$ — both events were counted once, so **the overlap must be subtracted once**.
3. Inclusion–exclusion for three events:
$$P_{A\cup B\cup C}=P_A+P_B+P_C-P_{AB}-P_{AC}-P_{BC}+P_{ABC}$$
(If you cannot remember the plus/minus pattern, draw a three-circle Venn diagram and count region by region.)
4. **Probability 0 ≠ impossible** (in a geometric model, “landing exactly on a line” has probability 0 but can still happen).

**The trap in Course Example 1.2**: given $P_A=0.6$ and $P_B=0.7$, what is the minimum of $P_{AB}$? The overlap is smallest when $A$ and $B$ together cover the whole space: $P_{AB}\ge P_A+P_B-1=0.3$. The maximum is the smaller probability, $P_A=0.6$ (the smaller event fits entirely inside the larger one).

## 1.4 Classical probability: the core skill is counting (the largest topic)

**The formula is one sentence:**
$$P_A=\frac{\text{number of favorable outcomes}}{\text{total number of outcomes}}$$
Two prerequisites: the outcomes are **finite** and **equally likely**.

**Permutations and combinations in 30 seconds**
- **Permutation $P_n^k$** (choose and then order): a product such as $10\times9\times8\times7$.
- **Combination $C_n^k$** (choose without ordering): $\dfrac{n!}{k!(n-k)!}$.
- **Decision rule**: does changing the order produce a new outcome? **Yes → permutation; no → combination.**
- **Sequential steps → multiply**; **categories → add** (non-overlapping cases).

**Must-know comparison: with vs. without replacement (Practice Problem 2)**: 10 products, 7 good and 3 defective; draw three times and get all defective.

- **Without replacement**: first $3/10$ → second $2/9$ → third $1/8$, multiplied:
$$P=\frac{3}{10}\cdot\frac{2}{9}\cdot\frac{1}{8}=\frac{1}{120}$$

- **With replacement**: note the color and put it back, so every draw has identical conditions:
$$P=\left(\frac{3}{10}\right)^3=0.027$$

> 🗣️ Memory hook: **with replacement = the probability never changes; without replacement = the probability changes each time** (the composition of the bag changes). This one distinction runs through the whole chapter and the whole course.

**Fairness of drawing lots (a conclusion from the slides)**: with $a$ red lots and $b$ white lots, $a+b$ people draw in turn without replacement. The probability that the **$k$-th person** draws red is always $\frac{a}{a+b}$, independent of $k$. → Drawing lots is fair regardless of order; the same holds for sports draws. (Practice Problem 15, “dialing a phone”, uses exactly this logic.)

**Pattern 1: “at least” → immediately use the complement** ($1-$ none)
- Practice Problem 9: among 500 people, what is the probability that at least one has a birthday on August 1?
$$P=1-\left(\frac{364}{365}\right)^{500}\approx 0.746$$

- Practice Problem 8: 12 balls (8 white, 4 black), draw 3; “at least one black” $=1-\dfrac{C_8^3}{C_{12}^3}=\dfrac{41}{55}$.
- Practice Problem 14: 3 people draw lots with replacement; “at least one lot is not drawn” $=1-\dfrac{3!}{3^3}=\dfrac79$.

**Pattern 2: stratified counting (hypergeometric)**: draw $n$ balls from a two-color bag; classify by “how many white balls are drawn”:
$$P_{\text{exactly }k\text{ white}}=\frac{C_8^k C_4^{\,n-k}}{C_{12}^n}$$
Practice Problem 13, “at least 4 defective”, is exactly 4 plus exactly 5 (add the two cases); Problem 12, “coins totaling more than 10 fen”, is also case-by-case counting.

> ⚠️ **Hidden trap**: the numerator and denominator must use the **same** counting method (both combinations or both permutations). Mixing permutations and combinations always fails. Practice Problems 5 (shoe pairing) and 10 (round-table seating) are the two hardest counting problems in this chapter; see *Detailed Solutions* for the details.

## 1.5 Geometric probability: when outcomes cannot be counted, use area ratios

When there are infinitely many outcomes (choosing a time, a position, or a point in an interval), counting fails; use a measure ratio instead:
$$P_A=\frac{\text{length/area/volume of }A}{\text{length/area/volume of }\Omega}$$

**Three steps**: ① draw the sample points as a planar region (define $\Omega$) → ② translate “the event occurs” into inequalities (define $A$) → ③ compute the area ratio.

**Must-know example 1: the meeting problem** (two people arrive randomly between 12:00 and 13:00; the first waits 20 minutes)
Put person A's arrival time $x$ on the horizontal axis and B's arrival time $y$ on the vertical axis; the sample space is a $60\times60$ square. They meet iff $|x-y|\le20$ (a diagonal band). They miss iff the point falls in one of the two corner right triangles with legs 40:
$$P_{\text{meet}}=1-\frac{2\times\frac12\times40\times40}{60\times60}=\frac59$$

**Must-know example 2: the classic answer 1/4** (three problems share one template)
- Choose two random points on a segment of length $a$, splitting it into three parts; the parts can form a triangle with probability $P=\dfrac14$ (Practice Problem 20).
- Choose three random points on a circle; they form an acute triangle with probability $P=\dfrac14$ (Practice Problem 18).

Both sample spaces are large triangles, both event regions are small corner triangles, and both area ratios happen to be 1/4. Recognizing the template in the exam saves half the time.

## 1.6 Conditional probability and the multiplication rule: “given that it already happened”

**Definition**:
$$P_{B|A}=\frac{P_{AB}}{P_A}\quad(P_A>0)$$

> 🗣️ In plain words: once you know $A$ has occurred, the world shrinks to the region “$A$ occurred”. Now $B$'s chance is **the overlap divided by the $A$ region** — recomputing the share inside a smaller world.

**Multiplication rule** (split “both occur” into steps):
$$P_{AB}=P_A\cdot P_{B|A}$$
For three events, keep multiplying: $P_{ABC}=P_A\cdot P_{B|A}\cdot P_{C|AB}$.

**Small example**: a bag has 5 red and 2 white balls. Draw two without replacement. The first is white and the second is red:
$$P_{\text{white}_1\text{red}_2}=\frac27\times\frac56=\frac{5}{21}$$

**Practice Problem 21 (mine alarm system), worked**: system $A$ works with probability 0.92, system $B$ with probability 0.93, and $B$ works with probability 0.85 when $A$ fails.

- **(1)** At least one works: split into “$A$ works” and “$A$ fails but $B$ works” (mutually exclusive!), then add:
$$P_{A\cup B}=P_A+P_{\bar A}P_{B|\bar A}=0.92+0.08\times0.85=0.988$$

- **(2)** $A$ works given that $B$ fails: note $A\bar B=(A\cup B)-B$, so
$$P_{A|\bar B}=\frac{0.988-0.93}{1-0.93}\approx 0.8286$$

> ⚠️ Trap: the denominator of a conditional probability is **always the probability of the conditioning event**. Do not confuse $P_{B|A}$ with $P_{AB}$ — the former is a share in the shrunken world, the latter is a share of the whole world.

## 1.7 Law of total probability: “case analysis” in mathematical form

> 🗣️ In plain words: to find $A$'s overall chance, partition the world by **different causes**, use the multiplication rule along each path, and add the results.

**Formula**: if $B_1,\dots,B_n$ are pairwise mutually exclusive and together fill the sample space (a **complete set of events**):
$$P_A=P_{B_1}P_{A|B_1}+P_{B_2}P_{A|B_2}+\cdots+P_{B_n}P_{A|B_n}$$

Mnemonic: **classify, then split into steps, then add**.

**Practice Problem 22 (three boxes), worked**: box 1 has 5 A-balls and 3 B-balls; box 2 has 4 red and 4 white balls; box 3 has 6 red and 2 white balls. Draw one ball from box 1: if it is A, draw from box 2; if it is B, draw from box 3. Find the probability that the final ball is red.

The classification is by **which box you go to** (naturally a complete set):
$$P_{\text{red}}=\underbrace{\frac58}_{\text{go to box 2}}\cdot\underbrace{\frac48}_{\text{red in box 2}}+\underbrace{\frac38}_{\text{go to box 3}}\cdot\underbrace{\frac68}_{\text{red in box 3}}=\frac{38}{64}=\frac{19}{32}$$

One exam-reading signal: if the wording has the branching structure “**first … if … then … then …**”, it is a total-probability problem 99% of the time.

## 1.8 Bayes' formula: the result is known — which cause produced it?

The law of total probability goes **from cause to result**; Bayes goes **from result back to cause**:
$$P_{B_i|A}=\frac{P_{B_i}P_{A|B_i}}{P_{B_1}P_{A|B_1}+\cdots+P_{B_n}P_{A|B_n}}$$

> 🗣️ In plain words: the denominator is $P_A$ computed by the total-probability rule (the overall chance of the result). The numerator selects the one “cause → result” channel you are asking about. **A Bayes problem = a total-probability problem + the question “which case caused it?”**

**Practice Problem 23 (glassware inspection), worked**: each box contains 0, 1, or 2 defective items with probabilities 0.8, 0.15, and 0.05. Four items are drawn at random; the box passes inspection if all four are good.

- **(1)** Probability of passing (total probability):
$$P_{\text{pass}}=0.8\times1+0.15\times\frac56+0.05\times\frac{95}{138}=\frac{331}{345}$$

- **(2)** **Given that it passed**, the probability that it really was the “0-defect good box” (Bayes):
$$P_{A_0|\text{pass}}=\frac{0.8\times1}{331/345}=\frac{276}{331}$$

The “boy who cried wolf” example from the slides is exactly this: after one lie, trust drops from 0.8 to 2/7; after another lie, to 1/26. — **Bayes = trust revised by evidence, again and again.**

## 1.9 Independence: “no influence on each other”

Definition: $P_{AB}=P_A P_B$.

> 🗣️ In plain words: whether $A$ occurs does not change $B$'s probability at all ($P_{B|A}=P_B$).

**Four must-know points:**

1. **Independent ≠ mutually exclusive — the directions are opposite**: mutually exclusive = cannot occur together (they repel each other); independent = do not interfere (they can occur together). Two events with positive probability that are mutually exclusive are **never independent**. True/false questions love this.
2. **The independence trio**: if $A,B$ are independent, then $\bar A,B$, $A,\bar B$, and $\bar A,\bar B$ are also independent.
3. **Pairwise independent ≠ mutually independent**: the classic counterexample from the slides — four balls (red, white, black, tricolor). $P_{AB}=P_{AC}=P_{BC}=\frac14$, so they are pairwise independent, but $P_{ABC}=\frac14\ne\frac18$, so they are not mutually independent.
4. **“At least one” for $n$ independent events**:
$$P_{\text{at least one}}=1-(1-P_{A_1})(1-P_{A_2})\cdots(1-P_{A_n})$$

**Must-know example: at least one hit** (three independent shooters with hit probabilities 0.4, 0.5, 0.7):
$$P_{\text{at least one hit}}=1-0.6\times0.5\times0.3=0.91$$

**Must-know example: system reliability**: a component works with probability $r$. For $n$ components in series, $R=r^n$; for two parallel branches of $n$ components each, $R=1-(1-r^n)^2$.
Mnemonic: **series multiplies, parallel takes the complement** ($1-$ everything fails). Practice Problem 38 (bombers attacking a target) layers “independence + total probability”.

## Chapter 1 must-know checkpoint list

| # | Topic | One-line pattern | Practice problems |
|---|---|---|---|
| 1 | Classical counting | favorable ÷ total; use permutations when order matters, combinations when it does not | 1, 2, 7, 8, 12, 13 |
| 2 | With vs. without replacement | with replacement: probability unchanged; without: probability changes | 2, 5, 14 |
| 3 | “At least” problems | immediately use the complement: $1-$ none | 8, 9, 13, 14 |
| 4 | Addition/inclusion–exclusion | do not forget to subtract the overlap | 3, 11, 16 |
| 5 | Geometric probability | draw the region and compare areas; broken segment/three circle points = 1/4, meeting = 5/9 | 17, 18, 19, 20 |
| 6 | Conditional probability | $P_{B\mid A}=P_{AB}/P_A$; the denominator is the conditioning event | 4, 15, 21, 34 |
| 7 | Total probability | classify, split into steps, add | 22, 23, 24, 27, 29–31, 33, 35, 36 |
| 8 | Bayes | total probability + reverse the cause (fixed denominator, swap the numerator) | 23(2), 24(2), 25, 26, 28, 36 |
| 9 | Independence | $P_{AB}=P_AP_B$; pairwise ≠ mutual; series multiplies, parallel complements | 25, 38 |

---

# Chapter 2 Random Variables and Their Distributions (the highest-value chapter)

> **The job of this chapter = “registering” a random variable.** There are three kinds of registration documents: the **probability mass function** (for discrete variables), the **density function $f(x)$** (for continuous variables), and the **distribution function $F(x)$** (works for both). Exams test two directions: **derive these documents** (forward) and **use them to compute probabilities** (backward).

## 2.1 What is a random variable: translating “events” into “numbers”

- Roll a die → the number $X$, taking values 1–6 (**discrete**: countable one by one).
- Bulb lifetime → the lifetime $T$, taking values throughout $[0,+\infty)$ (**continuous**: fills an interval).

> 🗣️ $X$ is just “the number that comes out of a blind box”. Which value it takes is decided by luck, but **the chance of each value is decided by its distribution** — the distribution is the random variable's “ID card”.

From this chapter on, events are written as $\{X\in\text{some set}\}$, e.g. “lifetime between 30,000 and 50,000 hours” $=\{30000\le T\le50000\}$.

## 2.2 The distribution function $F(x)$: the master key for the whole chapter

**Definition**: $F(x)=P_{\{X\le x\}}$

> 🗣️ Translation: “$X$ falls at or to the left of $x$” — the total probability **accumulated from $-\infty$ up to $x$**.

**Three properties (guaranteed true/false or multiple-choice questions)**:
1. **Monotonically non-decreasing**: as $x$ moves right, the accumulated probability can only grow.
2. **Bounded at both ends**: $F(-\infty)=0$, $F(+\infty)=1$ (parameter problems rely entirely on these two!).
3. **Right-continuous**: at a jump point, take the value from the right.

**Four formulas for computing probabilities with it (memorize)**:
$$P_{\{a<X\le b\}}=F(b)-F(a) \qquad P_{\{X>a\}}=1-F(a)$$

**Jumps in the discrete case**: wherever $X$ takes a value, $F$ jumps one step, and **the jump height = the probability of that value**:
$$P_{\{X=c\}}=F(c)-F(c-0)$$

> 🗣️ Visual: for a discrete variable, $F$ is a **staircase** — it jumps at each value, and the step height is that value's probability. For a continuous variable, $F$ is a **smooth slope**, continuous everywhere with no steps.

**Three ways to “determine parameters from $F$”** (Practice Problems 7 and 8 use all three): $F(-\infty)=0$, $F(+\infty)=1$, and for a continuous variable $F$ **must be continuous everywhere** — three equations solve the parameters.

## 2.3 Discrete case: the PMF is just a table

**Probability mass function (PMF)**: list every value $X$ can take and its probability in a table. Two iron rules:
$$p_i\ge0 \qquad \sum_i p_i=1$$

> 🗣️ Problem-solving mnemonic: **when listing probabilities, always let “$\sum=1$” catch the last one** — after computing several probabilities, get the remaining one by subtracting from 1. Fast and error-proof.

**Practice Problem 1 (sum of two dice), worked**: $X=$ the sum of two dice, taking values 2–12. Count the number of combinations for each sum $k$:
$$X\sim\begin{pmatrix}2&3&4&5&6&7&8&9&10&11&12\\ \frac1{36}&\frac1{18}&\frac1{12}&\frac19&\frac5{36}&\frac16&\frac5{36}&\frac19&\frac1{12}&\frac1{18}&\frac1{36}\end{pmatrix}$$
(Check $\sum p=1$ ✓; then accumulate segment by segment to obtain the staircase $F(x)$.)

**The family of common discrete distributions (just recognize their “looks”)**:

| Distribution | Formula | When to use |
|---|---|---|
| 0–1 distribution | $P_{\{X=1\}}=p$ | One trial, success/failure |
| **Binomial $b(n,p)$** | $C_n^k p^k(1-p)^{n-k}$ | $n$ independent repeated trials, “how many successes” |
| **Poisson $P(\lambda)$** | $\dfrac{\lambda^k}{k!}e^{-\lambda}$ | Number of arrivals per unit time (calls, customers) |
| **Hypergeometric** | $\dfrac{C_M^k C_{N-M}^{n-k}}{C_N^n}$ | Draw $n$ **without replacement**, “how many defectives” |
| **Geometric $Ge(p)$** | $(1-p)^{k-1}p$ | Keep trying until the **first** success; ask “on which trial” |

**Two approximations (common in short questions)**:
- Hypergeometric → binomial: when the population $N$ is large and the sample is small ($n\ll N$), sampling without replacement ≈ with replacement.
- Binomial → Poisson: **$n$ large, $p$ small, $np$ moderate**, $C_n^k p^k(1-p)^{n-k}\approx\dfrac{\lambda^k}{k!}e^{-\lambda}$ with $\lambda=np$. (Second half of Practice Problem 15: for 100 people the probability of exceeding the height limit is $p=0.0228$, very small; $\lambda=2.28$, and the Poisson approximation gives the probability that at most 2 people exceed it.)

## 2.4 Continuous case: the density function $f(x)$

**Definition**: $F(x)=\displaystyle\int_{-\infty}^{x}f(t)\,dt$. Two iron rules: $f(x)\ge0$ and $\int_{-\infty}^{+\infty}f(x)\,dx=1$.

Three things that must be burned into memory:

1. **$F'=f$**: $F$ is the integral of $f$, and $f$ is the derivative of $F$. “From $F$ to density = differentiate piecewise” (Practice Problem 9); “from $f$ to $F$ = integrate piecewise” (Practice Problems 10, 11). These are inverse operations and are always tested.
2. **$P_{\{X=a\}}=0$**: for a continuous variable, the probability of any single point is 0! Therefore
$$P_{\{a\le X\le b\}}=P_{\{a<X<b\}}=F(b)-F(a)$$
**Whether the endpoints are included makes no difference at all** — this is the watershed between continuous and discrete variables, and true/false questions love it.
3. **To find a parameter $A$, always use normalization $\int=1$**.

**Practice Problem 10, worked**: $f(x)=A\sin x$ ($0\le x\le\pi$, zero elsewhere).
- **(1)** Normalize: $\int_0^\pi A\sin x\,dx=2A=1 \Rightarrow A=\frac12$.
- **(2)** Integrate piecewise: $F(x)=\dfrac{1-\cos x}{2}$ ($0<x<\pi$), with 0 and 1 appended at the two ends.
- **(3)** $P_{\{\frac\pi2\le X\le\frac{3\pi}4\}}=F\!\left(\frac{3\pi}4\right)-F\!\left(\frac\pi2\right)=\dfrac{\sqrt2}4$.

## 2.5 Three common continuous distributions (the normal is the top priority)

**Uniform $U(a,b)$**: the density is flat on the interval, $f=\frac{1}{b-a}$.
> 🗣️ This is the chapter-1 geometric model in disguise: probability depends only on **length**, not on position.

**Exponential $E(\lambda)$**: $f(x)=\lambda e^{-\lambda x}$ ($x>0$), $F(x)=1-e^{-\lambda x}$.
> 🗣️ The specialist for lifetimes (bulbs, electronic components). Its signature trick is **memorylessness**: $P_{\{X>s+t|X>s\}}=P_{\{X>t\}}$, the “forever young” distribution. Useful result: $P_{\{X>t\}}=e^{-\lambda t}$.

**Normal $N(\mu,\sigma^2)$**: bell-shaped curve, axis of symmetry at $\mu$; larger $\sigma$ means a shorter, wider bell.
- **Standardization is the single most important move**: if $X\sim N(\mu,\sigma^2)$, then
$$Z=\frac{X-\mu}{\sigma}\sim N(0,1)$$
and then **every probability becomes a table lookup**:
$$P_{\{a<X<b\}}=\Phi\!\left(\frac{b-\mu}{\sigma}\right)-\Phi\!\left(\frac{a-\mu}{\sigma}\right)$$

- Two table skills: $\Phi(-x)=1-\Phi(x)$ (turn negatives positive), and the 3σ rule (68.26% / 95.45% / 99.73%).

**Practice Problem 13, worked**: $X\sim N(5,4)$ (note that 4 is **$\sigma^2$**, so $\sigma=2$!). Find $a$ such that $P_{\{X<a\}}=0.903$.
Standardize: $\Phi\!\left(\frac{a-5}{2}\right)=0.903$; the table gives 1.3 for 0.903, so $a=7.6$.
(Part (2) uses symmetry: $P_{\{|X-5|>a\}}=2[1-\Phi(a/2)]=0.01 \Rightarrow \Phi(a/2)=0.995 \Rightarrow a=5.16$.)

> ⚠️ Two high-frequency traps: ① in $N(5,4)$, 4 is the variance, so $\sigma=2$ — do not divide by 4; ② when reversing a probability to find $x$, read the table **from the inside out** (you must know lookups such as 0.995 → 2.58).

## 2.6 Distribution of a function of a random variable: $Y=g(X)$ (Practice Problems 16–20 all live here)

**Discrete case: change values + merge probabilities (3 steps)**: ① compute each $g(x_i)$; ② sort and merge equal values; ③ add the corresponding probabilities.
(Practice Problem 16: $X$ ranges over the positive integers with $P_{\{X=k\}}=2^{-k}$, and $Y=\sin\frac{\pi X}2$ cycles through 1, 0, −1, 0; group by $k\bmod 4$ and sum geometric series.)

**Continuous case: choose one of two routes**

🛠️ **Route A: the distribution-function method (universal)** — three steps:
$$F_Y(y)=P_{\{Y\le y\}}=P_{\{g(X)\le y\}}\;\xrightarrow{\text{solve for }X}\;P_{\{X\in\text{some interval}\}}=F_X(\cdots)\;\xrightarrow{\text{differentiate}}\;f_Y(y)$$
The core idea: **translate $\{g(X)\le y\}$ into an inequality for $X$**, then apply what you already know.

Practice Problem 20 ($Y=\min(X,2)$, $X\sim E(3)$):

- $y<0$: impossible → 0;
- $0\le y<2$: $\{\min(X,2)\le y\}$ is equivalent to $\{X\le y\}$ → $1-e^{-3y}$;
- $y\ge2$: the minimum is always $\le2$, so the event is certain → 1.

$F$ **jumps suddenly to 1 at $y=2$** — $Y$ becomes a mixed type that is “partly continuous, partly a jump”. That is exactly the exam point!

⚙️ **Route B: the formula method (requires $g$ strictly monotone)**:
$$f_Y(y)=f_X\big(h(y)\big)\cdot\big|h'(y)\big|$$
where $h(y)$ is the inverse function. In plain words: **the density follows the inverse function and is multiplied by the stretch factor**.

- Practice Problem 18 ($Y=e^{-X}$): strictly decreasing, inverse $x=-\ln y$, $|h'|=1/y$, range $e^{-1}<y<1$, giving $f_Y(y)=-\dfrac{2\ln y}{y}$.
- Practice Problem 19 ($Y=\ln X$): strictly increasing, $dx/dy=e^y$, giving $f_Y(y)=\dfrac{2e^y}{\pi(1+e^{2y})}$.

> ⚠️ **Must-know trap**: the formula method fails when $g$ is not monotone! In Practice Problem 17 ($Y=\cos X$, $X\sim U(-\frac\pi2,\frac\pi2)$), cos is **not monotone** and the inverse has two branches ($x=\pm\arccos y$). **Each branch contributes a density term, then add them**: $f_Y(y)=\dfrac{2}{\pi\sqrt{1-y^2}}$. Likewise, for $X\sim N(0,1)$ and $Y=X^2$, you must return to Route A.

## Chapter 2 must-know checkpoint list

| # | Topic | One-line pattern | Practice problems |
|---|---|---|---|
| 1 | Find the PMF | list values → count probabilities → let $\sum=1$ catch the last | 1, 2, 3, 4 |
| 2 | PMF ⇄ distribution function | accumulate $F$ segment by segment (staircase); jump height $=P_{\{X=c\}}$ | 2, 3, 4, 7 |
| 3 | Determine parameters from F | $F(-\infty)=0$, $F(+\infty)=1$, continuous everywhere | 7, 8 |
| 4 | f ⇄ F | differentiate/integrate piecewise | 9, 10, 11 |
| 5 | Determine parameters from f | normalize $\int f=1$ | 10, 11 |
| 6 | Common discrete distributions | binomial, Poisson, hypergeometric, geometric — recognize the scenario | 5, 6, 12 |
| 7 | Normal standardization | $Z=\frac{X-\mu}\sigma$ + table + $\Phi(-x)=1-\Phi(x)$; do not divide by the variance | 13, 14, 15 |
| 8 | Poisson approximation | large n, small p → $\lambda=np$ | 15 |
| 9 | Function distribution (discrete) | change values, merge probabilities | 16 |
| 10 | Function distribution (continuous) | monotone → formula $f(h(y))\,\lvert h'(y)\rvert$; non-monotone/mixed → distribution-function method | 17, 18, 19, 20 |

> 🗣️ Chapter summary: **for discrete variables grab the PMF (a table), for continuous variables grab the density (a curve), and for both grab $F$ (a master key). To find parameters, use normalization or the two ends of $F$; to compute probabilities, use $F$ or the normal table; when changing variables, first think “flip the inequality”.**

---

# Chapter 3 Multidimensional Random Variables and Their Distributions

> **Chapter 2 registered one person; Chapter 3 registers a pair of partners.** There is only one real difficulty: the individual probabilities of $X$ and $Y$ are clear (marginal distributions), but **their joint law (the joint distribution) is the protagonist** — and the marginals cannot determine the joint. That is the soul of every question in this chapter.

| Chapter 2 | Chapter 3 | Upgrade |
|---|---|---|
| PMF $p$ | **Joint PMF** $p_{ij}$ | A row × column table |
| Density $f(x)$ | **Joint density** $f(x,y)$ | A height over an area |
| Distribution function $F(x)$ | **Joint distribution function** $F(x,y)$ | $P_{\{X\le x,\ Y\le y\}}$ |
| Independence | **Independence of random variables** | Verify cell by cell in the table |

## 3.1 Joint PMF: a two-dimensional table (Practice Problems 1–5 all build this table)

The joint PMF of a discrete pair $(X,Y)$ is a table: each cell contains $P_{\{X=x_i,\ Y=y_j\}}$, and all cells sum to 1.

**Practice Problem 1 (with vs. without replacement, the chapter's classic comparison), worked**: a box has 2 red and 10 white balls; draw twice. $X=$ whether the first draw is red, $Y=$ whether the second draw is red (0/1).

- **(1) With replacement**: the draws do not affect each other (independent), so multiply cell by cell:
$$P_{\{X=1,Y=1\}}=\frac{2}{12}\times\frac{2}{12}=\frac{1}{36}$$

- **(2) Without replacement**: the second draw's probability depends on the first result; use the multiplication rule:
$$P_{\{X=1,Y=1\}}=\frac{2}{12}\times\frac{1}{11}=\frac{1}{66}$$

The **marginals are exactly the same** in both cases ($P_{\{X=1\}}=P_{\{Y=1\}}=\frac16$), but the **joint distributions are completely different**!

> 🗣️ This problem is the eye of the whole chapter: **knowing only the individual behavior of X and Y (the marginals) cannot determine their joint pattern.** The joint distribution hides the information about how strongly the two are related.

**How to build a joint table (the pattern of Practice Problem 2)**: given the marginals and then the conditionals, fill cell by cell with the multiplication rule:
$$p_{ij}=P_{\{X=x_i\}}\cdot P_{\{Y=y_j|X=x_i\}}$$

**Multi-category draws with replacement (Practice Problem 4)**: draw 5 items from three categories with replacement; the joint law is a trinomial distribution:
$$p_{ij}=\frac{5!}{i!\,j!\,(5-i-j)!}\,0.3^i\,0.5^j\,0.2^{5-i-j}$$

**Multi-category draws without replacement (Practice Problem 5)**: the joint law is the three-category extension of the hypergeometric:
$$P_{\{X=i,Y=j\}}=\frac{C_2^i C_7^j C_1^{3-i-j}}{C_{10}^3}$$
(Choose $i$ first-grade items × $j$ second-grade items × the rest from defective items. **Do not forget the constraints** $i+j\le3$, $j\le 2-i$, etc. — this is the easiest place to miss cells.)

## 3.2 Marginal distributions: “flatten the other dimension”

**Discrete case**: just **row sums and column sums**. The marginal of $X$ = sum each **row**; the marginal of $Y$ = sum each **column**.

**Continuous case**: **integrate out** the other variable:
$$f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\,dy \qquad f_Y(y)=\int_{-\infty}^{+\infty}f(x,y)\,dx$$

> 🗣️ In plain words: to keep only $X$'s distribution, take the fixed vertical line at $x$ and “smear and sum” $f$ along the $y$ direction.

**Practice Problem 6, worked**: $f(x,y)=2x^2+\dfrac{xy}{3}$ ($0<x<1$, $0<y<2$):
$$f_X(x)=\int_0^2\left(2x^2+\frac{xy}{3}\right)dy=4x^2+\frac{2x}{3}$$
When integrating over $y$, treat $x$ as a constant — pure integration practice.

> ⚠️ **Must-know trap (true/false level)**: **knowing the marginals ≠ knowing the joint**. In Practice Problem 1 the marginals are identical with and without replacement; in the bivariate normal, different $\rho$ gives different joints while the marginals stay the same. Conversely, “$X$ and $Y$ are each normal” does **not** imply that $(X,Y)$ is bivariate normal.

## 3.3 Conditional distributions: fix one variable and look at a “table slice” of the other

For the discrete case, one sentence:
$$P_{\{Y=y_j|X=x_i\}}=\frac{p_{ij}}{p_{i\cdot}}\quad(\text{this cell ÷ the row sum containing it})$$

> 🗣️ In plain words: given $X=x_i$, the world shrinks to row $i$. The distribution of $Y$ is then this row renormalized (divide by the row sum so it adds to 1).

For the continuous case it is exactly the same; a “row” becomes a “vertical slice”:
$$f_{Y|X}(y|x)=\frac{f(x,y)}{f_X(x)}$$
Putting it back together gives the two-dimensional multiplication rule: **$f(x,y)=f_X(x)\cdot f_{Y|X}(y|x)$** (Practice Problem 12 gives the conditional density first, then multiplies by the marginal to recover the joint).

**Practice Problem 11, worked (solving equations on a contingency table)**: from $P_{\{Y=1|X=0\}}=\frac12$ we get $\frac{b}{a+b}=\frac12\Rightarrow a=b$; from $P_{\{X=1|Y=0\}}=\frac13$ we get $\frac{c}{a+c}=\frac13\Rightarrow a=2c$; adding the requirement that the whole table sums to 1 gives $a=0.2,\ b=0.2,\ c=0.1$. — **A conditional probability on a table is just “cell ÷ row sum (or column sum)”.**

## 3.4 Independence: the two-dimensional version of “no influence on each other”

**Definition**: $p_{ij}=p_{i\cdot}\,p_{\cdot j}$ (discrete); $f(x,y)=f_X(x)f_Y(y)$ (continuous).

Three exam-room methods for testing independence (in order of least effort):

1. **Look for a zero cell**: if one cell is 0 while its row and column sums are both nonzero → **immediately not independent** ($0\ne$ row × column). (Practice Problem 2 gives the answer in one second.)
2. **Look at the shape of the support**: if the nonzero region (support) of the joint density is **not a rectangle** (triangle, disk, etc.) → **immediately not independent** (the support of a product of marginals is always a rectangle). (Practice Problem 10's triangle and Problem 7's disk are settled instantly this way.)
3. **Hard-verify a point or two**: only when the support is a rectangle, pick a cell or two and check $p_{ij}\overset{?}{=}p_{i\cdot}p_{\cdot j}$.

**Must-know conclusions (frequent multiple-choice items)**:
- **Bivariate normal: $X$ and $Y$ are independent $\Leftrightarrow\rho=0$** (zero correlation).
- For general distributions, “$\rho=0$ (uncorrelated)” does **not** imply independence! The bivariate normal is a special case.
- For a uniform distribution on a disk, $X$ and $Y$ are **not independent** (the support is a disk, not a rectangle).

## 3.5 Two must-know operations with joint densities (the workhorses of continuous calculations)

**Operation 1: find parameters → normalize**
$$\iint_{\text{whole plane}}f(x,y)\,dxdy=1$$
Integrate only over the **support** (outside it $f=0$). If the support is a disk, use **polar coordinates** (replace $dxdy$ with **$r\,dr\,d\theta$** — do not forget the factor $r$!).

**Practice Problem 7, worked**: $f=C\sqrt{R^2-x^2-y^2}$ ($x^2+y^2<R^2$):
$$1=C\int_0^{2\pi}\!\!\int_0^R\sqrt{R^2-r^2}\;r\,dr\,d\theta=\frac{\pi C R^3}{3}\;\Rightarrow\;C=\frac{3}{\pi R^3}$$

**Operation 2: find probabilities → double integral over a region**
$$P_{\{(X,Y)\in G\}}=\iint_{G\cap\text{support}}f(x,y)\,dxdy$$
Draw the picture first! The intersection of $G$ and the support determines the integration limits. Practice Problem 9 ($P_{\{X+Y\le z\}}$ over a triangular region) and Problem 6 ($P_{\{X+Y\ge1\}}$) all follow “draw → set limits → integrate”.

## 3.6 Distribution of a function of two variables $Z=g(X,Y)$ (the main battlefield of Practice Problems 14–20)

**Discrete case: the same three steps (list → change values → merge)**

Substitute each $(x_i,y_j)$ into $g$ to get $z$, and add the probabilities of equal $z$ values. For example, for $Z=X+Y$, add all cells on each anti-diagonal (same $i+j$).

**Continuous case: two must-know weapons**

⚙️ **Weapon 1: convolution formula (for $Z=X+Y$ when $X$ and $Y$ are independent)**
$$f_Z(z)=\int_{-\infty}^{+\infty}f_X(x)\,f_Y(z-x)\,dx$$

> 🗣️ In plain words: slide a mirrored copy of $Y$'s density to position $z-x$, multiply the two densities, and integrate. **The hardest part is the integration limits**: $f_Y(z-x)$ is nonzero only when $0<z-x<\cdots$; solving for $x$ gives the limits — **draw the picture to set them**.

Practice Problem 14(6): $f=3x$ on the triangular support $0\le y\le x\le1$. In the convolution, the condition $0<z-x<x$ gives $x\in[\frac z2,\min(z,1)]$; integrating piecewise gives $f_Z=\frac98 z^2$ ($0<z<1$) and $\frac38(4-z^2)$ ($1\le z<2$).

**Golden pairs (memorize these results)**:
- A sum of independent normals is normal: if $X\sim N(\mu_1,\sigma_1^2)$ and $Y\sim N(\mu_2,\sigma_2^2)$ are independent, then $X+Y\sim N(\mu_1+\mu_2,\ \sigma_1^2+\sigma_2^2)$ (**variances add**!).
- A sum of independent Poissons is Poisson (parameters add); a sum of independent binomials is binomial. This is called **additivity**.

🔧 **Weapon 2: the max/min formulas (for independent variables)** — do not reverse the directions:

$$\boxed{\;F_{\max}(z)=F_X(z)\,F_Y(z)\;} \qquad \boxed{\;F_{\min}(z)=1-[1-F_X(z)]\,[1-F_Y(z)]\;}$$

> 🗣️ Memory: **max ≤ z = “both ≤ z”** (both behave, so multiply); **min > z = “both > z”** (both exceed), then take the complement $1-$.
> For $n$ independent identically distributed variables: $F_{\max}=[F(z)]^n$, $F_{\min}=1-[1-F(z)]^n$.

Practice Problem 18, worked ($X,Y$ i.i.d. $U(0,2)$):

- max: $F_{\max}(z)=\left(\frac z2\right)^2$, derivative $f_{\max}=\frac z2$; check at $z=1$: max ≤ 1 = “both ≤ 1” = $\frac14$ ✓.
- min: $F_{\min}(z)=1-\left(1-\frac z2\right)^2$, derivative $f_{\min}=\frac{2-z}{2}$.

**Standard application (Course Example 1.20)**: two components have independent exponential lifetimes with parameters $\alpha$ and $\beta$:
- **Series** system lifetime = min: $1-e^{-(\alpha+\beta)z}$ (parameters add — still exponential!).
- **Parallel** system lifetime = max: $(1-e^{-\alpha z})(1-e^{-\beta z})$.

> This is exactly isomorphic to Chapter 1's “series multiplies, parallel complements”; only the objects have changed from events to distributions.

**Practice Problem 17 (distance distribution), a small trick**: $X=|U-V|$ with $U,V$ independent uniform. This is really Chapter 1's geometric model: inside the square, $|u-v|\le x$ is a band, and $F_X(x)=1-\dfrac{(a-x)^2}{a^2}$; differentiating gives $f_X(x)=\dfrac{2(a-x)}{a^2}$.

**Practice Problem 20 (discrete × continuous mixture)**: $Z=X+Y$, where $X$ is discrete ($0/1/2$ each with probability $\frac13$) and $Y$ is continuous. Use the **law-of-total-probability idea**:
$$f_Z(z)=\tfrac13 f_Y(z)+\tfrac13 f_Y(z-1)+\tfrac13 f_Y(z-2)$$
Add the three shifted density pieces — treat each discrete value as a separate “branch”.

## Chapter 3 must-know checkpoint list

| # | Topic | One-line pattern | Practice problems |
|---|---|---|---|
| 1 | Joint PMF | independent = multiply cells; dependent = fill with the multiplication rule; multi-category = multinomial/hypergeometric extension | 1, 2, 4, 5 |
| 2 | Marginal distributions | row/column sums; integrate out the other variable in the continuous case | 1, 5, 6, 10, 13 |
| 3 | Conditional distributions | cell ÷ row sum (column sum); $f_{Y\mid X}=f/f_X$ | 5(4), 11, 12, 13, 14 |
| 4 | Testing independence | ① zero cell → instant; ② non-rectangular support → instant; ③ verify $p_{ij}=$ row × column | 1, 2, 5, 6, 8, 10, 13, 14 |
| 5 | Parameters from a density | normalize over the support; polar coordinates on a disk (include r) | 7, 10 |
| 6 | Region probabilities | draw, set limits, double integral | 6, 7, 9, 12 |
| 7 | Marginals ≠ joint | same marginals can hide different joints; bivariate normal $\rho=0\Leftrightarrow$ independence (special case) | 1, true/false |
| 8 | Distribution of a sum (convolution) | $f_Z=\int f_X(x)f_Y(z-x)dx$; draw to set the limits | 14(6), 15, 16, 19 |
| 9 | max/min | $F_{\max}=F_X\cdot F_Y$; $F_{\min}=1-(1-F_X)(1-F_Y)$ | 18 |
| 10 | Mixed type | discrete × continuous: weight, shift, and add | 20 |

> 🗣️ Chapter summary: **everything starts from the joint table (or joint density); marginal = flatten, conditional = slice and renormalize, independence = factor back into a product; computing a probability = draw and integrate; changing a function = list and merge (discrete) or convolution/max-min (continuous).**

---

# Chapter 4 Numerical Characteristics of Random Variables

> 🗣️ Set up the framework first: take two photographs of a random variable —
> **E(X) (expectation) = where the center of mass is**; **D(X) (variance) = how far it spreads from the center**; **Cov, ρ (covariance, correlation coefficient) = how strongly two variables move together**.
> 90% of this chapter is computing these three quantities and using their properties. It has the **smallest computational load** and the densest formula sheet in the course.

## 4.1 Mathematical expectation E(X): a weighted average

**Definition**:
- Discrete: $E(X)=\sum_k x_k p_k$ — each value × the probability of taking it, summed.
- Continuous: $E(X)=\int_{-\infty}^{+\infty}x f(x)\,dx$.

> 🗣️ **Not an ordinary average, but an average weighted by probability.** In the course's opening example, balls of mass $p_k$ are placed along a rod; the center of mass is $E(X)$. For a die, $E(X)=3.5$ — a value the die never shows, yet the center of mass can perfectly well lie between two faces.

**⚠️ Existence of expectation (multiple-choice/true-false)**: the definition requires the series/integral to **converge absolutely**. The classic counterexample is the **Cauchy distribution** $f(x)=\frac{1}{\pi(1+x^2)}$, whose expectation **does not exist**.

**The most important theorem of the chapter: the expectation of a function does not require the distribution of Y!**
$$E[g(X)]=\sum_k g(x_k)\,p_k \quad\text{(discrete)}\qquad E[g(X)]=\int g(x)f(x)\,dx \quad\text{(continuous)}$$

> 🗣️ To compute $E(X^2)$, $E(\sin X)$, or $E(\sqrt X)$, **you do not need the distribution of $X^2$ first**; use the distribution of $X$, replace each value by $g(x)$, and weight. — The key to half the problems in this chapter (Practice Problems 2, 10, 11, 15).

**Three properties of expectation**:
1. **Linearity (the most useful!)**: $E(aX+bY)=aE(X)+bE(Y)$ — **independence is not required!**
2. Only under independence does $E(XY)=E(X)E(Y)$ hold (the contrast with “no independence needed” is a true/false favorite).
3. Constants come straight out: $E(C)=C$.

**Practice Problem 4, worked (the power of linearity)**: four balls are drawn with replacement four times; what is the expected sum of the numbers? Each $X_i$ is uniform on 1–9:
$$E(X)=E(X_1)+\cdots+E(X_4)=4\times\frac{1+9}{2}=20$$
**Independence was never used** — linearity of expectation holds for any variables. That is what makes it more convenient than variance.

**Standard application (group testing, Course Example 1.4)**: $N$ people are tested for blood; group them $k$ at a time, and if a group is positive, test each person individually. Tests per person:
$$E(X)=q^k\cdot1+(1-q^k)(k+1)=1-q^k+\frac1k \qquad(q=1-p)$$
Choose $k$ to minimize it → the number of tests drops sharply. **“Write the PMF first, then apply the definition”** is the skeleton of every expectation application (investment decision: $E=8\times0.3-2\times0.7=1$ ten-thousand > 0.5 from a bank, so invest).

## 4.2 Variance D(X): amount of spread

**Definition**: $D(X)=E\{[X-E(X)]^2\}$

**Computational formula (the most frequently used in the chapter)**:
$$\boxed{D(X)=E(X^2)-[E(X)]^2}$$

> 🗣️ In plain words: “expectation of the square” minus “square of the expectation”. **First $E(X^2)$, then $(EX)^2$; reversing the order is always wrong.** (The difference $D=E(X^2)-(EX)^2\ge0$ corresponds exactly to the mean inequality.)

**Standard deviation**: $\sigma(X)=\sqrt{D(X)}$, in the same units as $X$.

**Four properties of variance (a true/false minefield)**:
1. $D(C)=0$ (a constant does not fluctuate).
2. **$D(CX)=C^2D(X)$** (square it! $D(2X)=4D(X)$, not twice — a high-frequency trap).
3. **$D(X\pm Y)=DX+DY\pm2Cov(X,Y)$**; when $X,Y$ are independent (or uncorrelated), the cross term vanishes: $D(X+Y)=DX+DY$, and $D(X-Y)=$ **$DX+DY$** (when independent, the variance of a difference is also a **sum**! high-frequency trap).
4. $D(X)=0 \Leftrightarrow X$ is almost surely constant.

**Standardization**: $X^*=\dfrac{X-E(X)}{\sqrt{D(X)}}$ gives $E(X^*)=0$, $D(X^*)=1$.

## 4.3 Expectation and variance table for common distributions (memorize — direct fill-in-the-blank material)

| Distribution | Notation | E(X) | D(X) |
|---|---|---|---|
| 0–1 | — | p | $p(1-p)$ |
| Binomial | $b(n,p)$ | **np** | **np(1−p)** |
| Poisson | $P(\lambda)$ | **λ** | **λ** |
| Geometric | $Ge(p)$ | **1/p** | **(1−p)/p²** |
| Uniform | $U(a,b)$ | (a+b)/2 | **(b−a)²/12** |
| Exponential | $E(\lambda)$ | **1/λ** | **1/λ²** |
| Normal | $N(\mu,\sigma^2)$ | μ | σ² |

> 🗣️ Memory tricks: binomial = sum of $n$ independent 0–1 variables (both E and D scale by $n$); Poisson's λ “plays both roles”; geometric needs $1/p$ trials per success on average; uniform variance = interval length² ÷ 12; exponential mean = standard deviation = 1/λ.

**Practice Problem 6, worked**: the number of occurrences in one trial is $X\sim b(1,p)$, so $D(X)=p(1-p)\le\frac14$. The proof is just the mean inequality: $p$ and $1-p$ sum to 1, so their product is maximized at $p=\frac12$, with maximum $\frac14$.

**Practice Problem 5, worked (recognizing a distribution is a superpower)**: $P_{\{X=k\}}=\dfrac{a^k}{(1+a)^{k+1}}$ ($k=0,1,2,\dots$). Rewrite it as $\dfrac{a}{1+a}\cdot\left(\dfrac{a}{1+a}\right)^k$ — this is a **geometric distribution counting from 0**: $q=\frac{a}{1+a}$, $p=\frac{1}{1+a}$, so $E(X)=\frac qp=a$, $D(X)=a^2+a$. **Recognize the distribution and copy the table** — ten times faster than summing the series by hand. (Practice Problems 1, 11, 18 are all “recognize the distribution” problems.)

## 4.4 Covariance and correlation coefficient: do the two variables “click”?

**Covariance**:
$$Cov(X,Y)=E\{[X-E(X)][Y-E(Y)]\}=E(XY)-E(X)E(Y)$$

> 🗣️ In plain words: subtract each center, multiply the paired deviations, and average. **Moving together → positive; moving oppositely → negative; unrelated → tends to 0.** For computations use $E(XY)-EX\cdot EY$.

**Key use — variance of a sum**:
$$D(X+Y)=DX+DY+2\,Cov(X,Y)$$

**Properties of covariance (together called “bilinearity”, the engine of Practice Problems 16 and 17)**:
- $Cov(aX,bY)=ab\,Cov(X,Y)$
- $Cov(X_1+X_2,\,Y)=Cov(X_1,Y)+Cov(X_2,Y)$
- If independent, $Cov=0$; covariance with a constant is 0; $Cov(X,X)=DX$.

**Correlation coefficient** (covariance with the units removed):
$$\rho_{XY}=\frac{Cov(X,Y)}{\sqrt{D(X)D(Y)}} \qquad |\rho|\le1$$

> 🗣️ $|\rho|=1 \Leftrightarrow Y=aX+b$ exactly linear; $\rho=0$ = **no linear relationship**. ρ measures only the strength of **linear** association.

**Three-step standard calculation (Practice Problems 12 and 13; the template for the chapter's big questions)**:
① Find the marginals first → $E(X)$, $E(X^2)$ (recover $D$ from $D=E(X^2)-(EX)^2$); ② compute $E(XY)$ from the joint (weight cells in the discrete case, double integral in the continuous case); ③ $Cov=E(XY)-EX\cdot EY$, $\rho=Cov/\sqrt{DX\cdot DY}$.

**Practice Problem 17, worked (pure algebra)**: $X,Y$ independent, $DX=1$, $DY=4$, $U=X-2Y$, $V=2X-Y$. Find $\rho_{UV}$. Expand bilinearly:
$$Cov(U,V)=Cov(X-2Y,\,2X-Y)=2DX\underbrace{-4Cov(Y,X)}_{0}-\underbrace{Cov(X,Y)}_{0}+2DY=2+8=10$$
$$D(U)=DX+4DY=17,\quad D(V)=4DX+DY=8\;\Rightarrow\;\rho=\frac{10}{\sqrt{136}}=\frac{5}{\sqrt{34}}$$
— No joint distribution is needed; this is pure covariance algebra. **In $Cov$, constants and cross terms of independent variables vanish immediately.**

**Practice Problem 19, worked (completing the square for an extremum)**: $W=(aX+3Y)^2$, $EX=EY=0$, $DX=4$, $DY=16$, $\rho=-0.5$. Convert to a variance first: $E(W)=D(aX+3Y)=4a^2+6a\cdot Cov+144$, where $Cov=\rho\sqrt{DX\cdot DY}=-0.5\times8=-4$:
$$E(W)=4a^2-24a+144=4(a-3)^2+108$$
The minimum is 108 at $a=3$. — **When $E(X)=0$, $E(X^2)=D(X)$**; this conversion plus completing the square is a fixed routine.

## 4.5 The biggest conceptual trap in the chapter: uncorrelated ≠ independent

The logical chain (true/false questions test exactly these four statements):

1. **Independent ⇒ uncorrelated** (under independence $E(XY)=EX\cdot EY$, so Cov=0) ✅
2. **Uncorrelated ⇏ independent** ❌ (counterexample below)
3. **Correlated ⇒ not independent**
4. **$\rho=\pm1 \Rightarrow$ not independent** (perfectly linearly tied)

**Classic counterexample**: $X\sim U(0,2\pi)$, $Y=\sin X$. $Cov(X,Y)=0$ (uncorrelated), yet $Y$ is completely determined by $X$ — **the relationship is extremely tight, just not “linear”.** Practice Problem 14 ($Y=|X-1|$, $X\sim U(0,2)$) is exactly this model.

**The only exception (memorize)**: **for a bivariate normal distribution, “uncorrelated” ⟺ “independent”** (the parameter ρ is both the correlation coefficient and the controller of the joint shape).

**Practice Problem 20 is built on this trap**: for which $a$ are $X$ and $Y=|X-a|$ uncorrelated? Integrate piecewise to get Cov=0 → solve $a=\frac12$. — For “find $a$ so they are uncorrelated” problems: **express Cov as a function of $a$ and set it to 0**.

## 4.6 Three useful results worth picking up

1. **A linear combination of normals is still normal**: if $X\sim N(\mu_1,\sigma_1^2)$ and $Y\sim N(\mu_2,\sigma_2^2)$ are independent, then
$$aX+bY+c\sim N(a\mu_1+b\mu_2+c,\ a^2\sigma_1^2+b^2\sigma_2^2)$$
Practice Problem 29: $Z=3X-2Y-10\sim N(20,25)$, $P_{\{Z>10\}}=1-\Phi\left(\frac{10-20}5\right)=\Phi(2)=0.9772$. **Expectations add linearly, variances add as squares, and a minus sign still adds the variance.**
2. **Probability integral transform**: for a continuous $X$, the distribution function $F(X)$ is always $\sim U(0,1)$, so $E(F(X))=\frac12$ (second half of Practice Problem 18).
3. **Recognize a distribution from $F$** (Practice Problem 18): $F(x)=x/4$ ($0<x<4$) → linear → $X\sim U(0,4)$, $E(X)=2$.

## Chapter 4 must-know checkpoint list

| # | Topic | One-line pattern | Practice problems |
|---|---|---|---|
| 1 | Expectation definition + linearity | weighted average; linearity **needs no independence**; only independence gives $E(XY)=EX\cdot EY$ | 3, 4 |
| 2 | Expectation of a function | do not find Y's distribution; substitute g into X's distribution | 2, 10, 11, 12, 15 |
| 3 | Variance computation | $D=E(X^2)-(EX)^2$; $D(CX)=C^2D(X)$; when independent $D(X-Y)=DX+DY$ | 6, 7, 8, 13 |
| 4 | Recognize distribution, copy table | Ge(1/p), U((b−a)²/12), E(1/λ), P(λ), b(np) | 1, 5, 11, 18 |
| 5 | Recover parameters | normalization + E(X) (+ probability conditions) as simultaneous equations | 7, 8 |
| 6 | Expectation of max/min | find the max/min distribution first, then its expectation; two-value variables are instant | 9 |
| 7 | Covariance | $Cov=E(XY)-EX\cdot EY$; bilinear expansion; independent cross terms vanish | 12, 13, 16, 17 |
| 8 | Correlation coefficient | $\rho=Cov/\sqrt{DX\cdot DY}$; the three-step routine produces ρ | 13, 14, 17 |
| 9 | Uncorrelated ≠ independent | independent ⇒ uncorrelated, not conversely; equivalent only for bivariate normal | 14, 20 |
| 10 | Extrema/equations | when E=0, $E(W)=D(W)$; complete the square; solve Cov=0 for a | 19, 20 |
| 11 | Linear combination of normals | $aX+bY+c\sim N(a\mu_1+b\mu_2+c,\ a^2\sigma_1^2+b^2\sigma_2^2)$ | Problem 29 type |

> 🗣️ Chapter summary: **every computation returns to “weight by probability” (Σp or ∫f); D uses $E(X^2)-(EX)^2$; Cov uses $E(XY)-EX\cdot EY$; independence controls products and variance splitting, linearity controls expectations; uncorrelated ≠ independent, except for the bivariate normal.**

---

# Chapter 5 Laws of Large Numbers and the Central Limit Theorem

> **Law of large numbers**: “with many trials, the frequency settles down to the probability and the average settles down to the expectation.” (Qualitative.)
> **Central limit theorem**: “a pile of independent small factors, added together, looks normal.” (Quantitative — this is what all the calculations rely on.)
> This chapter has the fewest concepts and the shortest questions — a standard source of free marks.

## 5.1 Chebyshev's inequality: estimate probabilities without knowing the distribution

$$P_{\{|X-E(X)|\ge\varepsilon\}}\le\frac{D(X)}{\varepsilon^2} \qquad\Longleftrightarrow\qquad P_{\{|X-E(X)|<\varepsilon\}}\ge1-\frac{D(X)}{\varepsilon^2}$$

> 🗣️ In plain words: whatever $X$'s temperament, **the probability that it strays far from its center $E(X)$ (by more than ε) is at most $D/\varepsilon^2$**. The smaller the variance (the more concentrated), the smaller the chance of straying.
> Selling point: **no distribution information is needed**; as long as E and D exist, you get a bound. Price: it is crude (for a normal, the true probability beyond 3σ is 0.27%, while Chebyshev only gives 1/9≈11%), but exams want exactly this crude bound.

**Three-step method (Practice Problems 1, 2, 4, 5 all follow one template)**:
① Compute $E(X)$ and $D(X)$ (recognize the distribution and copy the table, or integrate);
② **Center the event in the problem** — rewrite it as $|X-E(X)|<\varepsilon$ (this is the soul of the method);
③ Apply the inequality for a lower bound.

**Practice Problem 4, worked**: flip a coin 1000 times. What is the minimum probability that the number of heads lies between 400 and 600?
$X\sim b(1000,\frac12)$: E=500, D=250. Rewrite $400<X<600$ as $|X-500|<100$:
$$P\ge1-\frac{250}{100^2}=0.975$$

**Practice Problem 5, worked**: roll a die 4 times and take the sum. For one roll E=7/2, D=35/12; independence gives E(X)=14, D(X)=35/3. The event $10<X<18$ is symmetric about 14 → $|X-14|<4$:
$$P\ge1-\frac{35/3}{16}=\frac{13}{48}$$
— **“Check whether the interval is symmetric about the expectation” is the standard centering move.**

**Practice Problem 1, full demonstration (including moments)**: $f(x)=xe^{-x}$ ($x>0$), $E(X)=2$, $E(X^2)=6$, $D(X)=2$; for a sum of $n$ variables E=2n, D=2n. The event $0<\Sigma<4n$ centers to $|\Sigma-2n|<2n$:
$$P\ge1-\frac{2n}{(2n)^2}=\frac{2n-1}{2n}$$

## 5.2 Laws of large numbers: frequency settles to probability, average settles to expectation

**Convergence in probability**: $X_n\xrightarrow{P}a$ means that as $n$ grows, the probability that $X_n$ is close to $a$ tends to 1. Note that it does **not** say $X_n$ is strictly equal to $a$; it says “the probability of straying tends to 0”.

**The three brothers in one sentence (true/false questions often ask “where do the conditions differ?”)**:

| Law | Statement | Conditions |
|---|---|---|
| **Bernoulli** | frequency $\frac mn\xrightarrow{P}p$ | $n$ Bernoulli trials |
| **Chebyshev** | $\bar X\xrightarrow{P}\mu$ | independent, **uniformly bounded variance** |
| **Khinchin** | $\bar X\xrightarrow{P}\mu$ | i.i.d., **only the expectation must exist** (no variance!) |

> 🗣️ Intuition: toss a coin ten thousand times and the proportion of heads is almost surely very close to ½; sample ten thousand items in a factory and the average is almost surely close to the true mean. Chapter 1 said “frequency fluctuates around p”; the law of large numbers makes that statement mathematical.

**Practice Problem 6 (proof template)**: the weighted average $Y_n=\frac{2}{n(n+1)}\sum iX_i$; prove $Y_n\xrightarrow{P}\mu$. The routine is fixed in three lines:
① Compute $E(Y_n)=\mu$; ② compute $D(Y_n)=\dfrac{2\sigma^2(2n+1)}{3n(n+1)}\to0$; ③ Chebyshev:
$$P_{\{|Y_n-\mu|\ge\varepsilon\}}\le\frac{D(Y_n)}{\varepsilon^2}\to0\;\Rightarrow\;Y_n\xrightarrow{P}\mu$$
**“Expectation unchanged + variance → 0 + Chebyshev”** — every proof of this type uses exactly these three steps.

## 5.3 Central limit theorem: everything ends in the normal (the computational core of the chapter)

**Lévy–Lindeberg (i.i.d. version)**: if $X_1,\dots,X_n$ are i.i.d. with E=μ and D=σ², then for sufficiently large $n$:
$$\sum_{k=1}^nX_k\approx N(n\mu,\ n\sigma^2) \qquad\Rightarrow\qquad Z=\frac{\sum X_k-n\mu}{\sqrt n\,\sigma}\approx N(0,1)$$

> 🗣️ In plain words: no matter what each $X_k$ looks like (die, exponential, Poisson … anything), **add up a large pile and the total is approximately normal**. That is why normal distributions are everywhere in reality: height = a sum of countless factors; measurement error = a sum of countless tiny disturbances.

**De Moivre–Laplace (the binomial special case, memorize directly)**:
$$X\sim b(n,p)\;\Rightarrow\;X\approx N\big(np,\ np(1-p)\big)$$

### The universal problem-solving template (almost all of Practice Problems 7–20)

**① Identify the model**: “number of successes in $n$ independent trials” → binomial; “sum of $n$ independent variables” → $\Sigma\sim N(n\mu,\ n\sigma^2)$.
**② Compute the total expectation and variance, then standardize**: $Z=\dfrac{X-np}{\sqrt{np(1-p)}}$ or $\dfrac{\Sigma-n\mu}{\sqrt n\sigma}$.
**③ Look up $\Phi$**: forward for a probability, or backward to solve for an unknown.

**Forward example (Practice Problem 7)**: each bag's weight is i.i.d. with E=4, D=2.25 (σ=1.5); the total weight of 100 bags is $\Sigma\approx N(400,\ 15^2)$:
$$P_{\{380\le\Sigma\le420\}}\approx\Phi\!\left(\frac{420-400}{15}\right)-\Phi\!\left(\frac{380-400}{15}\right)=2\Phi(1.33)-1\approx0.8164$$
(The interval is symmetric about the mean → $2\Phi(z)-1$ — the symmetry routine again.)

**Backward example (Practice Problem 10, theater seating)**: 1000 spectators choose randomly between theater A and theater B. How many seats $N$ should A have so that the probability of “turning away customers because the theater is full” is <1%? $X\sim b(1000,\frac12)$, E=500, σ=√250≈15.81:
$$P_{\{X>N\}}<0.01\;\Rightarrow\;\Phi\!\left(\frac{N-500}{15.81}\right)>0.99\;\Rightarrow\;\frac{N-500}{15.81}\ge2.33\;\Rightarrow\;N\ge537$$
— **The fixed posture for backward problems: turn the probability condition into $\Phi(z)\ge$ some value → look up z (0.99→2.33, 0.95→1.645, 0.975→1.96) → solve the inequality for N or n.**

**Practical word problems (different settings, identical skeleton)**:
- **Insurance losing money** (Practice Problem 17): first translate “losing money” — payout $2000X$ > revenue $400000$ ⟺ number of deaths $X>200$ — then standardize to get $P=1-\Phi(2.32)\approx0.0101$. **The first step is always translating plain words into an inequality.**
- **Component lifetime** (Practice Problem 20): one component has $E(\lambda=0.1)=10$, D=100; annual demand is 2448 hours; apply the CLT to the sum of $n$ components and solve $P_{\{\Sigma\ge2448\}}\ge0.95$ backward to get **n=272 components**, costing 272a yuan.
- **Packing to meet the quota** (Practice Problem 18): pack $n$ items with a 0.99 pass rate; require $P(\text{qualified count}\ge100)\ge0.95$; solve to get **n=103**.
- **Frequency estimation error** (Practice Problem 19): the frequency $\hat p\approx N\left(p,\frac{p(1-p)}n\right)$; with $p$ unknown, take the worst case **$p(1-p)\le\frac14$**, giving error $\varepsilon=\dfrac{1.96\times0.5}{\sqrt{395}}\approx$ **0.05**, hence $p\in[0.05,\,0.15]$.

> ⚠️ Two small traps: ① the course does not emphasize the continuity correction for the binomial approximation; follow the course's standard practice and standardize directly; ② when a backward problem produces a decimal, **round in the direction required by the question** — “at least 537 seats” (round up); the wrong direction invalidates the whole answer.

## Chapter 5 must-know checkpoint list

| # | Topic | One-line pattern | Practice problems |
|---|---|---|---|
| 1 | Chebyshev's inequality | compute E, D → center the event $\lvert X-EX\rvert<\varepsilon$ → apply $1-\dfrac D{\varepsilon^2}$ | 1, 2, 4, 5 |
| 2 | Convergence in probability | $P_{\{\lvert X_n-a\rvert<\varepsilon\}}\to1$; proof = E unchanged + D→0 + Chebyshev | 6 |
| 3 | The three laws of large numbers | frequency→probability, $\bar X\to\mu$; Khinchin needs only expectation, Chebyshev needs variance | concept questions |
| 4 | Two CLT formulas | $\Sigma\approx N(n\mu,\ n\sigma^2)$; binomial $\approx N(np,\ np(1-p))$ | 7, 8, 11–16 |
| 5 | Forward table lookup | standardize → difference of Φ; symmetric interval uses $2\Phi(z)-1$ | 7, 8, 13, 14 |
| 6 | Solve backward for N/n | $\Phi(z)\ge$ threshold → look up z (1.645/1.96/2.33) → solve inequality → round in the required direction | 3, 9, 10, 18, 20 |
| 7 | Translate the scenario | first turn “losing money / enough / short of seats” into an inequality, then apply the theorem | 17, 18, 20 |
| 8 | Frequency estimation | $\hat p\approx N(p,\ p(1-p)/n)$; unknown $p$ → use $p(1-p)\le\frac14$ | 19 |

> 🗣️ Chapter summary: **Chebyshev gives a bound (no distribution needed); the CLT gives an approximation (needs independence and large n). One governs “stability”, the other “looking normal”; solving a problem means: identify the model → compute the two totals → standardize → look up Φ.**

---

# Chapter 6 Basic Concepts of Mathematical Statistics

> **The first six chapters are probability theory**: the distribution is known → compute probabilities forward.
> **Now we enter mathematical statistics**: the distribution is unknown → draw a sample and **infer the population from the sample**.
> This chapter assembles the “toolbox” for that inference: a few terms + three new distribution tables (χ², t, F) + the two great tools for normal populations.

## 6.1 Four terms (concept questions, all free marks)

- **Population**: the entire set of study objects, represented by a random variable $X$. **The population distribution = the mystery we want to guess**.
- **Sample**: the $n$ items drawn from the population, written $X_1,\dots,X_n$ (random variables before sampling; numbers after).
- **Simple random sample**: satisfies two conditions — ① **representativeness** (each $X_i$ has the same distribution as the population); ② **independence** (the $X_i$ do not affect one another). Unless stated otherwise, every sample in a problem is a simple random sample.
- **Statistic**: a function of the sample, $g(X_1,\dots,X_n)$, required to **contain no unknown parameters**.

> 🗣️ A statistic in plain words: a “finished product” processed from the sample. Why may it not contain unknown parameters? Because a statistic must be **computable**. For example, $\bar X=\frac1n\sum X_i$ works; $\frac{\bar X-\mu}S$ does not (μ is unknown).
> The two commonly used statistics: the **sample mean $\bar X$** and the **sample variance $S^2=\frac{1}{n-1}\sum(X_i-\bar X)^2$**. ⚠️ The denominator is **n−1**, not n — see “degrees of freedom” in 6.2.

The joint distribution of a sample (Practice Problem 1): independence + identical distribution ⇒ **multiply**. If $X_1,\dots,X_n$ come from $f(x)$, the joint density is $f(x_1)f(x_2)\cdots f(x_n)$. For a 0–1 population this is $p^{\sum x_i}(1-p)^{n-\sum x_i}$ (the prototype of maximum likelihood in Chapter 7 — get familiar with it now).

## 6.2 The two great tools for a normal population (the most important part of the chapter; know them reflexively)

Let the population be $X\sim N(\mu,\sigma^2)$ and $X_1,\dots,X_n$ a sample:

$$\boxed{\;①\;\;\bar X\sim N\!\left(\mu,\ \frac{\sigma^2}n\right) \qquad ②\;\;\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1) \qquad ③\;\;\bar X\perp S^2\;}$$

> 🗣️ Three plain-language readings:
> **① Averaging shrinks the fluctuation**: one observation $X\sim N(\mu,\sigma^2)$; after averaging $n$ of them, the standard deviation shrinks to $\sigma/\sqrt n$. More observations → a more “stable” sample mean.
> **② $S^2$ has its own temperament**: $\frac{(n-1)S^2}{\sigma^2}$ follows $\chi^2(n-1)$ — Chapter 7's interval estimation relies entirely on this.
> **③ They do not interfere**: $\bar X$ and $S^2$ are independent (a nice property unique to normal populations; Practice Problem 8 uses it to split $E(\bar X\cdot D^2)=E(\bar X)\cdot E(D^2)$).

**An important “off-by-one”** (Practice Problem 18 tests exactly this contrast):
$$\frac{\sum(X_i-\mu)^2}{\sigma^2}\sim\chi^2(n) \qquad\text{vs}\qquad \frac{\sum(X_i-\bar X)^2}{\sigma^2}\sim\chi^2(n-1)$$

> 🗣️ **Degrees of freedom = the number of quantities free to vary**. There are $n$ deviations $(X_i-\bar X)$, but they **always sum to 0**; one constraint eats one degree of freedom, leaving $n-1$ free. When the true μ is used, there is no such constraint, so all $n$ remain. **“Known μ → subtract 0; unknown μ → replace by $\bar X$ and subtract 1.”**

**Practice Problem 8, worked (splitting an expectation by independence)**: find $E(\bar X\cdot D^2)$ when μ and σ are both unknown. Since $\bar X\perp S^2$ (③):
$$E(\bar X\cdot D^2)=E(\bar X)\cdot E(D^2)=\mu\cdot(n-1)\sigma^2$$
(For $E(D^2)$, use ②: $E\left(\frac{(n-1)S^2}{\sigma^2}\right)=n-1\Rightarrow E(S^2)=\sigma^2$.) **“Split the product by independence” is the first reaction to this type of problem.**

## 6.3 The three new distributions: χ², t, F (the definition is the test method)

### χ² distribution (chi-square)

**Definition**: the sum of squares of $n$ **standard normal** variables:
$$\chi^2(n)=X_1^2+X_2^2+\cdots+X_n^2 \quad(X_i\overset{iid}{\sim}N(0,1))$$

- **E=n, D=2n** (each square has E=1, D=2; add $n$ copies).
- **Additivity**: independent $\chi^2(m)+\chi^2(n)=\chi^2(m+n)$ (sum of squares plus sum of squares; degrees of freedom add).
- For $n=2$ it is the exponential distribution with parameter ½ (a trivia point occasionally tested).

### t distribution (Student's t)

**Definition**: **standard normal ÷ (chi-square ÷ degrees of freedom, then square-rooted)**:
$$t(n)=\frac{N(0,1)}{\sqrt{\chi^2(n)/n}}\quad(\text{numerator and denominator independent})$$

> 🗣️ In plain words: the “small-loan version” of the normal. Normally $\frac{\bar X-\mu}{\sigma/\sqrt n}$ is standard normal, but σ is unknown, so S must substitute for it — and substitution has a price: the tails get a little fatter. That is the t distribution. **As $n\to\infty$, $t(n)\to N(0,1)$** (for n>30, treat it as normal).

The companion theorem for normal populations (memorize):
$$\frac{\bar X-\mu}{S/\sqrt n}\sim t(n-1)$$

### F distribution

**Definition**: **two independent chi-squares, each divided by its own degrees of freedom, then divided by each other**:
$$F(n_1,n_2)=\frac{\chi^2(n_1)/n_1}{\chi^2(n_2)/n_2}$$

Three must-memorize properties:
1. **Reciprocal flip**: if $F\sim F(n_1,n_2)$, then $1/F\sim F(n_2,n_1)$.
2. **Quantile reciprocal relation**: $F_{1-\alpha}(n_1,n_2)=\dfrac{1}{F_\alpha(n_2,n_1)}$ (tables list only small α; use this to convert — Practice Problem 20(3) uses it).
3. **t and F are related**: $T\sim t(n)\Rightarrow T^2\sim F(1,n)$.

## 6.4 Must-know problem type 1: probabilities involving $\bar X$

**Template**: $\bar X\sim N(\mu,\sigma^2/n)$ → standardize $\dfrac{\bar X-\mu}{\sigma/\sqrt n}$ → look up Φ.

**Practice Problem 5, worked**: population $N(12,4)$, n=5. $\bar X\sim N(12,4/5)$, $\sigma_{\bar X}=0.894$:
$$P_{\{|\bar X-12|>1\}}=2\left[1-\Phi\!\left(\frac{1}{0.894}\right)\right]=2[1-\Phi(1.12)]=0.2628$$
The max version: $P_{\{\max X_i>15\}}=1-\left[\Phi\!\left(\frac{15-12}2\right)\right]^5$ — **max's “none exceeds”** (Chapter 3 formula) × **5 independent variables**, applied directly.

**Solving backward for n (Practice Problems 6, 7)**: require $P_{\{|\bar X-\mu|<0.1\}}\ge0.997$:
$$2\Phi\!\left(\frac{0.1}{\sigma/\sqrt n}\right)-1\ge0.997\;\Rightarrow\;\sqrt n\ge\frac{2.97\,\sigma}{0.1}\;\Rightarrow\;n=442\ (\sigma=0.5)$$
— The same trick as Chapter 5's backward problems, only σ is replaced by σ/√n.

## 6.5 Must-know problem type 2: assembling a distribution (recognition questions, the chapter's main big-question type)

Given a statistic $Y$ built from samples, ask which distribution it follows. **There is only one method: reshape it into the definition of one of the three distributions.**

**Assembling χ²**: look for a “sum of squares of standard normals”; adjust coefficients to make each term $\dfrac{(\text{normal quantity})^2}{\text{variance}}$.

**Practice Problem 9, worked**: $a(X_1-2X_2+X_3)^2+b(X_4-X_5+X_6-X_7)^2\overset{?}{\sim}\chi^2(2)$.
The two linear combinations are normal (means 0, variances 6 and 4) and use disjoint samples, so they are independent:
$$\frac{X_1-2X_2+X_3}{\sqrt6}\sim N(0,1),\quad\frac{X_4-X_5+X_6-X_7}{2}\sim N(0,1)$$
Squaring each contributes one degree of freedom, so **a=1/6, b=1/4**.

**Assembling t**: make the numerator $N(0,1)$ and the denominator $\sqrt{\chi^2(k)/k}$; **numerator and denominator must come from independent samples**.

**Practice Problem 13, worked**: $Y=\dfrac{a(X_1+X_3)}{\sqrt{X_2^2+X_4^2+X_5^2}}$, $X_i$ i.i.d. $N(0,1)$.
Numerator: $X_1+X_3\sim N(0,2)$ → divide by √2 to get $N(0,1)$; denominator: $X_2^2+X_4^2+X_5^2\sim\chi^2(3)$:
$$\frac{(X_1+X_3)/\sqrt2}{\sqrt{\chi^2(3)/3}}\sim t(3)\;\Rightarrow\;a\cdot\sqrt{\tfrac23}=1\;\Rightarrow\;a=\pm\sqrt{\tfrac32}$$

**Assembling F**: make each of the numerator and denominator a “chi-square/df”.

**Practice Problem 14, worked**: numerator $\sim\sigma^2\chi^2(5)$ (first 5 samples), denominator $\sim\sigma^2\chi^2(n-5)$ (the other n−5 samples); the two sample groups are independent:
$$Y=\frac{\chi^2(5)/5}{\chi^2(n-5)/(n-5)}\sim F(5,\ n-5)$$

> 🗣️ Master mnemonic for assembling distributions: **a sum of squares → χ²; $N\div\sqrt{\chi^2/k}$ → t; χ²/k divided by χ²/k → F. Numerator and denominator must be independent; adjust coefficients to match the definition.**

## 6.6 Must-know problem type 3: the distribution and numerical characteristics of S²

**Computing probabilities**: reshape the inequality to match $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$.

**Practice Problem 19, worked**: n=16, σ²=4; find $P_{\{S^2/\sigma^2\le2.04\}}$:
$$P\!\left\{\frac{15\,S^2}{4}\le30.6\right\}=F_{\chi^2(15)}(30.6)=0.99\quad(\text{look up the }\chi^2\text{ table})$$
Find $D(S^2)$: $S^2=\dfrac{\sigma^2}{15}\chi^2(15)$, $D(\chi^2(15))=2\times15=30$:
$$D(S^2)=\frac{\sigma^4}{225}\times30=\frac{2\sigma^4}{15}$$
— **“Linear scaling does not destroy distribution membership”**: once the E and D of χ² are known, copy the coefficients to get S²'s E and D.

**Practice Problem 12, worked (solve backward for n)**: require $P_{\{S^2/\sigma^2\le1.5\}}\ge0.95$, i.e. $P(\chi^2(n-1)\le1.5(n-1))\ge0.95$. Trying the table, $n-1=26$ works ✓ (38.885 ≤ 39), so **n=27**.

## 6.7 The bridge between two populations (needed in Chapter 7 — build it now)

Two independent samples from $N(\mu_1,\sigma_1^2)$ and $N(\mu_2,\sigma_2^2)$:
$$\bar X-\bar Y\sim N\!\left(\mu_1-\mu_2,\ \frac{\sigma_1^2}m+\frac{\sigma_2^2}n\right)$$
(Means subtract, **variances add** — the canonical application of Chapter 4's “when independent, a difference also adds variances”.)
When $\sigma_1=\sigma_2=\sigma$, there is also a t version (degrees of freedom $m+n-2$), the main course of Chapter 7's interval estimation.

**Practice Problem 4, worked**: $\bar X\sim N(50,4/10)$, $\bar Y\sim N(60,4/5)$, independent:
$$\bar X-\bar Y\sim N\!\left(-10,\ \frac4{10}+\frac45\right)=N(-10,\ 1.2),\qquad P_{\{\bar X-\bar Y\ge-11\}}=1-\Phi\!\left(\frac{-1}{1.095}\right)=0.8186$$

## Chapter 6 must-know checkpoint list

| # | Topic | One-line pattern | Practice problems |
|---|---|---|---|
| 1 | Population/sample/statistic | statistic = contains no unknown parameter; joint sample density = product of marginals | 1 |
| 2 | Distribution of $\bar X$ | $\bar X\sim N(\mu,\sigma^2/n)$, standardize and look up Φ; solve backward for n | 3, 4, 5, 6, 7 |
| 3 | Distribution of $S^2$ | $\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$; $D(S^2)=\frac{2\sigma^4}{n-1}$ | 10, 19, 12 |
| 4 | Off-by-one degrees of freedom | known μ uses n; unknown μ replaced by $\bar X$ uses n−1 | 18 |
| 5 | $\bar X\perp S^2$ | split the product by independence: $E(\bar X\cdot D^2)$ | 8 |
| 6 | Assemble χ² | normal squares / variance; df = number of terms; additivity | 9, 15 |
| 7 | Assemble t | $N(0,1)\div\sqrt{\chi^2(k)/k}$; numerator and denominator independent | 13, 16, 17 |
| 8 | Assemble F | χ²/k ÷ χ²/k; 1/F flips; $t^2=F(1,n)$ | 14, 20 |
| 9 | Sample max/min | Chapter 3 formula × n independent variables | 2, 5 |
| 10 | Difference of two sample means | $N(\mu_1-\mu_2,\ \sigma_1^2/m+\sigma_2^2/n)$; variances add | 4 |

> 🗣️ Chapter summary: **two great tools ($\bar X\sim N(\mu,\sigma^2/n)$, $\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$, $\bar X\perp S^2$) + three distribution definitions (χ² = sum of squares, t = normal ÷ √(chi-square/df), F = chi-square ratio). For probabilities, standardize or match a definition; for n, look up a quantile and solve backward; for degrees of freedom, remember “unknown μ → subtract one”.**

---

# Chapter 7 Parameter Estimation (the final chapter)

> **The type of population distribution is known, but its parameters (μ, σ², θ …) are unknown → use a sample to “guess” them.**
> Two ways to guess: **point estimation** (report one number) and **interval estimation** (report a range plus a confidence level).
> This chapter is the final performance of the first six: method of moments uses Chapter 4's expectation, interval estimation uses Chapter 6's three distributions, and the law of large numbers supports everything behind the scenes.

## 7.1 Method of moments: “replace population moments with sample moments”

> 🗣️ In plain words: the law of large numbers says “the sample mean settles down to the population expectation”. So **express the parameters in terms of moments, then replace the moments with values computed from the sample**. With $k$ unknown parameters, write $k$ equations using the first $k$ moments.

**The fixed four steps**:
① Compute population moments: with one parameter use $E(X)$; with two parameters add $E(X^2)=D(X)+[E(X)]^2$.
② Set $E(X)=A_1=\bar X$ (and if needed $E(X^2)=A_2=\frac1n\sum X_i^2$).
③ Solve the equations for $\hat\theta$.
④ Substitute the sample values to get the estimate.

**Practice Problem 11, worked (the standard uniform case)**: $X\sim U(0,\theta)$, $E(X)=\theta/2$:
$$\frac{\hat\theta}{2}=\bar X\;\Rightarrow\;\hat\theta=2\bar X$$
Similarly, for $U(\theta,\theta+1)$: $E=\theta+\frac12\Rightarrow\hat\theta=\bar X-\frac12$ (Practice Problem 13 uses this to check unbiasedness).

**Must-know trap 1 (Practice Problem 6): the first moment “wastes away” for symmetric distributions**. The Laplace-type density $f(x)=\frac{1}{2\theta}e^{-|x|/\theta}$ is symmetric about 0, so $E(X)=0$ — **it contains no θ, a wasted calculation!** Rule: if the first moment does not contain the parameter, **go one order higher**:
$$E(X^2)=2\theta^2\;\Rightarrow\;\hat\theta=\sqrt{\frac{1}{2n}\sum X_i^2}$$

**Must-know trap 2 (Practice Problem 2): two parameters**. For $b(m,p)$ with both m and p unknown:
$$E(X)=mp,\quad E(X^2)=mp(1-p)+(mp)^2\;\Rightarrow\;\hat p=1-\frac{S_n^2}{\bar X},\quad\hat m=\frac{\bar X^2}{\bar X-S_n^2}$$
(Solve for p and m symbolically first, then substitute $\bar X$ and the sample second moment.)

## 7.2 Maximum likelihood estimation (MLE): “which θ looks most like the culprit”

> 🗣️ The opening example in plain words (from the slides): two boxes, one with 99 white and 1 red ball, the other with 99 red and 1 white. You draw a **white** ball — which box? Obviously the first: **that box makes the observed result most probable**. MLE is exactly this logic: **since the observed result already happened, choose the θ that makes it easiest to happen**.

**The fixed four steps (works for discrete and continuous)**:
① Write the likelihood (the joint sample density = product of marginals; practiced in Chapter 6): $L(\theta)=\prod_{i=1}^n f(x_i;\theta)$.
② Take the logarithm: $\ln L(\theta)$ (products become sums, easier to differentiate).
③ Differentiate and set to zero: $\dfrac{d\ln L}{d\theta}=0$ (the likelihood equation), solve for $\hat\theta$.
④ Common results: Poisson $\hat\lambda=\bar X$; normal $\hat\mu=\bar X$, $\hat\sigma^2=\frac1n\sum(X_i-\bar X)^2$ (**MLE's variance uses n, not S²!**).

**Must-know trap 1 (Practice Problem 9): the support contains the parameter → not differentiable!** In $U(\theta-\frac12,\theta+\frac12)$, θ hides in the interval endpoints, and $L(\theta)=1$ (a constant; its derivative is identically 0 and useless). Rule: **if the support contains the parameter, do not differentiate; look directly at when L is largest**:
L=1 (maximum) iff every sample point lies in the interval, i.e. $\theta-\frac12\le X_{(1)}$ and $X_{(n)}\le\theta+\frac12$:
$$\hat\theta\in\left[X_{(n)}-\tfrac12,\ X_{(1)}+\tfrac12\right]\text{ (any value; the midpoint is usually chosen)}$$
— This is where the order statistics $X_{(1)},X_{(n)}$ enter.

**Must-know trap 2: invariance (Practice Problem 12)**. MLE's superpower: if $\hat\theta$ is the MLE of θ, then **$g(\hat\theta)$ is directly the MLE of $g(\theta)$** (just substitute).
For a Poisson, $P_{\{X=0\}}=e^{-\lambda}$: $\hat\lambda=\bar X$ → write $\widehat{P_{\{X=0\}}}=e^{-\bar X}$ directly, **no need to re-derive**. (True/false questions also like: the method of moments does **not** have this property.)

## 7.3 Is an estimator good? Three criteria

**① Unbiasedness**: $E(\hat\theta)=\theta$ (“hits the bullseye on average, no systematic bias”).

Must-memorize results:

- $\bar X$ is an **unbiased** estimator of μ ✓.
- $S^2=\frac{1}{n-1}\sum(X_i-\bar X)^2$ is an **unbiased** estimator of σ² ✓ (**this is why the denominator is n−1**: dividing by n would be systematically too small).
- The second central moment $\frac1n\sum(X_i-\bar X)^2$ is a **biased** estimator of σ² (off by the factor $\frac{n-1}n$).

**The universal routine for checking unbiasedness (Practice Problems 13, 14, 15, 16 all use it)**: compute $E(\hat\theta)$; the core weapons are **linearity of expectation (no independence needed!)** and the expectations of extreme-value distributions:
- Memorize the extreme-value expectations: $E(X_{(n)})=\dfrac{n}{n+1}\theta$ (maximum of $U(0,\theta)$), $E(X_{(1)})=\theta+\dfrac{1}{n+1}$ (minimum of $U(\theta,\theta+1)$).
- Practice Problem 14: $U(0,\theta)$, $\hat\theta_1=a\bar X$ is unbiased: $E(\bar X)=\theta/2\Rightarrow$ **a=2**; $E(X_{(n)})=\frac n{n+1}\theta\Rightarrow$ **b=(n+1)/n**.
- Practice Problem 15: the minimum of exponentials is still exponential (parameters add; Chapter 3 result), $Z\sim E(n/\theta)$, $E(Z)=\theta/n\Rightarrow$ **E(nZ)=θ, so nZ is unbiased**.
- Practice Problem 16: differences $X_{i+1}-X_i\sim N(0,2\sigma^2)$ (Chapter 6's difference of means), so $E[(\text{difference})^2]=2\sigma^2$; sum the $n-1$ differences and adjust the coefficient: **C=1/(2(n−1))**.

**② Efficiency**: both unbiased → **the smaller variance wins**.
Practice Problem 13: compare the variances of $\hat\theta_1=\bar X-\frac12$ and $\hat\theta_2=X_{(1)}-\frac{1}{n+1}$; $\dfrac{D(\hat\theta_2)}{D(\hat\theta_1)}\to\dfrac{12}n$, so for $n\ge8$, θ̂₂ is more efficient (**for small samples θ̂₁ wins instead** — this reversal is exactly the exam point).

**Finding the optimal weights (Practice Problem 17 template)**: $Y=a\bar X_1+b\bar X_2$ with $a+b=1$; unbiasedness is automatic. Minimize
$$D(Y)=a^2\frac{\sigma^2}{n_1}+(1-a)^2\frac{\sigma^2}{n_2}\;\xrightarrow{\text{differentiate and set to zero}}\;\boxed{\;a=\frac{n_1}{n_1+n_2},\ b=\frac{n_2}{n_1+n_2}\;}$$

> 🗣️ Memory: **weight by sample size** — the sample with more people speaks louder. (Single-sample version: $c_i=\frac1n$ equal weights, i.e. $\bar X$ is optimal.)

**③ Consistency**: as $n\to\infty$, $\hat\theta\xrightarrow{P}\theta$ (convergence in probability, Chapter 5's term). The law of large numbers guarantees that **sample moments are consistent**. For concept questions, knowing the definition is enough.

## 7.4 Interval estimation: report a “credible range”

> 🗣️ Point estimation reports one number; if it is wrong, you do not know by how much. Interval estimation's honesty: **give a range and state “I am $1-\alpha$ confident that this range covers the true value”**. $1-\alpha$ is the confidence level (commonly 0.95, 0.99).
> ⚠️ Semantic trap (true/false): **the interval is random; θ is fixed**. The correct statement is “intervals produced by this method will cover θ about 95% of the time under repeated sampling”, not “the probability that θ falls in this particular interval is 95%”.

**The method in one sentence: the pivotal-quantity method** — find a quantity that contains θ but **has a known distribution independent of θ** (a pivotal quantity), trap its central $1-\alpha$ probability interval, then solve for θ.

### The four formulas (the finale of the chapter; memorize)

Let the confidence level be $1-\alpha$ (α is usually 0.05):

| Condition | Pivotal quantity and distribution | Confidence interval for μ or σ² |
|---|---|---|
| **σ² known**, estimate μ | $\dfrac{\bar X-\mu}{\sigma/\sqrt n}\sim N(0,1)$ | $\bar X\pm z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$ |
| **σ² unknown**, estimate μ | $\dfrac{\bar X-\mu}{S/\sqrt n}\sim t(n-1)$ | $\bar X\pm t_{\alpha/2}(n-1)\dfrac S{\sqrt n}$ |
| **μ known**, estimate σ² | $\dfrac{\sum(X_i-\mu)^2}{\sigma^2}\sim\chi^2(n)$ | $\left(\dfrac{\sum(X_i-\mu)^2}{\chi^2_{\alpha/2}(n)},\ \dfrac{\sum(X_i-\mu)^2}{\chi^2_{1-\alpha/2}(n)}\right)$ |
| **μ unknown**, estimate σ² | $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$ | $\left(\dfrac{(n-1)S^2}{\chi^2_{\alpha/2}(n-1)},\ \dfrac{(n-1)S^2}{\chi^2_{1-\alpha/2}(n-1)}\right)$ |

> 🗣️ Condition mnemonic: **σ known → z; σ unknown → replace with S and use t; estimate a variance → χ²; μ known → df=n, μ unknown → df=n−1 (that “minus one” again!).**

**High-frequency trap in the χ² interval**: the chi-square distribution is **asymmetric**, so the two quantiles are looked up separately and **the denominators swap positions** — the large quantile $\chi^2_{\alpha/2}$ goes in the denominator of the **lower** limit, and the small quantile $\chi^2_{1-\alpha/2}$ goes in the denominator of the **upper** limit. Reversing them loses marks immediately.

**Practical procedure (Practice Problems 18 and 19 are straightforward bookkeeping)**:
① Identify the condition (is σ known?) → choose the row; ② look up quantiles ($z_{0.025}=1.96$, $z_{0.005}=2.575$; t tables such as $t_{0.01}(24)=2.492$); ③ substitute $\bar x$, s, n and compute both ends.

- Practice Problem 18: σ=0.3 known, x̄=13, n=4: $13\pm2.575\times\frac{0.3}{2}=(12.614,\ 13.386)$.
- Practice Problem 19: σ unknown, x̄=504.75, s=6.2, n=25: $504.75\pm2.492\times\frac{6.2}5=(501.660,\ 507.840)$.

**Interval too long? Solve backward for n (Practice Problem 20)**: the z-interval length is $=2z_{\alpha/2}\dfrac{\sigma}{\sqrt n}\le L$:
$$n\ge\left(\frac{2z_{\alpha/2}\sigma}{L}\right)^2=\frac{15.37\,\sigma^2}{L^2}\quad(\alpha=0.05)$$
— **To halve the interval, quadruple the sample size** (√n is in the denominator).

**One-sided confidence limits (Course Example 7.3.4)**: when only one side matters (bulb lifetime needs only a **lower** limit; defect rate needs only an **upper** limit), put all of α on one side and look up $t_\alpha(n-1)$ or $\chi^2_{1-\alpha}(n-1)$; the other end is $\pm\infty$.
- Bulb example: $t_{0.05}(4)=2.1318$ → lifetime lower limit $\bar x-2.1318\frac s{\sqrt5}=1064.9$.

**Two populations (just understand the procedure)**: for $\mu_1-\mu_2$, use $\bar X-\bar Y\pm z_{\alpha/2}\sqrt{\sigma_1^2/n+\sigma_2^2/m}$ (σ known) or the t version (σ unknown but equal); for the variance ratio, use $\dfrac{S_1^2/S_2^2}{F_{\alpha/2}(n-1,m-1)}$ to $\dfrac{S_1^2/S_2^2}{F_{1-\alpha/2}(n-1,m-1)}$ — all direct applications of Chapter 6's three distributions.

## Chapter 7 must-know checkpoint list

| # | Topic | One-line pattern | Practice problems |
|---|---|---|---|
| 1 | Method of moments | one parameter → first moment: $E(X)=\bar X$; two parameters → add $E(X^2)=A_2$; symmetric distributions → go one order higher | 1, 2, 3, 4, 5, 6, 7, 8, 10, 11 |
| 2 | MLE four steps | $L=\prod f\to\ln L\to$ differentiate and set to zero; for discrete, read the PMF first | 1, 4, 5, 7, 8, 10 |
| 3 | MLE special case | support contains the parameter → no differentiation; use $X_{(1)}$, $X_{(n)}$ to bound the interval | 9 |
| 4 | MLE invariance | substitute into g(θ̂); method of moments does not have this property | 12 |
| 5 | Unbiasedness | $E(\hat\theta)=\theta$; $\bar X$, $S^2$(n−1) unbiased; linearity needs no independence; extreme-value expectation $\frac n{n+1}$ | 13, 14, 15, 16 |
| 6 | Efficiency | among unbiased estimators compare variances; optimal weight $a=\frac{n_1}{n_1+n_2}$ | 13, 14, 17 |
| 7 | Consistency | convergence in probability (backed by the law of large numbers) | concept questions |
| 8 | μ interval | σ known → z; σ unknown → t(n−1) | 18, 19 |
| 9 | σ² interval | $\frac{(n-1)S^2}{\chi^2}$ upper/lower limits; **the large quantile goes in the denominator of the lower limit** | example type |
| 10 | Solve backward for n | interval length $2z_{\alpha/2}\sigma/\sqrt n\le L\Rightarrow n\ge(2z\sigma/L)^2$ | 20 |
| 11 | One-sided | put all α on one side: $t_\alpha$ lower limit / $\chi^2_{1-\alpha}$ upper limit | example type |

---

# Whole-book summary (the last-three-minutes version)

| Chapter | One-line summary | Core weapons |
|---|---|---|
| 1 Random events | counting, area, conditional, classification, reverse inference, independence | classical/geometric models, addition and multiplication rules, total probability + Bayes, independence |
| 2 One-dimensional random variables | registration: PMF/F/f, three documents for one variable | normalization for parameters, normal standardization and table lookup, function distributions (distribution-function method is universal) |
| 3 Multidimensional random variables | everything starts from the joint: marginal = flatten, conditional = slice, independence = factorable | convolution limits, max/min formulas, support test for independence |
| 4 Numerical characteristics | center + spread + association | $D=E(X^2)-(EX)^2$, $Cov=E(XY)-EX\cdot EY$, expectation/variance table, uncorrelated ≠ independent |
| 5 Limit theorems | stability (LLN) + normality (CLT) | Chebyshev bound, $\Sigma\approx N(n\mu,n\sigma^2)$, binomial $\approx N(np,np(1-p))$ |
| 6 Statistical foundations | a toolbox for inferring the population from a sample | $\bar X\sim N(\mu,\sigma^2/n)$, $\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$, $\bar X\perp S^2$, assemble the three distributions |
| 7 Parameter estimation | point estimation (moments/likelihood) + interval estimation (pivotal quantity) | solve $E(X)=\bar X$ for parameters, differentiate lnL, $\bar X\pm z(t)\cdot\sigma/\sqrt n$, $\frac{(n-1)S^2}{\chi^2}$ |

> 🗣️ One sentence through the whole book: **probability theory computes probabilities when the distribution is known; mathematical statistics guesses the distribution when a sample is in hand. The bridge between them is the law of large numbers + the central limit theorem, and the pillars on both sides are “expectation and variance” and “the three sampling distributions”.**

> 📌 Next step: look up the full worked solutions in *Detailed Solutions* by problem number, or drill problems of the same type to test your mastery.
