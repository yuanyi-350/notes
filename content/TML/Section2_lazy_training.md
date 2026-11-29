### Lazy Training

**动机** : 经验表明基于 gradient 的方法训练高度 over-parameterized 的神经网络时, 训练 loss 可以以指数速度趋于零, 而参数几乎不变.

设参数空间为 $\mathbb R^p$, 其中 $p$ 是参数个数. 设 $\mathcal F$ 为 Hilbert space, $h\colon\mathbb R^p\to\mathcal F$ 为光滑模型(例如神经网络), $R\colon\mathcal F\to\mathbb R_+$ 为取非负值的光滑 loss.

$h(w) \in \mathcal F$ 表示基于参数 $w$ 的模型, $\mathcal F$ 可理解为函数族. 目标是用基于梯度下降最小化目标函数 $F\colon\mathbb R^p\to\mathbb R_+$. 其中 $F(w):=R(h(w)).$

给定初始化 $w_0\in\mathbb R^p$, 用 $Dh(w_0)$ 表示 $h$ 在 $w_0$ 处的 differential. 定义 $w_0$ 附近的线性模型
$$
\bar h(w)=h(w_0)+Dh(w_0)(w-w_0)
$$
并定义相应的目标 $\bar F\colon\mathbb R^p\to\mathbb R_+$ 为 $\bar F(w):=R(\bar h(w)).$



**何时发生 lazy training？**

假设 $w_0$ 不极小值点, 且 $F(w_0)>0$, 并且 $\nabla F(w_0)\ne0$.

取一个小的步长 $\eta>0$, 做一步梯度下降, 得到 $w_1:=w_0-\eta\nabla F(w_0)$. 一方面, 目标的相对变化 $\Delta(F)$ 满足
$$
\begin{aligned}
\Delta(F) &:=\frac{|F(w_1)-F(w_0)|}{F(w_0)}
\approx \eta\frac{\|\nabla F(w_0)\|^2}{F(w_0)}. \\
\Delta(Dh) &:=\frac{\|Dh(w_1)-Dh(w_0)\|}{\|Dh(w_0)\|}
\le \eta\,\frac{\|\nabla F(w_0)\|\cdot\|D^2h(w_0)\|}{\|Dh(w_0)\|}.
\end{aligned}
$$

Lazy training 指 $Dh$ 变化很小而 loss 显著下降的情形, 即 $\Delta(F)\gg\Delta(Dh)$. 即 $\dfrac{\|\nabla F(w_0)\|}{F(w_0)}
\gg \dfrac{\|D^2h(w_0)\|}{\|Dh(w_0)\|}.$

若 $y^\star\in\mathcal F$ 是目标输出, 且 $R(y)=\frac12\|y-y^\star\|^2$ 是 loss

则根据 $\|\nabla F(w_0)\|=\|Dh(w_0)^\top(h(w_0)-y^\star)\|\approx\|Dh(w_0)\|\cdot\|h(w_0)-y^\star\|$ , 上式简化为
$$
\kappa_h(w_0):=\|h(w_0)-y^\star\|\,
\frac{\|D^2h(w_0)\|}{\|Dh(w_0)\|^2}\ll1.
\tag{1}
$$

其中 $\kappa_h(w_0)$ 称为模型 $h$ 在 $w_0$ 处的 inverse relative scale.





目标是证明, 当 scale factor $\alpha$ 较大时, 以下 rescaled 目标 $F_\alpha(w):=\frac1{\alpha^2}R(\alpha h(w))$ 的动力学接近线性化的 rescaled 目标 $\bar F_\alpha(w):=\frac1{\alpha^2}R(\alpha\bar h(w))$ 所产生的动力学.

其中 $\bar h(w):=h(w_0)+Dh(w_0)(w-w_0)$, 而 $w_0\in\mathbb R^p$ 是固定的初始化.

**Remark.** rescaled 后 $\frac{\|\nabla F(w_0)\|}{F(w_0)}$ 扩大了 $\alpha$ 倍, 从而更容易 $\frac{\|\nabla F(w_0)\|}{F(w_0)}
\gg \frac{\|D^2h(w_0)\|}{\|Dh(w_0)\|}$ 产生 lazy training.



