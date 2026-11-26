**定义6.1** 考虑一般约束最优化问题
$$
\begin{array}{ll}
&  \min f(x), \\
\text { s.t. } & c_i(x)=0, \quad i \in \mathcal{E}, \\
& c_i(x) \ge 0, \quad i \in \mathcal{I},
\end{array}
$$

其中 $x \in \R^n, f(x) \in \R$ 为目标函数.



## 可行方向, 线性化可行方向

**这一部分是关于可行域的描述, 与目标函数无关**

**定义6.4** 设 $x$ 为可行点, 存在可行点序列 $\left\{x_k\right\}$ , 有 $x_k \to x, x_k \neq x$ . 记 $x_k=x+\alpha_k d_k$

其中 $\left\|d_k\right\|=1, \alpha_k>0$. 因为 $x_k \to x$ , 所以 $\alpha_k \to 0$ . 若 $d_k \to d$ , 则称 $\left\{d_k\right\}$ 为可行方向点列, $d$ 为 $x$ 处的 **可行方向** . 记 $T_X(x)$ 为 $x$ 处切锥.

**定义6.5** 设 $x$ 为可行点, 该点处的积极集 (active set) $\mathcal{A}(x)$ 定义为两部分下标的集合, 一部分是等式约束对应的下标, 另外一部分是不等式约束中等号成立的约束对应的下标, 即
$$
\mathcal{A}(x) = \mathcal{E} \cup\left\{i \in \mathcal{I}: c_i(x)=0\right\} .
$$


进一步地, 点 $x$ 处的 **线性化可行方向** 定义为

$$
F(x)=\left\{d \left\lvert\, \begin{array}{l}
d^T \nabla c_i(x)=0, \quad \forall i \in \mathcal{E}, \\
d^T \nabla c_i(x) \ge 0, \quad \forall i \in \mathcal{A}(x) \cap \mathcal{I}
\end{array}\right.\right\}
$$



**引理 6.6** $x \in X$ 处的可行方向集合 $T_X(x)$ 与线性化可行方向集合 $F(x)$ 满足 $T_X(x) \subseteq F(x)$

**证明.** 设 $d \in T_X(x)$ , 则有可行点列 $\left\{x_k\right\}$ 满足 $x_k=x+\alpha_k d_k \to x$ 使得 $\alpha_k \to 0, d_k \to d$ .下证 $d \in F(x)$ .

由 Taylor 公式有 $c_i(x_k)=c_i(x)+\alpha_k a_i^T d_k+o\left(\alpha_k\right)$ . 因为

$$
\begin{cases}
c_i\left(x_k\right)=0=c_i(x), \quad i \in \mathcal{E} \\
c_i\left(x_k\right) \ge 0=c_i(x), \quad i \in \mathcal{A}(x) \cap \mathcal{I}
\end{cases}
$$


则有

$$
\begin{cases}
a_i^T d_k+o(1)=0, \quad i \in \mathcal{E} \\
a_i^T d_k+o(1) \ge 0, \quad i \in \mathcal{A}(x) \cap \mathcal{I}
\end{cases}
$$

令 $k \to \infty$ , 则 $d_k \to d, o(1) \to 0$ , 得 $\begin{cases}
a_i^T d=0, \quad i \in \mathcal{E} \\
a_i^T d \ge 0, \quad i \in \mathcal{A}(x) \cap \mathcal{I}
\end{cases}$ , 即 $d \in F(x)$ .

**Remark.** 反例 : 切锥未必包含线性化可行锥
$$
\begin{array}{ll}
\min _{x \in \R} & f(x)=x \\
\text { s.t. } & c(x)=-x+3 \le 0
\end{array}
$$

则 $T_{\mathcal{X}}(3)=\{d | d \ge 0\} = \mathcal{F}(3)$ .

将约束变形为 $c(x)=(-x+3)^3 \le 0$ , 因为可行域不变, 故 $x^*=3$ 处切锥 $T_{\mathcal{X}}\left(x^*\right)=\{d: d \ge 0\}$ 不变

由 $c'\left(x^*\right)=-3\left(x^*-3\right)^2=0$ 知线性化可行锥 $\mathcal{F}\left(x^*\right)=\{d | d \in \R\}$ , 此时 $\mathcal{F}\left(x^*\right) \supsetneq T_{\mathcal{X}}\left(x^*\right)$



## KKT 条件

