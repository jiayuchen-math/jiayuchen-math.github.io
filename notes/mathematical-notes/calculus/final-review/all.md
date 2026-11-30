# MAT1011 · Final Review

Lectures 1–49. Twelve topic-based revision weeks; week numbers are inferred, not the official timetable. Prepared for final revision, with selected homework examples and proof sketches.

# Week 1 · Limits & continuity

## Limits: the quantifiers do the work

**Lectures 1–4.** Limits, limit laws, one-sided limits, continuity.

$$
\lim_{x\to a}f(x)=L
\iff
\forall\varepsilon>0\ \exists\delta>0:
0<|x-a|<\delta\Rightarrow |f(x)-L|<\varepsilon.
$$

Choose $\delta$ after $\varepsilon$. It cannot depend on $x$. The value $f(a)$ is irrelevant to the limit.

::: {.example}

**One estimate, one proof.** For $f(x)=x^2$ at $a=2$, first require $|x-2|<1$. Then
$$
|x^2-4|=|x-2||x+2|<5|x-2|,
\qquad \delta=\min\{1,\varepsilon/5\}.
$$
The preliminary bound controls the factor that still contains $x$.

:::

![week01: a geometric view of the main idea](figures/week01.png)

## Algebra before limits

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

## A point has two sides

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

**Riemann's function, Lecture 4.** Set $T(p/q)=1/q$ for reduced rational $p/q$, $q>0$, and $T(x)=0$ for irrational $x$. It is continuous at every irrational and discontinuous at every rational. On a bounded interval only finitely many reduced rationals have denominator at most $N$. Avoid those finitely many points, then use $T\le1/N$.

:::

## Try without differentiation

::: {.example}

**Homework 1, Q1(b).**
$$
\frac{\sqrt{1+2x}-\sqrt{1-x}}{x}
=\frac3{\sqrt{1+2x}+\sqrt{1-x}}\longrightarrow\frac32.
$$
Keep the punctured domain when cancelling $x$.

:::


::: {.remark}

**Before leaving.** Give an explicit $\delta$ for $\lim_{x\to-1}(3x+2)=-1$. Explain why changing one value preserves a limit but may destroy continuity.

:::

## The trigonometric limit, before derivatives — Lecture 3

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

# Week 2 · Sequences & completeness

## Continuity, sequences, completeness

**Lectures 5–7.** Continuity on intervals, asymptotes, sequences, supremum and infimum.

::: {.theorem}

**Intermediate value theorem.** If $f\in C[a,b]$, every value between $f(a)$ and $f(b)$ is attained. Opposite endpoint signs give a zero. Uniqueness needs another argument, often monotonicity.

:::


::: {.theorem}

**Composition.** If $g(x)\to b$ and $f$ is continuous at $b$, then $f(g(x))\to f(b)$. Without continuity this can fail. For an outer limit alone, also control whether $g(x)=b$ near the limit point.

:::

![week02: a geometric view of the main idea](figures/week02.png)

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

::: {.example}

**Monotone convergence — bridge to Lecture 41.** If $a_n\uparrow$ and $a_n\le M$, let $L=\sup\{a_n\}$. Choose $a_N>L-\varepsilon$. For $n\ge N$,
$L-\varepsilon<a_N\le a_n\le L$.

:::


::: {.example}

**One recurrence — bridge to Lecture 41.** If $a_1=1$ and $a_{n+1}=\sqrt{2+a_n}$, then $1\le a_n<2$ and $a_{n+1}\ge a_n$ by induction. Hence $a_n\to L$, and only then
$L=\sqrt{2+L}$ gives $L=2$.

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

**Keep the order.** A bounded sequence may oscillate. Solving the fixed-point equation does not prove convergence. For $A=(0,1)$, $\sup A=1$ but $\max A$ does not exist.

:::

## Infinite limits need their own quantifiers — Lecture 6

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

**IVT proof idea, Lecture 5.** For $f(a)<y<f(b)$, take the supremum of $\{x\in[a,b]:f(x)<y\}$. Continuity rules out both $f(c)<y$ and $f(c)>y$. Hence $f(c)=y$.

:::


::: {.remark .web-only}

**Lecture route.** **L5:** Continuity laws, composition and IVT; **L6:** Limits at infinity, infinite limits and asymptotes; **L7:** Sequences, sequential criterion, bounds, supremum and infimum.

:::

# Week 3 · Differentiation

## Derivative = linear part + smaller error

**Lectures 8–10.** Derivatives, rules, implicit and parametric differentiation, differentials.

$$
f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h
\iff
f(a+h)=f(a)+f'(a)h+o(h).
$$
Differentiability implies continuity because $h[f'(a)+o(1)]\to0$. The converse fails for $|x|$ at $0$.

![week03: a geometric view of the main idea](figures/week03.png)

## One family tests three properties

Let $f_\alpha(0)=0$ and $f_\alpha(x)=|x|^\alpha\sin(1/x)$ for $x\ne0$, $\alpha>0$.

- Continuous at $0$ for every $\alpha>0$.
- Differentiable at $0$ exactly when $\alpha>1$, with derivative $0$.
- Its derivative is continuous at $0$ exactly when $\alpha>2$.

For $x>0$,
$$
f_\alpha'(x)=\alpha x^{\alpha-1}\sin(1/x)-x^{\alpha-2}\cos(1/x).
$$
At $\alpha=2$ the derivative exists at $0$ but oscillates nearby. The negative side has the same magnitude estimates.

## Rules worth writing correctly

$$
(fg)'=f'g+fg',\qquad
\left(\frac fg\right)'=\frac{f'g-fg'}{g^2},\qquad
(f\circ g)'=(f'\circ g)g'.
$$
For the product rule, add and subtract $f(a+h)g(a)$ before dividing by $h$. Continuity of $f$ finishes the limit.