下面假设

**假设 2.1. ** 参数化模型 $h\colon\mathbb R^p\to\mathcal F$ 可微, 且其 differential $Dh$ 局部 Lipschitz 连续. 此外, $R$ 可微且其梯度是 Lipschitz 连续的.



### 梯度流

下面研究目标函数 $F_\alpha$ 的梯度流, 它近似足够小步长下的梯度下降. 给定初始化 $w_0\in\mathbb R^p$, $F_\alpha$ 的梯度流是参数空间 $\mathbb R^p$ 中满足 $w_\alpha(0)=w_0$ 的路径 $(w_\alpha(t))_{t\ge0}$ , 其中 $t$ 是时间, 撇号表示对时间求导. 该路径求解以下ODE.
$$
w_\alpha'(t)=-\nabla F_\alpha(w_\alpha(t))
=-\frac1\alpha Dh(w_\alpha(t))^\top\nabla R(\alpha h(w_\alpha(t))).
\tag{4}
$$

将其与 $\bar F_\alpha$ 的梯度流 $(\bar w_\alpha(t))_{t\ge0}$ 比较, 后者满足 $\bar w_\alpha(0)=w_0$, 并求解

$$
\bar w_\alpha'(t)=-\nabla\bar F_\alpha(\bar w_\alpha(t))
=-\frac1\alpha Dh(w_0)^\top\nabla R(\alpha\bar h(\bar w_\alpha(t))).
\tag{5}
$$



**定理 2.2(一般的 lazy training). ** 假设 $h(w_0)=0$. 给定固定的时间范围 $T>0$, 有 $\sup_{t\in[0,T]}\|w_\alpha(t)-w_0\|=O(1/\alpha)$. 这里 $O$ 描述 $\alpha\to\infty$ 时相差至多一个常数因子的渐近上界. 此外,
$$
\begin{aligned}
\sup_{t\in[0,T]}\|w_\alpha(t)-\bar w_\alpha(t)\|&=O(1/\alpha^2),\\
\sup_{t\in[0,T]}\|\alpha h(w_\alpha(t))-\alpha\bar h(\bar w_\alpha(t))\|
&=O(1/\alpha).
\end{aligned}
$$

**证明.** 记 $y(t):=\alpha h(w_\alpha(t))$, $\bar y(t):=\alpha\bar h(\bar w_\alpha(t))$, 并记 $\Sigma(w):=Dh(w)Dh(w)^\top$. 对 $T>0$, 有
$$
\int_0^T\|w_\alpha'(t)\|\,dt
=\int_0^T\|\nabla F_\alpha(w_\alpha(t))\|\,dt
\le\sqrt T\left(\int_0^T\|\nabla F_\alpha(w_\alpha(t))\|^2\,dt\right)^{1/2}.
$$

利用 $\frac{d}{dt}F_\alpha(w_\alpha(t))=-\|\nabla F_\alpha(w_\alpha(t))\|^2$ 得到

$$
\sup_{t\in[0,T]}\|w_\alpha(t)-w_0\|
\le (T\cdot F_\alpha(w_0))^{1/2}\lesssim\frac1\alpha.
$$

特别地, 可以推出 $\sup_{t\in[0,T]}\|y(t)-y(0)\|\le C$ 以及 $\sup_{t\in[0,T]}\|\nabla R(y(t))\|\le C$.

现在考察 $e(t):=\|y(t)-\bar y(t)\|$ 的演化. 它满足 $e(0)=0$, 并且对某些与 $\alpha$ 无关的常数 $C_1,C_2>0$ 有

$$
\begin{aligned}
e'(t)
&\le\|\Sigma(w_\alpha(t))\nabla R(y(t))-\Sigma(w_0)\nabla R(\bar y(t))\|\\
&\le\|(\Sigma(w_\alpha(t))-\Sigma(w_0))\nabla R(y(t))\|\\
&\quad+\|\Sigma(w_0)(\nabla R(y(t))-\nabla R(\bar y(t)))\|\\
&\le C_1/\alpha+C_2e(t).
\end{aligned}
$$

