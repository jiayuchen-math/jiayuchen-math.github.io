## Continuity & completeness

::: {.theorem}

**Intermediate value theorem.** If $f\in C[a,b]$, every value between $f(a)$ and $f(b)$ is attained. Opposite endpoint signs give a zero. Uniqueness needs another argument, often monotonicity.

:::

::: {.theorem}

**Composition.** If $g(x)\to b$ and $f$ is continuous at $b$, then $f(g(x))\to f(b)$. Without continuity this can fail. For an outer limit alone, also control whether $g(x)=b$ near the limit point.

:::

![Week 2](figures/week02.png)

## Asymptotes are limits

$$
\begin{aligned}
x=a&:\ \lim_{x\to a^\pm}f(x)=\pm\infty
 &&\text{on at least one side},\\
y=b&:\ \lim_{x\to\pm\infty}f(x)=b,\\
y=mx+b&:\ \lim_{x\to\pm\infty}[f(x)-mx-b]=0.
\end{aligned}
$$
For an oblique asymptote, calculate $m=\lim f(x)/x$, then $b=\lim(f(x)-mx)$. Check the two ends separately.

::: {.example}

**Rationalize.**
$$
\sqrt{x^2+2x}-x
=\frac{2x}{\sqrt{x^2+2x}+x}\to1\qquad(x\to+\infty).
$$
At $-\infty$, $\sqrt{x^2}=|x|=-x$. The same expression behaves like $-2x-1$.

:::

## Supremum & monotone convergence

For a nonempty bounded-above $A\subset\mathbb R$,
$$
s=\sup A
\iff
\bigl(a\le s\ \forall a\in A\bigr)
\ \text{and}\
\bigl(\forall\varepsilon>0\ \exists a\in A:\ s-\varepsilon<a\bigr).
$$
The real-number completeness axiom guarantees $s$ exists. It need not belong to $A$.

::: {.example}

**Monotone convergence — Lecture 41.** If $a_n\uparrow$ and $a_n\le M$, completeness gives $L=\sup\{a_n:n\ge1\}$.

For $\varepsilon>0$, the supremum property gives $a_N>L-\varepsilon$. Thus
$$
n\ge N\quad\Longrightarrow\quad
L-\varepsilon<a_N\le a_n\le L
\quad\Longrightarrow\quad |a_n-L|<\varepsilon.
$$

:::

::: {.example}

**Recurrence.** $a_1=1$, $a_{n+1}=\sqrt{2+a_n}$.
$$
\begin{aligned}
1\le a_n<2&\Longrightarrow 1<a_{n+1}<2,\\
a_{n+1}^2-a_n^2&=2+a_n-a_n^2=(2-a_n)(a_n+1)>0.
\end{aligned}
$$
So $a_n\uparrow L\in[1,2]$. Passing to the limit gives
$$L^2=L+2\quad\Longrightarrow\quad L=2.$$
The fixed-point equation is used **after** convergence.

:::

## Sequence estimates

$$
a_n\to L\iff
\forall\varepsilon>0\ \exists N:\ n\ge N\Rightarrow |a_n-L|<\varepsilon.
$$

::: {.example}

**Homework 3, Q1(a).** Telescoping gives
$$
\sum_{k=1}^n\frac1{k(k+1)}
=1-\frac1{n+1}.
$$
Take $N>1/\varepsilon$ for an $\varepsilon$–$N$ proof.

:::

::: {.remark}

A bounded sequence may oscillate. Solving the fixed-point equation does not prove convergence. For $A=(0,1)$, $\sup A=1$ but $\max A$ does not exist.

:::

## Infinite limits — Lecture 6

::: {.definition}

**At infinity.** For $f$ defined on a tail,
$$
f(x)\to L\ (x\to\infty)
\iff \forall\varepsilon>0\ \exists M:\ x>M\Rightarrow|f(x)-L|<\varepsilon.
$$
Also $f(x)\to+\infty$ as $x\to a^+$ means: for every $K>0$ there is $\delta>0$ such that $0<x-a<\delta\Rightarrow f(x)>K$. Reverse the relevant inequality for $-\infty$.

:::

::: {.example}

**Oblique asymptote.** Division gives
$$
\frac{x^2-3}{2x-4}=\frac x2+1+\frac1{2x-4}.
$$
Thus $y=x/2+1$ is an asymptote at both infinite ends, and $x=2$ is vertical. In contrast, $\sin(1/x)/x$ is unbounded near $0$ but has no infinite one-sided limit there. Unboundedness alone does not give a vertical asymptote.

:::

## Sequences detect function limits — Lecture 7

::: {.theorem}

**Sequential criterion.** $\lim_{x\to a}f(x)=L$ iff $f(x_n)\to L$ for every sequence $x_n\to a$ with $x_n\ne a$ in the domain.

**Proof.** A $\delta$ works for all sufficiently large $n$. Conversely, if the function limit fails, choose $x_n$ with $0<|x_n-a|<1/n$ and $|f(x_n)-L|\ge\varepsilon_0$.

A convergent sequence is bounded: bound its tail by $|L|+1$, then include the finitely many earlier terms. Subsequences have the same limit. These facts also apply to one-sided limits and limits at infinity with the corresponding approaches.

:::

::: {.definition}

**Infimum.** $m=\inf A$ iff $m\le a$ for all $a\in A$ and, for every $\varepsilon>0$, some $a\in A$ satisfies $a<m+\varepsilon$. Equivalently $\inf A=-\sup(-A)$.

For $a_n=(-1)^n/n$, $\inf a_n=-1$ and $\sup a_n=1/2$, both attained. For $a_n=1/n$, the infimum is $0$ and is not attained.

:::

::: {.proof}

**IVT — Lecture 5.** Suppose $f(a)<y<f(b)$ and set
$$E=\{x\in[a,b]:f(x)<y\},\qquad c=\sup E.$$
Continuity at the endpoints gives $a<c<b$.

- If $f(c)<y$, continuity gives $f(x)<y$ just to the right of $c$, contradicting the upper bound.
- If $f(c)>y$, continuity gives $f(x)>y$ just to the left of $c$, contradicting points of $E$ arbitrarily close to $c$.

Therefore $f(c)=y$.

:::

::: {.remark .web-only}

**Lecture route.** **L5:** Continuity laws, composition and IVT; **L6:** Limits at infinity, infinite limits and asymptotes; **L7:** Sequences, sequential criterion, bounds, supremum and infimum.

:::
