## A series is the limit of its partial sums

**Lectures 44–46.** Positive series, ratio and root tests, alternating series, rearrangements, products, Dirichlet and Abel tests.

The file named Lecture46 has “Lecture 45” on its cover. The numbering here follows the filename and the continuing section on general series.

$$
\sum_{n=1}^\infty a_n=S
\iff s_N=\sum_{n=1}^Na_n\to S.
$$
Convergence implies $a_n\to0$. The harmonic series shows that this is not sufficient.

For $a_n\ge0$, convergence is equivalent to bounded partial sums.
$$
\sum n^{-p}\text{ converges}\iff p>1,\qquad
\sum_{n\ge2}\frac1{n(\ln n)^p}\text{ converges}\iff p>1.
$$
The second statement follows by the integral test and $u=\ln x$.

## Match the test to the term

- **Comparison:** $0\le a_n\le Cb_n$ eventually and $\sum b_n<\infty$.
- **Limit comparison:** $a_n/b_n\to c\in(0,\infty)$.
- **Ratio:** $\lim|a_{n+1}/a_n|=L<1$ gives absolute convergence; $L>1$ gives divergence.
- **Root:** $\limsup |a_n|^{1/n}<1$ gives absolute convergence; a value $>1$ gives divergence.

At $L=1$, ratio and root tests give no conclusion. Both $\sum1/n$ and $\sum1/n^2$ produce that value.

**Homework 10, Q5.**
$$
\sum\frac{|b_k|}{k(k+1)}\le\sum\frac1{k(k+1)}=1
\quad(|b_k|\le1).
$$
But $1/(k+\sqrt k)\ge1/(2k)$, so its series diverges.

## Signs matter

If $b_n\downarrow0$, then $\sum(-1)^{n-1}b_n$ converges and
$$
|S-s_N|\le b_{N+1}.
$$
The even partial sums increase, the odd partial sums decrease, and their gap tends to zero. This proves both convergence and the error bound.

Absolute convergence implies convergence. A conditionally convergent series can change its sum under rearrangement. Grouping consecutive terms of a convergent series preserves its sum; arbitrarily regrouping a divergent series proves nothing.

**Dirichlet.** Bounded partial sums of $a_n$, together with $b_n\downarrow0$, imply convergence of $\sum a_nb_n$. Use summation by parts.

**Abel.** Convergent $\sum a_n$ and bounded monotone $b_n$ imply convergence of $\sum a_nb_n$.

For the Cauchy product, $c_n=\sum_{k=0}^na_kb_{n-k}$. If both original series converge absolutely, $\sum c_n=(\sum a_n)(\sum b_n)$ and the product converges absolutely.
More generally, one absolutely convergent factor and one convergent factor suffice for convergence to the product of the sums.

## A tail estimate gives more than convergence

**Homework 11, Q5.** For $f(x)=1/[x(\ln x)^p]$, $p>1$,
$$
\int_{n+1}^\infty f\le\sum_{k=n+1}^\infty f(k)\le\int_n^\infty f.
$$
Hence $(\ln n)^{p-1}(S-s_n)\to1/(p-1)$.