**定理 6.8 (一阶必要条件)** 若 $x^*$ 为局部最优解, 则 $T_X\left(x^*\right) \cap \left\{d | \nabla f\left(x^*\right)^T d<0\right\} = \varnothing$.

**证明.** 采用反证法.假设 $d \in T_X\left(x^*\right) \cap \left\{d | \nabla f\left(x^*\right)^{\mathrm{T}} d<0\right\}$ . 根据切向量的定义, 存在 $\left\{t_k\right\}_{k=1}^\infty$ 和 $\left\{d_k\right\}_{k=1}^\infty$ 使得 $x^*+t_k d_k \in \mathcal{X}$ , 其中 $t_k \to 0$ 且 $d_k \to d$ . 由于 $\nabla f\left(x^*\right)^{\mathrm{T}} d<0$ , 对于充分大的 $k$ , 我们有
$$
\begin{aligned}
f\left(x^*+t_k d_k\right) & =f\left(x^*\right)+t_k \nabla f\left(x^*\right)^{\mathrm{T}} d_k+o\left(t_k\right) \\
& =f\left(x^*\right)+t_k \nabla f\left(x^*\right)^{\mathrm{T}} d+t_k \nabla f\left(x^*\right)^{\mathrm{T}}\left(d_k-d\right)+o\left(t_k\right) \\
& =f\left(x^*\right)+t_k \nabla f\left(x^*\right)^{\mathrm{T}} d+o\left(t_k\right)
<f\left(x^*\right)
\end{aligned}
$$

这与 $x^*$ 的局部极小性矛盾.

**Remark.** 切锥比较难计算, 而线性化可行方向容易计算. 因此希望增加条件保证 $T_X = F .$



**定义. (线性无关约束品性 LICQ)** 给定可行点 $x$ 及相应的积极集 $\mathcal{A}(x)$. 如果积极集对应的约束函数的梯度, 即 $\nabla c_i(x), i \in \mathcal{A}(x)$ , 是线性无关的, 则称线性无关约束品性(LICQ) 在点 $x$ 处成立.

**引理 5.2.** 给定任意可行点 $x \in \mathcal{X}$ , 如果在该点处 LICQ 成立, 则 $T_X(x)=F(x)$.

**证明.**  对每个非积极不等式约束, 有 \(c_i(x)>0\). 由连续性, 它在 \(x\) 的某邻域内仍严格为正.

因此无妨设积极集 $\mathcal{A}(x)=\mathcal{E} \cup \mathcal{I}$ .记矩阵 $A(x)=\left[\nabla c_i(x)\right]_{i \in \mathcal{I} \cup \mathcal{E}}^{\mathrm{T}} \in \R^{m \times n}.$ 只需证 $F(x)\subseteq T_{\mathcal X}(x)$

取 $d \in F(x)$, 即 $A_{\mathcal{I}} d \ge 0, A_{\mathcal{E}} d = 0$. 往证 $d \in T_\mathcal{X} (x)$.

LICQ 意味 \(A\) 满行秩, 因此存在右逆 $B=A^T(AA^T)^{-1},\qquad AB=I_m.$

待定 $z(t)$, 希望 $c_{\mathcal A}(x+td+Bz(t))=tAd.$ 为此定义 $G(t,z)=c_{\mathcal A}(x+td+Bz)-tAd.$

由于 $G(0,0)=0,\quad D_zG(0,0)=AB=I$ 可逆,  隐函数定理保证存在 $\varepsilon$ 使得满足 \(z(0)=0\) 及 \(G(t,z(t))=0,\quad t \in (-\varepsilon, \varepsilon)\).

对该等式在 \(t=0\) 处求导, 得到 $Ad+ABz'(0)-Ad=0 \implies z'(0)=0.$

令 $y(t)=x+td+Bz(t).$ 由 \(d\in F(x)\) 以及 \(c_{\mathcal A}(y(t))=tAd, \quad t \in (0, \varepsilon)\).

所有等式约束均为零, 所有积极不等式约束均非负, 因此 \(y(t)\in\mathcal X\). 从而 $\frac{y(t)-x}t =d+B\frac{z(t)}t\longrightarrow d.$  即 \(d\in T_{\mathcal X}(x)\).



**定义 5.11 (线性约束品性)**如果所有的约束函数 $c_i(x), i \in \mathcal{I} \cup \mathcal{E}$ 都是线性的, 则称线性约束品性成立.

