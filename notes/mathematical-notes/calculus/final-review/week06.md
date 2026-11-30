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
