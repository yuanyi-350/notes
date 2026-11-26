## 锥, 对偶锥, 适当锥

若对于非空集合 $S$ 的任意元素 $x$ 和任意 $\lambda>0$ 都有 $\lambda x \in S$ , 则称集合$S$ 为一个锥. 如果锥 $S$ 同时是凸集, 则其为凸锥.

**定义.**

- 对称矩阵集合 记 $\mathcal{S}^n$ 为 $n \times n$ 对称矩阵的集合, 即 $\mathcal{S}^n=\left\{X \in \R^{n \times n} | X^{\mathrm{T}}=X\right\} .$
- 半正定矩阵集合 记 $\mathcal{S}_+^n$ 为 $n \times n$ 半正定矩阵的集合, 即 $\mathcal{S}_+^n=\left\{X \in \mathcal{S}^n | X \succeq 0\right\} .$
- 正定矩阵集合 记 $\mathcal{S}_{++}^n$ 为 $n \times n$ 正定矩阵的集合, 即 $\mathcal{S}_{++}^n=\left\{X \in \mathcal{S}^n | X \succ 0\right\} .$

**Remark.** 其中 $\mathcal{S}^n, \mathcal{S}_+^n$ 均为凸锥, 但是 $0 \notin \mathcal{S}^n_{++}$ 导致其非锥.



**定义(适当锥, proper cone).** (1) $K$ 是凸锥; (2) $K$ 是闭集; (3) $K$ 是实心的(solid), 即 $\operatorname{int} K \neq \emptyset$ ;
(4)$K$ 是尖的(pointed), 即对任意 $x \ne 0$, 若 $x \in K$ , 则 $-x \notin K$ .

适当锥 $K$ 可以诱导偏序关系 $x \preceq_K y \iff y-x \in K .$ 类似地, 定义 $x \prec_K y \iff y-x \in \operatorname{int} K .$

**Remark.** (3) 保证 $x \prec_K y$ 有意义, (4) 保证 $x \prec_K y$ 和 $y \prec_K x$ 最多一者成立.

**例子.** 定义序关系 $X \preceq_{\mathcal{S}_+^n} Y \iff Y-X$ 半正定. 则
$$
\left\{x | x_1 A_1+\cdots+x_m A_m \preceq B\right\}\left(A_i, i=1, \cdots, m, B \in \mathcal{S}^p\right)
$$

是凸集.



**定义.** 令锥 $K$ 为全空间 $\Omega$ 的子集, 则 $K$ 的对偶锥为 $K^*=\{y \in \Omega |\left< x, y\right> \ge 0, \forall x \in K\} .$

**Remark.** 动机见下面"偏序关系的对偶问题"章节.

**例.** $K=\R_+^n$ 的对偶锥是它本身, 因此是自对偶锥. (即一个象限的全部点)

**例.** $K=\mathcal{S}_+^n$ 的对偶锥是它本身, 因此是自对偶锥.

**证明.** 对称矩阵空间 $\mathcal{S}^n$ 上配 Frobenius 内积 $\left< X, Y \right> = \operatorname{tr}(XY) = \sum_{i,j} X_{ij}Y_{ij}.$

(对对称矩阵, $\operatorname{tr}(XY)=\operatorname{tr}(YX)$, 且它是 $\R^{n(n+1)/2}$ 中的标准内积. )

对偶锥为  $(\mathcal{S}_+^n)^* = \left\{\, Y \in \mathcal{S}^n | \left< Y, X\right> = \operatorname{tr}(YX) \ge 0,\ \ \forall X \succeq 0 \,\right\}.$

只需证 $\mathcal{S}_+^n \subseteq (\mathcal{S}_+^n)^*$ 以及 $(\mathcal{S}_+^n)^* \subseteq \mathcal{S}_+^n .$

**Step1.** 半正定矩阵一定属于对偶锥. 设 $Y \succeq 0$. 任取 $X \succeq 0$, 要证 $\operatorname{tr}(YX) \ge 0$.

对 $X$ 做谱分解: $X = \sum\limits_{i=1}^n \lambda_i\, u_i u_i^\top, \quad \lambda_i \ge 0 .$ 于是
$$
\operatorname{tr}(YX) = \sum_{i=1}^n \lambda_i\, \operatorname{tr}\!\left( Y u_i u_i^\top \right) = \sum_{i=1}^n \lambda_i\, u_i^\top Y u_i .
$$
由 $Y \succeq 0$ 知每个 $u_i^\top Y u_i \ge 0$, 又 $\lambda_i \ge 0$, 故 $\operatorname{tr}(YX) \ge 0 .$ 因此 $Y \in (\mathcal{S}_+^n)^*$, 即 $\mathcal{S}_+^n \subseteq (\mathcal{S}_+^n)^* .$