初值为 $u(0)=0$ 的标量常微分方程 $u'(t)=C_1/\alpha+C_2u(t)$ 有唯一解 $u(t)=\frac{C_1}{\alpha C_2}(\exp(C_2t)-1)$. 于是
$$
e(t)\le\frac{C_1}{\alpha C_2}(\exp(C_2t)-1)\le C_T/\alpha
$$
最后, 考虑 $\delta(t):=\|w_\alpha(t)-\bar w_\alpha(t)\|$, 有
$$
\begin{aligned}
\delta'(t)
&\le\alpha^{-1}\|Dh(w_\alpha(t))^\top\nabla R(y(t))-Dh(w_0)^\top\nabla R(\bar y(t))\|\\
&\le\alpha^{-1}\|Dh(w_\alpha(t))^\top-Dh(w_0)^\top\|\|\nabla R(y(t))\|\\
&\quad+\alpha^{-1}\|Dh(w_0)\|\|\nabla R(y(t))-\nabla R(\bar y(t))\|\\
&\le C_T \alpha^{-2}.
\end{aligned}
$$

因此, 由 $\delta(0)=0$ 得 $\sup_{t\in[0,T]}\delta(t)\le C_T\alpha^{-2}$.



**定理 2.3 (Square loss). ** 设 $R(y)=\frac12\left\|y-y^{\star}\right\|^2$, $E_0=\left\|y^{\star}\right\|$, 且 $h(w_0)=0$. 假设在球 $B(w_0,\rho)$ 上有 $\|Dh(w)\|\le M$, 且 $Dh$ 是 $L_{Dh}$-Lipschitz 连续的. 若 $\alpha>\frac{M E_0 T}\rho$, 则对所有 $0\le t\le T$ 有
$$
\begin{aligned}
\left\|w_\alpha(t)-w_0\right\| & \le \frac{M E_0 t}\alpha, \\
\left\|\alpha h(w_\alpha(t))-\alpha\bar h(\bar w_\alpha(t))\right\|
& \le \frac{M^2 L_{Dh} E_0^2 t^2}\alpha, \\
\left\|w_\alpha(t)-\bar w_\alpha(t)\right\|
& \le \frac{L_{Dh} M E_0^2}{\alpha^2}
\left(\frac{t^2}2+\frac{M^2 t^3}3\right).
\end{aligned}
$$

**证明.** 定义 $\Sigma(w):=Dh(w)Dh(w)^\top$. 令 $r(t):=\alpha h(w_\alpha(t))-y^\star$, 则 $r'(t)=-\Sigma(w_\alpha(t))r(t)$, 从而
$$
\frac12\frac{d}{dt}\|r(t)\|^2
=-\left< r(t),\Sigma(w_\alpha(t))r(t)\right>
=-\left\|Dh(w_\alpha(t))^\top r(t)\right\|^2\le0.
$$

由于 $r(0)=-y^\star$, 所以 $\|r(t)\|\le E_0$. 在离开局部球之前, $\|w_\alpha'(t)\|\le M E_0/\alpha$, 积分得到第一个式子.

令 $e(t):=\alpha h(w_\alpha(t))-\alpha\bar h(\bar w_\alpha(t))$, 并记 $\Sigma_0:=\Sigma(w_0)$. 两个输出方程之差为
$$
e'(t)=-\Sigma_0e(t)-\bigl(\Sigma(w_\alpha(t))-\Sigma_0\bigr)r(t),
\qquad e(0)=0.
$$

由常数变易公式,

$$
e(t)=-\int_0^t e^{-(t-s)\Sigma_0}
\bigl(\Sigma(w_\alpha(s))-\Sigma_0\bigr)r(s)\,ds.
$$

$\Sigma_0$ 半正定意味着 $\|e^{-t\Sigma_0}\|\le1$. 此外, $\|\Sigma(w)-\Sigma_0\| \le 2M L_{Dh}\|w-w_0\|.$ 结合第一个估计可得
$$
\|e(t)\|
\le\int_0^t 2M L_{Dh}\frac{M E_0s}\alpha E_0\,ds
=\frac{M^2L_{Dh}E_0^2t^2}\alpha.
$$

最后, 两个参数方程相减, 得

