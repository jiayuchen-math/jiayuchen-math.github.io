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
