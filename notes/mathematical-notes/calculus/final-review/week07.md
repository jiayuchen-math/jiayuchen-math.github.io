## Exponentials and inverse functions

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

![Week 7](figures/week07.png)

## Exponential limits

$$
\lim_{t\to0}\frac{\ln(1+t)}t=1,\qquad
\lim_{t\to0}(1+t)^{1/t}=e,\qquad
\lim_{n\to\infty}\left(1+\frac an\right)^n=e^a.
$$
For fixed $a$, the base is positive for all sufficiently large $n$. Prove the first limit from $(\ln x)'$ at $1$, then take logarithms for the others.

## Inverse trigonometric functions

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

## Hyperbolic functions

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

$\arcsin(\sin x)=x$ only on the principal interval. $\ln|x|$ differentiates to $1/x$ on each component of $x\ne0$.

:::

## Function tables — Lectures 24–27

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
Also $\sinh2x=2\sinh x\cosh x$, $\cosh2x=\cosh^2x+\sinh^2x$, $1-\tanh^2x=\operatorname{sech}^2x$ and $\coth^2x-1=\operatorname{csch}^2x$.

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

**Parts twice.** For $a\ne0$, put $I=\int e^{ax}\sin bx\,dx$, $J=\int e^{ax}\cos bx\,dx$.
$$
\begin{aligned}
I&=\frac{e^{ax}\sin bx}{a}-\frac ba J,\\
J&=\frac{e^{ax}\cos bx}{a}+\frac ba I,\\
\left(1+\frac{b^2}{a^2}\right)I
&=\frac{e^{ax}\sin bx}{a}-\frac{be^{ax}\cos bx}{a^2}.
\end{aligned}
$$
Thus, for $a^2+b^2>0$,
$$I=\frac{e^{ax}(a\sin bx-b\cos bx)}{a^2+b^2}+C.$$
The case $a=0$, $b\ne0$ follows by direct integration. The cosine numerator is $a\cos bx+b\sin bx$.

:::

::: {.remark .web-only}

**Lecture route.** **L24:** Natural and general exponentials, powers, logarithmic differentiation; **L25:** General logarithms, e as a limit and indeterminate powers; **L26:** All six inverse trigonometric functions, branches, identities and derivatives; **L27:** All six hyperbolic functions and their inverses, identities and derivatives.

:::
