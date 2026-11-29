https://leiwu0.github.io/courses/mi2ml/lecture-02.pdf

https://leiwu0.github.io/courses/dl-theory/lecture-03.pdf



例如二维分类问题的边界是一条以原点为圆心、半径为 $\rho$ 的圆: 圆内为正类, 圆外为负类.

直接用 $w^{\top} x+b$ 无法表达这条边界, 但可采用特征 $\phi(x)=\left(x_1, x_2, x_1^2+x_2^2\right),$

二分类里, 模型给出一个分数 \(s\), 然后用 sigmoid 把它变成正类的预测概率 \(p\) 和负类的预测概率就是 \(1-p\).
$$
\underbrace{s=w^\top\phi(x)+b}_{\text{logit, 模型的原始分数}} \qquad\xrightarrow{\ \text{sigmoid}\ }\qquad \underbrace{p=\frac1{1+e^{-s}}}_{\text{正类的预测概率}}.
$$
 用 \(0.5\) 作为分类阈值时, \(p>0.5\) 等价于 \(s>0\).

给定 \(n\) 个训练样本 \((x_1,y_1),\cdots,(x_n,y_n)\), 沿用前面的标签约定 \(y_i\in\{+1,-1\}\).

先给第 \(i\) 个样本打分 \(s_i=w^\top\phi(x_i)+b\), Loss 为 $L(w,b)=\frac1n\sum\limits_{i=1}^n \log\left(1+\exp (-y_i s_i)\right).$





## Example : Ridge Regression

**Remark.** 只需要特征之间的内积, 不需要知道特征具体是什么

设 $\phi(x) \in \R^p$ , 用 $\Phi \in \R^{n \times p}$ 表示特征矩阵, 第 $i$ 行为 $\phi\left(x_i\right)^{\top}$ . 考虑

$$
\widehat{w}=\underset{w \in \R^p}{\operatorname{argmin}}\left\{\frac1{2 n}\|\Phi w-y\|_2^2+\frac\lambda2\|w\|_2^2\right\}, \quad \lambda>0 .
$$

参数空间中的正规方程给出 $\widehat{w}=\left(\Phi^{\top} \Phi+n \lambda I_p\right)^{-1} \Phi^{\top} y .$



**命题8.1(岭回归的对偶表示与核预测)**. 令 $k(x, z)=\left<\phi(x), \phi(z)\right>.$ 则 $a=\left(\Phi \Phi^{\top}+n \lambda I_n\right)^{-1} y, \quad \widehat{w}=\Phi^{\top} a,$

并且对任意新输入 $x$ ,
$$
\widehat{f}_\lambda(x)=\left<\widehat{w}, \phi(x)\right>=
\left(k\left(x_1, x\right), \cdots, k\left(x_n, x\right)\right) \cdot
\left(\Phi \Phi^{\top} + n \lambda I_n\right)^{-1} y .
$$

因而只要能计算 $k(x, z)$ , 就能计算训练矩阵和全部预测值.

**证明.** 写成带约束问题 $\min _{w, z}\left\{\frac1{2 n}\|z-y\|_2^2+\frac\lambda2\|w\|_2^2\right\}$ 使得 $z=\Phi w.$

采用缩放后的 Lagrange 乘子 $\lambda a$,

$$
\mathcal{L}(w, z, a)=\frac1{2 n}\|z-y\|_2^2+\frac\lambda2\|w\|_2^2+\lambda a^{\top}(z-\Phi w) .
$$

对两个原变量求导, 得到 $\nabla_w \mathcal{L}=\lambda w-\lambda \Phi^{\top} a=0, \quad \nabla_z \mathcal{L}=\frac{z-y}n+\lambda a=0 .$

因此 $w=\Phi^{\top} a 、 z=y-n \lambda a$ . 代回约束 $z=\Phi w$ , 得到 $\left(\Phi \Phi^{\top}+n \lambda I_n\right) a=y .$

