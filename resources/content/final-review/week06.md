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
