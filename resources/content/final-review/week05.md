## Riemann integration

For a bounded $f:[a,b]\to\mathbb R$ and $P:a=x_0<\cdots<x_n=b$,
$$
L(f,P)=\sum m_i\Delta x_i,\quad
U(f,P)=\sum M_i\Delta x_i,\quad
S(f,P,\xi)=\sum f(\xi_i)\Delta x_i.
$$
$m_i=\inf_{[x_{i-1},x_i]}f$, $M_i=\sup f$. Integrability means the tagged sums have one limit as $\|P\|\to0$, for every choice of tags.

::: {.theorem}

**Darboux criterion.**
$$
f\text{ integrable}\iff
\forall\varepsilon>0\ \exists P:\quad U(f,P)-L(f,P)<\varepsilon.
$$
Refining a partition raises $L$ and lowers $U$.

:::

![Week 5](figures/week05.png)

## Integrability examples

- Continuous on $[a,b]$: uniform continuity makes every subinterval oscillation small, so $U-L\le\varepsilon(b-a)$ for small mesh.
- Monotone and bounded: an equal partition gives $U-L\le(b-a)|f(b)-f(a)|/n$.
- Bounded, finitely many discontinuities: cover the bad points by short intervals and control the rest by continuity.
- Dirichlet's function: $U-L=b-a$ for every partition.
- Riemann's function: isolate finitely many small denominators, then use a small height bound on the rest. Its integral is $0$.

Boundedness is required. Near an infinite endpoint or an unbounded singularity, use an improper integral.

## Riemann sums & estimates

::: {.example}

**Lecture 15 — without FTC.** For $f(x)=x^2$ on $[0,1]$, use $x_k=k/n$:
$$
\begin{aligned}
U_n&=\frac1{n^3}\sum_{k=1}^n k^2
=\frac{(n+1)(2n+1)}{6n^2},\\
L_n&=\frac1{n^3}\sum_{k=0}^{n-1} k^2
=\frac{(n-1)(2n-1)}{6n^2},\\
U_n-L_n&=\frac1n\longrightarrow0.
\end{aligned}
$$
Darboux gives integrability. Since $L_n\le\int_0^1x^2dx\le U_n$ and both bounds tend to $1/3$,
$$\int_0^1x^2dx=\frac13.$$
Every tagged sum on these partitions is squeezed by the same bounds.

:::

$$
\int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg,\qquad
\left|\int_a^bf\right|\le\int_a^b|f|\le(b-a)\sup|f|.
$$
If $f$ is continuous and $g\ge0$ is integrable with $\int g>0$, then
$\int fg=f(c)\int g$ for some $c\in[a,b]$.

## Fundamental theorem of calculus

For integrable $f$, let $F(x)=\int_a^x f(t)\,dt$. It is continuous. Wherever $f$ is continuous,
$$
F'(x)=f(x),\qquad
\frac{F(x+h)-F(x)}h
=\frac1h\int_x^{x+h}f(t)\,dt.
$$
If $G'=f$ and $f$ is integrable, then $\int_a^bf=G(b)-G(a)$.

::: {.proof}

**First direction.** At a continuity point $x$,
$$
\begin{aligned}
\left|\frac{F(x+h)-F(x)}h-f(x)\right|
&=\left|\frac1h\int_x^{x+h}[f(t)-f(x)]dt\right|\\
&\le\sup_{|t-x|\le|h|}|f(t)-f(x)|\longrightarrow0.
\end{aligned}
$$
**Second direction.** MVT on each subinterval gives
$$G(b)-G(a)=\sum_i G'(\xi_i)\Delta x_i
=S(f,P,\xi)\longrightarrow\int_a^b f.$$

:::

::: {.example}

**Variable endpoints.**
$$
\frac d{dx}\int_{x^2}^{\sin x}\sqrt{1+t^2}\,dt
=\sqrt{1+\sin^2x}\cos x-2x\sqrt{1+x^4}.
$$

:::

::: {.example}