由于 $K \succeq 0$ 且 $\lambda>0$ , 这个系统有唯一解. 得到的 $(w, z)$ 可行且满足全部驻点条件; 目标严格凸, 故它给出唯一最小化解. 即

$$
\widehat{f}_\lambda(x)=\left<\sum_{i=1}^n a_i \phi\left(x_i\right), \phi(x)\right>=\sum_{i=1}^n a_i k\left(x_i, x\right),
$$



## Kernel function

> Hilbert 空间是完备的内积空间.

上面说明了只需要特征之间的内积, 不需要知道特征具体是什么. 为

了允许无限维特征, 把特征映射推广为 $\phi:\mathcal X\to\mathcal G,$ 其中 $\mathcal G$ 是 Hilbert 空间.

模型参数为 $w$ 时, 对应的模型为 \[ f_w(x)=\left< w,\phi(x)\right>_{\mathcal G}. \] 可以讲 $\mathcal G$ 理解为权重空间

**Def 1.** 函数 $k:\mathcal X\times\mathcal X\to\mathbb R$ 称为 kernel, 如果存在 Hilbert 空间 $\mathcal G$ 和特征映射 $\phi:\mathcal X\to\mathcal G$, 使得
$$
k(x,x')=\left<\phi(x),\phi(x')\right>_{\mathcal G}.
$$
**Def 2.** 函数 $k:\mathcal X\times\mathcal X\to\mathbb R$ 是 positive semidefinite, 简称 PSD, 如果

1. 对称 : $k(x,x')=k(x',x);$

2. 对任意 $n\in\mathbb N$、$x_1,\cdots,x_n\in\mathcal X$ 和 $\alpha\in\mathbb R^n$, 都有
   $$
   \sum_{i,j=1}^n\alpha_i\alpha_j k(x_i,x_j)\ge 0.
   $$
   即 $\alpha^\top K\alpha\ge0.$ 或者说 $K$ 为半正定矩阵.



**Thm 1.** Kernel 一定是 PSD

**Proof.** 如果 $k(x,x')=\left<\phi(x),\phi(x')\right>,$ 则
$$
\begin{aligned}
\sum_{i,j=1}^n\alpha_i\alpha_jk(x_i,x_j)
&= \sum_{i,j=1}^n\alpha_i\alpha_j \left<\phi(x_i),\phi(x_j)\right>
= \left< \sum_i\alpha_i\phi(x_i), \sum_j\alpha_j\phi(x_j) \right>
= \left\|\sum_i\alpha_i\phi(x_i)\right\|^2 \ge0. \end{aligned}
$$

**Thm 2.(Moore-Aronszajn)** 对于任意 PSD 函数 $k$, 都存在某个 Hilbert 空间 $\mathcal G$ 和特征映射 $\phi$, 使
$$
k(x,x')=\left<\phi(x),\phi(x')\right>_{\mathcal G}.
$$
因此 $k$ 是有效 kernel $\iff k$ 是 PSD function

**Proof.** 下面直接构造 \(\mathcal G\) 和 \(\phi\). 关键是先构造一个内积空间, 再把它完备化, 确保得到的确实是 Hilbert 空间.

**Step1.** 令 \(\mathcal V\) 是所有有限支撑函数 \(a:\mathcal X\to\mathbb R\) 组成的向量空间. “有限支撑”指只有有限多个 \(x\) 满足 \(a(x)\ne0\).

对每个 \(x\in\mathcal X\), 定义 \(e_x\in\mathcal V\) 为 \[ e_x(y)= \begin{cases} 1,&y=x,\\ 0,&y\ne x. \end{cases} \]

因此 \(\mathcal V\) 的元素恰好是有限线性组合 \(\sum_i\alpha_i e_{x_i}\).

