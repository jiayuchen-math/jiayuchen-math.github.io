## Choose a substitution that removes the obstruction

**Lectures 32–37.** Trigonometric substitutions, rational functions, reduction formulas, second mean value formula, Euler substitutions.

$$
\begin{array}{c|c}
\sqrt{a^2-x^2}&x=a\sin t\\
\sqrt{a^2+x^2}&x=a\tan t\ \text{or }a\sinh t\\
\sqrt{x^2-a^2}&x=a\sec t\ \text{on a suitable branch}
\end{array}
$$
Here $a>0$. State the range of $t$ before dropping an absolute value from a square root.

::: {.theorem}

**One calculation.**
$$
\int\sqrt{x^2+a^2}\,dx
=\frac12\left[x\sqrt{x^2+a^2}
+a^2\ln\left|x+\sqrt{x^2+a^2}\right|\right]+C.
$$
Use $x=a\sinh t$ and $\cosh^2t=(1+\cosh2t)/2$.

:::

![week09: a geometric view of the main idea](figures/week09.png)

## Rational functions: factor before solving

First divide polynomials. Then factor the denominator over $\mathbb R$.

- Repeated linear factor $(x-a)^m$: include every $A_j/(x-a)^j$.
- Irreducible quadratic $(x^2+bx+c)^m$: include $(A_jx+B_j)/(x^2+bx+c)^j$.

::: {.example}

**Homework 10, Q2(a).**
$$
\frac1{(x+1)^2(x+2)}
=-\frac1{x+1}+\frac1{(x+1)^2}+\frac1{x+2}.
$$
Thus its integral from $0$ to $1$ is $\ln(3/4)+1/2$.

For a quadratic denominator, split the numerator into a multiple of its derivative and a constant, then complete the square. The two pieces produce a logarithm and an arctangent.

:::

## Reduce the exponent

For $I_n=\int_0^{\pi/2}\sin^n x\,dx$,
$$
I_n=\frac{n-1}{n}I_{n-2},\quad n\ge2,\qquad
I_0=\frac\pi2,\quad I_1=1.
$$
Parts with $\sin^{n-1}x$ and $\sin x$ gives
$I_n=(n-1)(I_{n-2}-I_n)$. The endpoint term vanishes. This is the route to Wallis products.

## Two useful transforms from Lecture 37

For continuous $f,g$ with $g\ge0$ decreasing,
$$
\int_a^b f(x)g(x)\,dx=g(a)\int_a^\xi f(x)\,dx
\quad\text{for some }\xi\in[a,b].
$$
For a general monotone $g$, use the two-endpoint version
$g(a)\int_a^\xi f+g(b)\int_\xi^bf$.

To rationalize $\sqrt{x^2+a^2}$, set $t=\sqrt{x^2+a^2}-x>0$:
$$
x=\frac{a^2-t^2}{2t},\qquad
\sqrt{x^2+a^2}=\frac{a^2+t^2}{2t}.
$$
For rational expressions in $\sin x,\cos x$, $t=\tan(x/2)$ gives
$\sin x=2t/(1+t^2)$, $\cos x=(1-t^2)/(1+t^2)$, $dx=2dt/(1+t^2)$. Split the interval at substitution poles.

## Why partial fractions exist — Lectures 34–35

::: {.definition}

**Multiplicity.** $a$ is a root of multiplicity $m$ of $Q$ iff $Q(x)=(x-a)^mQ_1(x)$ with $Q_1(a)\ne0$. Equivalently $Q(a)=\cdots=Q^{(m-1)}(a)=0$ and $Q^{(m)}(a)\ne0$.

Over $\mathbb C$, a proper fraction has the unique decomposition
$$
\frac{P(z)}{Q(z)}=\sum_j\sum_{k=1}^{m_j}\frac{c_{jk}}{(z-z_j)^k}.
$$
Over $\mathbb R$, nonreal conjugate roots pair up into irreducible quadratics with real linear numerators.

:::


::: {.proof}

**Lecture 35, proof skeleton.** At a root $a$ of multiplicity $m$, find the polynomial $T$ of degree $<m$ such that $TQ_1\equiv P\pmod{(x-a)^m}$. Successive coefficients are solvable because $Q_1(a)\ne0$. Subtract $T/(x-a)^m$; the remaining denominator has lost this root. Repeat.

For uniqueness, subtract two decompositions, multiply by the highest power of $x-a$, and let $x\to a$. The highest-pole coefficient is zero; descend through the remaining powers and roots. Conjugating the complex decomposition and using uniqueness gives the real form.

