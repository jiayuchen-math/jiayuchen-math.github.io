## Improper integrals: split first, then take limits

**Lectures 38–43.** Cauchy criterion, comparison, absolute convergence, monotone sequences, Dirichlet and Abel tests, endpoint singularities.

$$
\int_a^\infty f=\lim_{R\to\infty}\int_a^R f,\qquad
\int_a^b f=\lim_{\eta\downarrow0}\int_{a+\eta}^b f
$$
for a singularity at $a$. Split at every singularity. For $(-\infty,\infty)$, both tails must converge separately.

::: {.theorem}

**Cauchy criterion.**
$$
\forall\varepsilon>0\ \exists A:
v>u>A\Rightarrow\left|\int_u^v f\right|<\varepsilon.
$$
Absolute convergence implies convergence by $|\int_u^v f|\le\int_u^v|f|$.

:::

![week10: a geometric view of the main idea](figures/week10.png)

## The two power tests go in opposite directions

$$
\int_1^\infty x^{-p}dx<\infty\iff p>1,\qquad
\int_0^1 x^{-p}dx<\infty\iff p<1.
$$
For nonnegative integrands, domination by a convergent integral proves convergence; dominating a divergent one proves divergence. If $f/g\to c\in(0,\infty)$, they have the same behavior.

::: {.example}

**Homework 11, Q1.** For $p>0$, $\ln(1+x^{-p})\sim x^{-p}$; for $p\le0$, the integrand is at least $\ln2$. Thus
$$
\int_1^\infty\ln(1+x^{-p})\,dx<\infty\iff p>1.
$$
Parts gives, at $p=2$,
$$
\int_1^\infty\ln(1+x^{-2})\,dx
=-\ln2+2\int_1^\infty\frac{dx}{1+x^2}
=\frac\pi2-\ln2.
$$

:::

## Oscillation can replace absolute decay

::: {.theorem}

**Dirichlet.** If $F(t)=\int_a^t f$ is bounded and $g$ decreases to $0$, then $\int_a^\infty fg$ converges. For a differentiable $g$, parts bounds the tail by a constant times $g(u)$.

:::


::: {.theorem}

**Abel.** If $\int_a^\infty f$ converges and $g$ is monotone and bounded, then $\int_a^\infty fg$ converges.

$\int_1^\infty \sin x/x\,dx$ converges by Dirichlet. Its absolute integral diverges: on fixed-length subintervals of each period, $|\sin x|$ stays bounded below, leaving a harmonic lower bound.

:::

**Lecture 41.** For $H_n=\sum_{k=1}^n1/k$, the sequence $H_n-\ln n$ decreases and is positive:
$$
\frac1{n+1}<\ln(1+1/n)<\frac1n.
$$
It therefore has a limit. The monotone convergence used here concerns sequences and accumulated integrals.

::: {.example}

**Also in Lecture 41.** Stirling's formula:
$$
n!\sim\sqrt{2\pi n}\left(\frac ne\right)^n.
$$
Use it only when the leading constant matters. For growth alone, ratios or logarithms are often enough. Wallis' formula fixes the constant in the lecture's derivation.

:::

## Principal value is a different limit

::: {.example}

**Homework 10, Q3.** Write
$$
\frac{ax+1}{x^2+2x+5}
=\frac a2\frac{2x+2}{x^2+2x+5}
+\frac{1-a}{(x+1)^2+4}.
$$
The ordinary integral over $\mathbb R$ converges only for $a=0$, giving $\pi/2$. The symmetric principal value exists for every $a$ and equals $(1-a)\pi/2$.

:::


::: {.remark}

**Check.** A finite symmetric limit can hide two divergent tails. Never cancel them before checking convergence.

:::

## Completeness and improper calculus — Lectures 38–41

::: {.theorem}

**Cauchy, without knowing the limit.** A real sequence converges iff
$$
\forall\varepsilon>0\ \exists N:\ m,n\ge N\Rightarrow |a_m-a_n|<\varepsilon.
$$
For a finite function limit replace $m,n\ge N$ by $0<|x-a|,|y-a|<\delta$; at infinity use $x,y>A$. Apply these statements to the accumulated integral to obtain the tail criterion.

For $f\ge0$, $F(R)=\int_a^R f$ is increasing. Thus $\int_a^\infty f$ converges iff $F$ is bounded above. This is the monotone convergence statement of Lecture 41.

:::


::: {.remark}

**Operations need limits.** Finite-interval linearity and inequalities pass to convergent improper limits. A substitution needs a monotone change of variables approaching the correct endpoint. In parts, the boundary term $uv$ must have a limit and at least one of the two improper integrals must converge; the identity then determines the other. Never write $\infty-\infty$ as a value.

Limit comparison also has one-sided forms: $f/g\to0$ with $\int g$ convergent implies $\int f$ convergent; $f/g\to\infty$ with $\int g$ divergent implies $\int f$ divergent, for eventually nonnegative functions.