**定理.** 给定任意可行点 $x \in \mathcal{X}$ , 如果在该点处线性约束品性成立, 则 $T_X(x)=F(x)$.

**证明.** 设可行集由有限个仿射约束定义 $\mathcal{X}=\left\{y \in \R^n: a_i^{\top} y \le b_i, i=1, \cdots, m ; \quad C y=e\right\},$

固定可行点 $x \in \mathcal{X}$ , 定义活跃约束集 $\mathcal{A}(x)=\left\{i: a_i^{\top} x=b_i\right\} .$ 此时线性化可行方向锥是

$$
\mathcal{F}(x)=\left\{d: a_i^{\top} d \le 0, \forall i \in \mathcal{A}(x) ; \quad C d=0\right\} .
$$

只需证明 $T_{\mathcal{X}}(x) \subseteq \mathcal{F}(x)$ .

任取 $d \in T_{\mathcal{X}}(x)$ . 由定义, 存在 $t_k \downarrow 0 、 d_k \to d$ 使得 $x+t_k d_k \in \mathcal{X} .$

对于任意活跃不等式 $i \in \mathcal{A}(x)$ , 有 $a_i^{\top}\left(x+t_k d_k\right) \le b_i=a_i^{\top} x .$ 即 $a_i^{\top} d_k \le 0$ , 令 $k \to \infty$ , 得到 $a_i^{\top} d \le 0 .$

对于等式约束 $C\left(x+t_k d_k\right)=e=C x \implies C d_k=0 .$ 取极限得到 $C d=0$ . 所以 $d \in \mathcal{F}(x)$ , 即 $T_{\mathcal{X}}(x) \subseteq \mathcal{F}(x) .$

**Remark.** 对只含线性约束的优化问题, 例如线性规划、二次规划, 有 $T_{\mathcal{X}}(x)=\mathcal{F}(x), \forall x$ .

---

**引理6.10(Farkas 引理)** 给定 $B\in\mathbb R^{m\times n},\quad H\in\mathbb R^{p\times n},\quad c\in\mathbb R^n,$ 下面两者恰好有一个有解:

1. 存在 \(d\in\mathbb R^n\), 满足 $Bd\le0,\qquad Hd=0,\qquad c^{\mathrm T}d<0.$
2. 存在 \(\mu\ge0\)、\(\lambda\in\mathbb R^p\), 满足 $c+B^{\mathrm T}\mu+H^{\mathrm T}\lambda=0.$

**证明.** 先证明两者不能同时成立.

如果第二组乘子存在, 则对任何满足 \(Bd\le0,\ Hd=0\) 的方向, $c^{\mathrm T}d =-\mu^{\mathrm T}Bd-\lambda^{\mathrm T}Hd \ge0.$ 所以不可能有 \(c^{\mathrm T}d<0\).

再证明二者至少一者成立. 假设(2)不成立

定义集合 $K=\left\{ B^{\mathrm T}\mu+H^{\mathrm T}\lambda: \mu\ge0,\ \lambda\in\mathbb R^p \right\}$ 为闭凸锥.

乘子方程 $c+B^{\mathrm T}\mu+H^{\mathrm T}\lambda=0 \iff -c \in K$

(2)不成立意味 $-c\notin K.$ 于是取点 $q=\arg\min_{v\in K}\|-c-v\|_2^2.$ 令 $d=-c-q \ne0$. 下证 \(d\) 符合 (1) 的要求.

由于 \(q\) 是最近点, 对任意 \(v\in K\), 都有 $d^{\mathrm T}(v-q)\le0. \quad(*)$

又因为 \(K\) 是锥, \(0\) 和 \(2q\) 都在 \(K\). 在 \((*)\) 中分别取 \(v=0\) 和 \(v=2q\), 得到 $d^{\mathrm T}q=0.$

因此 \((*)\) 简化为 $d^{\mathrm T}v\le0,\quad\forall v\in K.$ 代入 \(K\) 的表达式 $\mu^{\mathrm T}Bd+\lambda^{\mathrm T}Hd\le0, \quad\forall\mu\ge0,\ \forall\lambda.$

因此 $Bd\le0,\quad Hd=0.$ 最后, 由 \(-c=q+d\) 知 $c^{\mathrm T}d =-(q+d)^{\mathrm T}d =-\|d\|_2^2 <0.$ 因此满足 (1)