::: {.theorem}

**Leibniz rule.**
$$
(fg)^{(n)}=\sum_{k=0}^n\binom nk f^{(k)}g^{(n-k)}.
$$
Induct using Pascal's identity.

:::


::: {.example}

**Implicit curve.** From $x^2+xy+y^2=3$,
$$
y'=-\frac{2x+y}{x+2y}.
$$
At $(1,1)$, $y'=-1$. Differentiating once more gives
$2+2y'+2(y')^2+(x+2y)y''=0$, hence $y''=-2/3$.

:::


::: {.example}

**Parametric curve.**
$$
\frac{dy}{dx}=\frac{y'(t)}{x'(t)},\qquad
\frac{d^2y}{dx^2}
=\frac1{x'(t)}\frac d{dt}\left(\frac{y'(t)}{x'(t)}\right),
\quad x'(t)\ne0.
$$

:::

## Differentials and quick estimates

$dy=f'(a)\,dx$ is the linear change. The actual increment is $dy+o(dx)$.
$$
\sqrt{9+x^2}=3+\frac{x^2}{6}+o(x^2).
$$
The tangent-line approximation is just $3$. The first nonconstant term is quadratic.

::: {.example}

**Homework 4, Q2(a).**
$[g(x^2+g(x))]'=g'(x^2+g(x))[2x+g'(x)]$.
Work from the outermost function inward.

:::


::: {.remark}

**Check.** For a piecewise formula, compute the difference quotient at the joining point. Matching nearby derivative formulas alone does not establish differentiability there.

:::

## What the derivative formulas mean — Lectures 8–9

::: {.definition}

**One-sided derivatives.** Replace $h\to0$ by $h\downarrow0$ or $h\uparrow0$ in the difference quotient. An interior derivative exists iff these finite limits agree. A vertical tangent can exist even when the derivative is not a finite number.

The tangent at $(a,f(a))$ is $y-f(a)=f'(a)(x-a)$. Its normal has slope $-1/f'(a)$ when $f'(a)\ne0$; a horizontal tangent has a vertical normal.

:::


::: {.theorem}

**Basic derivatives.** On the domains where the functions are defined,
$$
\begin{aligned}
(x^n)'&=nx^{n-1}, &(\sin x)'&=\cos x,&(\cos x)'&=-\sin x,\\
(\tan x)'&=\sec^2x,&(\cot x)'&=-\csc^2x,\\
(\sec x)'&=\sec x\tan x,&(\csc x)'&=-\csc x\cot x.
\end{aligned}
$$
For an integer $n\ge0$, $D^n\sin x=\sin(x+n\pi/2)$ and $D^n\cos x=\cos(x+n\pi/2)$. If $m\ge0$ is an integer, $D^n x^m=m!x^{m-n}/(m-n)!$ for $n\le m$, and is $0$ for $n>m$.

For $y=f(g(x))$,
$$
y''=f''(g)(g')^2+f'(g)g'',
$$
and $y'''=f'''(g)(g')^3+3f''(g)g'g''+f'(g)g'''$.

:::


::: {.example}

**Lecture 9, Example 1.2.11.** For $x^3+y^3=9xy$,
$$
y'=\frac{3y-x^2}{y^2-3x}.
$$
At $(2,4)$ the tangent is $y-4=\tfrac45(x-2)$; the normal is $y-4=-\tfrac54(x-2)$. Check that the point lies on the curve before differentiating.

:::


::: {.proof}

**Why the chain rule survives $g'(a)=0$.** Write $f(b+k)-f(b)=[f'(b)+\eta(k)]k$, with $\eta(0)=0$ and $\eta(k)\to0$. Put $k=g(a+h)-g(a)$, then divide by $h$. This avoids dividing by a change in $g$ that might be zero.

:::

## A differential is the best linear approximation — Lecture 10

::: {.example}

**An actual error estimate.** For $|x|<1/2$,
$$
\sqrt{1+x}-1-\frac x2
=-\frac{x^2}{2(1+\sqrt{1+x})^2}.
$$
Thus $dy=x/2$ at $0$, and $|\Delta y-dy|\le x^2/2$. More generally, if $f(a+h)=f(a)+Ah+o(h)$ then the derivative is $A$, so the best linear part is unique.

:::


::: {.remark}

**Keep the hierarchy.** $f''$ exists on an interval $\Rightarrow f\in C^1$ there $\Rightarrow f$ differentiable $\Rightarrow f$ continuous. None of the converses holds in general. In particular, $x^2\sin(1/x)$ at $0$ separates differentiability from continuous differentiability.

:::


::: {.remark .web-only}

**Lecture route.** **L8:** Derivative definition, continuity and one-sided derivatives; **L9:** Differentiation rules, higher derivatives, implicit curves and normals; **L10:** Linearization, differentials, errors and regularity hierarchy.

:::

# Week 4 · Mean value & Newton

## Derivatives tell shape; hypotheses tell when

**Lectures 11–14.** Extrema, mean value theorem, convexity, Newton iteration, antiderivatives.

::: {.theorem}

**Extreme value theorem.** A continuous function on $[a,b]$ attains its maximum and minimum. Check endpoints, stationary points, and points where the derivative fails.

:::


::: {.theorem}

**Fermat.** An interior local extremum at a differentiability point has $f'(c)=0$. The function $x^3$ shows the converse fails.

:::

![week04: a geometric view of the main idea](figures/week04.png)

## One theorem, several uses

For $f\in C[a,b]$ differentiable on $(a,b)$, the mean value theorem gives
$$
f(b)-f(a)=f'(c)(b-a),\quad c\in(a,b).
$$
Subtract the secant line and apply Rolle.

- $f'=0$ on an interval implies $f$ is constant there.
- $|f'|\le M$ implies $|f(x)-f(y)|\le M|x-y|$.
- $f'>0$ implies strict increase.

::: {.example}

**Homework 3, Q2(b).** If $f\in C[0,1]$ is differentiable on $(0,1)$ and $f(0)=0$, set $H(x)=(1-x)f(x)$. Since $H(0)=H(1)=0$, Rolle gives
$$
(1-c)f'(c)=f(c).
$$
Choose the auxiliary function to make the desired expression its derivative.

:::

## One graph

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

## Newton comes from the tangent

$$
x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.
$$
For $f(x)=x^2-2$, $x_{n+1}=(x_n+2/x_n)/2$. With $x_0>0$, $x_1\ge\sqrt2$ and subsequent terms decrease to $\sqrt2$.
$$
x_{n+1}-\sqrt2=\frac{(x_n-\sqrt2)^2}{2x_n}.
$$
For $f(x)=\sqrt{|x|}$ and $x_0\ne0$, Newton gives $x_{n+1}=-x_n$: no convergence.

## Undoing a derivative

An antiderivative $F$ satisfies $F'=f$. Two antiderivatives differ by a constant **on an interval**, by MVT. On a disconnected domain the constants may differ between components.

$$
\int x^m\,dx=\frac{x^{m+1}}{m+1}+C\quad(m\ne-1),\qquad
\int\cos x\,dx=\sin x+C.
$$
Differentiate an answer to check it.

## The tests, with their conditions — Lectures 11–13

::: {.theorem}

**Rolle.** If $f\in C[a,b]$, $f$ is differentiable on $(a,b)$ and $f(a)=f(b)$, then some $c\in(a,b)$ satisfies $f'(c)=0$.

**Proof.** EVT gives extrema. If $f$ is not constant, at least one is attained in the interior; Fermat applies there. If $f$ is constant, every interior point works.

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

# Week 5 · Riemann integration & FTC

## Riemann integrals: all tags, fine partitions

**Lectures 15–18.** Riemann sums, Darboux criterion, uniform continuity, integral laws, FTC.

For a bounded $f:[a,b]\to\mathbb R$ and $P:a=x_0<\cdots<x_n=b$,
$$
L(f,P)=\sum m_i\Delta x_i,\quad
U(f,P)=\sum M_i\Delta x_i,\quad
S(f,P,\xi)=\sum f(\xi_i)\Delta x_i.
$$
$m_i=\inf_{[x_{i-1},x_i]}f$, $M_i=\sup f$. Integrability means the tagged sums have one limit as $\|P\|\to0$, for every choice of tags.

::: {.theorem}

**Darboux criterion.**
$$
f\text{ integrable}\iff
\forall\varepsilon>0\ \exists P:\quad U(f,P)-L(f,P)<\varepsilon.
$$
Refining a partition raises $L$ and lowers $U$.

:::

![week05: a geometric view of the main idea](figures/week05.png)

## The same criterion settles the examples

- Continuous on $[a,b]$: uniform continuity makes every subinterval oscillation small, so $U-L\le\varepsilon(b-a)$ for small mesh.
- Monotone and bounded: an equal partition gives $U-L\le(b-a)|f(b)-f(a)|/n$.
- Bounded, finitely many discontinuities: cover the bad points by short intervals and control the rest by continuity.
- Dirichlet's function: $U-L=b-a$ for every partition.
- Riemann's function: isolate finitely many small denominators, then use a small height bound on the rest. Its integral is $0$.

Boundedness is required. Near an infinite endpoint or an unbounded singularity, use an improper integral.

## Integrals preserve estimates

::: {.example}

**Lecture 15, without FTC.** For $f(x)=x^2$ on $[0,1]$, right endpoints give
$$
\frac1n\sum_{k=1}^n\left(\frac kn\right)^2
=\frac{n(n+1)(2n+1)}{6n^3}\longrightarrow\frac13.
$$
The equal-partition upper and lower sums differ by $1/n$. Every tagged sum lies between them, so $\int_0^1x^2dx=1/3$ directly from the definition.

:::

$$
\int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg,\qquad
\left|\int_a^bf\right|\le\int_a^b|f|\le(b-a)\sup|f|.
$$
If $f$ is continuous and $g\ge0$ is integrable with $\int g>0$, then
$\int fg=f(c)\int g$ for some $c\in[a,b]$.

## FTC has two directions

For integrable $f$, let $F(x)=\int_a^x f(t)\,dt$. It is continuous. Wherever $f$ is continuous,
$$
F'(x)=f(x),\qquad
\frac{F(x+h)-F(x)}h
=\frac1h\int_x^{x+h}f(t)\,dt.
$$
If $G'=f$ and $f$ is integrable, then $\int_a^bf=G(b)-G(a)$.

::: {.example}

**Variable endpoints.**
$$
\frac d{dx}\int_{x^2}^{\sin x}\sqrt{1+t^2}\,dt
=\sqrt{1+\sin^2x}\cos x-2x\sqrt{1+x^4}.
$$

:::


::: {.example}

**Homework 5 restriction.** That sheet forbids FTC. Use sums or Darboux estimates there, even though FTC is available later.

:::


::: {.remark}

**Check.** For a sign function jumping at $0$, the accumulated integral is continuous but not differentiable at $0$.

:::

## The quantifiers behind integrability — Lectures 15–16

::: {.definition}

**Mesh and all tags.** $\|P\|=\max_i\Delta x_i$. Riemann integrability means
$$
\forall\varepsilon>0\ \exists\delta>0:
\|P\|<\delta\Rightarrow |S(f,P,\xi)-J|<\varepsilon
\quad\text{for all tags }\xi.
$$
The lower integral is $\underline J=\sup_P L(f,P)$; the upper integral is $\overline J=\inf_P U(f,P)$. For bounded $f$, integrability is equivalent to $\underline J=\overline J$, or $U-L\to0$ as the mesh tends to $0$.

:::


::: {.definition}

**Uniform continuity.** For every $\varepsilon>0$ there is $\delta>0$ such that, for *all* $x,y$ in the domain,
$$
|x-y|<\delta\Rightarrow |f(x)-f(y)|<\varepsilon.
$$
Continuity permits $\delta$ to depend on the base point; uniform continuity does not. A continuous function on $[a,b]$ is uniformly continuous. The function $1/x$ on $(0,1)$ is continuous but not uniformly continuous.

:::


::: {.proof}

**Compactness step.** If uniform continuity on $[a,b]$ failed, choose $x_n,y_n$ with $|x_n-y_n|<1/n$ but $|f(x_n)-f(y_n)|\ge\varepsilon_0$. A subsequence of $x_n$ converges in $[a,b]$; the corresponding $y_n$ has the same limit. Continuity contradicts the last inequality.

**One good partition is enough.** Given $P_0$ with small $U-L$, refine an arbitrary fine partition by $P_0$. Only the finitely many cells containing old partition points can change significantly. Their total length tends to $0$, and boundedness controls their contribution. This proves the mesh version of Darboux's criterion.

:::


::: {.example}

**A discontinuity need not ruin the integral.** Define $f(0)=0$, $f(x)=\sin(1/x)$ for $x>0$. On $[\eta,1]$ use uniform continuity; on $[0,\eta]$ use $|f|\le1$. The latter contributes at most $2\eta$ to $U-L$. Hence $f$ is integrable on $[0,1]$.

The same split handles bounded functions whose discontinuities form a sequence with only finitely many accumulation points. Do not assume arbitrary bounded functions are integrable.

:::

## Integral identities worth proving — Lectures 17–18

::: {.theorem}

**Additivity and positivity.** $\int_a^bf=\int_a^cf+\int_c^bf$; reversing bounds changes the sign. If continuous $f\ge0$ is not identically zero, then $\int_a^bf>0$: positivity at one point persists on a short interval.

**Cauchy–Schwarz.** For continuous $f,g$,
$$
\left(\int_a^b fg\right)^2\le
\left(\int_a^bf^2\right)\left(\int_a^bg^2\right).
$$
Expand $\int(f-tg)^2\ge0$ and require its quadratic discriminant to be nonpositive. The integral average is $f_{\rm av}=(b-a)^{-1}\int_a^bf$; for continuous $f$, it is attained as a value of $f$.

:::


::: {.remark}

**FTC is local.** If $f$ is integrable and $|f|\le M$, its accumulated integral satisfies $|F(y)-F(x)|\le M|y-x|$. Thus $F$ is continuous even at a jump of $f$. For Riemann's function $T$, $F\equiv0$, so $F'=0$ everywhere although $T$ is not identically zero. The continuity hypothesis in $F'=f$ matters.

:::


::: {.remark .web-only}

**Lecture route.** **L15:** Partitions, tags, Riemann sums and integral definition; **L16:** Boundedness, Darboux criteria, uniform continuity and integrable examples; **L17:** Integral rules, positivity, Cauchy–Schwarz and integral mean value; **L18:** Accumulated integrals, FTC, counterexamples and variable limits.

:::

# Week 6 · Integral applications & logarithm

## Integration rules and what an integral measures

**Lectures 19–23.** Substitution, parts, area, volume, arc length, work, inverse functions, logarithm.

$$
\int_a^b f(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du,
\qquad
\int_a^b u v'=[uv]_a^b-\int_a^b u'v.
$$
For substitution, take $g\in C^1[a,b]$ and $f$ continuous on an interval containing $g([a,b])$. For parts, take $u,v\in C^1[a,b]$. Substitution can reverse the limits. Parts is the integrated product rule.

::: {.example}

**Homework 6, Q1(a).**
$$
\int_0^1\frac{3x^2+2}{x^3+2x+2}\,dx=\ln\frac52.
$$
The numerator is the derivative of the positive denominator.

:::


::: {.example}

**Sums become integrals.** Homework 6, Q2(a):
$$
\sum_{k=1}^n\frac{k}{n^2+k^2}
=\frac1n\sum_{k=1}^n\frac{k/n}{1+(k/n)^2}
\longrightarrow\int_0^1\frac{x}{1+x^2}\,dx=\frac12\ln2.
$$
Identify the mesh and sample point before taking the limit.

:::

![week06: a geometric view of the main idea](figures/week06.png)

## Draw one slice

For upper curve $f$ and lower curve $g$,
$$
A=\int_a^b(f-g)\,dx.
$$
For rotation, identify the radius and the axis:
$$
V_{\rm washer}=\pi\int_a^b(R^2-r^2)\,dx,\qquad
V_{\rm shell}=2\pi\int_a^b(\text{radius})(\text{height})\,dx.
$$
Arc length and surface area about the $x$-axis, for $f\in C^1[a,b]$, are
$$
L=\int_a^b\sqrt{1+(f')^2}\,dx,\qquad
S=2\pi\int_a^b|f(x)|\sqrt{1+(f')^2}\,dx.
$$
For $y=x^3/12+1/x$, $1\le x\le4$, the square root becomes $x^2/4+1/x^2$. Thus $L=6$.

Work is $\int F(x)\,dx$ with displacement and force in consistent units. A lifting problem needs a slice weight times its lifting distance.

## Inverse means restricted domain

For a continuous strictly monotone $f$, the inverse exists on its image. If $f'(a)\ne0$,
$$
(f^{-1})'(f(a))=\frac1{f'(a)}.
$$
$x^2$ has an inverse after choosing a half-line. The inverse derivative formula cannot be used at $a=0$.

## Logarithm is an integral

$$
\ln x=\int_1^x\frac{dt}{t},\quad x>0,\qquad
(\ln x)'=\frac1x,\qquad \ln(xy)=\ln x+\ln y.
$$
For fixed $y>0$, differentiate $\ln(xy)-\ln x$ and evaluate at $x=1$. This proves the product law. Keep the positive domain when splitting logarithms.

## Use symmetry before calculating — Lecture 19

::: {.theorem}

**Symmetric intervals.** For integrable $f$ on $[-a,a]$,
$$
f\text{ odd}\Rightarrow\int_{-a}^af=0,
\qquad f\text{ even}\Rightarrow\int_{-a}^af=2\int_0^af.
$$
For periodic $f$ of period $T$, the integral over any interval of length $T$ is the same. Reflecting $x\mapsto a+b-x$ can reveal a second expression for the same integral.

:::


::: {.example}

**Trigonometric powers and Fourier-type integrals.** If a sine power is odd, save one $\sin x$ and substitute $u=\cos x$. If a cosine power is odd, save one $\cos x$ and use $u=\sin x$. For even powers use the half-angle identities.

Two applications of parts, with $n\ge1$ an integer, give
$$
\int_0^\pi x^2\cos(nx)\,dx=\frac{2\pi(-1)^n}{n^2}.
$$
Keep every boundary term. This is the basic calculation behind the lecture's Fourier-coefficient examples.

:::

## Two slices, one solid — Lectures 20–21

::: {.example}

**Rotate $x^2\le y\le2x$ about the $y$-axis.** Intersections have $x=0,2$. Shells give
$$
V=2\pi\int_0^2 x(2x-x^2)\,dx=\frac{8\pi}{3}.
$$
Washers use $0\le y\le4$, outer radius $\sqrt y$, inner radius $y/2$:
$$
V=\pi\int_0^4\left(y-\frac{y^2}{4}\right)dy=\frac{8\pi}{3}.
$$
The slice must be perpendicular to the rotation axis for washers, parallel for shells.

:::


::: {.theorem}

**Cross-sections.** If $A(x)$ is cross-sectional area, $V=\int A(x)dx$. The ellipse $x^2/a^2+y^2/b^2\le1$ has area $\pi ab$; slicing the ellipsoid $x^2/a^2+y^2/b^2+z^2/c^2\le1$ gives $V=4\pi abc/3$.

Arc length comes from $\Delta s\approx\sqrt{(\Delta x)^2+(\Delta y)^2}$. Revolving a small arc gives a band of area $2\pi(\text{radius})\,ds$. Neither formula should be confused with area under the graph.

:::

## Inversion and logarithm estimates — Lectures 22–23

::: {.proof}

**Inverse derivative without assuming it.** Put $y=f(x)$, $b=f(a)$, so continuity and strict monotonicity of $f$ give $x\to a$ when $y\to b$. Then
$$
\frac{f^{-1}(y)-f^{-1}(b)}{y-b}
=\left(\frac{f(x)-f(a)}{x-a}\right)^{-1}
\longrightarrow\frac1{f'(a)}.
$$
The chain-rule argument alone would assume that the inverse is already differentiable.

:::


::: {.theorem}

**Logarithm facts.** $\ln$ is strictly increasing, strictly concave, and maps $(0,\infty)$ onto $\mathbb R$. For $x>-1$, $x\ne0$,
$$
\frac{x}{1+x}<\ln(1+x)<x.
$$
Integrate $1/(1+t)$, or compare tangent lines. The squeeze gives $\ln(1+x)/x\to1$. Also $\int u'/u=\ln|u|+C$ on an interval where $u\ne0$, and
$\int x^n\ln x\,dx=x^{n+1}[\ln x/(n+1)-1/(n+1)^2]+C$ for $n\ne-1$.

:::


::: {.remark .web-only}

**Lecture route.** **L19:** Substitution, symmetry, parts, trigonometric powers and Fourier-type integrals; **L20:** Area, cross-sections, washers, shells, ellipses and ellipsoids; **L21:** Arc length, surfaces of revolution and work; **L22:** Inverse functions, continuity, range and derivative proof; **L23:** Logarithm definition, laws, estimates, derivatives and integrals.

:::

# Week 7 · Exponential & inverse functions

## Exponentials and inverse functions

**Lectures 24–27.** Exponentials, general powers, inverse trigonometric and hyperbolic functions.

$\exp$ is the inverse of $\ln$, and $e=\exp(1)$.
$$
(e^x)'=e^x,\quad a^x=e^{x\ln a},\quad
(a^x)'=a^x\ln a\quad(a>0).
$$
For a real exponent $\alpha$, define $x^\alpha=e^{\alpha\ln x}$ on $x>0$. Then $(x^\alpha)'=\alpha x^{\alpha-1}$.

::: {.theorem}

**Logarithmic differentiation.** If $y=u(x)^{v(x)}>0$,
$$
\frac{y'}y=v'\ln u+v\frac{u'}u,\qquad u>0.
$$
For $y=x^x$, $y'=x^x(1+\ln x)$.

:::

![week07: a geometric view of the main idea](figures/week07.png)

## The number $e$ as a limit

$$
\lim_{t\to0}\frac{\ln(1+t)}t=1,\qquad
\lim_{t\to0}(1+t)^{1/t}=e,\qquad
\lim_{n\to\infty}\left(1+\frac an\right)^n=e^a.
$$
For fixed $a$, the base is positive for all sufficiently large $n$. Prove the first limit from $(\ln x)'$ at $1$, then take logarithms for the others.

## Branch first, derivative second

$$
\begin{array}{c|c|c}
f&\text{principal range}&f'\\ \hline
\arcsin x&[-\pi/2,\pi/2]&(1-x^2)^{-1/2}\\
\arccos x&[0,\pi]&-(1-x^2)^{-1/2}\\
\arctan x&(-\pi/2,\pi/2)&(1+x^2)^{-1}
\end{array}
$$
The first two derivative formulas require $|x|<1$. For $y=\arcsin x$, differentiate $\sin y=x$ and use $\cos y>0$ on the interior of the chosen range.

$$
\int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C,\quad
\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C
\quad(a>0).
$$

## Hyperbolic functions keep the algebra

$$
\sinh x=\frac{e^x-e^{-x}}2,\qquad
\cosh x=\frac{e^x+e^{-x}}2,\qquad
\cosh^2x-\sinh^2x=1.
$$
$(\sinh)'=\cosh$, $(\cosh)'=\sinh$, $(\tanh)'=1/\cosh^2x$.
$$
\operatorname{arsinh}x=\ln\left(x+\sqrt{1+x^2}\right),\qquad
(\operatorname{arsinh}x)'=\frac1{\sqrt{1+x^2}}.
$$

::: {.example}

**Homework 8, Q2(a).** With $u=\arctan x$ and $dv=x^2dx$,
$$
\int_0^1x^2\arctan x\,dx
=\frac{\pi}{12}-\frac13\int_0^1\frac{x^3}{1+x^2}\,dx
=\frac{\pi}{12}-\frac16+\frac{\ln2}{6}.
$$

:::


::: {.remark}

**Check.** $\arcsin(\sin x)=x$ only on the principal interval. $\ln|x|$ differentiates to $1/x$ on each component of $x\ne0$.

:::

## Complete the function tables — Lectures 24–27

::: {.theorem}

**Exponential and logarithmic laws.** $e^{x+y}=e^xe^y$, $e^{-x}=1/e^x$; $e^x$ is strictly increasing and convex, with limits $0$ and $\infty$ at the two infinite ends. For $a>0$, $a\ne1$,
$$
\log_a x=\frac{\ln x}{\ln a},\qquad
(\log_a x)'=\frac1{x\ln a}.
$$
The general power rule and $\int x^\alpha dx$ apply on $x>0$; the exponent $-1$ is the logarithmic exception.

:::


::: {.definition}

**The other three inverse trigonometric functions.** Use $\operatorname{arccot}x\in(0,\pi)$, $\operatorname{arcsec}x\in[0,\pi]\setminus\{\pi/2\}$, and $\operatorname{arccsc}x\in[-\pi/2,\pi/2]\setminus\{0\}$.
$$
\begin{aligned}
(\operatorname{arccot}x)'&=-\frac1{1+x^2},&&x\in\mathbb R,\\
(\operatorname{arcsec}x)'&=\frac1{|x|\sqrt{x^2-1}},&&|x|>1,\\
(\operatorname{arccsc}x)'&=-\frac1{|x|\sqrt{x^2-1}},&&|x|>1.
\end{aligned}
$$
$\arcsin x+\arccos x=\pi/2$, $\arctan x+\operatorname{arccot}x=\pi/2$, and $\operatorname{arcsec}x+\operatorname{arccsc}x=\pi/2$. Branch choices make these identities true.

:::


::: {.theorem}

**Six hyperbolic functions.** In addition to $\sinh,\cosh,\tanh$, set $\coth=\cosh/\sinh$, $\operatorname{sech}=1/\cosh$, $\operatorname{csch}=1/\sinh$.
$$
\begin{aligned}
(\coth x)'&=-\operatorname{csch}^2x,\\
(\operatorname{sech}x)'&=-\operatorname{sech}x\tanh x,\\
(\operatorname{csch}x)'&=-\operatorname{csch}x\coth x.
\end{aligned}
$$
Also $\sinh2x=2\sinh x\cosh x$, $\cosh2x=\cosh^2x+\sinh^2x$, $1-\tanh^2x=\operatorname{sech}^2x$ and $\coth^2x-1=\operatorname{csch}^2x$. Read their antiderivatives by reversing the derivative rules.

:::


::: {.definition}

**Inverse hyperbolic functions.** Besides $\operatorname{arsinh}$ above,
$$
\begin{aligned}
\operatorname{arcosh}x&=\ln(x+\sqrt{x^2-1}),&&x\ge1,\\
\operatorname{artanh}x&=\tfrac12\ln\frac{1+x}{1-x},&&|x|<1,\\
\operatorname{arcoth}x&=\tfrac12\ln\frac{x+1}{x-1},&&|x|>1,\\
\operatorname{arsech}x&=\ln\frac{1+\sqrt{1-x^2}}x,&&0<x\le1,\\
\operatorname{arcsch}x&=\ln\left(\frac1x+\frac{\sqrt{1+x^2}}{|x|}\right),&&x\ne0.
\end{aligned}
$$
Their derivatives, in the same order, are
$$
\frac1{\sqrt{x^2-1}},\quad\frac1{1-x^2},\quad\frac1{1-x^2},\quad
-\frac1{x\sqrt{1-x^2}},\quad-\frac1{|x|\sqrt{1+x^2}}.
$$
For derivatives exclude the finite endpoints. To derive the first logarithmic form for $\operatorname{arsinh}$, solve $e^{2y}-2xe^y-1=0$ and choose the positive root for $e^y$.

:::


::: {.example}

**Parts twice.** If $a^2+b^2>0$,
$$
\int e^{ax}\sin bx\,dx=
\frac{e^{ax}(a\sin bx-b\cos bx)}{a^2+b^2}+C.
$$
The cosine version has numerator $a\cos bx+b\sin bx$. Differentiate to check the signs.

:::


::: {.remark .web-only}

**Lecture route.** **L24:** Natural and general exponentials, powers, logarithmic differentiation; **L25:** General logarithms, e as a limit and indeterminate powers; **L26:** All six inverse trigonometric functions, branches, identities and derivatives; **L27:** All six hyperbolic functions and their inverses, identities and derivatives.

:::

# Week 8 · L’Hôpital & Taylor

## Limits by derivatives; limits by polynomials

**Lectures 28–31.** Cauchy MVT, L'Hôpital, orders of smallness, Taylor formula, error estimates.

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

![week08: a geometric view of the main idea](figures/week08.png)

## Keep exactly the order you need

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

## A polynomial is not its remainder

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

**Homework 9, Q2(a).**
$$
e^{\sin x}=1+x+\frac{x^2}{2}-\frac{x^4}{8}
-\frac{x^5}{15}+o(x^5).
$$
Substitute $\sin x=x-x^3/6+x^5/120+o(x^5)$ into the exponential polynomial. Track every term through degree five.

:::


::: {.theorem}

**Newton again.** Near a simple root $r$, with $|f'|\ge m>0$ and $|f''|\le M$, Taylor yields

$$
|x_{n+1}-r|\le\frac{M}{2m}|x_n-r|^2.
$$
The bound applies while the iterates stay in that neighborhood.

:::

## What the tests do not say — Lectures 28–30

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
Bound the integrand by $\varepsilon|t|^n$ or $C|t|^n$ and integrate. Products and compositions also require tracking the order of every factor.

:::


::: {.remark}

**Do not differentiate an $o$-term without extra hypotheses.** Set $r(0)=0$, $r(x)=x^3\sin(1/x^2)$ otherwise. Then $r=o(x^2)$, but $r'(x)=3x^2\sin(1/x^2)-2\cos(1/x^2)$ is not $o(x)$.

A Peano polynomial at one point need not imply smoothness nearby. The flat function $f(x)=e^{-1/x^2}$ for $x\ne0$, $f(0)=0$, has every derivative at $0$ equal to $0$, yet is positive away from $0$. A Taylor polynomial is a finite approximation; equality with an infinite Taylor series is a separate claim.

:::


::: {.proof}

**Uniqueness of the Taylor polynomial.** If two polynomials of degree at most $n$ differ by $o((x-a)^n)$, take their lowest nonzero coefficient, say of degree $k\le n$. Dividing by $(x-a)^k$ produces a nonzero constant on one side and a quantity tending to $0$ on the other. Thus the polynomials coincide.

:::

## Approximate an integral, then bound the error — Lecture 31

::: {.example}

**A non-elementary primitive is no obstacle.** For $0\le a\le1$,
$$
\int_0^a e^{-t^2}dt
=a-\frac{a^3}{3}+\frac{a^5}{10}+R,\qquad |R|\le\frac{a^7}{42}.
$$
Use the degree-two polynomial of $e^{-u}$ with $u=t^2$. Its remainder is bounded by $t^6/6$; integrate the bound. For limits with variable upper endpoints, expand the integrand first and integrate each retained term.

:::


::: {.remark .web-only}

**Lecture route.** **L28:** Cauchy MVT, L'Hôpital and indeterminate forms; **L29:** Relative growth, little-o, big-O and operations on estimates; **L30:** Peano and Lagrange Taylor formulae, uniqueness and counterexamples; **L31:** Taylor calculations, integral approximation and Newton error estimates.

:::

# Week 9 · Integration techniques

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

# Week 10 · Improper integrals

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

# Week 11 · Numerical series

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

# Week 12 · First-order ODEs

## First-order ODEs: equation, initial value, interval

**Lectures 47–49.** Slope fields, initial value problems, Euler approximation, linear and separable equations, applications.

For $y'=f(x,y)$, a solution is a differentiable function on an interval satisfying the equation at every point. An IVP also specifies $y(x_0)=y_0$.

::: {.theorem}

**Local existence and uniqueness.** Continuous $f$ gives local existence near an interior initial point. Continuous $f$ and $\partial f/\partial y$ on a surrounding rectangle give local uniqueness. These hypotheses say nothing by themselves about global existence.

For $y'=y^2$, $y(0)=1$, the solution $y=1/(1-x)$ has maximal interval $(-\infty,1)$. The pole ends the interval.

:::

![week12: a geometric view of the main idea](figures/week12.png)

## Linear: multiply once

$$
y'+P(x)y=Q(x),\qquad
\mu(x)=e^{\int P(x)\,dx},\qquad
(\mu y)'=\mu Q.
$$
Thus
$$
y=\mu^{-1}\left(C+\int\mu Q\,dx\right).
$$
Use one interval on which $P,Q$ are continuous.

**Lecture 48 type.** For $y'+2y=e^x$, $y(0)=1$,
$$
(e^{2x}y)'=e^{3x},
\qquad y=\frac13e^x+\frac23e^{-2x}.
$$
Substitute into both the equation and the initial condition.

## Separable: find constant solutions first

For $y'=g(x)h(y)$, roots of $h$ give constant solutions. On a region where $h(y)\ne0$,
$$
\int\frac{dy}{h(y)}=\int g(x)\,dx+C.
$$
Dividing by $h(y)$ can lose those constant solutions.

**Lecture 48, Example 3.1.9.**
$$
y(x+1)y'=x(y^2+1),\qquad y(0)=1.
$$
Separating gives $\tfrac12\ln(y^2+1)=x-\ln|x+1|+C$, hence
$$
y=\sqrt{\frac{2e^{2x}}{(x+1)^2}-1},\qquad -1<x<\infty.
$$
On $x>-1$, $(x+1)^2e^{-2x}\le1$, so the radicand is strictly positive. The initial value chooses the positive branch.

## Approximation and models

::: {.example}

**Euler, Lecture 47.**
$x_{n+1}=x_n+h$, $y_{n+1}=y_n+h f(x_n,y_n)$.
For $y'=y$, $y(0)=1$, this gives $y_n=(1+h)^n$, an approximation to $e^{nh}$.

:::

**Lecture 49.**
$$
y'=ky\Rightarrow y=y_0e^{kt},\qquad
H'=-k(H-H_s)\Rightarrow H=H_s+(H_0-H_s)e^{-kt}.
$$
For decay written $y'=-ky$, $k>0$, the half-life is $\ln2/k$.

For the egg example, $H_s=18$, $H_0=98$, $H(5)=38$ give $k=\ln4/5$. Reaching $20$ takes $5\ln40/\ln4$ minutes in total, about $8.30$ more minutes after the first five.

::: {.theorem}

**Orthogonal trajectories.** From $xy=a$, the original slope is $-y/x$. Its negative reciprocal is $x/y$, giving $y\,dy=x\,dx$ and $y^2-x^2=C$ on regular arcs.

:::

## What a solution claims — Lecture 47

::: {.definition}

**Order and linearity.** The order is the highest derivative in the equation. A first-order equation is linear when it can be written $y'+P(x)y=Q(x)$; it is homogeneous when $Q=0$. A formula is a solution only on intervals where it is differentiable and the original equation is defined.

For $y'=(2-y)/x$, the functions $y=2+C/x$ solve the equation on either half-line. Even $y\equiv2$ is not a solution on an interval containing $0$, because the equation itself is undefined there.

:::


::: {.example}

**Existence does not imply uniqueness.** For $y'=\sqrt{|y|}$, $y(0)=0$, every $c\ge0$ gives a solution
$$
y(x)=\begin{cases}0,&x\le c,\\(x-c)^2/4,&x>c.\end{cases}
$$
The right-hand side is continuous, but its derivative in $y$ fails at $0$. Check the derivative at the joining point: both one-sided derivatives are $0$.

:::


::: {.example}

**Lecture 47, Euler's actual example.** For $y'=1+y$, $y(0)=1$, $h=0.1$,
$$
y_{n+1}=1.1y_n+0.1.
$$
The first five values are $1.2,1.42,1.662,1.9282,2.22102$. The exact solution is $y=2e^x-1$. Euler follows the slope at the *left* endpoint of each step; it does not use the unknown slope at the new point.

:::

## Keep the interval through the calculation — Lecture 48

::: {.example}

**Example 3.1.6.** Solve $3xy'-y=\ln x+1$, $y(1)=1$, $x>0$. Divide by $3x$ and choose $\mu=x^{-1/3}$:
$$
(x^{-1/3}y)'=\frac{\ln x+1}{3x^{4/3}}.
$$
Integration gives
$$
y=Cx^{1/3}-\ln x-4,
\qquad y=5x^{1/3}-\ln x-4\quad\text{for the IVP}.
$$
The interval $(0,\infty)$ is part of the answer.

:::


::: {.remark}

**Before separating.** List equilibrium solutions, identify where the factors being divided by vanish, then integrate on a remaining region. After obtaining an implicit relation, verify it solves the original equation. An initial condition selects a branch; a singular point may stop that branch even if an algebraic expression can be continued elsewhere.

:::

## Calibrate the model — Lecture 49

::: {.theorem}

**Growth, decay and cooling.** A fixed multiplication factor $B>0$ over time $T$ gives rate $k=\ln B/T$ in $y'=ky$. For $k>0$, the doubling time is $\ln2/k$; for $y'=-ky$ the half-life is $\ln2/k$.

Newton cooling models the difference from the ambient temperature: $H-H_s$, not $H$ itself. Estimate $k$ from an observed ratio, then solve for the requested time. Units of $k$ must be reciprocal time.

:::


::: {.proof}

**Orthogonal trajectories.** Differentiate the original family and eliminate its parameter. Replace slope $m$ by $-1/m$ where meaningful, then solve the resulting ODE. For $xy=a$, this gives $y^2-x^2=C$; horizontal or vertical tangents require interpreting the geometry separately.

:::


::: {.remark .web-only}

**Lecture route.** **L47:** Equations, IVPs, solution intervals, existence, uniqueness, slope fields and Euler; **L48:** Linear equations, integrating factors and separable equations; **L49:** Growth, decay, cooling and orthogonal trajectories.

:::
