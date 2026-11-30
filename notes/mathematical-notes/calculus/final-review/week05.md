## Riemann integrals: all tags, fine partitions

**Lectures 15–18.** Riemann sums, Darboux criterion, uniform continuity, integral laws, FTC.

For a bounded $f:[a,b]\to\mathbb R$ and $P:a=x_0<\cdots<x_n=b$,
$$
L(f,P)=\sum m_i\Delta x_i,\quad
U(f,P)=\sum M_i\Delta x_i,\quad
S(f,P,\xi)=\sum f(\xi_i)\Delta x_i.
$$
$m_i=\inf_{[x_{i-1},x_i]}f$, $M_i=\sup f$. Integrability means the tagged sums have one limit as $\|P\|\to0$, for every choice of tags.

**Darboux criterion.**
$$
f\text{ integrable}\iff
\forall\varepsilon>0\ \exists P:\quad U(f,P)-L(f,P)<\varepsilon.
$$
Refining a partition raises $L$ and lowers $U$.

## The same criterion settles the examples

- Continuous on $[a,b]$: uniform continuity makes every subinterval oscillation small, so $U-L\le\varepsilon(b-a)$ for small mesh.
- Monotone and bounded: an equal partition gives $U-L\le(b-a)|f(b)-f(a)|/n$.
- Bounded, finitely many discontinuities: cover the bad points by short intervals and control the rest by continuity.
- Dirichlet's function: $U-L=b-a$ for every partition.
- Riemann's function: isolate finitely many small denominators, then use a small height bound on the rest. Its integral is $0$.

Boundedness is required. Near an infinite endpoint or an unbounded singularity, use an improper integral.

## Integrals preserve estimates

$$
\int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg,\qquad
\left|\int_a^bf\right|\le\int_a^b|f|\le(b-a)\sup|f|.
$$
If $f$ is continuous and $g\ge0$ is integrable with $\int g>0$, then
$\int fg=f(c)\int g$ for some $c\in[a,b]$.

## FTC has two directions

For integrable $f$, let $F(x)=\int_a^x f(t)\,dt$. It is continuous. Wherever $f$ is continuous,
$$
F'(x)=f(x),\qquad
\frac{F(x+h)-F(x)}h
=\frac1h\int_x^{x+h}f(t)\,dt.
$$
If $G'=f$ and $f$ is integrable, then $\int_a^bf=G(b)-G(a)$.

**Variable endpoints.**
$$
\frac d{dx}\int_{x^2}^{\sin x}\sqrt{1+t^2}\,dt
=\sqrt{1+\sin^2x}\cos x-2x\sqrt{1+x^4}.
$$

**Homework 5 restriction.** That sheet forbids FTC. Use sums or Darboux estimates there, even though FTC is available later.

**Check.** For a sign function jumping at $0$, the accumulated integral is continuous but not differentiable at $0$.
