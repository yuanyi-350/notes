对于同一个优化问题, 其求解算法可以有很多.在设计和比较不同的算法时, 另一个重要的指标是算法的渐进收敛速度.我们以点列的 Q-收敛速度( Q 的含义为"quotient")为例. 设 $\left\{x^k\right\}$ 为算法产生的迭代点列且收敛于 $x^*$

- Q-线性收敛 : 若对充分大的 $k$ 有 $\frac{\left\|x^{k+1}-x^*\right\|}{\left\|x^k-x^*\right\|} \le a, \quad a \in(0,1),$
- Q-超线性收敛 : 若 $\lim\limits_{k \to \infty} \frac{\left\|x^{k+1}-x^*\right\|}{\left\|x^k-x^*\right\|}=0,$
- Q-次线性收敛 : 若 $\lim\limits_{k \to \infty} \frac{\left\|x^{k+1}-x^*\right\|}{\left\|x^k-x^*\right\|}=1,$

- Q-二次收敛 : 若对充分大的 $k$ 满足 $\frac{\left\|x^{k+1}-x^*\right\|}{\left\|x^k-x^*\right\|^2} \le a, \quad a>0$





## 导数, 梯度

对于以 $m \times n$ 矩阵 $X$ 为自变量的函数 $f(X)$ , 若存在矩阵 $G \in \R^{m \times n}$ 满足

$$
\lim _{V \to 0} \frac{f(X+V)-f(X)-\left< G, V\right>}{\|V\|}=0,
$$

其中 $\|\cdot\|$ 是任意矩阵范数, 就称矩阵变量函数 $f$ 在 $X$ 处 Fréchet 可微, 称 $G$ 为 $f$ 在 Fréchet 可微意义下的梯度.

可以将变量函数$f(X)$ 看做关于 $x_{ij}$ 的 $mn$ 元函数, 梯度相当于
$$
\nabla f(x)=\left[\begin{array}{cccc}
\frac{\partial f}{\partial x_{11}} & \frac{\partial f}{\partial x_{12}} & \cdots & \frac{\partial f}{\partial x_{1 n}} \\
\frac{\partial f}{\partial x_{21}} & \frac{\partial f}{\partial x_{22}} & \cdots & \frac{\partial f}{\partial x_{2 n}} \\
\vdots & \vdots & & \vdots \\
\frac{\partial f}{\partial x_{m 1}} & \frac{\partial f}{\partial x_{m 2}} & \cdots & \frac{\partial f}{\partial x_{m n}}
\end{array}\right] .
$$

其中 $\frac{\partial f}{\partial x_{i j}}$ 表示 $f$ 关于 $x_{i j}$ 的偏导数.



实际计算中, 会利用

**定义 2.5 (Gâteaux 可微)**设 $f(X)$ 为矩阵变量函数, 如果存在矩阵 $G \in \R^{m \times n}$ , 对任意方向 $V \in \R^{m \times n}$ 满足
$$
\lim _{t \to 0} \frac{f(X+t V)-f(X)-t\left< G, V\right>}t=0,
$$
**Remark.** 此定义是上面的弱化, 二者并不等价. 但是下面的定义方便计算.



**例子.** 考虑线性函数: $f(X)=\operatorname{Tr}\left(A X^{\mathrm{T}} B\right)$ , 其中 $A \in \R^{p \times n}, B \in \R^{m \times p}, X \in \R^{m \times n}$ , 对任意方向 $V \in \R^{m \times n}$ 以及 $t \in \R$ , 有

$$
\begin{aligned}
\lim _{t \to 0} \frac{f(X+t V)-f(X)}t & =\lim _{t \to 0} \frac{\operatorname{Tr}\left(A(X+t V)^{\mathrm{T}} B\right)-\operatorname{Tr}\left(A X^{\mathrm{T}} B\right)}t \\
& =\operatorname{Tr}\left(A V^{\mathrm{T}} B\right)=\left< B A, V\right>
\end{aligned}
$$

因此, $\nabla f(X)=B A$ .



**更复杂的计算.**

当 \(X\) 发生一个很小的变化 \(dX\) 时, $dL=\sum\limits_{i,j}\frac{\partial L}{\partial X_{ij}}\,dX_{ij}.$ 利用矩阵的 Frobenius 内积写成 $dL=\operatorname{tr} ((\nabla_XL)^\top dX)$

