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