**定理 6.13 (一阶必要条件, KKT)** 若 $x^*$ 为局部解, 且 $T_X(x^*)=F(x^*)$ , 则存在 Lagrange 乘子 $\lambda^* \in \R^m$ , 使得 $x^*, \lambda^*$ 满足 KKT 条件
$$
\begin{cases}
\nabla_x L\left(x^*, \lambda^*\right)=0 &\implies
\nabla f(x^\star) = \sum\limits_{i=1}^m \lambda_i^* \nabla c_i(x^\star), \\
c_i\left(x^*\right)=0, & i \in \mathcal{E}\\
c_i\left(x^*\right) \ge 0, & i \in \mathcal{I} \\
\lambda_i^* \ge 0, & i \in \mathcal{I} \\
\lambda_i^* c_i\left(x^*\right)=0, &i \in \mathcal{I} \cup \mathcal{E}
\end{cases}
$$


其中 $L(x, \lambda)=f(x)-\sum\limits_{i=1}^m \lambda_i c_i(x)$ 为 Lagrange 函数.

**证明.** 记活跃不等式的指标集为 $I_0=\{i\in\mathcal I:c_i(x^\star)=0\}.$

由于 \(x^\star\) 是局部极小点, 由几何最优性条件, $\nabla f(x^\star)^{\mathrm T}d\ge0, \qquad\forall d\in T_X(x^\star).$

再由假设 \(T_X(x^\star)=F(x^\star)\), 得到 $\nabla f(x^\star)^{\mathrm T}d\ge0, \qquad\forall d\in F(x^\star).$

因此, 下面的线性系统无解:
\[
\begin{cases} \nabla c_i(x^\star)^{\mathrm T}d=0,&i\in\mathcal E,\\ \nabla c_i(x^\star)^{\mathrm T}d\ge0,&i\in I_0,\\ \nabla f(x^\star)^{\mathrm T}d<0. \end{cases}
\]
对这个无解系统应用 Farkas 引理, 可知存在乘子 $\lambda_i^\star\in\mathbb R,\quad i\in\mathcal E, \quad \lambda_i^\star\ge0,\quad i\in I_0,$ 使得
$$
\nabla f(x^\star) = \sum_{i\in\mathcal E}\lambda_i^\star \nabla c_i(x^\star) +\sum_{i\in I_0}\lambda_i^\star \nabla c_i(x^\star).
$$
对于非活跃不等式, 补充定义 $\lambda_i^\star=0,\quad i\in\mathcal I\setminus I_0.$ 于是 $\nabla f(x^\star)=\sum_{i=1}^m\lambda_i^\star \nabla c_i(x^\star),$ 即
\[
\nabla_xL(x^\star,\lambda^\star) =\nabla f(x^\star)-\sum_{i=1}^m\lambda_i^\star \nabla c_i(x^\star)=0.
\]
同时, 所有不等式乘子均满足 \(\lambda_i^\star\ge0\). 下面验证互补松弛:

- 若 \(i\in I_0\), 则 \(c_i(x^\star)=0\);
- 若 \(i\in\mathcal I\setminus I_0\), 则 \(\lambda_i^\star=0\);
- 若 \(i\in\mathcal E\), 则 \(c_i(x^\star)=0\).

所以 $\lambda_i^\star c_i(x^\star)=0, \quad\forall i\in\mathcal I\cup\mathcal E.$ 最后, \(x^\star\) 是局部解, 因此满足原始可行性. 至此, 全部 KKT 条件成立.  \(\square\)

**Remark.** 当 $\mathcal{I} = \varnothing$ 时即为 Lagrange 乘子法 (下面的描述中 " $\operatorname{rank} d g(x)=m$ " 即为保证 $T_X(x^*)=F(x^*)$ , 实际上只需保证极值点出 $\operatorname{rank} d g(x^*)=m$ 即可)