**Step2.** 先在 \(\mathcal V\) 上定义 \[ B\!\left(\sum_i\alpha_i e_{x_i},\sum_j\beta_j e_{x'_j}\right) :=\sum_{i,j}\alpha_i\beta_j k(x_i,x'_j). \]

\(k\) 的对称性使 \(B\) 对称; PSD 条件使 \[ B(a,a)\ge0\qquad(a\in\mathcal V). \]

但 \(B\) 还不一定是内积, 因为可能有 \(a\ne0\) 而 \(B(a,a)=0\).

**Step3.** 去掉零长度向量, 并完备化.

令 \[ N:=\{a\in\mathcal V:B(a,a)=0\}. \]

若 \(a\in N\), 则对任意 \(b\in\mathcal V\) 和 \(t\in\mathbb R\), \[ 0\le B(a+tb,a+tb)=2tB(a,b)+t^2B(b,b). \]

这个不等式对所有 \(t\) 成立, 只能有 \(B(a,b)=0\). 所以 \(N\) 中的向量与所有向量都正交.

由此, \(B\) 在商空间 \(\mathcal V/N\) 上定义了真正的内积 \[ \left<[a],[b]\right>:=B(a,b). \]

令 \(\mathcal G\) 为内积空间 \(\mathcal V/N\) 的完备化. \(\mathcal G\) 因而是实 Hilbert 空间.

**Step4.** 把 \(\mathcal V/N\) 视为 \(\mathcal G\) 的稠密子空间, 定义 \[ \phi:\mathcal X\to\mathcal G,\qquad \phi(x):=[e_x]. \]

于是对任意 \(x,x'\in\mathcal X\), \[ \left<\phi(x),\phi(x')\right>_{\mathcal G} =\left<[e_x],[e_{x'}]\right> =B(e_x,e_{x'}) =k(x,x'). \]



给定训练集 $S=\{(x_i,y_i)\}_{i=1}^n,$

**Thm 3. (Representer Theorem)** 设 $\phi:\mathcal X\to\mathcal G, \quad f(x;\beta)=\left<\beta,\phi(x)\right>, \quad \beta\in\mathcal G.$

考虑正则化经验风险
$$
\widehat R(\beta) = \frac1{2n}\sum_{i=1}^n \bigl(f(x_i;\beta)-y_i\bigr)^2 +\lambda r(\|\beta\|),
$$
 其中 $r:[0,\infty)\to[0,\infty)$ 非递减.

如果 \(\widehat R\) 存在最优解, 那么至少存在一个最优解形如
\[
\beta^*=\sum_{i=1}^n\alpha_i\phi(x_i), \qquad \alpha_i\in\mathbb R.
\]
**Proof.** 令 \[ S=\operatorname{span}\{\phi(x_1),\cdots,\phi(x_n)\}. \]

因为 \(S\) 是有限维子空间, 任意 \(\beta\in\mathcal G\) 都可正交分解为
\[
\beta=\beta_S+\beta_\perp,\qquad \beta_S\in S,\quad \beta_\perp\perp S.
\]
 对每个训练样本, \[ \left<\beta,\phi(x_i)\right> =\left<\beta_S,\phi(x_i)\right>. \]

因此, 用 \(\beta_S\) 代替 \(\beta\) 不会改变经验损失. 同时, 由勾股定理, \[ \|\beta_S\|^2\le \|\beta\|^2. \]

由于 \(r\) 非递减, 且 \(\lambda\ge0\), 正则项也不会增大. 所以 \[ \widehat R(\beta_S)\le \widehat R(\beta). \]

即证只要最小值能取到, 就存在一个最优解位于 \(S\) 中.



## RKHS

固定一组权重 \(w\), 让输入 \(x\) 变化得到预测曲线 \(f_w\). $\mathcal H$ 是所有预测曲线的集合.

**Def 3 (RKHS).** Let $\mathcal{H}$ be a Hilbert space of real-valued functions on $\mathcal{X}$. It is said to be a reproducing kernel Hilbert space (RKHS) if there is a reproducing kernel $k: \mathcal{X} \times \mathcal{X} \mapsto \R$ such that

1. $\forall x \in \mathcal{X}, k(\cdot, x) \in \mathcal{H}$.
2. Reproducing property: $\forall x \in X, f \in \mathcal{H},\left< f, k(\cdot, x)\right>_{\mathcal{H}}=f(x)$






