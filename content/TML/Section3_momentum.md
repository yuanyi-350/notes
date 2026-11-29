https://distill.pub/2017/momentum/



## 1. 力与势能满足梯度关系

#### 例子1. 重力模型

假设小球在曲面 $(x, y, h(x, y))$ 上, 取竖直向上为 $z$ 轴, 地表附近的重力势能为 $E(x, y, z) = (0, 0, mgz),$ 有
$$
F = -\nabla E = (0, 0, -mg).
$$
**Remark.** 这里的 $F$ 只表示重力场里受到的重力, 但是小球同时还受到支持力, 虽然支持力对做功无贡献.

**理解1.** 小球在 $x$ 点处可以近似为斜面, 斜率恰好和梯度相关.

小球受到支持力和重力两个力的合力作用, 受力方向为曲面的切向.

**理解2.(做功角度)** 小球沿曲面移动一小段 $(\delta x, \delta y)$，高度变化为 $\delta h = h_x\delta x + h_y \delta y = \nabla h\cdot\delta x.$

重力做的功为 $\delta W = -mg\,\delta h = -mg\,\nabla h \cdot \delta x = F \cdot \delta x.$



#### 例子2. 弹簧模型

弹簧劲度系数为 $k$，原点为平衡位置。弹性势能定义为 $E(x) = \frac{1}{2}kx^2.$

求梯度 : $F = -\frac{dE}{dx} = -kx.$ 为胡克定律



#### 一般推导 $F = -\nabla E$

设粒子质量为 $m$，位置为 $x(t)$，速度为 $\dot{x}(t)$，受力为 $F(x)$。总能量 $\mathcal{E}(t) = \underbrace{\tfrac{1}{2}m\|\dot{x}\|^2}_{\text{动能}} + \underbrace{E(x(t))}_{\text{势能}}$

对时间求导
$$
\frac{d\mathcal{E}}{dt}
= m\ddot{x}\cdot\dot{x} + \nabla E(x)\cdot\dot{x}
= \big(m\ddot{x} + \nabla E(x)\big)\cdot\dot{x}.
$$

代入牛顿第二定律 $m\ddot{x} = F(x)$ 得 $\frac{d\mathcal{E}}{dt} = \big(F(x) + \nabla E(x)\big)\cdot\dot{x}.$

要使它对所有可能的轨迹（即所有可能的 $\dot{x}$）都等于零，唯一的选择是括号内向量为零 $F(x) = -\nabla E(x)$

反过来，若 $F = -\nabla E$，则 $\frac{d\mathcal{E}}{dt} \equiv 0$，能量严格守恒。所以这是充要条件。



## 2. 加入摩擦：动量法的推导

现在把优化问题装进物理框架：令势能 $E := f$（损失函数），小球（参数点）受两个力：

$$
m\dot{v} = \underbrace{-\nabla f(x)}_{\text{势能力（坡的推力）}} \underbrace{-\ c\,v}_{\text{粘性摩擦力}},
\qquad
\dot{x} = v.
$$

验证能量衰减：

$$
\frac{d}{dt}\left[\frac{1}{2}m\|v\|^2 + f(x)\right]
= (m\dot{v} + \nabla f)\cdot v
= -c\|v\|^2 \le 0.
$$

**离散化：半隐式欧拉** , 取时间步长 $\Delta t$，
$$
v_{t+1} = v_t + \frac{\Delta t}{m}\Big(-\nabla f(x_t) - cv_t\Big),
\qquad
x_{t+1} = x_t + \Delta t\, v_{t+1}.
$$

定义每步位移 $z_t := \Delta t\, v_t$, 上式两边乘 $\Delta t$：

$$
z_{t+1} = \left(1 - \frac{c\Delta t}{m}\right)z_t - \frac{\Delta t^2}{m}\nabla f(x_t).
$$

引入记号 $\beta := 1 - \frac{c\Delta t}{m}, \quad \alpha := \frac{\Delta t^2}{m}$ , 得到

$$
\boxed{ z_{t+1} = \beta\, z_t - \alpha\,\nabla f(x_t)\\
x_{t+1} = x_t + z_{t+1}\ }
$$



### 数值稳定性

考虑无摩擦弹簧 $m\ddot{x} = -kx$，记 $\omega^2 = k/m$，比较两种离散化。

**显式欧拉**（用旧速度更新位置）：

$$
x_{t+1} = x_t + \Delta t\, v_t,\qquad
v_{t+1} = v_t - \Delta t\,\omega^2 x_t,
$$

状态转移矩阵

