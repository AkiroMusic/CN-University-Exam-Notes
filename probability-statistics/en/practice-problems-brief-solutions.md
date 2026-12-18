# Probability and Statistics Practice Problems (3rd Edition) — Brief Solutions

> ###### **How to use**: this edition is for last-minute review. Each problem gives a **brief solution** (the model/formulas used plus the key step) and the final result, omitting step-by-step arithmetic, discussion, and common pitfalls; see the companion *Detailed Solutions* for the omitted details.
>
> ###### **Notation** (course requirement): every probability is written with a subscript, $P_{\text{subscript}}$, naming the event, e.g. $P_{\text{all white}}$, $P_{\{X=3\}}$, $P_{B|A}$. All results have been checked against the *Answer Key* (for the stem/answer mismatch in Chapter 1, Problem 30, see the note on that problem).

# Chapter 1 Random Events and Probability (Brief Edition)

> Notation: $P_n^k$ is the number of permutations and $C_n^k$ the number of combinations. Methods: classical/geometric models, addition (inclusion–exclusion), multiplication, total probability, Bayes, independence.

**1.** Treat the four-digit number as an ordered arrangement; each digit has 10 choices, so $|\Omega|=10^4$. All distinct means choosing an ordered 4-tuple from 10 digits: $|A|=P_{10}^4=10\times9\times8\times7=5040$. By the classical model, $P_{\text{all four digits distinct}}=\dfrac{5040}{10000}=\mathbf{0.504}$.

**2.** Let $A=$ “all three draws are defective”. (1) Without replacement, the sample points are permutations: $|\Omega|=P_{10}^3=720$; all three defective has $P_3^3=3!=6$ arrangements: $P_{A}=\dfrac{6}{720}=\mathbf{\dfrac1{120}}$. (2) With replacement, $|\Omega|=10^3$ and $3^3$ favorable: $P_{A}=\dfrac{3^3}{10^3}=\mathbf{0.027}$.

**3.** There are $|\Omega|=90$ two-digit numbers. Let $A=$ “divisible by 2” (45 numbers), $B=$ “divisible by 3” (30), so $AB=$ “divisible by 6” (15). By the addition rule, $P_{A\cup B}=P_A+P_B-P_{AB}=\dfrac{45+30-15}{90}=\mathbf{\dfrac23}$ (the 15 multiples of 6 were counted twice and must be subtracted).

**4.** Let $R_i=$ “red on draw $i$”. Without replacement, apply the multiplication rule draw by draw: (1) $P_{\bar R_1R_2}=P_{\bar R_1}P_{R_2|\bar R_1}=\dfrac27\cdot\dfrac56=\mathbf{\dfrac5{21}}$; (2) exactly one red = red-white or white-red, mutually exclusive: $P_{R_1\bar R_2}+P_{\bar R_1R_2}=\dfrac57\dfrac26+\dfrac27\dfrac56=\mathbf{\dfrac{10}{21}}$; (3) same color = red-red or white-white: $P_{R_1R_2}+P_{\bar R_1\bar R_2}=\dfrac57\dfrac46+\dfrac27\dfrac16=\mathbf{\dfrac{11}{21}}$.

**5.** Use the common denominator $C_{2n}^{2r}$ (choose $2r$ shoes from $2n$). The count for exactly $i$ pairs is three steps: choose the $i$ complete pairs $C_n^i$; from the remaining $n-i$ pairs choose $2r-2i$ pairs and take one shoe from each $C_{n-i}^{2r-2i}$; choose left or right for each of those shoes $2^{2r-2i}$. Hence $P_{\text{exactly }i\text{ pairs}}=\dfrac{C_n^iC_{n-i}^{2r-2i}2^{2r-2i}}{C_{2n}^{2r}}$. Substitute $i=0,1,2$ for (1)(2)(3). (4) For exactly $r$ complete pairs, the last two steps disappear: $P_{\text{exactly }r\text{ pairs}}=\dfrac{C_n^r}{C_{2n}^{2r}}$.

**6.** Let $A=$ “more heads than tails”, $B=$ “more tails than heads”, $C=$ “equal heads and tails”. These are mutually exclusive and form a complete set, and by symmetry $P_A=P_B$. $C$ means exactly $n$ heads in $2n$ tosses: $P_C=\dfrac{C_{2n}^n}{2^{2n}}$. Hence $P_{\text{more heads than tails}}=\dfrac12\left(1-\dfrac{C_{2n}^n}{2^{2n}}\right)=\dfrac12-\dfrac{C_{2n}^n}{2^{2n+1}}$.

**7.** Ignoring order, $|\Omega|=C_{10}^3=120$. (1) Excluding 0 and 5 leaves 8 digits: $P_{\text{contains neither 0 nor 5}}=\dfrac{C_8^3}{120}=\mathbf{\dfrac7{15}}$. (2) “Contains neither 0 nor 5” means at least one is missing; take the complement “contains both 0 and 5” (the third digit is any of the other 8, $C_8^1=8$): $P_{\text{contains neither 0 nor 5}}=1-\dfrac{8}{120}=\mathbf{\dfrac{14}{15}}$.

**8.** $|\Omega|=C_{12}^3=220$; count by “how many white, how many black”: (1) $P_{\text{all white}}=\dfrac{C_8^3}{220}=\mathbf{\dfrac{14}{55}}$; (2) $P_{\text{exactly 2 white, 1 black}}=\dfrac{C_8^2C_4^1}{220}=\mathbf{\dfrac{28}{55}}$; (3) “at least one black” complements “all white”: $P_{\text{at least one black}}=1-\dfrac{14}{55}=\mathbf{\dfrac{41}{55}}$; (4) same color = all white + all black: $P_{\text{same color}}=\dfrac{C_8^3+C_4^3}{220}=\mathbf{\dfrac3{11}}$.

**9.** Let $A=$ “at least one person's birthday is August 1”; its complement is $\bar A=$ “all 500 people have another birthday”. Birthdays are independent, each person has 364 choices: $P_{\bar A}=\left(\dfrac{364}{365}\right)^{500}$, so $P_{\text{at least one on August 1}}=1-\left(\dfrac{364}{365}\right)^{500}\approx\mathbf{0.7463}$.

**10.** By round-table symmetry, seat person A first. Person B is equally likely to occupy any of the remaining $n-1$ seats, and only the two seats beside A are adjacent: $P_{\text{A and B adjacent}}=\mathbf{\dfrac{2}{n-1}}$.

**11.** Three books have $3!=6$ arrangements; listing them shows 4 arrangements with at least one book in its original position: $P_{\text{at least one in place}}=\dfrac46=\mathbf{\dfrac23}$ (or by inclusion–exclusion: $3\cdot\dfrac13-3\cdot\dfrac16+\dfrac16$).

**12.** $|\Omega|=C_{10}^5=252$. Split “total $>10$ fen” into mutually exclusive cases by the number of 5-fen coins: ① two 5-fen + any 3 others: $C_2^2C_8^3=56$; ② one 5-fen + two 2-fen + two 1-fen (11 fen): $C_2^1C_3^2C_5^2=60$; ③ one 5-fen + three 2-fen + one 1-fen (12 fen): $C_2^1C_3^3C_5^1=10$. Hence $P_{\text{more than 10 fen}}=\dfrac{56+60+10}{252}=\dfrac{126}{252}=\mathbf{0.5}$.

**13.** $|\Omega|=C_{40}^5$. “At least 4 defective” = exactly 4 + exactly 5 (hypergeometric): $P_{\text{at least 4 defective}}=\dfrac{C_{10}^4C_{30}^1+C_{10}^5}{C_{40}^5}=\dfrac{6552}{658008}=\mathbf{\dfrac7{703}}$.

**14.** With replacement, $|\Omega|=3^3=27$. “At least one lot is not drawn” complements “all three lots are drawn” = the three people drew distinct lots ($3!=6$ permutations): $P_{\text{at least one lot not drawn}}=1-\dfrac{3!}{3^3}=\mathbf{\dfrac79}$.

**15.** Dialing without repetition is sampling without replacement. Let $A=$ “connected within three attempts”; then $\bar A=$ “the first three attempts are all wrong”. By the multiplication rule, $P_A=1-\dfrac9{10}\dfrac89\dfrac78=\mathbf{\dfrac3{10}}$. Given that the last digit is odd (5 possibilities), similarly $P_{A|\text{last digit odd}}=1-\dfrac45\dfrac34\dfrac23=\mathbf{\dfrac35}$.

**16.** Let $A_i=$ “person $i$ gets their own”. $P_{A_i}=\dfrac13$, any two simultaneously $P_{A_iA_j}=\dfrac16$, all three $P_{A_1A_2A_3}=\dfrac16$. By inclusion–exclusion, $P_{\text{at least one gets their own}}=3\cdot\dfrac13-3\cdot\dfrac16+\dfrac16=\dfrac23$, so $P_{\text{nobody gets their own}}=1-\dfrac23=\mathbf{\dfrac13}$.

**17.** Geometric model on the unit square (area 1). (1) The complement of $x+y<6/5$ is a corner right triangle with legs $\frac45$: $P_{\{X+Y<6/5\}}=1-\dfrac12\left(\dfrac45\right)^2=\mathbf{\dfrac{17}{25}}$. (2) Integrate for the area (for $x>\frac14$, $y<\frac1{4x}$): $P_{\{XY<1/4\}}=\dfrac14+\displaystyle\int_{1/4}^{1}\dfrac{dx}{4x}=\dfrac14(1+\ln4)\approx\mathbf{0.5966}$. (3) The curves intersect at $x=\dfrac{6\pm\sqrt{11}}{10}$; integrate the smaller value piecewise: $P_{\text{both conditions}}=\mathbf{0.5932}$.