只要把微分整理成 \(dL=\operatorname{tr}(G^\top dX) \implies \nabla_XL=G\).

特别的, 如果 $X = V$ 是向量, 即 $dL = G^T dV \implies \nabla_VL = G$
\[
\begin{aligned} d(A X B)&=A(dX)B &&\text{(\(A,B\) 为常量)},\\ d(X^\top)&=(dX)^\top,\\ d(UV)&=(dU)V+U(dV),\\ d\,\operatorname{tr}(U)&=\operatorname{tr}(dU). \end{aligned}
\]
整理微分时, 主要用下面两个恒等式
$$
\operatorname{tr}(ABC) =\operatorname{tr}(BCA) =\operatorname{tr}(CAB), \\
\operatorname{tr}(A^\top B)=\sum_{i,j}A_{ij}B_{ij}.
$$



**例0.** 假设 $L = vXv^T$, 求 $\nabla_XL$.

**解答.** $dL =v \cdot dX \cdot v^T = \operatorname{tr}(v \cdot dX \cdot v^T) = \operatorname{tr}(v^Tv \cdot dX)$ , 因此 $\nabla_XL = v^Tv$



**例0.** $d(X^{-1})=-X^{-1}(dX)X^{-1}.$

**证明.** $XX^{-1}=I$ 两边取微分,  $(dX)X^{-1}+X\,d(X^{-1})=0.$ 移项即证.




**例1.(多输出岭回归)** 给定 $X\in\mathbb R^{n\times d},\quad W\in\mathbb R^{d\times k},\quad Y\in\mathbb R^{n\times k},$ $L(W)=\frac1{2n}\|XW-Y\|_F^2+\frac\lambda2\|W\|_F^2, \quad \lambda>0.$ 求梯度 \(\nabla_WL\).

**解答.** 令残差 \(E=XW-Y\), 则 $dE = X\cdot dW$ , 以及
$$
d (\|E\|_F^2) = d(\operatorname{tr}(E^\top E)) = \operatorname{tr}(d(E^\top E)) = 2\operatorname{tr}(E^\top dE)
$$
最后一个等号是因为 $d(E^\top E) = E^T dE + d(E^T)E = E^T dE + d(E)^TE$ . 所以
$$
dL =\frac1n\operatorname{tr}(E^\top X\,dW) +\lambda\operatorname{tr}(W^\top dW) =\operatorname{tr}\left[ \left(\frac1nX^\top E+\lambda W\right)^\top dW \right].
$$
与梯度定义比较, 得到 $\nabla_WL=\frac1nX^\top(XW-Y)+\lambda W.$



**例2.(逻辑回归)** 给定 \(X\in\mathbb R^{n\times d}\)、\(y\in\{0,1\}^n\), 定义 $p=\sigma(Xw),\quad \sigma(t)=\frac1{1+e^{-t}},$ 其中 \(\sigma\) 按元素作用.
$$
 L(w)=-\sum_{i=1}^n \left[y_i\log p_i+(1-y_i)\log(1-p_i)\right].
$$
求 \(\nabla_wL\) .

**解答.** $dL = - \sum_{i = 1}^n \left(\frac{y_i}{p_i} dp_i - \frac{1- y_i}{1 - p_i} dp_i\right)$ 而 $dp_i = \dfrac{e^{-z_i}}{(1 + e^{-z_i})^2} dz_i = p_i (1 - p_i) dz_i$, 即
$$
dL = -\sum_{i = 1}^n \left[y_i(1 - p_i) ~dp_i - (1- y_i)p_i ~dp_i\right] =  \sum_{i = 1}^n (p_i - z_i)dz_i = (p - y)^T dz = (p - y)^T X dw
$$
因此, $\nabla_w L = X^T (p - y)$.



**例3.(Softmax)** 设 $X\in\mathbb R^{n\times d},\quad W\in\mathbb R^{d\times c},\quad Z=XW,$ 对 \(Z\) 的每一行做 softmax : $P_{ij}=\dfrac{e^{Z_{ij}}}{\sum_{r=1}^c e^{Z_{ir}}}.$

\(Y\in\mathbb R^{n\times c}\) 是 one-hot 标签, $L=-\frac1n\sum_{i,j}Y_{ij}\log P_{ij}.$ 求 \(\nabla_ZL\) 和 \(\nabla_WL\).

**解答.** 先考虑单个样本 $p_i=\frac{e^{z_i}}{\sum_j e^{z_j}}.$