> 令光滑函数 $g: \R^n \to \R^m, x \mapsto g(x)=\left(g_1(x), \cdots, g_m(x)\right)$
>
> 我们要找到 $x \in g^{-1}(0)$ , 使得 $x$ 是 $g$ 的局部极大值. $M=g^{-1}(0)$并且对任意 $x \in M, \operatorname{rank} d g(x)=m$ . 此时, $M$ 是 $\R^n$ 中的子流形. 约束条件极值问题等价于求函数 $f$ 在子流形 $M$ 上的极值.
>
> 定义 $\R^n \times \R^m$ 上的 Lagrange 函数
>
> $$
> L\left(x_1, \cdots, x_n, \lambda_1, \cdots, \lambda_m\right)=f\left(x_1, \cdots, x_n\right)-\sum_{i=1}^m \lambda_i g_i\left(x_1, \cdots, x_n\right),
> $$
>
> 其中实变量 $\lambda_1, \cdots, \lambda_m$ 被称为 Lagrange 乘子.
>
> 假设 $x \in M$ 是 $f$ 在 $M$ 上的一个局部极值, 那么对任意的 $v \in T_x M$ , 有 $d f(x)(v)=$ $\left(\nabla_v f\right)(x)=0$ , 即 $d f\left(T_p M\right) \equiv 0$ , 这表明, $T_p M \subset \ker d f(p)$ . 然而, $T_p M=\ker d g(x)$ , 所以, $\left.f\right|_M$ 在 $x \in M$ 处取局部极值的必要条件是
>
> $$
> \ker d f(x) \supset \ker d g(x)=\bigcap_{j=1}^m \ker d g_j(x)
> $$
>
>
> 这表明在 $x$ 处, 存在常数 $\lambda_1, \lambda_2, \cdots, \lambda_m$ , 使得
>
> $$
> d f(x)=\lambda_1 \cdot d g_1(x)+\lambda_2 \cdot d g_2(x)+\cdots+\lambda_m \cdot d g_m(x) .
> $$



## 凸问题 KTK 充要条件

**定理.(凸问题 KKT 条件)** 假设 \(f_0,\cdots,f_m\) 都是可微凸函数, 考虑
\[
 \begin{aligned} p^\star=\inf_{x\in\mathbb R^n}\quad &f_0(x)\\ \text{s.t.}\quad &f_i(x)\le0,\quad i=1,\cdots,m,\\ &Ax=b, \end{aligned}
\]
定义 $L(x,\lambda,\nu) =f_0(x)+\sum_{i=1}^m\lambda_i f_i(x)+\nu^\top(Ax-b).$ KKT 条件为
\[
\begin{aligned} &f_i(x^\star)\le0,\qquad Ax^\star=b,\\ &\lambda_i^\star\ge0,\\ &\lambda_i^\star f_i(x^\star)=0,\\ &\nabla f_0(x^\star) +\sum_{i=1}^m\lambda_i^\star\nabla f_i(x^\star) +A^\top\nu^\star=0. \end{aligned}
\]
Slater 条件为存在 \(\bar x\) 满足 $f_i(\bar x)<0\quad(\forall i),\quad A\bar x=b.$

则 KKT 条件 $\implies$ \(x^\star\) 是最优解(不需要Slater 条件). \(x^\star\) 是最优解且满足 Slater 条件, 则存在 KKT 条件

**证明.**

- 充分性: 若满足 KKT, 则 \(x^\star\) 是全局最优解

因为 \(\lambda^\star\ge0\), 所以 \(L(\cdot,\lambda^\star,\nu^\star)\) 是凸函数. 由 $\nabla_xL(x^\star,\lambda^\star,\nu^\star)=0,$ \(x^\star\) 是 $L$ 的全局最小点.

\[
f_0(x) \ge L(x,\lambda^\star,\nu^\star) \ge L(x^\star,\lambda^\star,\nu^\star) =f_0(x^\star).
\]
- 必要性: 若 \(x^\star\) 是最优解, 且满足 Slater 条件, 则存在 KKT 乘子.

记 $D=\{x:Ax=b\}.$ 定义开凸集 $\mathcal C= \left\{ (u,t)\in\mathbb R^m\times\mathbb R: \exists x\in D,\quad f_i(x)<u_i,\quad f_0(x)-p^\star<t \right\}.$

最优性保证 \((0,0)\notin\mathcal C\). 由凸集分离定理, 存在非零向量 \((a,\beta)\), 使 $a^\top u+\beta t\ge0,\qquad \forall (u,t)\in\mathcal C.$

由于 \(\mathcal C\) 的各坐标均可任意增大, 必有 $a\ge0,\quad \beta\ge0.$ 取极限可得
\[
\sum_{i=1}^m a_i f_i(x) +\beta\bigl(f_0(x)-p^\star\bigr)\ge0, \qquad \forall x\in D. \tag{1}
\]