**Step2.** 对偶锥中的矩阵一定半正定. 设 $Y \in (\mathcal{S}_+^n)^*$, 即对一切 $X \succeq 0$ 都有 $\operatorname{tr}(YX) \ge 0$.

用秩 1 半正定矩阵作为检验矩阵, $X = u u^\top \succeq 0 \quad (\forall\, u \in \R^n).$ 代入对偶锥条件 $\operatorname{tr}\!\left( Y\, u u^\top \right) \ge 0.$

而由迹的循环性质 $\operatorname{tr}(Yuu^\top) = u^\top Y u$, 所以 $u^\top Y u \ge 0 \quad \forall\, u \in \R^n,$ 故 $Y \succeq 0$, 即 $(\mathcal{S}_+^n)^* \subseteq \mathcal{S}_+^n .$



## 常见优化问题

#### 二次锥规划


$$
\begin{array}{ll}
& \min f^T x \\
\text { s.t. } & \left\|A_i x+b_i\right\|_2 \le c_i^T x+d_i, \quad i=1, \cdots, m \\
& F x=g
\end{array}
$$

其中 $A_i \in \R^{n_i \times n}, F \in \R^{p \times n}$



#### SDP

半定规划 (SDP) 的一般形式
$$
\begin{array}{ll}
\min & c^{\mathrm{T}} x, \\
\text { s.t. } & x_1 A_1+x_2 A_2+\cdots+x_n A_n+B \preceq 0, \\
& G x=h,
\end{array} \tag{1}
$$

其中 $c \in \R^n, A_i \in \mathcal{S}^m, i=1,2, \cdots, n, B \in \mathcal{S}^m, G \in \R^{p \times n}, h \in \R^p$ 为已知的向量和矩阵, $x=\left(x_1, x_2, \cdots, x_n\right) \in \R^n$ 是自变量

类似于线性规划问题, 我们考虑半定规划的不等式形式
$$
\begin{array}{cl}
\min & c^{\mathrm{T}} x, \\
\text { s.t. } & x_1 A_1+x_2 A_2+\cdots+x_n A_n+B \preceq 0 .
\end{array}\tag{2}
$$

以及标准形式
$$
\begin{array}{ll}
\min & \left< C, X\right>, \\
\text { s.t. } & \left< A_1, X\right>=b_1, \\
& \cdots \\
& \left< A_n, X\right>=b_n, \\
& X \succeq 0,
\end{array}\tag{3}
$$
形如 (1) 式的优化问题都可以转化成 (2) 式和 (3) 式的形式.

**证明.** (1) -> (2) 假设 \(Gx=h\) 有解. 取一个特解 \(x_0\), 并令 \(N\) 的列向量构成 \(\ker G\) 的一组基, 则
$$
Gx=h \quad\iff\quad x=x_0+Ny.
$$
代入原问题, 得到
$$
\begin{array}{ll} \min\limits_y & c^{\mathrm T}x_0+(N^{\mathrm T}c)^{\mathrm T}y,\\[1mm] \text{s.t.} & B+\sum_i(x_0+Ny)_iA_i\preceq0. \end{array}
$$
 令 $\bar c=N^{\mathrm T}c,\quad \bar B=B+\sum_i(x_0)_iA_i,\quad \bar A_j=\sum_iN_{ij}A_i,$

则问题变为 $\min_y\ \bar c^{\mathrm T}y \quad\text{s.t.}\quad \bar B+\sum_j y_j\bar A_j\preceq0,$ 其中目标函数中省略常数 \(c^{\mathrm T}x_0\), 即得不等式形式.

(1) -> (3)  首先为半定不等式引入松弛矩阵, 于是 $F(x) \preceq 0 \quad \iff \quad S \succeq 0, \quad \sum_i x_i A_i+S=-B .$

 将 $x_i$ 拆成 $x_i=x_i^+-x_i^-, \quad x_i^+ \ge 0, \quad x_i^- \ge 0 .$ 问题变为
$$
\begin{array}{ll}
\min & \sum_i c_i\left(x_i^+-x_i^-\right), \\
\text {s.t. } & \sum_i\left(x_i^+-x_i^-\right) A_i+S=-B, \\
& G\left(x^+-x^-\right)=h, \\
& x^+ \ge 0, \quad x^- \ge 0, \quad S \succeq 0 .
\end{array}
$$

