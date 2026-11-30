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
