## Improper integrals: split first, then take limits

**Lectures 38–43.** Cauchy criterion, comparison, absolute convergence, monotone sequences, Dirichlet and Abel tests, endpoint singularities.

$$
\int_a^\infty f=\lim_{R\to\infty}\int_a^R f,\qquad
\int_a^b f=\lim_{\eta\downarrow0}\int_{a+\eta}^b f
$$
for a singularity at $a$. Split at every singularity. For $(-\infty,\infty)$, both tails must converge separately.

**Cauchy criterion.**
$$
\forall\varepsilon>0\ \exists A:
v>u>A\Rightarrow\left|\int_u^v f\right|<\varepsilon.
$$
Absolute convergence implies convergence by $|\int_u^v f|\le\int_u^v|f|$.

## The two power tests go in opposite directions

$$
\int_1^\infty x^{-p}dx<\infty\iff p>1,\qquad
\int_0^1 x^{-p}dx<\infty\iff p<1.
$$
For nonnegative integrands, domination by a convergent integral proves convergence; dominating a divergent one proves divergence. If $f/g\to c\in(0,\infty)$, they have the same behavior.

**Homework 11, Q1.** For $p>0$, $\ln(1+x^{-p})\sim x^{-p}$; for $p\le0$, the integrand is at least $\ln2$. Thus
$$
\int_1^\infty\ln(1+x^{-p})\,dx<\infty\iff p>1.
$$
Parts gives, at $p=2$,
$$
\int_1^\infty\ln(1+x^{-2})\,dx
=-\ln2+2\int_1^\infty\frac{dx}{1+x^2}
=\frac\pi2-\ln2.
$$

## Oscillation can replace absolute decay

**Dirichlet.** If $F(t)=\int_a^t f$ is bounded and $g$ decreases to $0$, then $\int_a^\infty fg$ converges. For a differentiable $g$, parts bounds the tail by a constant times $g(u)$.

**Abel.** If $\int_a^\infty f$ converges and $g$ is monotone and bounded, then $\int_a^\infty fg$ converges.

$\int_1^\infty \sin x/x\,dx$ converges by Dirichlet. Its absolute integral diverges: on fixed-length subintervals of each period, $|\sin x|$ stays bounded below, leaving a harmonic lower bound.

**Lecture 41.** For $H_n=\sum_{k=1}^n1/k$, the sequence $H_n-\ln n$ decreases and is positive:
$$
\frac1{n+1}<\ln(1+1/n)<\frac1n.
$$
It therefore has a limit. The monotone convergence used here concerns sequences and accumulated integrals.

**Also in Lecture 41.** Stirling's formula:
$$
n!\sim\sqrt{2\pi n}\left(\frac ne\right)^n.
$$
Use it only when the leading constant matters. For growth alone, ratios or logarithms are often enough. Wallis' formula fixes the constant in the lecture's derivation.

## Principal value is a different limit

**Homework 10, Q3.** Write
$$
\frac{ax+1}{x^2+2x+5}
=\frac a2\frac{2x+2}{x^2+2x+5}
+\frac{1-a}{(x+1)^2+4}.
$$
The ordinary integral over $\mathbb R$ converges only for $a=0$, giving $\pi/2$. The symmetric principal value exists for every $a$ and equals $(1-a)\pi/2$.

**Check.** A finite symmetric limit can hide two divergent tails. Never cancel them before checking convergence.
