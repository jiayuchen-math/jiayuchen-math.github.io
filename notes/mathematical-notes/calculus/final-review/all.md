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

**One estimate, one proof.** For $f(x)=x^2$ at $a=2$, first require $|x-2|<1$. Then
$$
|x^2-4|=|x-2||x+2|<5|x-2|,
\qquad \delta=\min\{1,\varepsilon/5\}.
$$
The preliminary bound controls the factor that still contains $x$.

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

**Uniqueness.** If $L\ne M$ were both limits, choose $\varepsilon=|L-M|/3$. Near $a$,
$|L-M|\le|L-f(x)|+|f(x)-M|<2|L-M|/3$, impossible.

## A point has two sides

An interior two-sided limit exists exactly when both one-sided limits exist and agree.
$$
\frac{|x|}{x}=
\begin{cases}1&x>0,\\-1&x<0.\end{cases}
$$
Each side has a limit. The two-sided limit fails.

**Continuity at $a$.** $f(a)$ exists and $\lim_{x\to a}f(x)=f(a)$. At an endpoint use the appropriate one-sided limit.

**Riemann's function, Lecture 4.** Set $T(p/q)=1/q$ for reduced rational $p/q$, $q>0$, and $T(x)=0$ for irrational $x$. It is continuous at every irrational and discontinuous at every rational. On a bounded interval only finitely many reduced rationals have denominator at most $N$. Avoid those finitely many points, then use $T\le1/N$.

## Try without differentiation

**Homework 1, Q1(b).**
$$
\frac{\sqrt{1+2x}-\sqrt{1-x}}{x}
=\frac3{\sqrt{1+2x}+\sqrt{1-x}}\longrightarrow\frac32.
$$
Keep the punctured domain when cancelling $x$.

**Before leaving.** Give an explicit $\delta$ for $\lim_{x\to-1}(3x+2)=-1$. Explain why changing one value preserves a limit but may destroy continuity.

# Week 2 · Sequences & completeness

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

# Week 3 · Differentiation

## Derivative = linear part + smaller error

**Lectures 8–10.** Derivatives, rules, implicit and parametric differentiation, differentials.

$$
f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h
\iff
f(a+h)=f(a)+f'(a)h+o(h).
$$
Differentiability implies continuity because $h[f'(a)+o(1)]\to0$. The converse fails for $|x|$ at $0$.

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

**Leibniz rule.**
$$
(fg)^{(n)}=\sum_{k=0}^n\binom nk f^{(k)}g^{(n-k)}.
$$
Induct using Pascal's identity.

**Implicit curve.** From $x^2+xy+y^2=3$,
$$
y'=-\frac{2x+y}{x+2y}.
$$
At $(1,1)$, $y'=-1$. Differentiating once more gives
$2+2y'+2(y')^2+(x+2y)y''=0$, hence $y''=-2/3$.