$$
A_{\text{显}} =
\begin{pmatrix} 1 & \Delta t \\ -\omega^2\Delta t & 1 \end{pmatrix},
\qquad
\det A_{\text{显}} = 1 + \omega^2\Delta t^2 > 1.
$$

特征值模长 $|\lambda| = \sqrt{1+\omega^2\Delta t^2} > 1$，轨迹螺旋向外发散，数值能量越算越大。

**半隐式（辛）欧拉**（先更新速度，再用新速度更新位置）：
$$
v_{t+1} = v_t - \Delta t\,\omega^2 x_t,\qquad
x_{t+1} = x_t + \Delta t\, v_{t+1},
$$

$$
A_{\text{辛}} =
\begin{pmatrix} 1-\omega^2\Delta t^2 & \Delta t \\ -\omega^2\Delta t & 1 \end{pmatrix},
\qquad
\det A_{\text{辛}} = 1.
$$

当 $\omega\Delta t < 2$ 时特征值为一对模长为 $1$ 的共轭复数，轨迹是**有界的椭圆**，能量不会发散。这正是物理引擎模拟振荡系统的标准做法，也解释了动量法更新顺序的来源。





## 3. 凸二次函数GD

$$
f(w) = \tfrac{1}{2}w^TAw - b^Tw, \qquad w \in \mathbf{R}^n.
$$

设 $A$ 对称且可逆，则最优解 $w^{\star}$ 为 $w^{\star} = A^{-1}b.$

由于 $\nabla f(w)=Aw - b$，迭代为 $w^{k+1}=w^{k}- \alpha (Aw^{k} - b).$

每个对称矩阵 $A$ 都有特征值分解：

$$
A=Q\ \text{diag}(\lambda_{1},\ldots,\lambda_{n})\ Q^{T},\qquad Q = [q_1,\ldots,q_n],
$$

并按惯例假设 $\lambda_i$ 从最小的 $\lambda_1$ 排到最大的 $\lambda_n$。做基变换 $x^{k} = Q^T(w^{k} - w^\star)$，迭代便分解为：

$$
\begin{aligned}
x_{i}^{k+1} & =x_{i}^{k}-\alpha \lambda_ix_{i}^{k} \\[0.4em]
&= (1-\alpha\lambda_i)x^k_i=(1-\alpha \lambda_i)^{k+1}x^0_i
\end{aligned}
$$

换回原空间 $w$，可以看到：

$$
w^k - w^\star = Qx^k=\sum_i^n x^0_i(1-\alpha\lambda_i)^k q_i
$$

这就是梯度下降的闭式解。

上式有一个简单的解释：$x^0$ 的每个元素是初始猜测的误差在 $Q$ 基下的分量。这样的误差共有 $n$ 个，每个都沿着自己孤独的路径走向极小值，以复利率 $1-\alpha\lambda_i$ 指数衰减。这个数越接近 $1$，收敛越慢。

对大多数步长而言，特征值最大的方向收敛最快。这引发了开局阶段的一次爆发式进步，随后，随着小特征值方向的挣扎逐渐显露，速度慢了下来。把每个特征空间的误差对损失的贡献写出来：

$$
f(w^{k})-f(w^{\star})=\sum(1-\alpha\lambda_{i})^{2k}\lambda_{i}[x_{i}^{0}]^2
$$

上述分析立刻给出了设置步长 $\alpha$ 的指导。为了收敛，每个 $|1-\alpha \lambda_i|$ 都必须严格小于 $1$。因此，所有可行的步长都落在区间：
$$
0<\alpha\lambda_i<2.
$$

整体收敛率由最慢的误差分量决定，而它必然对应 $\lambda_1$ 或 $\lambda_n$：

$$
\begin{aligned}\text{rate}(\alpha) & ~=~ \max_{i}\left|1-\alpha\lambda_{i}\right|
=  \max\left\{|1-\alpha\lambda_{1}|,~ |1-\alpha\lambda_{n}|\right\} \end{aligned}
$$

当 $\lambda_1$ 与 $\lambda_n$ 对应的速率相等时，整体速率最小, 得到:

$$
\begin{aligned}
\text{optimal } \alpha &= {\mathop{\text{argmin}}\limits_\alpha} ~\text{rate}(\alpha) =~\frac{2}{\lambda_{1}+\lambda_{n}}\\[1.4em]
\text{optimal rate} &= {\min_\alpha} ~\text{rate}(\alpha) =~\frac{\lambda_{n}/\lambda_{1}-1}{\lambda_{n}/\lambda_{1}+1}
\end{aligned}
$$

注意，比值 $\lambda_n/\lambda_1$ 决定了问题的收敛速率。称之为条件数 (condition number) $\kappa :=\frac{\lambda_n}{\lambda_1}$

## 4. 凸二次函数 momentum