**Homework 5 restriction.** That sheet forbids FTC. Use sums or Darboux estimates there, even though FTC is available later.

:::

::: {.remark}

For a sign function jumping at $0$, the accumulated integral is continuous but not differentiable at $0$.

:::

## Darboux & uniform continuity — Lectures 15–16

::: {.definition}

**Mesh and all tags.** $\|P\|=\max_i\Delta x_i$. Riemann integrability means
$$
\forall\varepsilon>0\ \exists\delta>0:
\|P\|<\delta\Rightarrow |S(f,P,\xi)-J|<\varepsilon
\quad\text{for all tags }\xi.
$$
The lower integral is $\underline J=\sup_P L(f,P)$; the upper integral is $\overline J=\inf_P U(f,P)$. For bounded $f$, integrability is equivalent to $\underline J=\overline J$, or $U-L\to0$ as the mesh tends to $0$.

:::

::: {.definition}

**Uniform continuity.** For every $\varepsilon>0$ there is $\delta>0$ such that, for *all* $x,y$ in the domain,
$$
|x-y|<\delta\Rightarrow |f(x)-f(y)|<\varepsilon.
$$
Continuity permits $\delta$ to depend on the base point; uniform continuity does not. A continuous function on $[a,b]$ is uniformly continuous. The function $1/x$ on $(0,1)$ is continuous but not uniformly continuous.

:::

::: {.proof}

**Compactness step.** If uniform continuity on $[a,b]$ failed, choose $x_n,y_n$ with $|x_n-y_n|<1/n$ but $|f(x_n)-f(y_n)|\ge\varepsilon_0$. A subsequence of $x_n$ converges in $[a,b]$; the corresponding $y_n$ has the same limit. Continuity contradicts the last inequality.

**One good partition is enough.** Given $P_0$ with small $U-L$, refine an arbitrary fine partition by $P_0$. Only the finitely many cells containing old partition points can change significantly. Their total length tends to $0$, and boundedness controls their contribution. This proves the mesh version of Darboux's criterion.

:::

::: {.example}

**A discontinuity need not ruin the integral.** Define $f(0)=0$, $f(x)=\sin(1/x)$ for $x>0$. On $[\eta,1]$ use uniform continuity; on $[0,\eta]$ use $|f|\le1$. The latter contributes at most $2\eta$ to $U-L$. Hence $f$ is integrable on $[0,1]$.

The same split handles bounded functions whose discontinuities form a sequence with only finitely many accumulation points. Do not assume arbitrary bounded functions are integrable.

:::

## Integral identities — Lectures 17–18

::: {.theorem}

**Additivity and positivity.** $\int_a^bf=\int_a^cf+\int_c^bf$; reversing bounds changes the sign. If continuous $f\ge0$ is not identically zero, then $\int_a^bf>0$: positivity at one point persists on a short interval.

**Cauchy–Schwarz.** For continuous $f,g$,
$$
\left(\int_a^b fg\right)^2\le
\left(\int_a^bf^2\right)\left(\int_a^bg^2\right).
$$
Expand $\int(f-tg)^2\ge0$ and require its quadratic discriminant to be nonpositive. The integral average is $f_{\rm av}=(b-a)^{-1}\int_a^bf$; for continuous $f$, it is attained as a value of $f$.

:::

::: {.remark}

**FTC is local.** If $f$ is integrable and $|f|\le M$, its accumulated integral satisfies $|F(y)-F(x)|\le M|y-x|$. Thus $F$ is continuous even at a jump of $f$. For Riemann's function $T$, $F\equiv0$, so $F'=0$ everywhere although $T$ is not identically zero. The continuity hypothesis in $F'=f$ matters.

:::

::: {.remark .web-only}

**Lecture route.** **L15:** Partitions, tags, Riemann sums and integral definition; **L16:** Boundedness, Darboux criteria, uniform continuity and integrable examples; **L17:** Integral rules, positivity, Cauchy–Schwarz and integral mean value; **L18:** Accumulated integrals, FTC, counterexamples and variable limits.

:::