$$
\|w_\alpha'(t)-\bar w_\alpha'(t)\|
\le\frac1\alpha\left(
L_{Dh}\|w_\alpha(t)-w_0\|E_0+M\|e(t)\|\right)
\le\frac{L_{Dh}ME_0^2}{\alpha^2}\left(t+M^2t^2\right).
$$

对时间积分即得第三个估计.





### 可微模型及其线性化

在这一设定下, 可微模型通常是一个函数 $f\colon\mathbb R^p\times\mathbb R^d\to\mathbb R^k$, 其中 $\mathbb R^p$ 是参数空间, $\mathbb R^d$ 是输入空间, $\mathbb R^k$ 是输出空间. 定义由从 $\mathbb R^d$ 到 $\mathbb R^k$ 的函数组成的 Hilbert 空间 $\mathcal F$, 通常取 $L^2(\rho_x;\mathbb R^k)$, 其中 $\rho_x$ 是输入样本的分布. 考虑的函数 $h\colon\mathbb R^p\to\mathcal F$ 把参数向量映射为 predictor, 即 $h\colon w\mapsto f(w,\cdot)$.

在初始参数 $w_0\in\mathbb R^p$ 附近作一阶近似时, 参数化模型 $f(w,x)$ 化为以下线性模型, 也称 tangent model, 以 $\bar f$ 表示.

$$
\bar f(w,x)=f(w_0,x)+D_w f(w_0,x)(w-w_0).
\tag{6}
$$

**带 offset 的 kernel 方法. ** 对 square loss, 训练 affine 模型 (6) 等价于在变换后的变量 $(\tilde x,\tilde y)$ 上训练一个线性模型. 这里 $(x,y)$ 是原始的输入和目标输出.
$$
(\tilde x,\tilde y):=(D_w f(w_0,x),\,y-f(w_0,x)).
$$

当 $k=1$ 时, 这等价于使用 tangent kernel [17] 的 kernel 方法. 对两个输入 $x,x'\in\mathbb R^d$, 定义 $K\colon\mathbb R^d\times\mathbb R^d\to\mathbb R$ 为

$$
K(x,x')=D_w f(w_0,x)D_w f(w_0,x')^\top.
\tag{*}
$$



**两层神经网络. ** 对正整数 $m,d$, 考虑下列形式的模型 $h_m\colon(\mathbb R^d)^m\to\mathcal F$. 其中 $\alpha(m)>0$ 是 normalization factor, $w=(\theta_1,\cdots,\theta_m)$ 是由 $m$ 个参数块组成的向量, $\phi\colon\mathbb R^d\to\mathcal F$ 是光滑函数.
$$
h_m(w)=\alpha(m)\sum_{i=1}^m\phi(\theta_i).
$$



**定理.** 若用独立同分布的变量 $(\theta_i)_{i=1}^m$ 初始化, 且 $\mathbb E\phi(\theta_i)=0$, 并且 $D\phi$ 在初始化分布的 support 上不恒为零, 当 $m$ 足够大时有
$$
\mathbb E[\kappa_{h_m}(w_0)]\lesssim m^{-1/2}+(m\alpha(m))^{-1}.
$$

**Remark.** 因此, 只要 $m\to\infty$ 时 $m\alpha(m)\to\infty$, 这类模型就会进入 lazy regime.

**证明.** 这里以 $h$ 简写 $h_m$, 以 $\theta$ 表示与各 $\theta_i$ 同分布的通用参数块. 由 $\mathbb E\phi(\theta_i)=0$ 和各参数块独立可得 $\mathbb E\|h(w_0)\|^2=m\alpha(m)^2\mathbb E\|\phi(\theta)\|^2$.

由大数定律得到估计
$$
\frac1{m\alpha(m)^2}Dh(w_0)Dh(w_0)^\top
=\frac1m\sum_{i=1}^m D\phi(\theta_i)D\phi(\theta_i)^\top
\xrightarrow[m\to\infty]{}
\mathbb E[D\phi(\theta)D\phi(\theta)^\top].
$$

由于我们假设 $D\phi$ 在 $\theta$ 的 support 上不恒为零, 所以有

$$
\mathbb E\|Dh(w_0)\|^2
=\mathbb E\|Dh(w_0)Dh(w_0)^\top\|
\sim m\alpha(m)^2\|\mathbb E[D\phi(\theta)D\phi(\theta)^\top]\|.
$$