把所有变量合并为一个块对角矩阵 $X= \operatorname{diag}\left(x^+, x^-, S\right) .$ 则 $X \succeq 0 \iff x^+ \ge 0, \quad x^- \ge 0, \quad S \succeq 0 .$

再令 $C= \operatorname{diag}\left(c,-c, 0_m\right),$ 则 $\left< C, X\right>=c^{\mathrm{T}} x^+-c^{\mathrm{T}} x^-=c^{\mathrm{T}} x .$ 于是得到
$$
\begin{array}{ll}
\min & \left< C, X\right> \\
\text { s.t. } & \left< H_k, X\right>=d_k, \quad k=1, \cdots, q, \\
& X \succeq 0,
\end{array}
$$



#### 转化

**例子1.**
$$
\begin{array}{ll}
\min _{x \in \R^n} & \|x\|_1, \\
\text { s.t. } & A x=b .
\end{array}
$$

转化为

$$
\begin{array}{ll}
\min _{z \in \R^n} & \sum_{i=1}^n z_i \\
\text { s.t. } & A x=b, \\
& -z_i \le x_i \le z_i, \quad i=1,2, \cdots, n,
\end{array}
$$


## 对偶问题

一般的约束优化问题:

$$
\begin{array}{ll}
\min & f(x) \\
\text{s.t.} & c_i(x) \le 0, i \in \mathcal{I},|\mathcal{I}|=m \\
& c_i(x)=0, i \in \mathcal{E},|\mathcal{E}|=p
\end{array}
$$

变量 $x \in \R^n$ , 最优值为 $p^*$ , 定义域为 $\mathcal{X}=\left\{x \in \R^n | c_i(x) \le 0, i \in \mathcal{I} \text { 且 } c_i(x)=0, i \in \mathcal{E}\right\}$

拉格朗日函数 $L: \R^n \times \R_+^m \times \R^p \to \R$ 为 $L(x, \lambda, \nu)=f(x)+\sum_{i \in \mathcal{I}} \lambda_i c_i(x)+\sum_{i \in \mathcal{E}} \nu_i c_i(x)$

拉格朗日对偶函数 $g: \R_+^m \times \R^p \to[-\infty,+\infty)$ 使得 $g(\lambda, \nu)=\inf _{x \in \R^n} L(x, \lambda, \nu)$

**定理.** 假设 $p^\star$ 是最优值, 则有 $g(\lambda, \nu) \le p^{\star}$

**证明.** 如果 $x$ 是可行解, 那么 $\lambda_i f_i(x) \le 0, \quad \nu_j h_j(x)=0,$ 所以 $L(x, \lambda, \nu) \le f(x) .$

由此 $g(\lambda. \nu) \le f(x), \quad \forall x$ 即证.



**定理.** $g$ 是凹函数

**证明.** 取任意两组乘子 $y_1=(\lambda^{(1)},\nu^{(1)}),\qquad y_2=(\lambda^{(2)},\nu^{(2)}),$

以及 \(\theta\in[0,1]\). 因为 \(L\) 关于乘子是仿射的 , $L\bigl(x,\theta y_1+(1-\theta)y_2\bigr) = \theta L(x,y_1)+(1-\theta)L(x,y_2).$
\[
\begin{aligned}
 g\bigl(\theta y_1+(1-\theta)y_2\bigr) &= \inf_x \left[ \theta L(x,y_1)+(1-\theta)L(x,y_2) \right] \\
 &\ge \inf_x [\theta g(y_1)+(1-\theta)g(y_2)] \ge \theta g(y_1)+(1-\theta)g(y_2)
 \end{aligned}
\]
即证.



**例子1.** (线性规划问题的对偶) 考虑如下线性规划问题:
$$
\begin{array}{ll}
\min _x & c^{\mathrm{T}} x, \\
\text { s.t. } & A x=b, \\
& x \ge 0 .
\end{array}
$$

构造拉格朗日函数 $L(x, s, \nu)=c^{\mathrm{T}} x - \mu^{\mathrm{T}}(A x-b)-\nu^{\mathrm{T}} x=b^{\mathrm{T}} \mu + \left(-A^{\mathrm{T}} \mu - \nu + c\right)^{\mathrm{T}} x, \qquad \nu \ge 0$

