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
