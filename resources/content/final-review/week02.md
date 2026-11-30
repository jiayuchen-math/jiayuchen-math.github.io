## Continuity, sequences, completeness

**Lectures 5–7.** Continuity on intervals, asymptotes, sequences, supremum and infimum.

**Intermediate value theorem.** If $f\in C[a,b]$, every value between $f(a)$ and $f(b)$ is attained. Opposite endpoint signs give a zero. Uniqueness needs another argument, often monotonicity.

**Composition.** If $g(x)\to b$ and $f$ is continuous at $b$, then $f(g(x))\to f(b)$. Without continuity this can fail. For an outer limit alone, also control whether $g(x)=b$ near the limit point.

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

**Rationalize.**
$$
\sqrt{x^2+2x}-x
=\frac{2x}{\sqrt{x^2+2x}+x}\to1\qquad(x\to+\infty).
$$
At $-\infty$, $\sqrt{x^2}=|x|=-x$. The same expression behaves like $-2x-1$.

## A supremum is approached from below

For a nonempty bounded-above $A\subset\mathbb R$,
$$
s=\sup A
\iff
\bigl(a\le s\ \forall a\in A\bigr)
\ \text{and}\ 
\bigl(\forall\varepsilon>0\ \exists a\in A:\ s-\varepsilon<a\bigr).
$$
The real-number completeness axiom guarantees $s$ exists. It need not belong to $A$.

**Monotone convergence.** If $a_n\uparrow$ and $a_n\le M$, let $L=\sup\{a_n\}$. Choose $a_N>L-\varepsilon$. For $n\ge N$,
$L-\varepsilon<a_N\le a_n\le L$.

**One recurrence.** If $a_1=1$ and $a_{n+1}=\sqrt{2+a_n}$, then $1\le a_n<2$ and $a_{n+1}\ge a_n$ by induction. Hence $a_n\to L$, and only then
$L=\sqrt{2+L}$ gives $L=2$.

## Sequence estimates

$$
a_n\to L\iff
\forall\varepsilon>0\ \exists N:\ n\ge N\Rightarrow |a_n-L|<\varepsilon.
$$
**Homework 3, Q1(a).** Telescoping gives
$$
\sum_{k=1}^n\frac1{k(k+1)}
=1-\frac1{n+1}.
$$
Take $N>1/\varepsilon$ for an $\varepsilon$–$N$ proof.

**Keep the order.** A bounded sequence may oscillate. Solving the fixed-point equation does not prove convergence. For $A=(0,1)$, $\sup A=1$ but $\max A$ does not exist.