若 \(\beta=0\), 则 \(a > 0\) , 代入 Slater 点 \(\bar x\), 得到 $\sum_i a_i f_i(\bar x)<0,$与 (1) 矛盾.

因此 \(\beta>0\), 定义 $\lambda_i^\star=\frac{a_i}\beta\ge0.$ 得到 \[ f_0(x)+\sum_i\lambda_i^\star f_i(x)\ge p^\star, \qquad \forall x\in D. \tag{2} \]

在 \(x=x^\star\) 处, 由 \(f_0(x^\star)=p^\star\) 和各项均非正, 所以 $\lambda_i^\star f_i(x^\star)=0,\qquad \forall i.$

最后, 令 $h(x)=f_0(x)+\sum_i\lambda_i^\star f_i(x).$ 对任意 \(d\in\ker A\), $\nabla h(x^\star)^\top d=0.$

于是 $\nabla h(x^\star)\in(\ker A)^\perp =\operatorname{Range}(A^\top).$ 故存在 \(\nu^\star\), 使 $\nabla f_0(x^\star) +\sum_i\lambda_i^\star\nabla f_i(x^\star) +A^\top\nu^\star=0.$





## 广义逆, 二次规划

**例子.** 给定 \(A \in S^n, c \in \R^n\) , 分情况讨论下列问题的最优解:
$$
\min _{x \in \R^n} c^{\top} x ; \text { s.t. } x^{\top} A x \le 1 .
$$
并求其对偶问题和对偶的对偶

**证明.** Lagrange 函数 $L(x,\lambda)=c^\top x+\lambda(x^\top Ax-1).$ 由于 \(A\) 对称, KKT 条件为
\[
\begin{cases} c+2\lambda Ax=0, \\ x^\top Ax\le1, \\ \lambda\ge0, \\ \lambda(x^\top Ax-1)=0. \end{cases}
\]
(1) 若 \(c=0\), 所有可行点都是最优解, 取 \(\lambda=0\) 即满足 KKT. 以下设 \(c\ne0\), \(\lambda>0\), 因此
$$
x^\top Ax=1,\qquad Ax=-\frac{c}{2\lambda}
$$
(2)如果 \(A\succeq0\), 此时是满足 Slater 条件的凸问题, KKT 条件充要.

(2.1) 若 \(c\in\operatorname{Range}(A)\), 平稳性方程的全部解为 $x=-\frac{A^\dagger c}{2\lambda}+z,\qquad z\in\ker A.$

代入边界条件, 利用 \(Az=0\), 得到 $1=x^\top Ax=\frac{c^\top A^\dagger c}{4\lambda^2}.$ 因此 $2\lambda = \sqrt{c^\top A^\dagger c}$
\[
X^*= \left\{ -\frac{A^\dagger c}{\sqrt{c^\top A^\dagger c}}+z: z\in\ker A \right\}, \qquad f^*=-\sqrt{c^\top A^\dagger c}.
\]
(2.2) 若 \(c\notin\operatorname{Range}(A)\), 平稳性方程无解, 所以不存在最优解. 由 $\operatorname{Range}(A)=(\ker A)^\perp,$

可取 \(z\in\ker A\) 使 \(c^\top z<0\). 沿 \(x=tz\),  $x^\top Ax=0\le1,\qquad c^\top x=tc^\top z\to-\infty.$ 故 $f^*=-\infty.$

(3) \(A\) 有负特征值, 此时约束函数不凸, 满足 KKT 不能保证最优.

可选方向 \(d\) 满足 $d^\top Ad<0,\quad c^\top d<0.$ 是 \(x=td\) 始终可行, 有 $f^*=-\infty$

- 对偶问题

$L(x,\lambda)=\lambda x^\top Ax+c^\top x-\lambda.$

因此, 对偶函数为 $g(\lambda)= \begin{cases} -\lambda-\dfrac14c^\top(\lambda A)^\dagger c, &\lambda A\succeq0,\ c\in\operatorname{Range}(\lambda A),\\ -\infty,&\text{其他情况}. \end{cases}$

所以对偶问题为 $\qquad \begin{aligned} \max_{\lambda\ge0}\quad& -\lambda-\frac14c^\top(\lambda A)^\dagger c\\ \text{s.t.}\quad& \lambda A\succeq0,\qquad c\in\operatorname{Range}(\lambda A). \end{aligned}$

