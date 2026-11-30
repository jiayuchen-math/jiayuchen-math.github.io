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