其拉格朗日对偶函数为 $g(s, \nu)=\inf _x L(x, \mu, \nu)= \begin{cases}b^{\mathrm{T}} \mu, & A^{\mathrm{T}} \mu + \nu - c=0, \\ -\infty, & \text { 其他. }\end{cases}$

注意到只需考虑 $A^{\mathrm{T}} \mu + \nu = c$ 情形, 其余情况对应于不可行情形, 因此线性规划问题对偶问题是

$$
\begin{aligned}
\max _\mu & -b^{\mathrm{T}} \mu, \\
\text { s.t. } & A^{\mathrm{T}} \mu + \nu = c, \\
& \nu \ge 0 .
\end{aligned}
$$



**例子2.** ($\ell_1$ 正则化问题的对偶) 对于 $\ell_1$ 正则化问题 $\min _{x \in \R^n} \frac12\|A x-b\|^2+\mu\|x\|_1,$ 其中 $A \in \R^{m \times n}, b \in \R^m$ 给定.

通过引入 $A x-b=r$ , 可以转化为等价形式 $\min _{x \in \R^n, r \in \R^m} \quad \frac12\|r\|^2+\mu\|x\|_1, \quad \text { s.t. } \quad A x-b=r,$

其拉格朗日函数为

$$
\begin{aligned}
L(x, r, \lambda) & =\frac12\|r\|^2+\mu\|x\|_1-\left<\lambda, A x-b-r\right> \\
& =\frac12\|r\|^2+\lambda^{\mathrm{T}} r+\mu\|x\|_1-\left(A^{\mathrm{T}} \lambda\right)^{\mathrm{T}} x+b^{\mathrm{T}} \lambda .
\end{aligned}
$$

对 $r$ 极小化, $\nabla_r L = r + \lambda = 0$ , 即 $r = -\lambda$

对 $x$ 极小化, 剩下的部分是 $\mu\|x\|_1+\left(A^{\mathrm{T}} \lambda\right)^{\mathrm{T}} x$ .

$$
\inf _x\left[\mu\|x\|_1+\left(A^{\mathrm{T}} \lambda\right)^{\mathrm{T}} x\right]
= \inf _x\left[\sum_{i=1}^n\left(\mu\left|x_i\right|+c_i x_i\right)\right]
= \begin{cases}0, & \left\|A^{\mathrm{T}} \lambda\right\|_\infty \le \mu, \\ -\infty, & \left\|A^{\mathrm{T}} \lambda\right\|_\infty>\mu .\end{cases}
$$
因此对偶函数 $g(\lambda)=\inf _{x, r} L(x, r, \lambda)= \begin{cases}b^{\mathrm{T}} \lambda-\frac12\|\lambda\|^2, & \left\|A^{\mathrm{T}} \lambda\right\|_\infty \le \mu, ~ \\ -\infty, & \text { 其他. }\end{cases}$

对偶问题为 $\max \quad b^{\mathrm{T}} \lambda-\frac12\|\lambda\|^2, \quad \text { s.t. } \quad\left\|A^{\mathrm{T}} \lambda\right\|_\infty \le \mu .$



**例子3.** (对偶范数) 在 \(\mathbb R^n\) 上给定一个范数 \(\|\cdot\|\), 它的对偶范数定义为 $\|y\|_*=\sup_{\|x\| = 1}\left< y,x\right>$

对于 $L_p$ 范数 $\|\|_p$, 其对偶范数为 $L_q$ 范数 $\|\|_q$, 这是因为 Holder 不等式 $\lang x, y\rang \le \|x\|_p \|y\|_q$ 并且可取等.

应用场景 : 考虑原问题 $\min_x \|x\| \quad\text{s.t.}\quad Ax=b.$

引入拉格朗日乘子 \(y\) , 写成 $L(x,y) =\|x\|+y^\top(b-Ax) =b^\top y+\|x\|-(A^\top y)^\top x.$
\[
g(y) = \inf_x L(x, y) = \begin{cases} b^\top y,&\|A^\top y\|_*\le1,\\ -\infty,&\text{其他情况}. \end{cases}
\]
 因此, 对偶问题就是 $\max_y b^\top y \quad\text{s.t.}\quad \|A^\top y\|_*\le1.$



## 偏序关系的对偶问题

对于优化问题:

$$
\begin{array}{cl}
\min _{x \in \R^n} & f(x) \\
\text { s.t. } & c_i(x) \preceq_{K_i} 0, i \in \mathcal{I}, \\
& c_i(x)=0, i \in \mathcal{E},
\end{array}
$$