对 \(z_j\) 求导 $\frac{\partial p_i}{\partial z_j} =p_i(\delta_{ij}-p_j).$ 所以 Jacobian 是 $J_{\rm softmax}=\operatorname{diag}(p)-pp^\top.$

对于交叉熵 $\ell=-\sum_i y_i\log p_i,$ 有
\[
\frac{\partial\ell}{\partial z_j} =-\sum_i\frac{y_i}{p_i} p_i(\delta_{ij}-p_j) =-y_j+p_j\sum_i y_i
\xlongequal{\sum_i y_i=1 \\} p_j-y_j.
\]
于是批量形式为 $\nabla_ZL=\frac1n(P-Y), \quad \nabla_WL=\frac1nX^\top(P-Y).$



**例4.(Self-Attention)** 给定 $X\in\mathbb R^{n\times d},\quad W_Q,W_K\in\mathbb R^{d\times r},\quad W_V\in\mathbb R^{d\times m},$

定义 $Q=XW_Q,\quad K=XW_K,\quad V=XW_V,$
\[
 S=\frac{QK^\top}{\sqrt r},\qquad A=\operatorname{softmax}_{\rm row}(S),\qquad O=AV.
\]
已知 \(G=\nabla_OL\).

求

- \(\nabla_VL,\nabla_AL,\nabla_SL\).
- \(\nabla_QL,\nabla_KL\).
- \(\nabla_{W_Q}L,\nabla_{W_K}L,\nabla_{W_V}L,\nabla_XL\).

**解答.** $dO = dA \cdot V$, 因此 $dL = \operatorname{tr}(G^T dO) = \operatorname{tr}(G^T \cdot dA\cdot V) = \operatorname{tr}(VG^T \cdot dA)$ , 整理微分可得 $\nabla_AL=GV^\top,\quad \nabla_VL=A^\top G.$

![](./figures/softmax.svg)

假设 $A = (a_{ij})$
$$
\begin{aligned}
(\nabla_SL)_i
&= (\nabla_AL)_i \cdot
\begin{pmatrix}
\frac{\partial a_{i1}}{\partial s_{i1}} & \cdots & \frac{\partial a_{in}}{\partial s_{i1}} \\
\vdots & & \vdots \\
\frac{\partial a_{i1}}{\partial s_{in}} & \cdots & \frac{\partial a_{in}}{\partial s_{in}}
\end{pmatrix} \\
&= (\nabla_AL)_i \cdot \left[
\begin{pmatrix}
a_{i1} & &  \\
& \ddots & \\
& & a_{in} \end{pmatrix} -
\begin{pmatrix} a_{i1} \\ \vdots \\ a_{in}\end{pmatrix}
\begin{pmatrix} a_{i1} & \cdots & a_{in} \end{pmatrix} \right] \\
&= (\nabla_AL)_i \odot A_i - (\nabla_AL)_i A_i^T A_i
\end{aligned}
$$
由 $dS=\frac{dQ\,K^\top+Q\,dK^\top}{\sqrt r},$ 得到 $\nabla_QL=\frac{(\nabla_SL)K}{\sqrt r}, \qquad \nabla_KL=\frac{(\nabla_SL)^\top Q}{\sqrt r}.$

$$
\nabla_{W_Q}L=X^\top\nabla_QL,\quad \nabla_{W_K}L=X^\top\nabla_KL,\quad \nabla_{W_V}L=X^\top\nabla_VL.
$$
而 \(X\) 有三个输出分支, 因此 $\nabla_XL =(\nabla_QL)W_Q^\top +(\nabla_KL)W_K^\top +(\nabla_VL)W_V^\top.$

**Remark. (理解 $X$ 是三者相加)** 函数 $L$ 是中间变量 $u, v, w$ 的函数 $L=f(u, v, w)$ 而 $u, v, w$ 又全都是 $x$ 的函数$u=g(x), \quad v=h(x), \quad w=k(x)$ 则 $L$ 对 $x$ 的导数
$$
\frac{d L}{d x}=\frac{\partial L}{\partial u} \cdot \frac{d u}{d x}+\frac{\partial L}{\partial v} \cdot \frac{d v}{d x}+\frac{\partial L}{\partial w} \cdot \frac{d w}{d x}
$$

这是因为记 $\varphi(x)=(g(x), h(x), k(x))$ , 然后 $L=f(\varphi(x))$ 即知 $D L(x)=D f(\varphi(x)) \circ D \varphi(x)$