:::


::: {.example}

**Continuous spikes, Lecture 39.** At integer $n\ge2$, place a triangular spike of height $n$ and half-width $2^{-n^2}$; put $f=0$ between spikes. Then $f$ is continuous and unbounded, but for every fixed $p>0$,
$$
\int_1^\infty |f|^p=
\frac2{p+1}\sum_{n\ge2}n^p2^{-n^2}<\infty.
$$
So integrability alone need not force $f(x)\to0$ or boundedness. If a finite limit of $f$ exists and its improper integral converges, that limit must be $0$.

If $\int|f|<\infty$ and $f\to0$, then $\int|f|^p<\infty$ for $p>1$: on a sufficiently late tail, $|f|^p\le|f|$. The integral Cauchy–Schwarz inequality also gives $\int|fg|<\infty$ when both square integrals converge.

:::


::: {.proof}

**Stirling, Lecture 41.** Set $u_n=\ln(n!)-(n+\tfrac12)\ln n+n$. Taylor expansion of $\ln(1+1/n)$ gives
$$
u_{n+1}-u_n=-\frac1{12n^2}+O(n^{-3}).
$$
The increments are absolutely summable, so $u_n\to A$. Hence $n!\sim C\sqrt n(n/e)^n$. Substitute this form into Wallis' product to get $C=\sqrt{2\pi}$.

The companion bounds $(1+1/n)^n\uparrow e$ and $(1+1/n)^{n+1}\downarrow e$ follow from the logarithm inequalities; their ratio tends to $1$.

:::

## Check every endpoint — Lectures 42–43

::: {.example}

**A useful classification pair.** For $\alpha\in\mathbb R$,
$$
\int_0^\infty\frac{\sin x}{x^\alpha}dx
\text{ converges iff }0<\alpha<2;
$$
it converges absolutely iff $1<\alpha<2$. Near $0$, use $\sin x\sim x$; at infinity use Dirichlet, and compare $|\sin x|$ over periods for the absolute test.

Also
$$
\int_0^1\frac{dx}{x^p(1-x)^q}<\infty
\iff p<1\text{ and }q<1.
$$
For $0<p<q$, $\int_0^\infty dx/(x^p+x^q)$ converges iff $p<1<q$. A single comparison cannot settle both endpoints.

:::


::: {.proof}

**Dirichlet tail estimate.** If $|F|\le M$, then $\left|\int_u^v f\right|\le2M$. The second mean value formula gives $|\int_u^v fg|\le2Mg(u)$ when $g\downarrow0$. Cauchy proves convergence. For Abel, write $g=\ell+(g-\ell)$, where $\ell=\lim g$; use convergence for the constant part and Dirichlet for the remainder.

:::


## Three logarithmic integrals — Lecture 43

::: {.example}

**Exercise 2.6.38(a).** First prove absolute convergence: near $0$, compare with $|\ln x|$; at infinity compare $\ln x/x^2$ with $x^{-3/2}$. Only then substitute $x=1/t$ in the tail:
$$
\int_1^\infty\frac{\ln x}{1+x^2}dx
=-\int_0^1\frac{\ln t}{1+t^2}dt,
\qquad \int_0^\infty\frac{\ln x}{1+x^2}dx=0.
$$
This is cancellation between two already convergent integrals, unlike a principal-value argument.

:::

::: {.example}

**Exercise 2.6.38(b,c).** Let $I=\int_0^{\pi/2}\ln(\sin x)dx$. Since $\sin x\ge2x/\pi$ on $[0,\pi/2]$, its singularity is controlled by a constant plus $|\ln x|$.

Reflecting $x\mapsto\pi/2-x$ gives $I=\int_0^{\pi/2}\ln(\cos x)dx$. Add the two expressions and use $\sin x\cos x=\tfrac12\sin2x$:
$$
2I=-\frac\pi2\ln2+\frac12\int_0^\pi\ln(\sin u)du
=-\frac\pi2\ln2+I.
$$
Consequently
$$
\int_0^{\pi/2}\ln(\sin x)dx=-\frac\pi2\ln2,
\qquad \int_0^{\pi/2}\ln(\tan x)dx=0.
$$
For the last identity, subtract the two absolutely convergent logarithmic integrals. The endpoint checks justify every substitution and subtraction.

:::

::: {.remark .web-only}

**Lecture route.** **L38:** Improper integral definitions and Cauchy criteria; **L39:** Convergent integral rules, absolute convergence, spikes, substitutions and parts; **L40:** Direct and limit comparison, logarithmic and power tests; **L41:** Monotone convergence, recurrences, e, Euler constant and Stirling; **L42:** Dirichlet and Abel tests and oscillatory examples; **L43:** Singular endpoints, independent splitting and parameter classifications.

:::