**18.** The three points split the circle into arcs $x,y,2\pi-x-y$; the sample region is a triangle (area $2\pi^2$). An acute triangle $\Leftrightarrow$ every arc $<\pi$, corresponding to a smaller triangle with legs $\pi$ (area $\pi^2/2$): $P_{\text{acute triangle}}=\dfrac{\pi^2/2}{2\pi^2}=\mathbf{\dfrac14}$.

**19.** Divide the 60 minutes into four equal periods by the shuttle; the two people fall independently and uniformly into one of them (16 equally likely pairs). (1) Same shuttle = same period: $P_{\text{same period}}=4\cdot\dfrac1{16}=\mathbf{\dfrac14}$. (2) Miss at most one shuttle = same or adjacent periods (4 same + 6 adjacent): $P_{\text{same or adjacent}}=\dfrac{4+6}{16}=\mathbf{\dfrac58}$.

**20.** Let the three pieces be $x,y,a-x-y$; $\Omega$ is the triangle with legs $a$ (area $a^2/2$). They form a triangle $\Leftrightarrow$ every piece $<a/2$, a smaller triangle with legs $a/2$ (area $a^2/8$): $P_{\text{form a triangle}}=\dfrac{a^2/8}{a^2/2}=\mathbf{\dfrac14}$.

**21.** ($A,B$ = the two systems work.) Given $P_A=0.92$, $P_B=0.93$, $P_{B|\bar A}=0.85$, but $P_{AB}$ is unknown, so do not use inclusion–exclusion. (1) $A$ and $\bar AB$ are mutually exclusive; by the multiplication rule: $P_{A\cup B}=P_A+P_{\bar A}P_{B|\bar A}=0.92+0.08\times0.85=\mathbf{0.988}$. (2) Since $A\bar B=(A\cup B)-B$: $P_{A|\bar B}=\dfrac{0.988-0.93}{0.07}=\mathbf{0.8286}$.

**22.** ($C$ = box 1 yields an A-ball, $D$ = a red ball is drawn.) Use the first box result as a complete set ($P_C=\frac58$ go to box 2, $P_{\bar C}=\frac38$ go to box 3) and apply total probability along the paths: $P_D=P_C P_{D|C}+P_{\bar C}P_{D|\bar C}=\dfrac58\cdot\dfrac48+\dfrac38\cdot\dfrac68=\mathbf{\dfrac{19}{32}}$.

**23.** ($A_i$ = the box has $i$ defectives, $B$ = passes inspection.) Drawing 4 good items is hypergeometric: $P_{B|A_i}=\dfrac{C_{24-i}^4}{C_{24}^4}$ (i.e. $1,\ \frac56,\ \frac{95}{138}$). (1) Total probability: $P_B=0.8+0.15\cdot\dfrac56+0.05\cdot\dfrac{95}{138}=\mathbf{\dfrac{331}{345}}$. (2) Bayes: $P_{A_0|B}=\dfrac{0.8}{331/345}=\mathbf{\dfrac{276}{331}}$.

**24.** ($A_i$ = $i$ new balls drawn first, $B$ = all new on the second draw.) $P_{A_i}=\dfrac{C_9^iC_6^{3-i}}{C_{15}^3}$; after use, $9-i$ new balls remain, so $P_{B|A_i}=\dfrac{C_{9-i}^3}{C_{15}^3}$. (1) Total probability: $P_B=\sum_i P_{A_i}P_{B|A_i}=\mathbf{\dfrac{528}{5915}}$. (2) Bayes: $P_{A_2|B}=\dfrac{216\times35}{18480}=\mathbf{\dfrac9{22}}$.

**25.** Use “exactly $i$ hits” as a complete set (independence gives $P_{H_1}=0.47,\ P_{H_2}=0.22,\ P_{H_3}=0.03$). (1) Total probability: $P_{\text{destroyed}}=0.47\cdot0.2+0.22\cdot0.6+0.03\cdot0.9=\mathbf{0.253}$. (2) “Hit only by A” = A hits and B, C miss ($0.07$); by Bayes: $P_{\text{only A hit}|\text{destroyed}}=\dfrac{0.07\times0.2}{0.253}=\mathbf{\dfrac{14}{253}}$.

**26.** With many items, each item's condition can be treated as independent: $P_{B|A_i}=(1-\text{damage rate})^3=0.98^3,\ 0.9^3,\ 0.1^3$. Total probability: $P_{\text{all 3 good}}=0.8\cdot0.98^3+0.15\cdot0.9^3+0.05\cdot0.1^3=0.86235$. Then Bayes: $P_{A_i|\text{all 3 good}}\approx\mathbf{0.8731,\ 0.1268,\ 0.0001}$.

**27.** Let $H_i=$ “drawn from region $i$” (each $\frac13$). (1) Total probability: $p=P_{\text{first is female}}=\dfrac13\left(\dfrac3{10}+\dfrac7{15}+\dfrac5{25}\right)=\mathbf{\dfrac{29}{90}}$. (2) For two draws without replacement, first compute $P_{\text{female then male}}=\dfrac13\left(\dfrac3{10}\dfrac79+\dfrac7{15}\dfrac8{14}+\dfrac5{25}\dfrac{20}{24}\right)=\dfrac29$ and $P_{\text{second is male}}=\dfrac13\left(\dfrac7{10}+\dfrac8{15}+\dfrac45\right)=\dfrac{61}{90}$; then by the definition of conditional probability, $q=P_{\text{first female}|\text{second male}}=\dfrac{2/9}{61/90}=\mathbf{\dfrac{20}{61}}$.

**28.** Let $A_k=$ “the batch has exactly $k$ defectives”, $B=$ “exactly 1 defective found in 10 draws”; the conditional probability is hypergeometric: $P_{B|A_k}=\dfrac{C_k^1C_{50-k}^9}{C_{50}^{10}}$. Total probability gives the numerators $0.05,\ 0.0653,\ 0.0716,\ 0.0086$ and $P_B\approx0.1955$. “At most 2 defectives” adds the corresponding numerators and divides: $P_{\text{defectives}\le2|B}=\dfrac{0.05+0.0653}{0.1955}=\mathbf{\dfrac{23}{39}}$.

**29.** (1) After the transfer box B has 11 balls; total probability: $P_{\text{red from B}}=\dfrac6{10}\dfrac5{11}+\dfrac4{10}\dfrac4{11}=\mathbf{\dfrac{23}{55}}$. (2) $P_{\text{white from B}}=\dfrac{32}{55}$, and “A white and B white” $=\dfrac4{10}\cdot\dfrac7{11}=\dfrac{14}{55}$, so $P_{\text{A white}|\text{B white}}=\dfrac{14/55}{32/55}=\mathbf{\dfrac7{16}}$.

