## A series is the limit of its partial sums

**Lectures 44–46.** Positive series, ratio and root tests, alternating series, rearrangements, products, Dirichlet and Abel tests.

The file named Lecture46 has “Lecture 45” on its cover. The numbering here follows the filename and the continuing section on general series.

$$
\sum_{n=1}^\infty a_n=S
\iff s_N=\sum_{n=1}^Na_n\to S.
$$
Convergence implies $a_n\to0$. The harmonic series shows that this is not sufficient.

For $a_n\ge0$, convergence is equivalent to bounded partial sums.
$$
\sum n^{-p}\text{ converges}\iff p>1,\qquad
\sum_{n\ge2}\frac1{n(\ln n)^p}\text{ converges}\iff p>1.
$$
The second statement follows by the integral test and $u=\ln x$.

![week11: a geometric view of the main idea](figures/week11.png)

## Match the test to the term

- **Comparison:** $0\le a_n\le Cb_n$ eventually and $\sum b_n<\infty$.
- **Limit comparison:** $a_n/b_n\to c\in(0,\infty)$.
- **Ratio:** $\lim|a_{n+1}/a_n|=L<1$ gives absolute convergence; $L>1$ gives divergence.
- **Root:** $\limsup |a_n|^{1/n}<1$ gives absolute convergence; a value $>1$ gives divergence.

At $L=1$, ratio and root tests give no conclusion. Both $\sum1/n$ and $\sum1/n^2$ produce that value.

::: {.example}

**Homework 10, Q5.**
$$
\sum\frac{|b_k|}{k(k+1)}\le\sum\frac1{k(k+1)}=1
\quad(|b_k|\le1).
$$
But $1/(k+\sqrt k)\ge1/(2k)$, so its series diverges.

:::

## Signs matter

If $b_n\downarrow0$, then $\sum(-1)^{n-1}b_n$ converges and
$$
|S-s_N|\le b_{N+1}.
$$
The even partial sums increase, the odd partial sums decrease, and their gap tends to zero. This proves both convergence and the error bound.

Absolute convergence implies convergence. A conditionally convergent series can change its sum under rearrangement. Grouping consecutive terms of a convergent series preserves its sum; arbitrarily regrouping a divergent series proves nothing.

::: {.theorem}

**Dirichlet.** Bounded partial sums of $a_n$, together with $b_n\downarrow0$, imply convergence of $\sum a_nb_n$. Use summation by parts.

:::


::: {.theorem}

**Abel.** Convergent $\sum a_n$ and bounded monotone $b_n$ imply convergence of $\sum a_nb_n$.

For the Cauchy product, $c_n=\sum_{k=0}^na_kb_{n-k}$. If both original series converge absolutely, $\sum c_n=(\sum a_n)(\sum b_n)$ and the product converges absolutely.
More generally, one absolutely convergent factor and one convergent factor suffice for convergence to the product of the sums.

:::

## A tail estimate gives more than convergence

::: {.example}

**Homework 11, Q5.** For $f(x)=1/[x(\ln x)^p]$, $p>1$,
$$
\int_{n+1}^\infty f\le\sum_{k=n+1}^\infty f(k)\le\int_n^\infty f.
$$
Hence $(\ln n)^{p-1}(S-s_n)\to1/(p-1)$.

:::

## The basic models — Lecture 44

::: {.theorem}

**Cauchy criterion for series.** $\sum a_n$ converges iff, for every $\varepsilon>0$, some $N$ satisfies
$$
\left|\sum_{k=n+1}^m a_k\right|<\varepsilon
\quad(m>n\ge N).
$$
Finite changes and deleting finitely many initial terms preserve convergence. If two series converge, their linear combinations converge to the corresponding combinations of sums.

For $a\ne0$, $\sum_{n\ge0}ar^n=a/(1-r)$ when $|r|<1$; otherwise its terms fail the necessary test. In particular $5.232323\ldots=5+23/99=518/99$.

:::


::: {.example}

**Integral test.** For positive decreasing $f$ on $[N,\infty)$, the series $\sum f(n)$ and $\int_N^\infty f$ have the same convergence behavior. Compare left and right rectangles. Their values are generally different.

After $u=\ln x$, the borderline family becomes
$$
\sum_{n\ge3}\frac1{n\ln n(\ln\ln n)^p}
\text{ converges iff }p>1.
$$
The same method gives two-sided tail bounds, not just a yes-or-no test.

:::


::: {.remark}

**Ratio and root refinements, Lecture 45.** For ratios, an eventual bound $|a_{n+1}/a_n|\le q<1$ is enough; equivalently use a limsup below $1$. An eventual lower bound above $1$ forces divergence. For roots, use $\limsup |a_n|^{1/n}$.

A liminf below $1$ is insufficient. Take $a_n=2^{-n}$ for odd $n$, $a_n=1/n$ for even $n$. The root liminf is $1/2$, but the even subseries diverges.

:::

## What rearranging changes — Lecture 46

::: {.example}

**Two positives, one negative.** The alternating harmonic series sums to $\ln2$. Reorder it as
$$
1+\frac13-\frac12+\frac15+\frac17-\frac14+\cdots.
$$
After $n$ groups its sum is $H_{4n}-\tfrac12H_{2n}-\tfrac12H_n\to\tfrac32\ln2$. Thus conditional convergence cannot justify arbitrary rearrangement. Absolute convergence can: control the omitted tail by $\sum|a_n|$.

:::


::: {.theorem}

**Abel's summation formula.** With $A_k=\sum_{j=1}^k a_j$,
$$
\sum_{k=1}^n a_kb_k
=A_nb_n+\sum_{k=1}^{n-1}A_k(b_k-b_{k+1}).
$$
This is discrete integration by parts. If $|A_k|\le M$ and $b_k\downarrow0$, its tail estimate proves Dirichlet. If $\sum a_k$ converges and $b_k$ is bounded monotone, subtract the limit of $b_k$ to get Abel.

:::


::: {.example}

**Oscillatory series.** For $0<\theta<2\pi$, geometric summation bounds $\sum_{k=1}^N e^{ik\theta}$. Hence both $\sum\sin(n\theta)/n$ and $\sum\cos(n\theta)/n$ converge by Dirichlet. At $\theta=0$, the cosine series is harmonic and diverges.

For two absolutely convergent series, rearranging the absolutely summable double array $a_jb_k$ along diagonals proves the Cauchy product formula. Applied to the exponential series it recovers $e^{a+b}=e^ae^b$.

:::


::: {.remark}

**Comparison with signs.** Positive-term comparison cannot be applied directly to signed terms. Even $a_n/b_n\to1$ need not preserve convergence of general series: take $b_n=(-1)^n/\sqrt n$ and $a_n=b_n+1/n$. Their ratio tends to $1$, but only $\sum b_n$ converges.

:::


::: {.remark .web-only}

**Lecture route.** **L44:** Series definition, Cauchy, geometric series, integral test and comparisons; **L45:** Absolute convergence, ratio, root and limsup refinements; **L46:** Alternating estimates, regrouping, rearrangements, products, Abel summation, Dirichlet and Abel.

:::
