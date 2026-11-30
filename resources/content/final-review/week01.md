## Limits: the quantifiers do the work

**Lectures 1–4.** Limits, limit laws, one-sided limits, continuity.

$$
\lim_{x\to a}f(x)=L
\iff
\forall\varepsilon>0\ \exists\delta>0:
0<|x-a|<\delta\Rightarrow |f(x)-L|<\varepsilon.
$$

Choose $\delta$ after $\varepsilon$. It cannot depend on $x$. The value $f(a)$ is irrelevant to the limit.

**One estimate, one proof.** For $f(x)=x^2$ at $a=2$, first require $|x-2|<1$. Then
$$
|x^2-4|=|x-2||x+2|<5|x-2|,
\qquad \delta=\min\{1,\varepsilon/5\}.
$$
The preliminary bound controls the factor that still contains $x$.

## Algebra before limits

For sums and products, take the limits of the factors. For a quotient, check that the denominator's limit is nonzero. Otherwise factor or rationalize first.

$$
\lim_{x\to2}\frac{x^3-8}{x^2-4}
=\lim_{x\to2}\frac{x^2+2x+4}{x+2}=3.
$$

For $|g(x)|\le1$,
$$
\bigl||x|^\alpha g(x)\bigr|\le |x|^\alpha\to0
\quad(\alpha>0).
$$
This settles $x^2\sin(1/x)$. The oscillation itself need not have a limit.

**Uniqueness.** If $L\ne M$ were both limits, choose $\varepsilon=|L-M|/3$. Near $a$,
$|L-M|\le|L-f(x)|+|f(x)-M|<2|L-M|/3$, impossible.

## A point has two sides

An interior two-sided limit exists exactly when both one-sided limits exist and agree.
$$
\frac{|x|}{x}=
\begin{cases}1&x>0,\\-1&x<0.\end{cases}
$$
Each side has a limit. The two-sided limit fails.

**Continuity at $a$.** $f(a)$ exists and $\lim_{x\to a}f(x)=f(a)$. At an endpoint use the appropriate one-sided limit.

**Riemann's function, Lecture 4.** Set $T(p/q)=1/q$ for reduced rational $p/q$, $q>0$, and $T(x)=0$ for irrational $x$. It is continuous at every irrational and discontinuous at every rational. On a bounded interval only finitely many reduced rationals have denominator at most $N$. Avoid those finitely many points, then use $T\le1/N$.

## Try without differentiation

**Homework 1, Q1(b).**
$$
\frac{\sqrt{1+2x}-\sqrt{1-x}}{x}
=\frac3{\sqrt{1+2x}+\sqrt{1-x}}\longrightarrow\frac32.
$$
Keep the punctured domain when cancelling $x$.

**Before leaving.** Give an explicit $\delta$ for $\lim_{x\to-1}(3x+2)=-1$. Explain why changing one value preserves a limit but may destroy continuity.
