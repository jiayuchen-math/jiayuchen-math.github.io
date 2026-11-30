## Extrema

::: {.theorem}

**Extreme value theorem.** A continuous function on $[a,b]$ attains its maximum and minimum. Check endpoints, stationary points, and points where the derivative fails.

:::

::: {.theorem}

**Fermat.** An interior local extremum at a differentiability point has $f'(c)=0$. The function $x^3$ shows the converse fails.

:::

![Week 4](figures/week04.png)

## Mean value theorem

For $f\in C[a,b]$ differentiable on $(a,b)$, the mean value theorem gives
$$
f(b)-f(a)=f'(c)(b-a),\quad c\in(a,b).
$$
Subtract the secant line and apply Rolle.

- $f'=0$ on an interval implies $f$ is constant there.
- $|f'|\le M$ implies $|f(x)-f(y)|\le M|x-y|$.
- $f'>0$ implies strict increase.

::: {.example}

**Homework 3, Q2(b).** If $f\in C[0,1]$ is differentiable on $(0,1)$ and $f(0)=0$, set $H(x)=(1-x)f(x)$. Then $H(0)=H(1)=0$, and
$$
\begin{aligned}
H'(x)&=(1-x)f'(x)-f(x),\\
0=H'(c)&=(1-c)f'(c)-f(c),\qquad c\in(0,1).
\end{aligned}
$$

:::

## Curve sketching

::: {.example}

**Homework 5, Q1.** For $f(x)=x/(1+x^2)$,
$$
f'=\frac{1-x^2}{(1+x^2)^2},\qquad
f''=\frac{2x(x^2-3)}{(1+x^2)^3}.
$$
Increasing on $(-1,1)$, decreasing outside. Global minimum $f(-1)=-1/2$, maximum $f(1)=1/2$. Inflection points occur at $-\sqrt3,0,\sqrt3$ because $f''$ changes sign there.

For $C^2$ functions, $f''\ge0$ on an interval implies convexity:
$$
f(y)\ge f(x)+f'(x)(y-x).
$$
$f''(c)=0$ alone gives neither an extremum nor an inflection point.

:::

## Newton iteration

$$
x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.
$$
For $f(x)=x^2-2$ and $x_0>0$,
$$
\begin{aligned}
x_{n+1}&=\frac12\left(x_n+\frac2{x_n}\right)\ge\sqrt2,\\
x_{n+1}-x_n&=\frac{2-x_n^2}{2x_n}\le0\qquad(n\ge1).
\end{aligned}
$$
Thus $x_n\downarrow L\ge\sqrt2$; $L=(L+2/L)/2$ gives $L=\sqrt2$. The error satisfies
$$
x_{n+1}-\sqrt2
=\frac{x_n^2-2\sqrt2x_n+2}{2x_n}
=\frac{(x_n-\sqrt2)^2}{2x_n}.
$$
For $f(x)=\sqrt{|x|}$ and $x_0\ne0$, Newton gives $x_{n+1}=-x_n$: no convergence.

## Antiderivatives

An antiderivative $F$ satisfies $F'=f$. Two antiderivatives differ by a constant **on an interval**, by MVT. On a disconnected domain the constants may differ between components.

$$
\int x^m\,dx=\frac{x^{m+1}}{m+1}+C\quad(m\ne-1),\qquad
\int\cos x\,dx=\sin x+C.
$$

## Rolle & derivative tests — Lectures 11–13

::: {.theorem}

**Rolle.** If $f\in C[a,b]$, $f$ is differentiable on $(a,b)$ and $f(a)=f(b)$, then some $c\in(a,b)$ satisfies $f'(c)=0$.

:::

::: {.proof}

**Proof.** If $f$ is constant, every $c\in(a,b)$ works. Otherwise EVT gives an extremum whose value differs from $f(a)=f(b)$. It occurs in $(a,b)$, so Fermat gives $f'(c)=0$.

For MVT, apply Rolle to
$$h(x)=f(x)-f(a)-\frac{f(b)-f(a)}{b-a}(x-a).$$
Then $h'(c)=0$ gives $f'(c)=[f(b)-f(a)]/(b-a)$.

:::

::: {.theorem}

**First derivative test.** At a critical point of a continuous function, a sign change $+\to-$ in $f'$ gives a local maximum, and $-\to+$ gives a local minimum. Without a sign change there is no such conclusion.

**Second derivative test.** If $f'(c)=0$ and $f''$ is continuous near $c$, then $f''(c)>0$ gives a strict local minimum; $f''(c)<0$ gives a strict local maximum. The case $f''(c)=0$ is inconclusive.

:::

::: {.definition}

**Convexity.** On an interval $I$,
$$
f((1-t)x+ty)\le(1-t)f(x)+tf(y),\qquad 0<t<1.
$$
For differentiable $f$, this is equivalent to $f'$ being nondecreasing, and to the graph lying above every tangent. Reverse the inequalities for concavity. Strict convexity permits $f''=0$ at isolated points: $x^4$ is an example.

An inflection point requires a change of concavity and a tangent, which may be vertical. The curve $x^{1/3}$ illustrates the vertical case; $x^4$ shows why $f''(c)=0$ is insufficient.

:::

::: {.example}

**Lecture 13, curve sketch.** For $g(x)=(x+1)^2/(1+x^2)$, write $g=1+2x/(1+x^2)$. The earlier calculation gives a minimum $g(-1)=0$, a maximum $g(1)=2$, horizontal asymptote $y=1$ and inflection abscissae $-\sqrt3,0,\sqrt3$.

Sketch in this order: domain and symmetry; intercepts and asymptotes; sign of $g'$; sign of $g''$; endpoint behavior.

:::

::: {.example}

**Lecture 11, refraction.** Minimize travel time, not path length. If the speeds are $c_1,c_2$, differentiating the two distance terms gives
$$
\frac{\sin\theta_1}{c_1}=\frac{\sin\theta_2}{c_2},
$$
where angles are measured from the interface normal.

:::

## Piecewise primitives — Lecture 14

::: {.example}

**Join the constants.** A primitive of $|x-a|$ is
$$
F(x)=\tfrac12(x-a)|x-a|+C.
$$
Check the derivative at $x=a$ separately. For a piecewise integrand, integrate on each subinterval and choose constants so that the proposed primitive joins continuously; then check differentiability at the join. A jump in the integrand cannot be the derivative of a differentiable function on an interval.

:::

::: {.remark .web-only}

**Lecture route.** **L11:** EVT, Fermat, critical points, refraction, Rolle and MVT; **L12:** Monotonicity, extrema tests and convexity; **L13:** Inflection, curve sketching and Newton iteration; **L14:** Antiderivatives, indefinite integrals and piecewise joining.

:::
