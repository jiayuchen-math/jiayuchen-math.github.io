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
