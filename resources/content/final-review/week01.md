## Limits

$$
\lim_{x\to a}f(x)=L
\iff
\forall\varepsilon>0\ \exists\delta>0:
0<|x-a|<\delta\Rightarrow |f(x)-L|<\varepsilon.
$$

Choose $\delta$ after $\varepsilon$. It cannot depend on $x$. The value $f(a)$ is irrelevant to the limit.

::: {.example}

**Example.** Prove $\lim_{x\to2}x^2=4$.

Given $\varepsilon>0$, choose $\delta=\min\{1,\varepsilon/5\}$. If $0<|x-2|<\delta$, then
$$
\begin{aligned}
|x+2|&\le |x-2|+4<5,\\
|x^2-4|&=|x-2||x+2|<5\delta\le\varepsilon.
\end{aligned}
$$

:::

![Week 1](figures/week01.png)

## Limit laws

For sums and products, take the limits of the factors. For a quotient, check that the denominator's limit is nonzero. Otherwise factor or rationalize first.

$$
\lim_{x\to2}\frac{x^3-8}{x^2-4}
=\lim_{x\to2}\frac{x^2+2x+4}{x+2}=3.
$$

For $|g(x)|\le1$,
$$
\bigl||x|^\alpha g(x)\bigr|\le |x|^\alpha\to0
\quad(\alpha>0).
$$
This settles $x^2\sin(1/x)$. The oscillation itself need not have a limit.

::: {.proof}

**Uniqueness.** If $L\ne M$ were both limits, choose $\varepsilon=|L-M|/3$. Near $a$,
$|L-M|\le|L-f(x)|+|f(x)-M|<2|L-M|/3$, impossible.

:::

## One-sided limits & continuity

An interior two-sided limit exists exactly when both one-sided limits exist and agree.
$$
\frac{|x|}{x}=
\begin{cases}1&x>0,\\-1&x<0.\end{cases}
$$
Each side has a limit. The two-sided limit fails.

::: {.definition}

**Continuity at $a$.** $f(a)$ exists and $\lim_{x\to a}f(x)=f(a)$. At an endpoint use the appropriate one-sided limit.

:::

::: {.theorem}

**Riemann's function — Lecture 4.** Set $T(p/q)=1/q$ for reduced rational $p/q$, $q>0$; set $T(x)=0$ for irrational $x$.

$T$ is continuous exactly at the irrational points.

:::

::: {.proof}

At irrational $a$, given $\varepsilon>0$, choose $N$ with $1/N<\varepsilon$.

1. In $[a-1,a+1]$, the reduced rationals with denominator $q\le N$ form a finite set $E$.
2. Choose $\delta<\min\{1,\operatorname{dist}(a,E)\}$. Every rational $x$ with $|x-a|<\delta$ has denominator $q>N$.
3. Hence $|T(x)-T(a)|\le1/N<\varepsilon$.

At rational $a=p/q$, choose irrational $x_n\to a$. Then $T(x_n)=0\not\to1/q=T(a)$.

:::

## Rationalization

::: {.example}

**Homework 1, Q1(b).**
$$
\frac{\sqrt{1+2x}-\sqrt{1-x}}{x}
=\frac3{\sqrt{1+2x}+\sqrt{1-x}}\longrightarrow\frac32.
$$

:::

::: {.remark}

Give an explicit $\delta$ for $\lim_{x\to-1}(3x+2)=-1$. Explain why changing one value preserves a limit but may destroy continuity.

:::

## Trigonometric limits — Lecture 3

::: {.theorem}

**Sandwich and order.** If $g\le f\le h$ near $a$ and $g,h\to L$, then $f\to L$. If $f\le g$ and both limits exist, then $\lim f\le\lim g$. A strict inequality may become equality at the limit.

For angles in radians,
$$
\lim_{x\to0}\frac{\sin x}{x}=1,\qquad
\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12.
$$
For $0<x<\pi/2$, compare areas in the unit circle to get $\sin x<x<\tan x$. Hence $\cos x<\sin x/x<1$. Evenness handles $x<0$; $1-\cos x=2\sin^2(x/2)$ gives the second limit.

:::

::: {.definition}

**Failure of a limit.** Negating the definition gives
$$
\exists\varepsilon_0>0\ \forall\delta>0\ \exists x:
0<|x-a|<\delta,\quad |f(x)-L|\ge\varepsilon_0.
$$
To disprove *every* proposed $L$, it is often shorter to find two approaches with different limiting values. For $\sin(1/x)$ use $x_n=(\pi/2+2n\pi)^{-1}$ and $y_n=(3\pi/2+2n\pi)^{-1}$.

:::

::: {.remark}

**Continuity examples.** A hole is removable when the finite limit exists. A jump has unequal finite one-sided limits. Infinite or oscillatory behavior cannot be repaired by changing one value. The step function jumps; $\sin(1/x)$ oscillates; $x^2\sin(1/x)$ becomes continuous when its value at $0$ is $0$.

:::

::: {.exercise}

**Two short proofs.** Prove $\lim f=0\iff\lim|f|=0$ using inequalities. Then evaluate $\lim_{x\to0}\sin(3x)/(2x)$ without L'Hôpital.

**Answers.** $-|f|\le f\le|f|$ gives one direction; $||f|-0|=|f-0|$ gives the other. The numerical limit is $3/2$.

:::

::: {.remark .web-only}

**Lecture route.** **L1:** Intuitive limits, rates and tangents; **L2:** Precise limit definition, quantifiers and nonexistence; **L3:** Limit laws, order, sandwich, one-sided and trigonometric limits; **L4:** Continuity, discontinuities and Riemann's function.

:::