其中 $f: \R^n \to \R, c_i: \R^n \to \R, i \in \mathcal{E}$ 为实值函数, $c_i: \R^n \to \R^{k_i}, k_i \in$ $\mathbb{N}_+, i \in \mathcal{I}$ 为向量值函数, $K_i$ 为适当锥且 $\preceq_{K_i}$ 表示由锥 $K_i$ 定义的偏序关系.

对广义不等式约束分别引入乘子$\lambda_i \in K_i^*, i \in \mathcal{I}$ , 对等式约束引入乘子 $\nu_i \in \R, i \in \mathcal{E}$ , 构造如下拉格朗日函数

$$
L(x, \lambda, \nu)=f(x)+\sum_{i \in \mathcal{I}}\left< c_i(x), \lambda_i\right>+\sum_{i \in \mathcal{E}} \nu_i c_i(x), \quad \lambda_i \in K_i^*, \nu_i \in \R .
$$

容易验证 $L(x, \lambda, \nu) \le f(x), \forall x \in \mathcal{X}, \lambda_i \in K_i^*, \nu_i \in \R$ . 定义拉格朗日对偶函数 $g(\lambda, \nu)=\inf _{x \in \R^n} L(x, \lambda, \nu) .$

对偶问题为 $\max _{\lambda_i \in K_i^*, \nu_i \in \R} g(\lambda, \nu) .$



**例子.** (半定规划问题的对偶问题) 考虑标准形式的半定规划问题
$$
\begin{aligned}
\min _{X \in \mathcal{S}^n} & \left< C, X\right>, \\
\text { s.t. } & \left< A_i, X\right>=b_i, i=1,2, \cdots, m, \\
& X \succeq 0,
\end{aligned}
$$

其中 $A_i \in \mathcal{S}^n, i=1,2, \cdots, m, C \in \mathcal{S}^n, b \in \R^m$ . 拉格朗日函数可以写为

$$
L(X, y, S)=\left< C, X\right>-\sum_{i=1}^m y_i\left(\left< A_i, X\right>-b_i\right)-\left< S, X\right>, \quad S \succeq 0
$$

则对偶函数为 $g(y, S)=\inf _X L(X, y, S)= \begin{cases}b^{\mathrm{T}} y, & \sum_{i=1}^m y_i A_i-C+S=0, \\ -\infty, & \text { 其他. }\end{cases}$

因此, 对偶问题为

$$
\begin{aligned}
\min _{y \in \R^m} & -b^{\mathrm{T}} y, \\
\text { s.t. } & \sum_{i=1}^m y_i A_i-C+S=0, \\
& S \succeq 0 .
\end{aligned}
$$

对偶问题也可以写成不等式形式

$$
\begin{aligned}
\min _{y \in \R^m} & -b^{\mathrm{T}} y, \\
\text { s.t. } & \sum_{i=1}^m y_i A_i \preceq C .
\end{aligned}
$$



## Slater 条件

考虑凸优化问题
\[
\begin{aligned} p^\star=\inf_{x \in \R^n}\quad &f_0(x)\\ \text{s.t.}\quad &f_i(x)\le0,\quad i=1,\dots,m,\\ &Ax=b, \end{aligned}
\]
其中各 \(f_i:\mathbb R^n\to\mathbb R\) 为凸函数, 假设 \(p^\star\in\mathbb R\). 去掉冗余等式后, 可设 \(A\) 满行秩.

Slater 条件为存在 \(\bar x\) 满足 $f_i(\bar x)<0\quad(\forall i),\quad A\bar x=b.$

**定理.** 满足 Slater 条件, 则存在 \(\lambda^\star\ge0,\nu^\star\), 使
\[
\inf_{x \in \R^n} \bigl[f_0(x)+(\lambda^\star)^Tf(x) +(\nu^\star)^T(Ax-b)\bigr]=p^\star.
\]
**证明.** **Step1.** 定义集合 $\mathcal C= \left\{(u,v,t): \exists x \in \R^n,\quad f_i(x)<u_i,\quad Ax-b=v,\quad f_0(x)<t \right\}.$

由 \(f_i\) 的凸性、等式约束的仿射性, \(\mathcal C\) 是凸集. 并且 $(0,0,p^\star)\notin\mathcal C$

