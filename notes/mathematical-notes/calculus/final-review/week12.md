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