记 \(M=\lambda A\), 引入 \(t\) 满足 $t\ge\frac14c^\top M^\dagger c,$ 由于
\[
\begin{pmatrix} M&c/2\\ c^\top/2&t \end{pmatrix}\succeq0 \iff \begin{cases} M\succeq0,\\ c\in\operatorname{Range}(M),\\ t\ge\dfrac14c^\top M^\dagger c. \end{cases} \tag{*}
\]

> (*) 验证, 块矩阵半正定等价于对任意 \(z,s\), $z^\top Mz+s\,c^\top z+ts^2\ge0.$
>
> 取 \(s=0\), 得到 \(M\succeq0\). 若存在 \(v\in\ker M\) 满足 \(c^\top v\ne0\), 取 \(z=\alpha v,s=1\), 表达式为 $\alpha c^\top v+t,$ 不可能对所有 \(\alpha\) 都非负.
>
> 因此必须有 $c\perp\ker M \iff c\in\operatorname{Range}(M).$ 在此条件下, 配方得
> $$
> z^\top Mz+s\,c^\top z+ts^2 = \left(z+\frac{s}2 M^\dagger c\right)^\top M\left(z+\frac{s}2 M^\dagger c\right) +s^2\left(t-\frac14c^\top M^\dagger c\right).
> $$
> 所以它恒非负, 恰好要求最后的括号非负.

可等价写成 SDP
$$
\begin{aligned} \max_{\lambda,t}\quad&-\lambda-t\\ \text{s.t.}\quad& \begin{pmatrix} \lambda A&c/2\\ c^\top/2&t \end{pmatrix}\succeq0,\\ &\lambda\ge0. \end{aligned}\tag{**}
$$

- 下面求对偶(**)的对偶, 引入矩阵乘子 $Z=\begin{pmatrix}X&z\\z^\top&\eta\end{pmatrix}\succeq0.$ 构造提供上界的拉格朗日函数:

\[
 \begin{aligned} \mathcal L &=-\lambda-t+ \left< Z,\begin{pmatrix}\lambda A&c/2\\c^\top/2&t\end{pmatrix} \right>\\ &=c^\top z+\lambda\bigl(\left< A,X\right>-1\bigr)+t(\eta-1). \end{aligned}
\]

对 \(\lambda\ge0\)、自由变量 \(t\) 取上确界, 有限的条件是 $\left< A,X\right>\le1,\qquad \eta=1.$

因此, 对偶问题的对偶为
$$
\begin{aligned} \min_{X\in S^n,\ z\in\mathbb R^n}\quad&c^\top z\\ \text{s.t.}\quad&\operatorname{Tr}(AX)\le1,\\ &\begin{pmatrix} X&z\\ z^\top&1 \end{pmatrix}\succeq0. \end{aligned}
$$
特别地, 若 \(A\succeq0\), 由 Schur 补,  $\begin{pmatrix}X&z\\z^\top&1\end{pmatrix}\succeq0 \iff X\succeq zz^\top.$ 于是 $z^\top Az\le\operatorname{Tr}(AX)\le1.$

反过来, 任意满足 \(z^\top Az\le1\) 的 \(z\), 都可取 \(X=zz^\top\). 所以此时 (**) 消去 \(X\) 后, 恰好回到原问题 $\min_z c^\top z,\qquad z^\top Az\le1.$



## 二阶条件

**定理 5.10 (二阶必要条件)** 假设 $x^*$ 是局部极小点, 且 LICQ 成立. 令 $\lambda^*$ 为相应的拉格朗日乘子, 即 $\left(x^*, \lambda^*\right)$ 满足 KKT 条件, 那么
$$
d^{\mathrm{T}} \nabla_{x x}^2 L\left(x^*, \lambda^*\right) d \ge 0,
\quad \forall d \in F(x) \cap \{ \nabla f(x)^\top d=0\}.
$$





**定理5.11(二阶充分条件)** 假设在可行点 $x^*$ 处, 存在一个拉格朗日乘子 $\lambda^*$ , 使得( $x^*, \lambda^*$ )满足 KKT 条件. 如果
$$
d^\top\nabla_{xx}^2L(x^*,\lambda^*)d>0, \quad \forall 0\ne d\in F(x^*).
$$

那么 $x^*$ 为一个严格局部极小解.

**证明.**