对 $\mathcal{C}$ 和 $(0, 0, p^\star)$ 用分离超平面定理, 存在非零法向量 \((\lambda, \nu, \alpha) \neq 0\) 使得
\[
(\lambda, \nu, \alpha)^Tz\ge (\lambda, \nu, \alpha)^T (0, 0, p^\star) = \alpha p^\star, \qquad \forall z = (u,v,t)\in\mathcal C. \tag{1}
\]
由于 \(\mathcal C\) 中的每个 \(u_i\) 和 \(t\) 都可以任意增大, 必有 $\lambda\ge0,\quad\alpha\ge0.$ 对任意 \(x\), 令 \(u\to f(x)\)、\(t\to f_0(x)\), 得到

\[
\lambda^Tf(x)+\nu^T(Ax-b)+\alpha f_0(x) \ge\alpha p^\star,\qquad\forall x \in \R^n.
\]
 **Step2.** Slater 条件排除 \(\alpha=0\)

假设 \(\alpha=0\). 将严格可行点 \(\bar x\) 代入, 有 $\lambda^Tf(\bar x)\ge0.$

但 \(\lambda\ge0\) , 且每个 \(f_i(\bar x)<0\), 因此 $\lambda=0.$ 于是 $\nu^T(Ax-b)\ge0,\quad\forall x \in \R^n.$

故 $A^T\nu=0.$ 由 \(A\) 满行秩, 所以 \(\nu=0\). 这与分离系数不全为零矛盾! 即证 $\alpha > 0$

**Step3.** 记 $\lambda^\star=\lambda/\alpha,\quad \nu^\star=\nu/\alpha,$ 则 $f_0(x)+(\lambda^\star)^Tf(x) +(\nu^\star)^T(Ax-b)\ge p^\star,\quad\forall x.$

对 \(x\) 取下确界, 得到 $g(\lambda^\star,\nu^\star)\ge p^\star.$ 另一方面, 弱对偶性给出 $g(\lambda^\star,\nu^\star)\le d^\star\le p^\star.$ 所以 $g(\lambda^\star,\nu^\star)=d^\star=p^\star$



## 求对偶的动机

注意到, 假设原问题有 $n$ 个变量, $m$ 个约束, 则对偶一般有 $m$ 个变量, $n$ 个约束. (有可能让约束减少)

**例子.** 考虑问题 $\min_x \frac12\|x\|_2^2$ 满足 $Ax=b.$ 其中 \(A\in\mathbb R^{m\times n}\) 并且 \(m\) 行线性无关, 且 \(m\ll n\) . 即有 \(n\) 个变量、\(m\) 个标量等式约束.

引入拉格朗日乘子 \(\lambda\in\mathbb R^m\), 构造 $L(x,\lambda)=\frac12\|x\|_2^2+\lambda^\top(Ax-b).$

定义对偶函数 $q(\lambda)=\inf_x L(x,\lambda) = -\frac12\lambda^\top AA^\top\lambda-b^\top\lambda .$ 对偶问题为 $\max_{\lambda\in\mathbb R^m}q(\lambda).$

- 原问题求解, KKT 条件是 $x+A^{\top} \lambda=0, \quad A x=b,$ 即线性系统
  $$
  \left[\begin{array}{cc}
  I & A^{\top} \\
  A & 0
  \end{array}\right]\left[\begin{array}{l}
  x \\
  \lambda
  \end{array}\right]=\left[\begin{array}{l}
  0 \\
  b
  \end{array}\right],
  $$

  稠密求解时间 $O\left((n+m)^3\right)$ , 内存 $O\left((n+m)^2\right)$ .

- 对偶问题求解, 对 \(\lambda\) 求导, $AA^\top\lambda^*=-b.$ 解出 \(\lambda^*\) 后, 恢复 $x^*=-A^\top\lambda^*.$

  (1) 构造 \(G=AA^\top\) , $O(nm^2)$

  (2) 求出 \(\lambda\) , \(O(m^3)\)

  (3) 恢复 \(x=-A^\top\lambda\), \(O(nm)\)

  总成本是 $O(nm^2+m^3)$



**变量分裂.** 原问题是 $\min _x f(x)+g(x) .$ 引入一个副本 $z$ , 改写成
$$
\begin{array}{ll}
\min _{x, z} & f(x)+g(z) \\
\text { s.t. } & x=z .
\end{array}
$$

Lagrange 函数为 $L(x, z, \lambda)=f(x)+g(z)+\lambda^{\top}(x-z) .$ 固定乘子 $\lambda$ 后,

$$
\inf _{x, z} L= \inf _x\left[f(x)+\lambda^{\top} x\right] +\inf _z\left[g(z)-\lambda^{\top} z\right] .
$$

即将两个问题解耦.