也就是 $\frac{d L}{d x}=\nabla L(\varphi(x)) \cdot \nabla \varphi(x)$



**例5.(Layer Normalization)** 给定 \(x,\gamma,\beta\in\mathbb R^d\), 定义
\[
\mu=\frac1d\sum_i x_i,\qquad v=\frac1d\sum_i(x_i-\mu)^2,  \\
\hat x=\frac{x-\mu\mathbf1}{\sqrt{v+\epsilon}}, \qquad y=\gamma\odot\hat x+\beta, \qquad \epsilon>0.
\]
已知上游梯度 \(g=\nabla_yL\). 求 \(\nabla_\gamma L\)、\(\nabla_\beta L\)、\(\nabla_xL\).

**证明.** $\nabla_\gamma L=g\odot\hat x,\quad \nabla_\beta L=g, \quad \nabla_{\hat x}L=\gamma\odot g.$

![](./figures/layernorm.svg)

求 Jacobian \(J=\dfrac{\partial\hat x}{\partial x}\) , 记 \(s=\sqrt{v+\epsilon}\), 则 $\hat x_i=\frac{x_i-\mu}s.$
$$
\frac{\partial\hat x_i}{\partial x_j} =\frac{\delta_{ij}-1/d}s -\frac{x_i-\mu}{s^2}\frac{x_j-\mu}{ds} =\frac1s\left( \delta_{ij}-\frac1d-\frac{\hat x_i\hat x_j}d \right)
$$
把所有分量合起来 $\dfrac{\partial\hat x}{\partial x} = \dfrac1{\sqrt{v+\epsilon}} \left( I-\frac1d\mathbf1\mathbf1^\top -\frac1d\hat x\hat x^\top \right) \in\mathbb R^{d\times d}.$

再令 \(h=\nabla_{\hat x}L=g\odot\gamma\). 根据列向量梯度的链式法则,  $\nabla_xL=J^\top h$ 得  $\nabla_xL =\frac1{\sqrt{v+\epsilon}} \left[ h-\frac{\mathbf1^\top h}d\mathbf1 -\frac{\hat x^\top h}d\hat x \right].$



## Hessen 算子

设 $f:\mathbb R^{n\times p}\to\mathbb R,$ 变量 \(X\) 和变化方向 \(H\) 都是 \(n\times p\) 矩阵, 定义
$$
\nabla^2f(X)[H] =\left.\frac{\mathrm d}{\mathrm dt}\nabla f(X+tH)\right|_{t=0}.
$$
为一个映射 $\underbrace{H}_{n\times p} \quad\longmapsto\quad \underbrace{\nabla^2f(X)[H]}_{n\times p}.$ 有
\[
 \left.\frac{\mathrm d^2}{\mathrm dt^2}f(X+tH)\right|_{t=0} =\left< H,\nabla^2f(X)[H]\right>.
\]
因此, 二阶泰勒展开写成
\[
f(X+H) =f(X)+\left<\nabla f(X),H\right> +\frac12\left< H,\nabla^2f(X)[H]\right> +o(\|H\|_F^2).
\]


**例子.** 设 $f(X)=\operatorname{Tr}(X^\top AX),\qquad A=A^\top.$

已经知道 $\nabla f(X)=2AX.$ 则 $\nabla f(X+tH)=2AX+2tAH.$ 对 \(t\) 求导, 得到 $\nabla^2f(X)[H]=2AH.$



**例子.** \(-\log\det X\) , 这里 \(X\succ0\), 方向 \(H\) 也取对称矩阵.

由 $\nabla f(X)=-X^{-1},$ 以及逆矩阵的求导公式, $\left.\frac{\mathrm d}{\mathrm dt}(X+tH)^{-1}\right|_{t=0} =-X^{-1}HX^{-1},$ 得到 $\nabla^2f(X)[H]=X^{-1}HX^{-1}.$



**定理.** $f$ 是凸函数 $\iff \left< H,\nabla^2f(X)[H]\right>_F\ge0, \quad\forall X,\ \forall H.$

**证明.** 固定 \(X\) 和方向 \(H\), 沿直线定义一元函数 $\varphi(t)=f(X+tH).$

由链式法则,  $\varphi'(t)=\left<\nabla f(X+tH),H\right>_F,$ 进一步有 $\varphi''(t) =\left< H,\nabla^2f(X+tH)[H]\right>.$
