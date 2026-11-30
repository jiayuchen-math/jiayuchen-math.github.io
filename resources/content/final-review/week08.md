## L’Hôpital & Taylor

::: {.theorem}

**Cauchy MVT.** If $f,g\in C[a,b]$ are differentiable on $(a,b)$, then for some $c\in(a,b)$,
$$
[f(b)-f(a)]g'(c)=[g(b)-g(a)]f'(c).
$$
Writing a ratio also needs a nonzero denominator.

:::

::: {.theorem}

**L'Hôpital.** For the $0/0$ or $\infty/\infty$ case, with differentiability on a punctured one-sided interval and $g'\ne0$, a limit of $f'/g'$ gives the corresponding limit of $f/g$. Check these conditions at each repetition.

Convert $0\cdot\infty$ into a quotient. For $f^g$ with $f>0$, study $g\ln f$. Subtracting infinities is often better handled by rationalization.

:::

![Week 8](figures/week08.png)

## Asymptotic expansions

$$
f=o(g)\iff f/g\to0,\qquad
f=O(g)\iff |f/g|\text{ is bounded nearby}.
$$
Equivalent terms may be substituted in products and quotients. In a cancelling difference, keep enough terms to see the first survivor.

$$
\begin{aligned}
e^x&=1+x+\frac{x^2}{2}+\frac{x^3}{6}+o(x^3),\\
\sin x&=x-\frac{x^3}{6}+\frac{x^5}{120}+o(x^5),\\
\cos x&=1-\frac{x^2}{2}+\frac{x^4}{24}+o(x^4),\\
\ln(1+x)&=x-\frac{x^2}{2}+\frac{x^3}{3}-\frac{x^4}{4}+o(x^4),\\
(1+x)^\alpha&=1+\alpha x+\frac{\alpha(\alpha-1)}2x^2+o(x^2),\\
\arctan x&=x-\frac{x^3}{3}+\frac{x^5}{5}+o(x^5).
\end{aligned}
$$

## Taylor remainders

If $f\in C^{n+1}$ on an interval containing $a$ and $x$, then
$$
f(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k
+\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1},
$$
where $\xi$ lies between $a$ and $x$. If $|f^{(n+1)}|\le M$, the absolute error is at most $M|x-a|^{n+1}/(n+1)!$.

With $f\in C^n$ near $a$, the Peano remainder is $o((x-a)^n)$. In fact the lecture only needs the $n$th derivative to exist at $a$, with lower derivatives defined nearby. It gives a limit, not an explicit finite error bound.

::: {.example}

**Cancellation.**
$$
\lim_{x\to0}\frac{e^x-1-x}{x^2}=\frac12,\qquad
\lim_{x\to0}\frac{\sin x-x\cos x}{x^3}=\frac13.
$$

:::

::: {.example}

**Homework 9, Q2(a).** Expand $e^{\sin x}$ through degree five.

Put $u=\sin x=x-x^3/6+x^5/120+o(x^5)$. Then
$$
\begin{aligned}
u^2&=x^2-x^4/3+o(x^5),\\
u^3&=x^3-x^5/2+o(x^5),\\
u^4&=x^4+o(x^5),\qquad u^5=x^5+o(x^5).
\end{aligned}
$$
Substitute into $e^u=1+u+u^2/2+u^3/6+u^4/24+u^5/120+o(u^5)$:
$$
\begin{aligned}
[x^3]&:\ -1/6+1/6=0,\\
[x^4]&:\ -1/6+1/24=-1/8,\\
[x^5]&:\ 1/120-1/12+1/120=-1/15.
\end{aligned}
$$
Therefore
$$e^{\sin x}=1+x+\frac{x^2}{2}-\frac{x^4}{8}-\frac{x^5}{15}+o(x^5).$$

:::

::: {.theorem}

**Newton again.** Near a simple root $r$, with $|f'|\ge m>0$ and $|f''|\le M$, Taylor yields

$$
|x_{n+1}-r|\le\frac{M}{2m}|x_n-r|^2.
$$
The bound applies while the iterates stay in that neighborhood.

:::

::: {.proof}

Taylor at $x_n$, evaluated at $r$, gives
$$
\begin{aligned}
0=f(r)&=f(x_n)+f'(x_n)(r-x_n)
+\tfrac12f''(\xi_n)(r-x_n)^2,\\
x_{n+1}-r&=\frac{f''(\xi_n)}{2f'(x_n)}(x_n-r)^2.
\end{aligned}
$$
Taking absolute values gives the bound.

:::

## L’Hôpital: limits of the rule — Lectures 28–30

::: {.example}

**L'Hôpital is sufficient, not necessary.** With $f(x)=x^2\sin(1/x)$, $g(x)=x$, the quotient $f/g\to0$, but
$$
\frac{f'}{g'}=2x\sin(1/x)-\cos(1/x)
$$
has no limit. Failure of the derivative ratio does not disprove the original limit. Applying the rule to a quotient with a nonzero finite numerator or denominator is invalid.

:::

::: {.theorem}

**Growth and smallness.** As $x\to\infty$, for $\alpha,b>0$,
$$
\ln x=o(x^\alpha),\qquad x^\alpha=o(e^{bx}).
$$
As $x\to0$, $\sin(kx)\sim kx$, $1-\cos(kx)\sim k^2x^2/2$, $e^x-1\sim x$, and $\ln(1+x)\sim x$.

For $n\ge0$, integration preserves a controlled order:
$$
\int_0^x o(t^n)dt=o(x^{n+1}),\qquad
\int_0^x O(t^n)dt=O(x^{n+1}).
$$
Bound the integrand by $\varepsilon|t|^n$ or $C|t|^n$ and integrate.

:::

::: {.remark}

**Do not differentiate an $o$-term without extra hypotheses.** Set $r(0)=0$, $r(x)=x^3\sin(1/x^2)$ otherwise. Then $r=o(x^2)$, but $r'(x)=3x^2\sin(1/x^2)-2\cos(1/x^2)$ is not $o(x)$.

A Peano polynomial at one point need not imply smoothness nearby. The flat function $f(x)=e^{-1/x^2}$ for $x\ne0$, $f(0)=0$, has every derivative at $0$ equal to $0$, yet is positive away from $0$. A Taylor polynomial is a finite approximation; equality with an infinite Taylor series is a separate claim.

:::

::: {.proof}

**Uniqueness of the Taylor polynomial.** If two polynomials of degree at most $n$ differ by $o((x-a)^n)$, take their lowest nonzero coefficient, say of degree $k\le n$. Dividing by $(x-a)^k$ produces a nonzero constant on one side and a quantity tending to $0$ on the other. Thus the polynomials coincide.

:::

## Integral approximation — Lecture 31

::: {.example}

**A non-elementary primitive is no obstacle.** For $0\le a\le1$,
$$
\int_0^a e^{-t^2}dt
=a-\frac{a^3}{3}+\frac{a^5}{10}+R,\qquad |R|\le\frac{a^7}{42}.
$$
Use the degree-two polynomial of $e^{-u}$ with $u=t^2$. Its remainder is bounded by $t^6/6$; integrate the bound.

:::

::: {.remark .web-only}

**Lecture route.** **L28:** Cauchy MVT, L'Hôpital and indeterminate forms; **L29:** Relative growth, little-o, big-O and operations on estimates; **L30:** Peano and Lagrange Taylor formulae, uniqueness and counterexamples; **L31:** Taylor calculations, integral approximation and Newton error estimates.

:::
