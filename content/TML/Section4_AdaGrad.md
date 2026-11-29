## [AdaGrad](https://jmlr.org/papers/volume12/duchi11a/duchi11a.pdf)

**普通 GD 的问题.**

设最小化损失函数 \(f:\mathbb R^d\to\mathbb R\) , 基础学习率 \(\eta>0\) . 假设 \(t=1,2,\ldots\) 是步数, \(\theta_t\) 是第 \(t\) 次更新前的参数, \(g_t\in\mathbb R^d\) 是第 $t$ 步的梯度, 

\(g_t=\nabla f(\theta_t)\) , 普通 SGD 的更新是 \[ \theta_{t+1}=\theta_t-\eta g_t\],  对第 \(i\) 个坐标 \[ \theta_{t+1,i}=\theta_{t,i}-\eta g_{t,i}. \]

这里所有坐标共享同一个缩放系数 \(\eta\) , 但是不同参数的梯度可能差异很大 : 某些坐标经常出现大梯度, 另一些坐标只偶尔出现非零梯度.

**例子.** 令 \(x,y\in\mathbb R\) 是两个参数，目标函数为 $f(x,y)=\frac12(100x^2+y^2)$ , 令 \(\gamma>0\) 为 GD 的固定学习率.

最优点是 \((0,0)\)，梯度为 \[ \nabla f(x,y)=(100x,y). \] 选取起点 $(x_0,y_0)=(1,1).$ 则更新为
$$
\begin{aligned}
x_{k+1}&=x_k-\gamma100x_k=(1-100\gamma)x_k, \\
y_{k+1}&=y_k-\gamma y_k=(1-\gamma)y_k.
\end{aligned}
$$
所以 $x_k=(1-100\gamma)^k,\qquad y_k=(1-\gamma)^k.$ 因此学习率只能选择 $\gamma \in (0, 0.02)$ , 但是这样 $y_k$ 收敛速度很慢.



**改进 : AdaGrad**

对每个坐标 \(i\)，定义累计梯度平方 \[ s_{t,i}:=\sum\limits_{\tau=1}^{t}g_{\tau,i}^{\,2}. \] (初始化为\[ s_{0,i}=0\])

- 每一步先更新累计量 $s_{t,i}=s_{t-1,i}+g_{t,i}^{2}$
- 再更新参数 $\theta_{t+1,i} = \theta_{t,i} - \eta\frac{g_{t,i}}{\sqrt{s_{t,i}}+\varepsilon}$ 



**动机.** 先考虑一维凸函数 $f : \R \to \R$ , 令 \(u\in\mathbb R\) 为极小值点.

令 \(x_t\in\mathbb R\) 表示第 \(t\) 步的标量参数，\(g_t\in\mathbb R\) 表示该步的梯度。定义 \[ S_t:= \sum\limits_{s=1}^{t}g_s^2,\qquad S_0:=0. \]

暂时使用固定学习率 \(\alpha>0\) , 迭代为 \[ x_{t+1}=x_t-\alpha g_t. \]
$$
f(x_t)-f(u)\le g_t(x_t-u) = \frac{(x_t-u)^2-(x_{t+1}-u)^2}{2\alpha} + \frac{\alpha}{2}g_t^2.
$$
假设 \( |x_t-u|\le D,\quad t=1,\ldots,T \) 然后
$$
\sum_{t=1}^{T}(f(x_t)-f(u)) \le \sum_{t=1}^{T}g_t(x_t-u) 
\le \frac{(x_1-u)^2}{2\alpha} + \frac{\alpha}{2}S_T \le \frac{D^2}{2\alpha} + \frac{\alpha S_T}{2}
$$
当 \(S_T>0\) 时，最优选择为 $\alpha^\star=\frac{D}{\sqrt{S_T}}.$

但是此选择需提前知道训练结束时的 \(S_T\) , 因此选择动态学习率 $\alpha_t=\frac{\eta}{\sqrt{S_t}}$, 



**Thm.** 使用单减的学习率 $\alpha_t=\frac{\eta}{\sqrt{S_t}}$ , 迭代为 \[ x_{t+1}=x_t-\alpha_tg_t. \] 

有 $g_t(x_t-u) = \dfrac{(x_t-u)^2-(x_{t+1}-u)^2}{2\alpha_t} + \frac{\alpha_t}{2}g_t^2.$ 因此
$$
\begin{aligned}
\sum_{t=1}^{T}g_t(x_t-u) 
&= \sum_{t=1}^{T} \frac{(x_t-u)^2-(x_{t+1}-u)^2}{2\alpha_t} + \frac12\sum_{t=1}^{T}\alpha_tg_t^2 \\
&= \frac{1}{2\eta} \left[ \sqrt{S_1}(x_1-u)^2 +\sum_{t=2}^{T}(\sqrt{S_t}-\sqrt{S_{t-1}})(x_t-u)^2 -\sqrt{S_T}(x_{T+1}-u)^2 \right] + \frac{\eta}{2} \sum_{t=1}^{T} \frac{g_t^2}{\sqrt{S_t}} \\
&\le \frac{D^2}{2\eta} \sqrt{S_T} + \eta\sum_{t=1}^{T} \left(\sqrt{S_t}-\sqrt{S_{t-1}}\right) 
= \left(\frac{D^2}{2\eta}+\eta\right)\sqrt{S_T}
\end{aligned}
$$
假如 $f$ 是 $G$-Lipschitz 连续, 有 $|g_T| \le G, S_T \le G^2T$, 因此 \[ \sum\limits_{t=1}^{T}g_t(x_t-u)\le C\sqrt T. \] 因此 
\[
\min_{1\le t\le T}f(x_t)-f(u) \le  \frac1T\sum\limits_{t=1}^{T}\bigl(f(x_t)-f(u)\bigr) \le \frac{C}{\sqrt T}. 
\]