:::

## Rationalizing substitutions — Lectures 33, 36–37

::: {.theorem}

**Choose the smaller substitution first.** For $R(\sin x,\cos x)$ rational:

- odd in $\sin x$: try $t=\cos x$;
- odd in $\cos x$: try $t=\sin x$;
- unchanged by $(\sin x,\cos x)\mapsto(-\sin x,-\cos x)$: try $t=\tan x$;
- otherwise use $t=\tan(x/2)$.

For $R(x,x^{1/m})$, use $x=t^m$ on an appropriate branch. For a rational function of $x$ and $\sqrt{Ax^2+Bx+C}$, Euler substitutions are
$$
\sqrt{Ax^2+Bx+C}=
\begin{cases}
\sqrt A\,x+t,&A>0,\\
tx+\sqrt C,&C>0,\\
t(x-r),&r\text{ a real root}.
\end{cases}
$$
Squaring cancels one quadratic term or a common factor; solve for $x$ rationally in $t$. Check signs against the original square root after squaring.

:::


::: {.theorem}

**One more reduction formula, Lecture 34.** For $n\ge2$ and $J_n=\int(x^2+a^2)^{-n}dx$,
$$
J_n=\frac{x}{2a^2(n-1)(x^2+a^2)^{n-1}}
+\frac{2n-3}{2a^2(n-1)}J_{n-1}.
$$
Differentiate $x/(x^2+a^2)^{n-1}$ to derive it; start with $J_1=a^{-1}\arctan(x/a)$.

:::

## Wallis gives a constant, not just convergence — Lecture 32

::: {.theorem}

**Wallis product.** The recurrence for $I_n$ gives
$$
I_{2n}=\frac{(2n-1)!!}{(2n)!!}\frac\pi2,\qquad
I_{2n+1}=\frac{(2n)!!}{(2n+1)!!}.
$$
Since $I_{n+2}\le I_{n+1}\le I_n$ and $I_{n+2}/I_n=(n+1)/(n+2)\to1$, adjacent integrals have ratio tending to $1$. Therefore
$$
\prod_{k=1}^n\frac{(2k)^2}{(2k-1)(2k+1)}\longrightarrow\frac\pi2.
$$
This supplies the constant in the later Stirling formula.

:::


::: {.remark}

**Lecture 37 hypotheses.** The second mean value formula only needs $f$ integrable and $g$ monotone; neither continuity of $g$ nor strict monotonicity is required. Apply the nonnegative decreasing case to $g-g(b)$, then restore the endpoint term. This formula is the tool behind the improper Dirichlet test.

:::


## Standard answers to recognize — Lectures 33–34

::: {.example}

**Lecture 33, Exercise 2.5.5.** Together with the $\sqrt{x^2+a^2}$ formula above, these complete the three basic radicals, for $a>0$:
$$
\begin{aligned}
\int\sqrt{a^2-x^2}\,dx
&=\frac12\left[x\sqrt{a^2-x^2}+a^2\arcsin\frac xa\right]+C,\\
\int\sqrt{x^2-a^2}\,dx
&=\frac12\left[x\sqrt{x^2-a^2}-a^2\ln|x+\sqrt{x^2-a^2}|\right]+C.
\end{aligned}
$$
The first is used on $(-a,a)$; the second on either component of $|x|>a$. For the second formula, $x=a\cosh t$ works on $x>a$. The absolute value in the logarithm handles the negative component correctly.

:::

::: {.example}

**Lecture 34, Exercise 2.5.8(a).** Factor $x^4-1=(x-1)(x+1)(x^2+1)$:
$$
\frac1{x^4-1}
=\frac14\left(\frac1{x-1}-\frac1{x+1}\right)-\frac1{2(x^2+1)}.
$$
Thus, on any interval avoiding $x=\pm1$,
$$
\int\frac{dx}{x^4-1}
=\frac14\ln\left|\frac{x-1}{x+1}\right|-\frac12\arctan x+C.
$$
A logarithm comes from each real linear factor, and an arctangent from the irreducible quadratic. Differentiate the result to verify the decomposition.

:::

::: {.remark .web-only}

**Lecture route.** **L32:** Basic integration, parts, reductions and Wallis formula; **L33:** Trigonometric and hyperbolic substitutions; **L34:** Polynomial roots, multiplicity and partial fraction forms; **L35:** Existence and uniqueness of partial fraction decomposition; **L36:** Rationalizing trigonometric substitutions; **L37:** Second mean value formula and Euler substitutions.

:::