令 $u=(u_1,\cdots,u_m)$ 是参数空间里的方向, 各 $u_i\in\mathbb R^d$, 还有

$$
\begin{aligned}
\|D^2h(w_0)\|
&=\sup_{\substack{u\in(\mathbb R^d)^m\\\|u\|\le1}}
\alpha(m)\sum_{i=1}^m u_i^\top D^2\phi(\theta_i)u_i\\
&\le \alpha(m)\sup_{\theta_i}\|D^2\phi(\theta_i)\|
\le \alpha(m)\operatorname{Lip}(D\phi).
\end{aligned}
$$

由 $\kappa_{h_m}(w_0)$ 的定义以及上界 $\|h_m(w_0)-y^\star\|\le\|h(w_0)\|+\|y^\star\|$, 得到

$$
\mathbb E[\kappa_{h_m}(w_0)]\lesssim m^{-1/2}+(m\alpha(m))^{-1}.
$$



**极限 kernel 与 random features. ** 对于只有一个隐藏层的神经网络, tangent kernel 是一个 random feature kernel. 取 scaling $\alpha(m)=1/\sqrt m$, 使 kernel 在 $m\to\infty$ 时具有非退化的极限.

先只看第 \(j\) 个神经元. 设 \(d\) 是输入维度, \(m\) 是隐藏层宽度. \(a_j \in\mathbb R^d\) 是输入权重向量, \(b_j \in \R\) 是输出权重, \(x\) 是输入. 这个神经元对网络输出的贡献是 \[ \frac1{\sqrt m}b_j\sigma(a_j\cdot x). \]

把这个表达式分别对 \(a_j\) 和 \(b_j\) 求导. 记 \(g_{a_j}(x)\) 和 \(g_{b_j}(x)\) 为在初始化时算出的这两组梯度:
\[
\begin{aligned} g_{a_j}(x)&=\frac1{\sqrt m}b_j\sigma'(a_j\cdot x)\,x &&\text{(向量)},\\ g_{b_j}(x)&=\frac1{\sqrt m}\sigma(a_j\cdot x) &&\text{(标量)}. \end{aligned}
\]
把所有神经元的梯度拼起来. 记 \(g(x)\) 为网络在输入 \(x\) 上的完整参数梯度:
\[
 g(x)=\bigl( \underbrace{g_{a_1}(x),\cdots,g_{a_m}(x)}_{\text{输入权重的坐标}}, \underbrace{g_{b_1}(x),\cdots,g_{b_m}(x)}_{\text{输出权重的坐标}} \bigr).
\]
因此 $K_m(x,x')= g(x) \cdot g(x') = K_m^{(a)}(x,x')+K_m^{(b)}(x,x')$ . 其中
\[
\begin{aligned} K_m^{(a)}(x,x') &=\sum_{j=1}^m g_{a_j}(x)\cdot g_{a_j}(x') =\frac1m\sum_{j=1}^m b_j^2\sigma'(a_j\cdot x)\sigma'(a_j\cdot x')\,(x\cdot x'),\\[4pt] K_m^{(b)}(x,x') &=\sum_{j=1}^m g_{b_j}(x)\,g_{b_j}(x') =\frac1m\sum_{j=1}^m \sigma(a_j\cdot x)\sigma(a_j\cdot x'). \end{aligned}
\]
如果假设初始权重 $a_j$ 是从 $\mathbb R^d$ 上某个分布独立抽取的样本, 而 $b_j$ 是从 $\mathbb R$ 上某个分布独立抽取的样本, 那么这些是 random feature kernels [26]. 当 $m\to\infty$ 时, 它们收敛到下列 kernels, 其中 $a,b$ 是服从相应分布的随机权重.
$$
\begin{aligned}
K^{(a)}(x,x')&=\mathbb E_{(a,b)}
[(x\cdot x')b^2\sigma'(a\cdot x)\sigma'(a\cdot x')],\\
K^{(b)}(x,x')&=\mathbb E_a[\sigma(a\cdot x)\sigma(a\cdot x')].
\end{aligned}
$$