**Parametric curve.**
$$
\frac{dy}{dx}=\frac{y'(t)}{x'(t)},\qquad
\frac{d^2y}{dx^2}
=\frac1{x'(t)}\frac d{dt}\left(\frac{y'(t)}{x'(t)}\right),
\quad x'(t)\ne0.
$$

## Differentials and quick estimates

$dy=f'(a)\,dx$ is the linear change. The actual increment is $dy+o(dx)$.
$$
\sqrt{9+x^2}=3+\frac{x^2}{6}+o(x^2).
$$
The tangent-line approximation is just $3$. The first nonconstant term is quadratic.

**Homework 4, Q2(a).**
$[g(x^2+g(x))]'=g'(x^2+g(x))[2x+g'(x)]$.
Work from the outermost function inward.

**Check.** For a piecewise formula, compute the difference quotient at the joining point. Matching nearby derivative formulas alone does not establish differentiability there.

# Week 4 · Mean value & Newton

## Derivatives tell shape; hypotheses tell when

**Lectures 11–14.** Extrema, mean value theorem, convexity, Newton iteration, antiderivatives.

**Extreme value theorem.** A continuous function on $[a,b]$ attains its maximum and minimum. Check endpoints, stationary points, and points where the derivative fails.

**Fermat.** An interior local extremum at a differentiability point has $f'(c)=0$. The function $x^3$ shows the converse fails.

## One theorem, several uses

For $f\in C[a,b]$ differentiable on $(a,b)$, the mean value theorem gives
$$
f(b)-f(a)=f'(c)(b-a),\quad c\in(a,b).
$$
Subtract the secant line and apply Rolle.

- $f'=0$ on an interval implies $f$ is constant there.
- $|f'|\le M$ implies $|f(x)-f(y)|\le M|x-y|$.
- $f'>0$ implies strict increase.

**Homework 3, Q2(b).** If $f(0)=0$, set $H(x)=(1-x)f(x)$. Since $H(0)=H(1)=0$, Rolle gives
$$
(1-c)f'(c)=f(c).
$$
Choose the auxiliary function to make the desired expression its derivative.

## One graph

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

**Darboux criterion.**
$$
f\text{ integrable}\iff
\forall\varepsilon>0\ \exists P:\quad U(f,P)-L(f,P)<\varepsilon.
$$
Refining a partition raises $L$ and lowers $U$.

## The same criterion settles the examples

- Continuous on $[a,b]$: uniform continuity makes every subinterval oscillation small, so $U-L\le\varepsilon(b-a)$ for small mesh.
- Monotone and bounded: an equal partition gives $U-L\le(b-a)|f(b)-f(a)|/n$.
- Bounded, finitely many discontinuities: cover the bad points by short intervals and control the rest by continuity.
- Dirichlet's function: $U-L=b-a$ for every partition.
- Riemann's function: isolate finitely many small denominators, then use a small height bound on the rest. Its integral is $0$.

Boundedness is required. Near an infinite endpoint or an unbounded singularity, use an improper integral.

## Integrals preserve estimates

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

**Variable endpoints.**
$$
\frac d{dx}\int_{x^2}^{\sin x}\sqrt{1+t^2}\,dt
=\sqrt{1+\sin^2x}\cos x-2x\sqrt{1+x^4}.
$$

**Homework 5 restriction.** That sheet forbids FTC. Use sums or Darboux estimates there, even though FTC is available later.

**Check.** For a sign function jumping at $0$, the accumulated integral is continuous but not differentiable at $0$.

# Week 6 · Integral applications & logarithm

## Integration rules and what an integral measures

**Lectures 19–23.** Substitution, parts, area, volume, arc length, work, inverse functions, logarithm.

$$
\int_a^b f(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du,
\qquad
\int_a^b u v'=[uv]_a^b-\int_a^b u'v.
$$
For substitution, take $g\in C^1[a,b]$ and $f$ continuous on an interval containing $g([a,b])$. For parts, take $u,v\in C^1[a,b]$. Substitution can reverse the limits. Parts is the integrated product rule.

**Homework 6, Q1(a).**
$$
\int_0^1\frac{3x^2+2}{x^3+2x+2}\,dx=\ln\frac52.
$$
The numerator is the derivative of the positive denominator.

**Sums become integrals.** Homework 6, Q2(a):
$$
\sum_{k=1}^n\frac{k}{n^2+k^2}
=\frac1n\sum_{k=1}^n\frac{k/n}{1+(k/n)^2}
\longrightarrow\int_0^1\frac{x}{1+x^2}\,dx=\frac12\ln2.
$$
Identify the mesh and sample point before taking the limit.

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

# Week 7 · Exponential & inverse functions

## Exponentials and inverse functions

**Lectures 24–27.** Exponentials, general powers, inverse trigonometric and hyperbolic functions.

$\exp$ is the inverse of $\ln$, and $e=\exp(1)$.
$$
(e^x)'=e^x,\quad a^x=e^{x\ln a},\quad
(a^x)'=a^x\ln a\quad(a>0).
$$
For a real exponent $\alpha$, define $x^\alpha=e^{\alpha\ln x}$ on $x>0$. Then $(x^\alpha)'=\alpha x^{\alpha-1}$.

**Logarithmic differentiation.** If $y=u(x)^{v(x)}>0$,
$$
\frac{y'}y=v'\ln u+v\frac{u'}u,\qquad u>0.
$$
For $y=x^x$, $y'=x^x(1+\ln x)$.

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

**Homework 8, Q2(a).** With $u=\arctan x$ and $dv=x^2dx$,
$$
\int_0^1x^2\arctan x\,dx
=\frac{\pi}{12}-\frac13\int_0^1\frac{x^3}{1+x^2}\,dx
=\frac{\pi}{12}-\frac16+\frac{\ln2}{6}.
$$

**Check.** $\arcsin(\sin x)=x$ only on the principal interval. $\ln|x|$ differentiates to $1/x$ on each component of $x\ne0$.

# Week 8 · L’Hôpital & Taylor

## Limits by derivatives; limits by polynomials

**Lectures 28–31.** Cauchy MVT, L'Hôpital, orders of smallness, Taylor formula, error estimates.

**Cauchy MVT.** If $f,g\in C[a,b]$ are differentiable on $(a,b)$, then for some $c\in(a,b)$,
$$
[f(b)-f(a)]g'(c)=[g(b)-g(a)]f'(c).
$$
Writing a ratio also needs a nonzero denominator.

**L'Hôpital.** For the $0/0$ or $\infty/\infty$ case, with differentiability on a punctured one-sided interval and $g'\ne0$, a limit of $f'/g'$ gives the corresponding limit of $f/g$. Check these conditions at each repetition.

Convert $0\cdot\infty$ into a quotient. For $f^g$ with $f>0$, study $g\ln f$. Subtracting infinities is often better handled by rationalization.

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

With $f\in C^n$ near $a$, the Peano remainder is $o((x-a)^n)$. It gives a limit, not an explicit finite error bound.

**Cancellation.**
$$
\lim_{x\to0}\frac{e^x-1-x}{x^2}=\frac12,\qquad
\lim_{x\to0}\frac{\sin x-x\cos x}{x^3}=\frac13.
$$

**Homework 9, Q2(a).**
$$
e^{\sin x}=1+x+\frac{x^2}{2}-\frac{x^4}{8}
-\frac{x^5}{15}+o(x^5).
$$
Substitute $\sin x=x-x^3/6+x^5/120+o(x^5)$ into the exponential polynomial. Track every term through degree five.

**Newton again.** Near a simple root $r$, with $|f'|\ge m>0$ and $|f''|\le M$, Taylor yields
$|x_{n+1}-r|\le M|x_n-r|^2/(2m)$ while the iterates stay in that neighborhood.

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

**One calculation.**
$$
\int\sqrt{x^2+a^2}\,dx
=\frac12\left[x\sqrt{x^2+a^2}
+a^2\ln\left|x+\sqrt{x^2+a^2}\right|\right]+C.
$$
Use $x=a\sinh t$ and $\cosh^2t=(1+\cosh2t)/2$.

## Rational functions: factor before solving

First divide polynomials. Then factor the denominator over $\mathbb R$.

- Repeated linear factor $(x-a)^m$: include every $A_j/(x-a)^j$.
- Irreducible quadratic $(x^2+bx+c)^m$: include $(A_jx+B_j)/(x^2+bx+c)^j$.

**Homework 10, Q2(a).**
$$
\frac1{(x+1)^2(x+2)}
=-\frac1{x+1}+\frac1{(x+1)^2}+\frac1{x+2}.
$$
Thus its integral from $0$ to $1$ is $\ln(3/4)+1/2$.

For a quadratic denominator, split the numerator into a multiple of its derivative and a constant, then complete the square. The two pieces produce a logarithm and an arctangent.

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

# Week 10 · Improper integrals

## Improper integrals: split first, then take limits

**Lectures 38–43.** Cauchy criterion, comparison, absolute convergence, monotone sequences, Dirichlet and Abel tests, endpoint singularities.

$$
\int_a^\infty f=\lim_{R\to\infty}\int_a^R f,\qquad
\int_a^b f=\lim_{\eta\downarrow0}\int_{a+\eta}^b f
$$
for a singularity at $a$. Split at every singularity. For $(-\infty,\infty)$, both tails must converge separately.

**Cauchy criterion.**
$$
\forall\varepsilon>0\ \exists A:
v>u>A\Rightarrow\left|\int_u^v f\right|<\varepsilon.
$$
Absolute convergence implies convergence by $|\int_u^v f|\le\int_u^v|f|$.

## The two power tests go in opposite directions

$$
\int_1^\infty x^{-p}dx<\infty\iff p>1,\qquad
\int_0^1 x^{-p}dx<\infty\iff p<1.
$$
For nonnegative integrands, domination by a convergent integral proves convergence; dominating a divergent one proves divergence. If $f/g\to c\in(0,\infty)$, they have the same behavior.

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

## Oscillation can replace absolute decay

**Dirichlet.** If $F(t)=\int_a^t f$ is bounded and $g$ decreases to $0$, then $\int_a^\infty fg$ converges. For a differentiable $g$, parts bounds the tail by a constant times $g(u)$.

**Abel.** If $\int_a^\infty f$ converges and $g$ is monotone and bounded, then $\int_a^\infty fg$ converges.

$\int_1^\infty \sin x/x\,dx$ converges by Dirichlet. Its absolute integral diverges: on fixed-length subintervals of each period, $|\sin x|$ stays bounded below, leaving a harmonic lower bound.

**Lecture 41.** For $H_n=\sum_{k=1}^n1/k$, the sequence $H_n-\ln n$ decreases and is positive:
$$
\frac1{n+1}<\ln(1+1/n)<\frac1n.
$$
It therefore has a limit. The monotone convergence used here concerns sequences and accumulated integrals.

**Also in Lecture 41.** Stirling's formula:
$$
n!\sim\sqrt{2\pi n}\left(\frac ne\right)^n.
$$
Use it only when the leading constant matters. For growth alone, ratios or logarithms are often enough. Wallis' formula fixes the constant in the lecture's derivation.

## Principal value is a different limit

**Homework 10, Q3.** Write
$$
\frac{ax+1}{x^2+2x+5}
=\frac a2\frac{2x+2}{x^2+2x+5}
+\frac{1-a}{(x+1)^2+4}.
$$
The ordinary integral over $\mathbb R$ converges only for $a=0$, giving $\pi/2$. The symmetric principal value exists for every $a$ and equals $(1-a)\pi/2$.

**Check.** A finite symmetric limit can hide two divergent tails. Never cancel them before checking convergence.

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

## Match the test to the term

- **Comparison:** $0\le a_n\le Cb_n$ eventually and $\sum b_n<\infty$.
- **Limit comparison:** $a_n/b_n\to c\in(0,\infty)$.
- **Ratio:** $\lim|a_{n+1}/a_n|=L<1$ gives absolute convergence; $L>1$ gives divergence.
- **Root:** $\limsup |a_n|^{1/n}<1$ gives absolute convergence; a value $>1$ gives divergence.

At $L=1$, ratio and root tests give no conclusion. Both $\sum1/n$ and $\sum1/n^2$ produce that value.

**Homework 10, Q5.**
$$
\sum\frac{|b_k|}{k(k+1)}\le\sum\frac1{k(k+1)}=1
\quad(|b_k|\le1).
$$
But $1/(k+\sqrt k)\ge1/(2k)$, so its series diverges.

## Signs matter

If $b_n\downarrow0$, then $\sum(-1)^{n-1}b_n$ converges and
$$
|S-s_N|\le b_{N+1}.
$$
The even partial sums increase, the odd partial sums decrease, and their gap tends to zero. This proves both convergence and the error bound.

Absolute convergence implies convergence. A conditionally convergent series can change its sum under rearrangement. Grouping consecutive terms of a convergent series preserves its sum; arbitrarily regrouping a divergent series proves nothing.

**Dirichlet.** Bounded partial sums of $a_n$, together with $b_n\downarrow0$, imply convergence of $\sum a_nb_n$. Use summation by parts.

**Abel.** Convergent $\sum a_n$ and bounded monotone $b_n$ imply convergence of $\sum a_nb_n$.

For the Cauchy product, $c_n=\sum_{k=0}^na_kb_{n-k}$. If both original series converge absolutely, $\sum c_n=(\sum a_n)(\sum b_n)$ and the product converges absolutely.
More generally, one absolutely convergent factor and one convergent factor suffice for convergence to the product of the sums.

## A tail estimate gives more than convergence

**Homework 11, Q5.** For $f(x)=1/[x(\ln x)^p]$, $p>1$,
$$
\int_{n+1}^\infty f\le\sum_{k=n+1}^\infty f(k)\le\int_n^\infty f.
$$
Hence $(\ln n)^{p-1}(S-s_n)\to1/(p-1)$.

# Week 12 · First-order ODEs

## First-order ODEs: equation, initial value, interval

**Lectures 47–49.** Slope fields, initial value problems, Euler approximation, linear and separable equations, applications.

For $y'=f(x,y)$, a solution is a differentiable function on an interval satisfying the equation at every point. An IVP also specifies $y(x_0)=y_0$.

**Local existence and uniqueness.** Continuous $f$ gives local existence near an interior initial point. Continuous $f$ and $\partial f/\partial y$ on a surrounding rectangle give local uniqueness. These hypotheses say nothing by themselves about global existence.

For $y'=y^2$, $y(0)=1$, the solution $y=1/(1-x)$ has maximal interval $(-\infty,1)$. The pole ends the interval.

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

**Euler, Lecture 47.**
$x_{n+1}=x_n+h$, $y_{n+1}=y_n+h f(x_n,y_n)$.
For $y'=y$, $y(0)=1$, this gives $y_n=(1+h)^n$, an approximation to $e^{nh}$.

**Lecture 49.**
$$
y'=ky\Rightarrow y=y_0e^{kt},\qquad
H'=-k(H-H_s)\Rightarrow H=H_s+(H_0-H_s)e^{-kt}.
$$
For decay written $y'=-ky$, $k>0$, the half-life is $\ln2/k$.

For the egg example, $H_s=18$, $H_0=98$, $H(5)=38$ give $k=\ln4/5$. Reaching $20$ takes $5\ln40/\ln4$ minutes in total, about $8.30$ more minutes after the first five.

**Orthogonal trajectories.** From $xy=a$, the original slope is $-y/x$. Its negative reciprocal is $x/y$, giving $y\,dy=x\,dx$ and $y^2-x^2=C$ on regular arcs.