**30.** As written (A→B): if red is drawn ($\frac35$), B becomes 5 red and 6 white; if white is drawn ($\frac25$), B becomes 6 red and 5 white. Both cases have $C_5^2+C_6^2=25$ same-color draws, so by total probability $P_{\text{two balls same color}}=\dfrac35\cdot\dfrac{25}{55}+\dfrac25\cdot\dfrac{25}{55}=\mathbf{\dfrac5{11}}$. (Note: the answer key's $\frac{129}{275}$ corresponds to the reverse version “B→A, draw two balls from A”: $\frac25\cdot\frac{27}{55}+\frac35\cdot\frac{25}{55}$.)

**31.** Use the number $k$ of red balls transferred as a complete set (hypergeometric: $P_{\{k=2\}}=\frac13$, $P_{\{k=1\}}=\frac8{15}$, $P_{\{k=0\}}=\frac2{15}$). Bag B then has $4+k$ red balls out of 12, and drawing red then white has probability $\dfrac{4+k}{12}\cdot\dfrac{6+2-k}{11}$. Total probability: $P_{\text{red then white}}=\dfrac13\cdot\dfrac6{12}\dfrac6{11}+\dfrac8{15}\cdot\dfrac5{12}\dfrac7{11}+\dfrac2{15}\cdot\dfrac4{12}\dfrac8{11}=\mathbf{\dfrac{131}{495}}$.

**32.** Let $p_n=$ “the black ball is in bag A after $n$ exchanges”. If it is in A, it stays in A iff a non-black ball is drawn from A ($\frac9{10}$); if it is in B, it enters A iff the black ball is drawn from B ($\frac1{10}$). Total probability gives the recursion $p_{n+1}=0.9p_n+0.1(1-p_n)$. From $p_0=1$: $p_1=0.9,\ p_2=0.82,\ p_3=\mathbf{0.756}$.

**33.** Use “number $i$ of defectives among 3” (hypergeometric) as a complete set. The inspection passes with $P_{B|A_i}=0.99^{3-i}\cdot0.05^{i}$ (good items pass, defectives are mistakenly passed). Multiply and sum: $P_{\text{leaves the factory}}=\sum_i P_{A_i}P_{B|A_i}\approx\mathbf{0.8629}$.

**34.** ($A$ = a first-grade unit is sold, $B$ = the remaining 2 units are both first-grade.) Numerator: $P_{AB}=\dfrac7{10}\cdot\dfrac{C_6^2}{C_9^2}=\dfrac7{24}$. Denominator by total probability over the sold grade: $P_B=\dfrac{7C_6^2+3C_7^2}{10C_9^2}=\dfrac7{15}$. Hence $P_{A|B}=\dfrac{7/24}{7/15}=\mathbf{\dfrac58}$.

**35.** Bag B is all white, so bag C always contains “the 2 balls from A + 1 white ball”. Classify by the number of white balls in A: 2 white ($\frac1{10}$, C has 3 white), 1 white 1 black ($\frac6{10}$, C has 2 white), 2 black ($\frac3{10}$, C has 1 white). Total probability: $P_{\text{both white}}=\dfrac1{10}\cdot1+\dfrac6{10}\cdot\dfrac13+\dfrac3{10}\cdot0=\mathbf{0.3}$.

**36.** (1) Total probability: $P_{\text{defective drawn}}=\dfrac12\cdot\dfrac18+\dfrac12\cdot\dfrac14=\dfrac3{16}$. (2) Bayes for the box: $P_{\text{box A}|\text{defective drawn}}=\dfrac{1/16}{3/16}=\dfrac13$. The defective is put back, so the composition is unchanged; hence $P_{\text{second is good}}=\dfrac13\cdot\dfrac78+\dfrac23\cdot\dfrac34=\mathbf{\dfrac{19}{24}}$.

**37.** Let $A_n=$ “heads on toss $n$”; the $n$-th toss depends only on the $(n-1)$-th: $P_{A_n}=pP_{A_{n-1}}+(1-p)(1-P_{A_{n-1}})$. Subtracting the fixed point $\frac12$ gives a geometric recursion with ratio $2p-1$: $P_{\text{heads on toss }n}=\dfrac12+(2p-1)^{n-1}\left(c-\dfrac12\right)$. For $p=1$ it is always $c$; for $p=0$ and $c\ne\frac12$ the limit does not exist; otherwise it tends to $\frac12$.

**38.** First compute arrivals (the lead aircraft arrives with probability $0.8$; given that, the number of wingmen is $\sim B(2,0.8)$, i.e. $0.64,0.32,0.04$), then each aircraft bombs independently with $P_{\text{destroyed}|\text{k arrived}}=1-0.7^k$. Multiply the two layers: $P_{\text{target destroyed}}=0.8\left[0.64(1-0.7^3)+0.32(1-0.7^2)+0.04\cdot0.3\right]=\mathbf{0.4765}$.

# Chapter 2 Random Variables and Their Distributions (Brief Edition)

**1.** Two dice give 36 equally likely sample points; the number of solutions of $x+y=k$ is $k-1$ for $k\le7$ and $13-k$ for $k\ge7$. Write $p_k=P_{\{X=k\}}$ accordingly (check $\sum p_k=1$):
$X\sim\begin{pmatrix}2&3&4&5&6&7&8&9&10&11&12\\ \frac1{36}&\frac1{18}&\frac1{12}&\frac19&\frac5{36}&\frac16&\frac5{36}&\frac19&\frac1{12}&\frac1{18}&\frac1{36}\end{pmatrix}$.

**2.** $X$ takes $3,4,5$. “Maximum is $k$” means $k$ is drawn and the other 2 come from $1..k-1$: $P_{\{X=k\}}=\dfrac{C_{k-1}^2}{C_5^3}$, giving $X=3{:}0.1,\ 4{:}0.3,\ 5{:}0.6$. Accumulating segment by segment gives the staircase $F(x)=0(x<3),\,0.1(3\le x<4),\,0.4(4\le x<5),\,1(x\ge5)$.

**3.** Sampling without replacement; the number of new balls is hypergeometric: $P_{\{X=k\}}=\dfrac{C_2^kC_3^{3-k}}{C_5^3}$, so $P_{\{X=0\}}=0.1,\ P_{\{X=1\}}=0.6,\ P_{\{X=2\}}=0.3$. Accumulating gives $F(x)=0,\,0.1,\,0.7,\,1$ (breakpoints $0,1,2$).

**4.** Merge balls with the same label (count labels, not balls): $P_{\{X=1\}}=\dfrac16,\ P_{\{X=2\}}=\dfrac36=\dfrac12,\ P_{\{X=3\}}=\dfrac26=\dfrac13$. Accumulating gives $F(x)=0,\,\dfrac16,\,\dfrac23,\,1$ (breakpoints $1,2,3$).

**5.** All three methods use the multiplication rule draw by draw, but the success probability changes differently: (1) without replacement (denominator decreases; at most 4 draws): $\dfrac{10}{13},\ \dfrac5{26},\ \dfrac5{143},\ \dfrac1{286}$; (2) with replacement (success probability stays $\frac{10}{13}$), geometric distribution: $P_{\{X=n\}}=\left(\dfrac3{13}\right)^{n-1}\dfrac{10}{13}$; (3) defectives replaced by good items (denominator fixed, numerator increases): $\dfrac{10}{13},\ \dfrac{33}{13^2},\ \dfrac{72}{13^3},\ \dfrac{6}{13^3}$.

**6.** $X$ can only be $2,3,4,5$ (the position of the second defective). “The second defective is found on draw $k$” = exactly one defective among the first $k-1$ and a defective on draw $k$. This gives $\dfrac1{10},\ \dfrac15,\ \dfrac3{10}$, and the last term is filled by $\sum p_k=1$ as $\dfrac25$. Hence $P_{\{2<X<5\}}=\dfrac15+\dfrac3{10}=\mathbf{\dfrac12}$.

**7.** From $F(+\infty)=1$, $a+b=1$; from the jump height $P_{\{X=2\}}=\dfrac12$, $(a+b)-\left(\dfrac23-a\right)=\dfrac12$, i.e. $2a+b=\dfrac76$. Solving gives $a=\dfrac16,\ b=\dfrac56$. Then the jump heights are $X=-1{:}\dfrac16,\ 1{:}\dfrac13,\ 2{:}\dfrac12$.

**8.** (1) For a continuous variable use $F(+\infty)=a=1$, $F(-\infty)=c=0$, and continuity at $x=0$: $a+b=c$, so $a=1,\ b=-1,\ c=0$. (2) The discriminant condition $\Delta<0\Leftrightarrow-1<X<2$; read from $F$ directly: $P_{\{-1<X<2\}}=F(2)-F(-1)=1-\dfrac19=\dfrac89$.

**9.** (1) From $F\!\left(\frac\pi2\right)=1$: $A\sin\frac\pi2=A=1$. (2) $P_{\{|X|<\frac\pi6\}}=F\!\left(\frac\pi6\right)-F(0)=\sin\dfrac\pi6=\dfrac12$. (3) Differentiate piecewise: $f(x)=F'(x)=\cos x$ ($0\le x\le\dfrac\pi2$), zero elsewhere.

**10.** (1) Normalize: $\displaystyle\int_0^\pi A\sin x\,dx=2A=1\Rightarrow A=\dfrac12$. (2) Integrate piecewise: $F(x)=\displaystyle\int_0^x\dfrac12\sin t\,dt=\dfrac{1-\cos x}2$ ($0\le x<\pi$), with 0 and 1 appended at the ends. (3) $P_{\{\frac\pi2\le X\le\frac{3\pi}4\}}=F\!\left(\frac{3\pi}4\right)-F\!\left(\frac\pi2\right)=\dfrac{\sqrt2}4$.

**11.** (1) Normalize: $\displaystyle\int_{-1}^{1}\dfrac{dx}{\sqrt{1-x^2}}=\pi\Rightarrow A=\dfrac1\pi$. (2) Use $\arcsin$ as the antiderivative: $P_{\{-0.5\le X<0.5\}}=\dfrac{2}{\pi}\arcsin\dfrac12=\dfrac13$. (3) $F(x)=\dfrac1\pi\arcsin x+\dfrac12$ ($-1\le x<1$), with 0 and 1 appended at the ends.

**12.** From $P_{\{X\ge1\}}=1-(1-p)^2=\dfrac59$, solve $(1-p)^2=\dfrac49$, $p=\dfrac13$. “At least one success in 4 trials” complements “all fail”: $P_{\text{at least one success in 4 trials}}=1-\left(\dfrac23\right)^4=\mathbf{\dfrac{65}{81}}$.

**13.** Always standardize first: $Z=\dfrac{X-5}2$. (1) From $\Phi\!\left(\dfrac{a-5}2\right)=0.903$, the table gives $\dfrac{a-5}2=1.3$, so $a=\mathbf{7.6}$. (2) By symmetry, $P_{\{|X-5|>a\}}=2\left[1-\Phi\!\left(\dfrac a2\right)\right]=0.01$, so $\Phi\!\left(\dfrac a2\right)=0.995$ and $a=2\times2.58=\mathbf{5.16}$.

**14.** Write $P_{\{a<X<b\}}=\Phi\!\left(\dfrac b\sigma\right)-\Phi\!\left(\dfrac a\sigma\right)$, differentiate with respect to $\sigma$ and set to zero: $a\varphi\!\left(\dfrac a\sigma\right)=b\varphi\!\left(\dfrac b\sigma\right)$. Take logarithms and solve: $\sigma=\sqrt{\dfrac{b^2-a^2}{2(\ln b-\ln a)}}$.

**15.** (1) Require $P_{\{X>h\}}<0.01$, i.e. the standardized quantile $\dfrac{h-170}{6}=2.33$: $h=170+6\times2.33\approx\mathbf{184}$ cm. (2) The single-person collision probability is $p=1-\Phi(2)=0.0228$; $Y\sim b(100,p)$, and with large $n$ and small $p$ use the Poisson approximation $P(2.28)$: $P_{\{Y\le2\}}\approx e^{-2.28}\left(1+2.28+\dfrac{2.28^2}2\right)=\mathbf{0.6005}$.

**16.** $\sin\dfrac{\pi k}2$ cycles through $1,0,-1,0$ with $k$. Group by $k\bmod4$ and sum geometric series (ratio $\frac1{16}$): $Y=-1{:}\dfrac2{15},\ 0{:}\dfrac13,\ 1{:}\dfrac8{15}$.

**17.** $y=\cos x$ is not monotone on $\left(-\frac\pi2,\frac\pi2\right)$ and has two inverse branches $x=\mp\arccos y$, each contributing $\dfrac1\pi\cdot\dfrac1{\sqrt{1-y^2}}$: $f_Y(y)=\dfrac{2}{\pi\sqrt{1-y^2}}$ ($0<y<1$), zero elsewhere.

**18.** $y=e^{-x}$ is strictly decreasing, inverse $x=-\ln y$, $\left|\dfrac{dx}{dy}\right|=\dfrac1y$, range $e^{-1}<y<1$. By the formula method, $f_Y(y)=f_X(-\ln y)\cdot\dfrac1y=-\dfrac{2\ln y}{y}$.

**19.** $y=\ln x$ is strictly increasing, $x=e^y$, $\dfrac{dx}{dy}=e^y$, range the whole line: $f_Y(y)=f_X(e^y)e^y=\dfrac{2e^y}{\pi(1+e^{2y})}$ ($-\infty<y<\infty$).

**20.** $Y=\min(X,2)$: for $y<2$, $\{Y\le y\}=\{X\le y\}$; for $y\ge2$ the event is certain (there is a jump there). Hence $F_Y(y)=0\,(y<0)$; $1-e^{-3y}\,(0\le y<2)$; $1\,(y\ge2)$.

# Chapter 3 Multidimensional Random Variables and Their Distributions (Brief Edition)

**1.** The probability of red on one draw is $\frac16$. (1) With replacement, draws are independent: $p_{00}=\dfrac{25}{36},\ p_{01}=p_{10}=\dfrac{5}{36},\ p_{11}=\dfrac1{36}$, with marginals both $\dfrac56,\dfrac16$; $F$ takes the cumulative values $0,\dfrac{25}{36},\dfrac56,1$. (2) Without replacement, use the multiplication rule: $p_{00}=\dfrac{45}{66},\ p_{01}=p_{10}=\dfrac5{33},\ p_{11}=\dfrac1{66}$; the marginals are still $\dfrac56,\dfrac16$, but the intermediate value changes to $\dfrac{45}{66}$ — same marginals, different joint.

**2.** First determine the marginals ($P_{\{X=1\}}=P_{\{X=3\}}=\frac14,\ P_{\{X=2\}}=\frac12$). The conditional distribution of the second draw is determined by the three remaining balls, e.g. $P_{\{X=1,Y=2\}}=\frac14\cdot\frac23=\frac16$. Joint table row 1: $0,\dfrac16,\dfrac1{12}$; row 2: $\dfrac16,\dfrac16,\dfrac16$; row 3: $\dfrac1{12},\dfrac16,0$; marginals $p_X=p_Y=\left(\dfrac14,\dfrac12,\dfrac14\right)$. One counterexample cell shows dependence: $P_{\{X=1,Y=1\}}=0\ne\dfrac1{16}$.

**3.** One trial has four categories: only $X$ counts ($\dfrac13$), only $Y$ counts ($\dfrac16$), both count ($\dfrac16$), neither counts ($\dfrac13$). The middle cell $(1,1)$ has two paths (“only X + only Y” or “both + neither”), which must be added. This gives the $p_{ij}$ table $\begin{pmatrix}\frac19&\frac19&\frac1{36}\\ \frac29&\frac29&\frac1{18}\\ \frac19&\frac19&\frac1{36}\end{pmatrix}$, with marginals $p_X=\left(\dfrac14,\dfrac12,\dfrac14\right)$, $p_Y=\left(\dfrac49,\dfrac49,\dfrac19\right)$.

**4.** With replacement = independent repeated trials; the joint law is a trinomial: $p_{ij}=\dfrac{5!}{i!j!(5-i-j)!}0.3^i0.5^j0.2^{5-i-j}$ ($i+j\le5$). The marginals are binomial: $p_{i\cdot}=C_5^i0.3^i0.7^{5-i}$, $p_{\cdot j}=C_5^j0.5^5$.

**5.** (1) Three categories without replacement; the joint law is multivariate hypergeometric: $p_{ij}=\dfrac{C_2^iC_7^jC_1^{3-i-j}}{C_{10}^3}$ (only one defective, so $3-i-j\le1$). Nonzero cells: $(0,2)\dfrac{21}{120},(0,3)\dfrac{35}{120},(1,1)\dfrac{14}{120},(1,2)\dfrac{42}{120},(2,0)\dfrac1{120},(2,1)\dfrac7{120}$. (2) Row and column sums give the marginals $p_X=\left(\dfrac{56}{120},\dfrac{56}{120},\dfrac8{120}\right)$, $p_Y=\left(\dfrac1{120},\dfrac{21}{120},\dfrac{63}{120},\dfrac{35}{120}\right)$. (3) Not independent (e.g. $\frac1{120}\ne\frac8{120}\cdot\frac1{120}$). (4) Conditional = joint ÷ row sum: $P_{\{Y=2|X=0\}}=\dfrac38,\ P_{\{Y=3|X=0\}}=\dfrac58$.

**6.** (1) Integrate out the other variable: $f_X=\displaystyle\int_0^2 f\,dy=2x^2+\dfrac{2x}3$, $f_Y=\displaystyle\int_0^1 f\,dx=\dfrac13+\dfrac y6$. The product does not equal the joint, so they are not independent. (2) The intersection of the event region and the support is $y\ge1-x$: $P_{\{X+Y\ge1\}}=\displaystyle\int_0^1\!\!\int_{1-x}^2 f\,dydx=\mathbf{\dfrac{65}{72}}$.

**7.** The support is a disk and the integrand contains $\sqrt{x^2+y^2}$, so use polar coordinates (area element $r\,dr\,d\theta$). (1) Normalize: $2\pi C\left[\dfrac{Rr^2}2-\dfrac{r^3}3\right]_0^R=\dfrac{\pi CR^3}3=1\Rightarrow C=\dfrac{3}{\pi R^3}$. (2) For $R=2$, integrate similarly over the small disk: $P_{\{X^2+Y^2\le1\}}=2\pi\displaystyle\int_0^1\dfrac{3}{8\pi}(2-r)r\,dr=\mathbf{\dfrac12}$.

**8.** (1) Separate variables and normalize: $A\cdot\dfrac12\cdot1=1\Rightarrow A=2$. (2) The probability also separates: $P_{\{X<2,Y<1\}}=(1-e^{-4})(1-e^{-1})=1+e^{-5}-e^{-4}-e^{-1}$. (3) $f_X=2e^{-2x},f_Y=e^{-y}$ ($x,y>0$); since $f=f_Xf_Y$, they are independent.

**9.** (1) $\displaystyle\int_0^\infty\!\!\int_0^\infty ke^{-(x+y)}=k=1$. (2) Integrate successively: $F(x,y)=(1-e^{-x})(1-e^{-y})$ ($x,y>0$). (3) Integrate directly over the triangular region: $P_{\{(X,Y)\in G\}}=\displaystyle\int_0^1\!\!\int_0^{2-2x}e^{-x-y}dy\,dx=\mathbf{1+e^{-2}-2e^{-1}}$.

**10.** The support is the triangle $|x|<y<1$. (1) $\displaystyle\int_0^1\!\!\int_{-y}^{y}ky\,dx\,dy=\dfrac{2k}3=1\Rightarrow k=\dfrac32$. (2) $f_X=\displaystyle\int_{|x|}^{1}\dfrac32y\,dy=\dfrac34(1-x^2)$ ($|x|<1$), $f_Y=\displaystyle\int_{-y}^{y}\dfrac32y\,dx=3y^2$ ($0<y<1$). (3) The support is not a rectangle, so they are not independent.

**11.** On a contingency table, a conditional probability is just “cell ÷ row sum (column sum)”. From $P_{\{Y=1|X=0\}}=\dfrac{b}{a+b}=\dfrac12$, $a=b$; from $P_{\{X=1|Y=0\}}=\dfrac{c}{a+c}=\dfrac13$, $a=2c$. Together with normalization $a+b+c+0.5=1$, this gives $\mathbf{a=0.2,\ b=0.2,\ c=0.1}$.

**12.** (1) The conditional density is $f_{Y|X}=x$ ($0<y<\frac1x$); multiply by $f_X=1$ to get $f(x,y)=x$ ($0<x<1,\ 0<y<1/x$). (2) The support boundary $y=\frac1x$ determines the upper integration limit: $f_Y=\dfrac12(0<y<1)$, $\dfrac{1}{2y^2}(y\ge1)$. (3) Integrate over $0<y<x<1$: $P_{\{X>Y\}}=\displaystyle\int_0^1x^2dx=\mathbf{\dfrac13}$.

**13.** (1) Integrate out the other variable: $f_X=e^{-x}(x>0)$, $f_Y=ye^{-y}(y>0)$. (2) Joint ÷ marginal: $f_{X|Y}=\dfrac1y(0<x<y)$ (uniform), $f_{Y|X}=e^{-(y-x)}(y>x)$. (3) Use the definition of conditional probability (numerator region $2<x<y<4$): $P_{\{X>2|Y<4\}}=\dfrac{e^{-2}-3e^{-4}}{1-5e^{-4}}=\dfrac{e^2-3}{e^4-5}\approx\mathbf{0.0885}$.

**14.** (1) $f_X=\displaystyle\int_0^x3x\,dy=3x^2$, $f_Y=\displaystyle\int_y^13x\,dx=\dfrac32(1-y^2)$ ($0<x,y<1$). (2) $f_{X|Y}=\dfrac{2x}{1-y^2}$ ($y<x<1$), $f_{Y|X}=\dfrac1x$ ($0<y<x$). (3) Not independent. (4) Given a **value** of $Y$, use the conditional density: $P_{\{X<\frac14|Y=\frac18\}}=\dfrac{1/16-1/64}{63/64}=\mathbf{\dfrac1{21}}$. (5) Given an **event** involving $X$, use the definition: $P_{\{Y<\frac18|X<\frac14\}}=\dfrac{11/1024}{1/64}=\mathbf{\dfrac{11}{16}}$. (6) The convolution limits come from $0\le z-x\le x\le1$, giving $x\in\left[\frac z2,\min(z,1)\right]$: $f_Z=\dfrac98z^2(0{<}z{<}1)$, $\dfrac38(4-z^2)(1{\le}z{<}2)$.

**15.** (1) Convolve independent geometric distributions: $P_{\{Z=k\}}=\displaystyle\sum_{i=1}^{k-1}q^{i-1}p\cdot q^{k-i-1}p=(k-1)p^2q^{k-2}$, $k\ge2$. (2) By the definition of conditional probability, the exponents of $q$ add to $q^{k-2}$, independent of $j$: $P_{\{Y=j|Z=k\}}=\dfrac1{k-1}$, $j=1,\dots,k-1$.

**16.** Convolve over $y$ and substitute $t=\dfrac{z-y-\mu}\sigma$; the exponent integral becomes a difference of normal distribution functions: $f_Z(z)=\dfrac{1}{2b}\left[\Phi\!\left(\dfrac{z+b-\mu}\sigma\right)-\Phi\!\left(\dfrac{z-b-\mu}\sigma\right)\right]$.

**17.** Let the two points be $U,V\sim U(0,a)$ and $X=|U-V|$. In the square, use the geometric model with area $a^2-(a-x)^2$: $F_X(x)=1-\dfrac{(a-x)^2}{a^2}(0\le x<a)$; differentiating gives $f_X(x)=\dfrac{2(a-x)}{a^2}$.

**18.** (1) For min, use “both greater”: $1-P_{\{Z\ge1\}}=1-P_{\{X>1\}}P_{\{Y>1\}}=\mathbf{\dfrac14}$. (2) For max, use “both smaller”: $F_U(u)=P_{\{X\le u\}}P_{\{Y\le u\}}=\dfrac{u^2}4$; differentiating gives $f_U=\dfrac u2(0<u<2)$.

**19.** For the difference, first find $F_Z(z)=P_{\{X-Y\le z\}}=\displaystyle\int_0^1P_{\{Y\ge x-z\}}dx$, splitting according to $x\le z$ (breakpoints $z=0,1$): $f_Z(z)=e^z(1-e^{-1})\,(z<0)$; $1-e^{z-1}\,(0\le z<1)$; $0\,(z\ge1)$.

**20.** (1) Given $X=0$, $Z=Y$: $P_{\{Z\le\frac12|X=0\}}=P_{\{Y\le\frac12\}}=\mathbf{\dfrac12}$. (2) For discrete × continuous, use weighted total probability $f_Z(z)=\sum_i\frac13f_Y(z-i)$; the three shifted intervals do not overlap: $f_Z(z)=\dfrac13$ ($-1<z<2$), zero elsewhere.

# Chapter 4 Numerical Characteristics of Random Variables (Brief Edition)

**1.** The number of trials until the first hit is geometric: $P_{\{X=k\}}=(1-p)^{k-1}p$. Differentiate under the sum (or use the recursion $E=p+(1-p)(1+E)$) to get $E(X)=\mathbf{\dfrac1p}$, $D(X)=\mathbf{\dfrac{1-p}{p^2}}$.

**2.** (1) $E(X)=\displaystyle\sum\frac{k}{2^k}=\dfrac{1/2}{(1-1/2)^2}=2$. (2) Group by $k\bmod4$ ($1,0,-1,0$) and sum two geometric series: $E\left(\sin\dfrac{\pi X}2\right)=\dfrac{1/2}{1-1/16}-\dfrac{1/8}{1-1/16}=\mathbf{\dfrac25}$.

**3.** There are $C_{n+1}^2$ equally likely pairs. Classify by the difference $d$ ($n+1-d$ pairs with difference $d$): $\displaystyle\sum_{d=1}^nd(n+1-d)=\dfrac{n(n+1)(n+2)}6$; divide by $C_{n+1}^2$ to get $E=\mathbf{\dfrac{n+2}3}$.

**4.** Let $X_i$ be the number on the $i$-th ball; by uniformity and symmetry $E(X_i)=\dfrac{1+9}2=5$. Linearity of expectation needs no independence: $E(X)=4\times\dfrac{1+9}2=\mathbf{20}$.

**5.** Recognize the distribution first: with $q=\dfrac a{1+a}$, $P_{\{X=k\}}=(1-q)q^k$, a geometric distribution with parameter $p=\dfrac1{1+a}$ (counting from 0): $E(X)=\dfrac qp=\mathbf a$, $D(X)=\dfrac q{p^2}=\mathbf{a^2+a}$.

**6.** The count is $X\sim b(1,p)$, so $D(X)=p(1-p)\le\left(\dfrac{p+1-p}2\right)^2=\mathbf{\dfrac14}$ (mean inequality; equality at $p=\frac12$).

**7.** Two conditions determine two unknowns: normalization $\displaystyle\int_0^{\pi/2}(a\sin x+b)dx=a+\dfrac{b\pi}2=1$; expectation (integration by parts) $a+\dfrac{b\pi^2}8=\dfrac{\pi+4}8$. Eliminating $a$ gives $\mathbf{a=\dfrac12,\ b=\dfrac1\pi}$.

**8.** Three conditions give three equations: normalization $2a+6c+2b=1$; $E(X)=\displaystyle\int_0^2ax^2dx+\int_2^4(cx^2+bx)dx=2$; $P_{\{1<X<3\}}=\dfrac34$. Elimination gives $\mathbf{a=\dfrac14,\ b=1,\ c=-\dfrac14}$.

**9.** For two-valued variables, first find the probability of “takes 1”: $P_{\{\max=1\}}=1-P_{\{X=0,Y=0\}}=\dfrac34$, $P_{\{\min=1\}}=P_{\{X=1,Y=1\}}=\dfrac14$, so $E(\max)=\mathbf{\dfrac34}$, $E(\min)=\mathbf{\dfrac14}$ (self-check: their sum $=E(X)+E(Y)=1$).

**10.** For power-function expectations use the $\Gamma$ integral $\displaystyle\int_0^\infty x^{s-1}e^{-\lambda x}dx=\dfrac{\Gamma(s)}{\lambda^s}$: $E(\sqrt X)=\dfrac{\sqrt\pi}{2\sqrt\lambda}$, $E(X)=\dfrac1\lambda$, so $D(\sqrt X)=E(X)-[E(\sqrt X)]^2=\mathbf{\dfrac{4-\pi}{4\lambda}}$.

**11.** (1) Continuity requires $F(0)=0,\ F(\pi)=1$, giving $\mathbf{k=\dfrac1\pi,\ b=0}$, i.e. $X\sim U(0,\pi)$. (2) Use the uniform formulas: $E=\mathbf{\dfrac\pi2}$, $D=\mathbf{\dfrac{\pi^2}{12}}$. (3) Weight by the density: $E(\sin X)=\displaystyle\int_0^\pi\sin x\cdot\dfrac1\pi dx=\mathbf{\dfrac2\pi}$.

**12.** (1) $X$ is equally likely to be $i$, then $j$ is uniform on $\{i,\dots,4\}$: $P_{\{X=i,Y=j\}}=\dfrac{1}{4(5-i)}$ ($i\le j$). (2) Column sums give $p_Y=\left(\dfrac1{16},\dfrac7{48},\dfrac{13}{48},\dfrac{25}{48}\right)$. (3) By the stratified formula, $E(XY)=\sum_i iP_{\{X=i\}}E(Y|X=i)=\dfrac{35}4$, so $cov=\dfrac{35}4-\dfrac52\cdot\dfrac{13}4=\mathbf{\dfrac58}$.

**13.** From the marginal $f_X=\displaystyle\int_0^2\dfrac{x+y}8dy=\dfrac{x+1}4$, compute $EX=\mathbf{\dfrac76}$, $E(X^2)=\dfrac53$, $DX=\mathbf{\dfrac{11}{36}}$; by symmetry $EY,DY$ are the same. $E(XY)=\displaystyle\iint\dfrac{xy(x+y)}8=\dfrac43$, so $cov=-\dfrac1{36}$, $\rho_{XY}=\mathbf{-\dfrac1{11}}$.

**14.** $EX=1$; $E(Y)=\dfrac12\displaystyle\int_0^2|x-1|dx=\dfrac12$; integrating piecewise, $E(XY)=\dfrac12\left[\displaystyle\int_0^1x(1-x)dx+\int_1^2x(x-1)dx\right]=\dfrac12$. Hence $cov=0$, $\rho=\mathbf0$ (uncorrelated but not independent).

**15.** For the radial function of a bivariate normal, use polar coordinates (area element $r\,dr\,d\theta$) to reduce to a $\Gamma$ integral: $E(Z)=\displaystyle\int_0^{2\pi}\!\!\int_0^\infty r\cdot\dfrac{1}{2\pi\sigma^2}e^{-\frac{r^2}{2\sigma^2}}r\,dr\,d\theta=\dfrac{\sqrt{2\pi}\sigma}2$.

**16.** Reduce everything to covariance algebra (after standardization $cov(X,Y)=\rho=\frac12$): $D(Z_1)=a^2=1\Rightarrow a=\pm1$; uncorrelatedness gives the linear equation $cov(Z_1,Z_2)=a\left(b+\dfrac c2\right)=0\Rightarrow b=-\dfrac c2$; then $D(Z_2)=b^2+c^2+bc=\dfrac{3c^2}4=1$ determines $c$: $\mathbf{a=\pm1,\ b=\dfrac1{\sqrt3},\ c=-\dfrac2{\sqrt3}}$ (or change the signs of $b,c$ simultaneously).

**17.** Expand the covariance bilinearly (independent cross terms vanish): $cov(U,V)=2DX-4cov(Y,X)-cov(X,Y)+2DY=2+8=10$; $D(U)=17,\ D(V)=8$: $\rho=\dfrac{10}{\sqrt{136}}=\mathbf{\dfrac5{\sqrt{34}}}$.

**18.** Recognize $X\sim U(0,4)$ from $F$: $E(X)=\mathbf2$. For a continuous variable the probability integral transform gives $F(X)\sim U(0,1)$, so $E(F(X))=\mathbf{\dfrac12}$ (direct integration also verifies it).

**19.** $E(W)=E(aX+3Y)^2=D(aX+3Y)=4a^2+144+6a\,cov(X,Y)$, where $cov=\rho\sqrt{DX\,DY}=-0.5\times8=-4$: $E(W)=4(a-3)^2+108$, so $\mathbf{a=3}$ and the minimum is $\mathbf{108}$.

**20.** Compute the three moments by piecewise integration: $E(X)=\frac12$, $E(Y)=\dfrac{2a^2-2a+1}2$, $E(XY)=\dfrac{a^3}3+\dfrac13-\dfrac a2$. Setting $cov=0$ gives $4a^3-6a^2+1=0$, which factors as $(2a-1)(2a^2-2a-1)=0$; the only root in $(0,1)$ is $\mathbf{a=\dfrac12}$.

# Chapter 5 Laws of Large Numbers and the Central Limit Theorem (Brief Edition)

**1.** Compute the moments first: $E(X)=\displaystyle\int_0^\infty x^2e^{-x}dx=2$, $E(X^2)=6$, $D(X)=2$, so $E(\sum)=2n,\ D(\sum)=2n$. Write the event in centered form: $P_{\{0<\sum<4n\}}=P_{\{|\sum-2n|<2n\}}$. Chebyshev gives $\ge1-\dfrac{2n}{4n^2}=\mathbf{\dfrac{2n-1}{2n}}$.

**2.** $E(X)=\displaystyle\int_0^112x^2(1-x)^2dx=\dfrac25$, $E(X^2)=\dfrac15$, $D(X)=\dfrac1{25}$. “At least” means take the lower bound: $P_{\{|X-EX|<\frac13\}}\ge1-\dfrac{1/25}{1/9}=\mathbf{\dfrac{16}{25}}$.

**3.** $E(\bar X)=m$, $D(\bar X)=\dfrac{\sigma^2}n$. Require $1-\dfrac{\sigma^2/n}{(0.1\sigma)^2}\ge0.95$, i.e. $1-\dfrac{100}n\ge0.95$, which gives $n\ge\mathbf{2000}$.

**4.** $X\sim b(1000,\frac12)$: $E{=}500,D{=}250$. After centering the interval, $P_{\{400<X<600\}}=P_{\{|X-500|<100\}}\ge1-\dfrac{250}{100^2}=\mathbf{0.975}$ (the true value is $\approx0.9986$; this is only the lower bound).

**5.** For one roll $E=\dfrac72,\ D=\dfrac{35}{12}$; adding four independent rolls, $E(X)=14,\ D(X)=\dfrac{35}3$. The endpoints are symmetric about 14: $P_{\{10<X<18\}}=P_{\{|X-14|<4\}}\ge1-\dfrac{35/3}{16}=\mathbf{\dfrac{13}{48}}$.

**6.** First $E(Y_n)=\dfrac{2}{n(n+1)}\cdot\dfrac{n(n+1)}2\mu=\mu$, then $D(Y_n)=\dfrac{4\sigma^2}{n^2(n+1)^2}\sum i^2=\dfrac{2\sigma^2(2n+1)}{3n(n+1)}\to0$. By Chebyshev, $P_{\{|Y_n-\mu|\ge\varepsilon\}}\le\dfrac{D(Y_n)}{\varepsilon^2}\to0$, so $Y_n\xrightarrow{\ P\ }\mu$.

**7.** Lévy–Lindeberg: $\sum\approx N(n\mu,n\sigma^2)=N(400,15^2)$; after standardization, $P_{\{380\le\sum\le420\}}\approx2\Phi(1.33)-1=\mathbf{0.8164}$.

**8.** For a Poisson distribution $E=D=\lambda$, so $\sum\approx N(100,10^2)$: $P_{\{110<\sum X_k<130\}}\approx\Phi(3)-\Phi(1)=\mathbf{0.1574}$.

**9.** $\sum\approx N(200,15^2)$. Require $P_{\{\sum>N\}}\ge0.8$, i.e. $P_{\{\sum\le N\}}\le0.2$: $\dfrac{N-200}{15}\le z_{0.2}=-0.84\Rightarrow N=\mathbf{187}$ (rounded).

**10.** The number going to that theater is $X\sim b(1000,0.5)$: $E=500$, $\sigma=\sqrt{250}\approx15.81$. Require the seat-shortage probability $P_{\{X>N\}}<0.01$: $\dfrac{N-500}{15.81}\ge2.33\Rightarrow N=\mathbf{537}$.

**11.** $X\sim b(120,0.05)$: $E=6,\ D=5.7,\ \sigma=2.39$. By the De Moivre–Laplace theorem: $P_{\{10\le X\le20\}}\approx\Phi(5.86)-\Phi(1.67)\approx\mathbf{0.0475}$.

**12.** $X\sim b(400,0.02)$: $E=8,\ D=7.84,\ \sigma=2.8$. Take the complement and standardize: $P_{\{X>2\}}=1-P_{\{X\le2\}}\approx1-\Phi(-2.14)=\mathbf{0.9838}$.

**13.** $X\sim b(300,\frac16)$: $E=50$, $\sigma=\sqrt{300\cdot\frac16\cdot\frac56}=6.46$. The interval is symmetric about 50: $P_{\{40\le X\le60\}}\approx2\Phi(1.55)-1=\mathbf{0.8788}$.

**14.** $X\sim b(6000,\frac16)$: $E=1000$, $\sigma=28.87$. A 1% proportional deviation means a deviation of 60 items: $P_{\{|X-1000|<60\}}\approx2\Phi(2.08)-1=\mathbf{0.9624}$.

**15.** $\sum\approx N(200,15^2)$: $P_{\{18\le\sum\le220\}}\approx\Phi(1.33)-\Phi(-12.1)\approx\mathbf{0.9082}$ (the lower end is 12 standard deviations from the mean, so $\Phi(-12.1)\approx0$).

**16.** The number of working items is $X\sim b(100,0.9)$: $E=90,\ \sigma=3$; $P_{\{X\ge85\}}\approx\Phi(1.67)\approx\mathbf{0.95}$ (the answer key gives 0.9490, a table difference).

**17.** First translate “losing money”: payout exceeds revenue, $2000X>400000\Leftrightarrow X>200$. For $X\sim b(10^4,0.017)$, $E=170,\ \sigma=12.93$: $P_{\{X>200\}}\approx1-\Phi(2.32)=\mathbf{0.0101}$.

**18.** Pack $n$ items; the number qualified is $X\sim b(n,0.99)$: $E=0.99n$, $\sigma=\sqrt{0.0099n}$. Require $P_{\{X\ge100\}}\ge0.95$, i.e. $\dfrac{0.99n-100}{\sqrt{0.0099n}}\ge1.645$; solving the quadratic inequality gives $n=\mathbf{103}$.

**19.** (1) By the CLT, $\hat p\approx N\left(p,\dfrac{p(1-p)}n\right)$; when $p$ is unknown take the worst case $p(1-p)=\frac14$: the confidence statement $2\Phi\!\left(\dfrac{\varepsilon}{1/\sqrt{4n}}\right)-1\ge0.95\Rightarrow\varepsilon=\dfrac{1.96\times0.5}{\sqrt{395}}\approx\mathbf{0.05}$. (2) With $\hat p=0.1$, the range is $\mathbf{0.05<p<0.15}$.

**20.** Annual demand is $306\times8=2448$ h; one component has $E=10,\ D=100$, and the sum of $n$ components follows the CLT: $\sum\approx N(10n,100n)$. Require $P_{\{\sum\ge2448\}}\ge0.95$: $\dfrac{2448-10n}{10\sqrt n}\le-1.645$, giving $n=272$ and cost $\mathbf{272a}$ yuan.

# Chapter 6 Basic Concepts of Mathematical Statistics (Brief Edition)

**1.** A single shot is a Bernoulli variable: population $P_{\{X=x\}}=p^x(1-p)^{1-x}$. The sample is i.i.d., so the joint law is the product of marginals: $P_{\{X_1=x_1,\dots,X_n=x_n\}}=p^{\sum x_i}(1-p)^{n-\sum x_i}$ (the prototype of the likelihood function).

**2.** The joint density of a uniform population is constant: (1) $f^*=\dfrac{1}{(b-a)^n}$. (2) For max, use “all $\le y$” and differentiate: $F_Y=\left(\dfrac{y-a}{b-a}\right)^n$, $f_Y=\dfrac{n(y-a)^{n-1}}{(b-a)^n}$. (3) For min, use “all $>z$”: $f_Z=\dfrac{n(b-z)^{n-1}}{(b-a)^n}$ ($a<y,z<b$).

**3.** The mean stays normal and the standard deviation shrinks to $\dfrac{6.3}{6}=1.05$: $\bar X\sim N(52,1.05^2)$, $P_{\{50.8\le\bar X\le53.8\}}=\Phi(1.71)-\Phi(-1.14)=\mathbf{0.8293}$.

**4.** When independent, variances add (not standard deviations): $\bar X-\bar Y\sim N\left(-10,\ \dfrac4{10}+\dfrac45\right)=N(-10,1.2)$, $\sigma=1.095$: $P_{\{\bar X-\bar Y\ge-11\}}=1-\Phi\!\left(\dfrac{-1}{1.095}\right)=\mathbf{0.8186}$.

**5.** (1) $\bar X\sim N(12,0.8)$, $\sigma_{\bar X}=0.894$: $P_{\{|\bar X-12|>1\}}=2[1-\Phi(1.12)]=\mathbf{0.2628}$. (2) For max, take the complement of “all do not exceed”: $P_{\{\max X_i>15\}}=1-\Phi(1.5)^5=1-0.9332^5=\mathbf{0.2923}$.

**6.** The interval $(5.6,9.6)$ is symmetric about 7.6 with half-width 2: $2\Phi\!\left(\dfrac{2}{2/\sqrt n}\right)-1\ge0.95\Rightarrow\sqrt n\ge1.96\Rightarrow n=\mathbf4$.

**7.** From $2\Phi\!\left(\dfrac{0.1}{\sqrt{0.5/n}}\right)-1=0.997$, $0.1\sqrt{2n}=2.97$, so $n=\mathbf{442}$.

**8.** For a normal population, $\bar X$ and $D_n^2$ are independent, so the expectation factors: $E(\bar XD_n^2)=\mu\cdot(n-1)\sigma^2=\mathbf{(n-1)\mu\sigma^2}$.

**9.** The two linear combinations are $N(0,6)$ and $N(0,4)$ (independent because they use disjoint samples). Dividing by their standard deviations gives $N(0,1)$; squaring gives $\chi^2(1)$; adding gives $\chi^2(2)$: $\mathbf{a=\frac16,\ b=\frac14}$.

**10.** Match coefficients against $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$: $\dfrac{20S_1^2}{4}\sim\chi^2(20)\Rightarrow a=5$; $\dfrac{4S_2^2}{1}\sim\chi^2(4)\Rightarrow a+b=4$, so $\mathbf{a=5,\ b=-1}$.

**11.** From the $\chi^2$ table, read the lower 5% left-tail quantile: $b=\chi^2_{0.05}(5)=\mathbf{1.145}$.

**12.** The condition becomes $P_{\{\chi^2(n-1)\le1.5(n-1)\}}\ge0.95$. Try values of $n-1$: for $n-1=26$, $39>38.885$ ✓; for $n-1=25$, $37.5<37.652$ ✗. Hence the minimum is $\mathbf{n=27}$.

**13.** Numerator $X_1+X_3\sim N(0,2)$; denominator $X_2^2+X_4^2+X_5^2\sim\chi^2(3)$, independent. Match $t=\dfrac{N(0,1)}{\sqrt{\chi^2_k/k}}$: $a\sqrt{\tfrac23}=1\Rightarrow a=\pm\sqrt{\tfrac32}$, and $Y\sim t(3)$.

**14.** Numerator $\sim\chi^2(5)$, denominator $\sim\chi^2(n-5)$, independent. The coefficients in the problem are exactly the degrees-of-freedom ratio required by the definition of $F$: $Y=\dfrac{\chi^2(5)/5}{\chi^2(n-5)/(n-5)}\sim\mathbf{F(5,\,n-5)}$.

**15.** $X_1-X_2\sim N(0,4)$, so $\dfrac{(X_1-X_2)^2}4\sim\chi^2(1)$. A $\chi^2(1)$ is the square of a standard normal: $P_{\{\chi^2(1)\le0.102\}}=2\Phi(0.32)-1\approx\mathbf{0.25}$.

**16.** Divide both sides of the event by $3\sqrt Y$ to form the statistic $\dfrac{(X-5)/\sqrt{15}}{\sqrt{Y/5}}=\dfrac{X-5}{\sqrt{3Y}}\sim t(5)$, i.e. $t(5)>2.02$: probability $\approx\mathbf{0.05}$.

**17.** $X-2\sim N(0,1)$ and $\sum Y_i^2=4\chi^2(4)$; pull out $\sqrt4=2$ to cancel with the numerator: $T=\dfrac{X-2}{\sqrt{\chi^2(4)/4}}\sim\mathbf{t(4)}$. A two-sided 0.01 means 0.005 per side: $t_0=t_{0.005}(4)=\mathbf{4.6041}$.

**18.** With μ known, use $\dfrac{\sum(X_i-\mu)^2}{\sigma^2}\sim\chi^2(10)$: (1) $P_{\{\chi^2(10)\ge16\}}=\mathbf{0.0996}$. With μ unknown, switch to the sum of squared deviations (one fewer degree of freedom): (2) $P_{\{\chi^2(9)\ge11.4\}}=\mathbf{0.2493}$.

**19.** (1) Rewrite as $\dfrac{15S^2}{\sigma^2}\sim\chi^2(15)$: $P_{\{\chi^2(15)\le15\times2.04\}}=\mathbf{0.99}$. (2) Use $D(\chi^2(k))=2k$; since $S^2=\dfrac{\sigma^2}{15}\chi^2(15)$ scales linearly: $D(S^2)=\dfrac{\sigma^4}{225}\times30=\mathbf{\dfrac{2\sigma^4}{15}}$.

**20.** (1) They are jointly normal and $cov(X_1+X_2,\ X_1-X_2)=0$, so they are independent. (2) After dividing each by $\sqrt2$, the ratio of squares of independent $N(0,1)$ variables is: $\dfrac{(X_1-X_2)^2}{(X_1+X_2)^2}\sim\mathbf{F(1,1)}$. (3) Use $F(1,1)=t^2(1)$: $\sqrt c=t_{0.05}(1)=6.314$, $c=39.86$, $k=\dfrac{c}{1+c}=\mathbf{0.9756}$.

# Chapter 7 Parameter Estimation (Brief Edition)

**1.** Method of moments: $E(X)=mp$; setting $mp=\bar X$ gives $\hat p=\dfrac{\bar X}{m}$. MLE: $\ln L=n\bar X\ln p+(mn-n\bar X)\ln(1-p)$; setting the derivative to zero gives the same result.

**2.** Two parameters need the first two moments: $\bar X=\hat m\hat p$, $S_n^2=\hat m\hat p(1-\hat p)$. Dividing the two equations eliminates $m$: $\hat p=1-\dfrac{S_n^2}{\bar X}$, $\hat m=\dfrac{\bar X^2}{\bar X-S_n^2}$.

**3.** $E(X)=\dfrac{N+1}2$; the sample sum contains $N$, and $\bar x=\dfrac{2N+12}8$. Set them equal: $N+6=2N+2$, giving $\hat N=\mathbf4$.

**4.** Method of moments: $E(X)=3-2\theta=\dfrac43\Rightarrow\hat\theta=\mathbf{\dfrac56}$. MLE: $L=2\theta^5(1-\theta)$; the likelihood equation $\dfrac5\theta=\dfrac1{1-\theta}$ also gives $\hat\theta=\mathbf{\dfrac56}$.

**5.** First read the PMF from $F$: $P_{\{X=1\}}=P_{\{X=2\}}=\theta$, $P_{\{X=3\}}=1-2\theta$. Method of moments: $3-3\theta=\bar X=2\Rightarrow\hat\theta=\mathbf{\dfrac13}$. MLE: counting gives $L=\theta^5(1-2\theta)^3$, so $\hat\theta=\mathbf{\dfrac5{16}}$.

**6.** For a symmetric distribution the first moment is 0 and contains no parameter, so go one order higher: $E(X^2)=2\theta^2$; setting $\dfrac1n\sum X_i^2=2\theta^2$ gives $\hat\theta=\sqrt{\dfrac{1}{2n}\sum X_i^2}$.

**7.** Method of moments: $E(X)=\displaystyle\int_0^1\alpha x^{\alpha}dx=\dfrac{\alpha}{\alpha+1}=\bar X\Rightarrow\hat\alpha=\dfrac{\bar X}{1-\bar X}$. MLE: $\ln L=n\ln\alpha+(\alpha-1)\sum\ln x_i$; the likelihood equation gives $\hat\alpha=-\dfrac{n}{\sum\ln X_i}$.

**8.** This differs from the previous problem only by the normalizing constant: $\dfrac{\alpha+1}{\alpha+2}=\bar X\Rightarrow\hat\alpha=\dfrac{2\bar X-1}{1-\bar X}$. MLE: $\dfrac{n}{\alpha+1}+\sum\ln x_i=0\Rightarrow\hat\alpha=-1-\dfrac{n}{\sum\ln X_i}$.

**9.** Method of moments: $E(X)=\theta\Rightarrow\hat\theta=\bar X$. For MLE the support contains the parameter and $L$ is not differentiable, but $L=1$ is maximal iff $\theta-\frac12\le x_{(1)}\le x_{(n)}\le\theta+\frac12$; hence $\hat\theta$ can be any value in $\left[x_{(n)}-\tfrac12,\ X_{(1)}+\tfrac12\right]$ (e.g. the midpoint).

**10.** Method of moments: $E(X)=\dfrac{\theta c}{\theta-1}=\bar X\Rightarrow\hat\theta=\dfrac{\bar X}{\bar X-c}$. MLE: differentiate $n\ln\theta+n\theta\ln c-(\theta+1)\sum\ln x_i$ to get $\hat\theta=\dfrac{n}{\sum\ln X_i-n\ln c}$.

**11.** (1) $E(X)=\dfrac\theta2\Rightarrow\hat\theta=2\bar X$. (2) First $E(X^2)=\dfrac{3\theta^2}{10}$ gives $D(X)=\dfrac{\theta^2}{20}$; then scale to $\hat\theta$ using the sample mean: $D(\hat\theta)=\dfrac{4D(X)}n=\mathbf{\dfrac{\theta^2}{5n}}$.

**12.** $\hat\lambda=\bar X$ is the standard result. $P_{\{X=0\}}=e^{-\lambda}$ is a function of $\lambda$, so by MLE invariance (the substitution principle): $\widehat{P_{\{X=0\}}}=e^{-\bar X}$.

**13.** (1) From $E(\bar X)=\theta+\frac12$, $E(\hat\theta_1)=\theta$; from $E(X_{(1)})=\theta+\dfrac1{n+1}$, $E(\hat\theta_2)=\theta$; both are unbiased. (2) Compare variances: $\dfrac{D(\hat\theta_2)}{D(\hat\theta_1)}=\dfrac{12n^2}{(n+1)^2(n+2)}\to\dfrac{12}n$; for $n\ge8$ it is $<1$: **$\hat\theta_2$ is more efficient** (the opposite for small samples).

**14.** From $E(\bar X)=\frac\theta2$, $a=\mathbf2$; from $E(X_{(n)})=\dfrac n{n+1}\theta$, $b=\mathbf{\dfrac{n+1}n}$. Comparing $D(\hat\theta_2)=\dfrac{\theta^2}{n(n+2)}<\dfrac{\theta^2}{3n}=D(\hat\theta_1)$: **$\hat\theta_2$ is more efficient**.

**15.** The minimum of exponentials is still exponential with parameters added: $Z\sim e(n/\theta)$, $E(Z)=\dfrac\theta n$, so $E(nZ)=\theta$ and $nZ$ is unbiased. ∎

**16.** $X_{i+1}-X_i\sim N(0,2\sigma^2)$, so $E[(X_{i+1}-X_i)^2]=2\sigma^2$. Summing the $n-1$ differences: $C\cdot2(n-1)\sigma^2=\sigma^2\Rightarrow C=\mathbf{\dfrac1{2(n-1)}}$.

**17.** Unbiasedness is ensured by $a+b=1$. Differentiate $D(Y)=a^2\dfrac{\sigma^2}{n_1}+(1-a)^2\dfrac{\sigma^2}{n_2}$ with respect to $a$ and set to zero: $\dfrac a{n_1}=\dfrac{1-a}{n_2}$, so $\mathbf{a=\dfrac{n_1}{n_1+n_2},\ b=\dfrac{n_2}{n_1+n_2}}$ (weighted by sample size).

**18.** With σ known, use the standard normal quantile: $\bar x=13$, $\sigma=0.3$, $z_{0.005}=2.575$, $13\pm2.575\times\dfrac{0.3}{2}=\mathbf{(12.614,\ 13.386)}$.

**19.** With σ unknown, switch to $t$ (df 24, $t_{0.01}(24)=2.492$): $504.75\pm2.492\times\dfrac{6.2}{5}=\mathbf{(501.660,\ 507.840)}$.

**20.** The interval length is $=2z_{0.025}\dfrac{\sigma}{\sqrt n}=\dfrac{3.92\sigma}{\sqrt n}\le L$; solving backward gives $n\ge\mathbf{\dfrac{15.3664\,\sigma^2}{L^2}}$.

# Chapter 8 Hypothesis Testing (Brief Edition)

> σ known → $Z=\dfrac{\bar x-\mu_0}{\sigma/\sqrt n}$; σ unknown → $t=\dfrac{\bar x-\mu_0}{s/\sqrt n}$; variance → $\chi^2=\dfrac{\sum(x_i-\bar x)^2}{\sigma_0^2}$. Use $z_{\alpha/2}$ for two-sided tests and $z_\alpha$ in the direction of $H_1$ for one-sided tests.

**1.** “Is it 1600?” → two-sided; σ known, use $Z$: $Z=\dfrac{1637-1600}{150/\sqrt{26}}=1.26<z_{0.025}=1.96$, fail to reject: **cannot rule out that the indicator is 1600**.

**2.** $H_0:\mu=250$, σ=3 known, $n=100$: $Z=\dfrac{251-250}{0.3}=3.33>1.96$, reject: **does not meet the export standard**.

**3.** The variance is unchanged, so still use $Z$; first compute $\bar x=4.364$: $Z=\dfrac{4.364-4.55}{0.108/\sqrt5}=-3.85$, $|Z|>1.96$, reject: **production is abnormal**.

**4.** σ=0.9 known, $\bar x=100.656$: $Z=\dfrac{0.656}{0.3}=2.19>1.96$, reject: **abnormal** (significantly heavier).

**5.** “Is it lower?” → left one-sided $H_1:\mu<98$: $Z=\dfrac{97.7-98}{0.8/5}=-1.875<-z_{0.05}=-1.645$, reject: **the new gasoline's average octane is lower**.

**6.** “Not lower than” goes into $H_0$; left one-sided test: $Z=\dfrac{950-1000}{20}=-2.5<-1.645$, reject: **fails the standard**.

**7.** σ unknown → t test ($n-1=4$): $\bar x=175.2$, $s=1.924$, $t=\dfrac{-3.8}{0.860}=-4.42<-t_{0.05}(4)=-2.132$, reject: **significantly low**.

**8.** One-sided $\alpha=0.025$: $\bar x=40$, $s^2=36.5$, $t=\dfrac{-5}{6.04/3}=-2.48<-t_{0.025}(8)=-2.306$, reject: **can assert a reduction in average time**.

**9.** $H_1:\mu<21.5$: $\bar x=20$, $s^2=10$, $t=\dfrac{-1.5}{3.162/\sqrt6}=-1.16>-2.015$, fail to reject: **not lower than the claimed lifetime**.

**10.** $n=100$ is a large sample, so use $s$ for σ (normal critical value): $t=\dfrac{11.6-12}{2.4/10}=-1.67<-1.645$, reject: **the mean can be considered less than 12.00 cm**.

**11.** σ unknown, use $t(19)$: $t=\dfrac{-300}{490/\sqrt{20}}=-2.74<-t_{0.05}(19)=-1.729$, reject: **can assert the average lifetime is less than 2000 h**.

**12.** Right one-sided; note that deviations must be taken about $\bar x=0.5184$: $s=0.0182$, $t=\dfrac{0.0184}{0.0182/\sqrt5}=2.26>t_{0.05}(4)=2.132$, reject: **exceeds the regulation**.

**13.** Two-sided variance test: $\bar x=11.6$, $\sum(x_i-\bar x)^2=3.98$, $\chi^2=\dfrac{3.98}{1}=3.98\in(0.711,\ 9.488)$, fail to reject: **meets the requirement**.

**14.** Two tails at $\alpha/2=0.01$, $n-1=25$: $\chi^2=\dfrac{25\times9200}{5000}=46>\chi^2_{0.01}(25)=44.314$, falls in the right tail: **significant change** (volatility increased).

**15.** Two-sided test with 14 degrees of freedom: $\chi^2=\dfrac{14\times0.025}{0.04}=8.75\in(5.629,\ 26.119)$, fail to reject: **no significant difference**.

**16.** The problem gives standard deviations but tests variances (square first): $\chi^2=\dfrac{12\times0.92^2}{0.64}=15.87<\chi^2_{0.10}(12)=18.549$, fail to reject: **no significant increase**.

**17.** $\bar x=575.2$, sum of squared deviations 681.6: $\chi^2=\dfrac{681.6}{64}=10.65<\chi^2_{0.05}(9)=16.919$, fail to reject: **variance has not increased**.

**18.** Two tails at 0.005 each, $\sigma_0^2=0.048^2$: $\chi^2\approx13.51\in(0.207,\ 14.860)$, fail to reject: **no significant change in variance**.

**19.** One-sided (df 24): $\chi^2=\dfrac{24\times388.58}{400}=23.31<\chi^2_{0.05}(24)=36.415$, fail to reject: **meets the requirement**.

**20.** $\bar X\sim N(0,1/10)$, $\sigma_{\bar X}=0.3162$. (1) The significance level determines the critical value: $C=1.96\times0.3162=\mathbf{0.6198}$. (2) $|\bar x|=1>C$ falls in the rejection region: **cannot** infer $\mu=0$. (3) Conversely, the rejection region determines the level: $\alpha=2[1-\Phi(3.64)]=\mathbf{0.0003}$.