设 $f(w)=\tfrac12 w^{\mathsf T}Aw-b^{\mathsf T}w,\quad A=A^{\mathsf T}\succeq 0,\quad A=\sum\limits_{i=1}^{n}\lambda_i q_iq_i^{\mathsf T}$ , 其中 ${q_i}$ 是标准正交特征向量系.

则极值点 $w^\star=A^{-1}b$ 存在唯一, 并
$$
 f(w)=f(w^\star)+\tfrac12 (w-w^\star)^{\mathsf T}A(w-w^\star) 
$$
于是 Loss 只依赖误差 $e:=w-w^\star$. 对 $e$ 在 $q_i$ 向量系中分解为 $e=\sum_i e_iq_i$。

- GD 的迭代在 $q_i$ 这组基下满足 \[ e_i^{k+1}=(1-\alpha\lambda_i)\,e_i^{k} \]

  因此 GD 的稳定域是 $\alpha < \dfrac2{\lambda_{\text{max}}}$

- 动量（文中写法 $z^{k+1}=\beta z^{k}-\nabla f(w^{k})$，$w^{k+1}=w^{k}+\alpha z^{k+1}$）的迭代在误差格式下
  $$
  \begin{cases}
  z^{k + 1} = \beta z^k - Ae^k \\
  e^{k + 1} = e^k + \alpha z^{k + 1}
  \end{cases}
  $$
  因此在 $q_i$ 这组基下满足
  \[
  \begin{pmatrix}y_i^{k}\\ x_i^{k}\end{pmatrix} =R(\lambda_i)^{k}\begin{pmatrix}y_i^{0}\\ x_i^{0}\end{pmatrix}, \qquad R(\lambda)=\begin{pmatrix}\beta & \lambda\\ -\alpha\beta & 1-\alpha\lambda\end{pmatrix}
  \]
  $R$ 的特征多项式为 \[ \sigma^{2}-\tau\sigma+\beta=0,\quad \tau=\operatorname{tr}R=1+\beta-\alpha\lambda \]

  \[
  \sigma_{\pm}=\frac{\tau\pm\sqrt{\tau^{2}-4\beta}}{2}
  \]
  于是 $x_i^{k}=c_1\sigma_{1}^{k}+c_2\sigma_{2}^{k}$ , 整体收敛率是 $\max{|\sigma_1|,|\sigma_2|}$。
  
  稳定域即实系数二次式两根都在单位圆内 $\iff \beta<1,\qquad 0<\alpha\lambda<2(1+\beta)$
  
  对全谱成立即 $\alpha<\dfrac{2(1+\beta)}{\lambda_{\max}}$。

动量把稳定步长放大了 $1+\beta$ 倍, $\beta\to1$ 时可用步长翻倍.



![momentum_stability](./figures/momentum_stability.png)



取最优参数时, 即希望 $\max\{ |\sigma_-|, |\sigma_+|\}$ 尽可能小, 因此
$$
\alpha\lambda_{\min}=(1-\sqrt\beta)^{2},\qquad \alpha\lambda_{\max}=(1+\sqrt\beta)^{2}
$$
两式相除消去 $\alpha$：

\[
\kappa=\frac{\lambda_{\max}}{\lambda_{\min}}=\left(\frac{1+\sqrt\beta}{1-\sqrt\beta}\right)^{2} \ \Longrightarrow\ \sqrt{\beta^{\star}}=\frac{\sqrt{\kappa}-1}{\sqrt{\kappa}+1}
\]
代回得 $\alpha^{\star}$ 解得
$$
\alpha^{\star}=\left(\frac{2}{\sqrt{\lambda_{\min}}+\sqrt{\lambda_{\max}}}\right)^{2},\qquad \beta^{\star}=\left(\frac{\sqrt{\lambda_{\max}}-\sqrt{\lambda_{\min}}}{\sqrt{\lambda_{\max}}+\sqrt{\lambda_{\min}}}\right)^{2},\qquad \text{rate}=\frac{\sqrt{\kappa}-1}{\sqrt{\kappa}+1}
$$
与 GD 的 $\alpha_{\text{GD}}^{\star}=\dfrac{2}{\lambda_{\min}+\lambda_{\max}}$、rate $=\dfrac{\kappa-1}{\kappa+1}$ 对比, 得出经验性结论 : 病态越重, 最优 $\alpha$ 越接近 GD 的两倍

这是因为 $\lambda_{\min}\ll\lambda_{\max}$ 时 $\alpha^{\star}*{\text{mom}}\approx 4/\lambda*{\max}=2\alpha^{\star}_{\text{GD}}$ , 而 $\beta^{\star}\to1$。

