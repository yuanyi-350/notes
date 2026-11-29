**定义 6.1 (Armijo 准则)** 设 $d^k$ 是点 $x^k$ 处的下降方向, 若
$$
f\left(x^k+\alpha d^k\right) \le f\left(x^k\right)+c_1 \alpha \nabla f\left(x^k\right)^{\mathrm{T}} d^k,
$$

则称步长 $\alpha$ 满足 Armijo 准则, 其中 $c_1 \in(0,1)$ 是一个常数.

```python
def line_search_armijo(f, grad, x, p,
                       c1=1e-4, rho=0.5, alpha=1.0, max_iter=20):
    f_val, g_val = f(x), grad(x)
    slope = np.dot(g_val, p) # 因为 p 是下降方向, 所以 slope 必须是负数
    for _ in range(max_iter):
        x_new = x + alpha * p
        f_new = f(x_new)

        # Armijo : f(x + alpha*p) <= f(x) + c1 * alpha * slope
        if f_new <= f_val + c1 * alpha * slope:
            return alpha
        alpha *= rho # 不满足 Armijo 说明步子迈太大了, 应缩小步长 (Backtracking)
    return alpha
```



**定义 6.3 (Wolfe 准则)** 设 $d^k$ 是点 $x^k$ 处的下降方向, 若
$$
\begin{aligned}
& f\left(x^k+\alpha d^k\right) \le f\left(x^k\right)+c_1 \alpha \nabla f\left(x^k\right)^{\mathrm{T}} d^k \\
& \nabla f\left(x^k+\alpha d^k\right)^{\mathrm{T}} d^k \ge c_2 \nabla f\left(x^k\right)^{\mathrm{T}} d^k
\end{aligned}
$$

则称步长 $\alpha$ 满足 Wolfe 准则, 其中 $c_1, c_2 \in(0,1)$ 为给定的常数且 $c_1<c_2$ .

```python
def line_search_wolfe(f, grad, x, p,
                      c1=1e-4, c2=0.9, alpha = 1.0, max_iter=20):
    alpha_min, alpha_max = 0, np.inf

    f_val, g_val = f(x), grad(x)
    slope = np.dot(g_val, p) # p 是下降方向, slope 应是负数

    for _ in range(max_iter):
        x_new = x + alpha * p
        f_new = f(x_new)
        g_new = grad(x_new)

        # 如果不满足 Armijo, 说明步子迈大了, 得缩得更小
        # Armijo : f_new <= f_old + c1 * alpha * slope
        if f_new > f_val + c1 * alpha * slope:
            alpha_max = alpha
            alpha = (alpha_min + alpha_max) / 2
            continue

        # 如果不满足曲率 (还在陡坡上), 说明步子迈小了, 得伸得更长
        # Curvature Condition : g_new.T @ p >= c2 * slope
        # 其中 slope 为负数, 上式说明 x_new 处导数更平缓
        if np.dot(g_new, p) < c2 * slope:
            alpha_min = alpha
            alpha = 2 * alpha if alpha_max == np.inf\
               else (alpha_min + alpha_max) / 2
            continue
        return alpha
    return alpha
```



---

**SD 方法** :

-  初始点 $x_0$ , 计算出 $x_0$ 处的梯度 $g_0$ 和 Hessen 矩阵 $G_0$ , 计算出 $d_0 = - g_0$
- 下一个点 $x_1 = x_0 + d_0$, 计算出 $x_1$ 处的梯度 $g_1$ 和 Hessen 矩阵 $G_1$ , 计算出 $d_1 = - g_1$



**Newton 方法** :
$$
f\left(x_k+d\right)=f_k+g_k^T d+\frac12 d^T G_k d + o\left(\|d\|^2\right)
$$


其中 $d=x-x_k$ .在点 $x_k$ 的邻域内, 用二次函数 $q_k(d) := f_k+g_k^T d+\frac12 d^T G_k d$ 近似 $f\left(x_k+d\right)$ , 求解问题

$$
\arg\min q_k(d)=f_k+g_k^T d+\frac12 d^T G_k d
$$


若 $G_k$ 正定, 则方程组 $G_k d=-g_k$

-  初始点 $x_0$ , 计算出 $x_0$ 处的梯度 $g_0$ 和 Hessen 矩阵 $G_0$ , 计算出 $G_0d_0 = - g_0$
- 下一个点 $x_1 = x_0 + d_0$, 计算出 $x_1$ 处的梯度 $g_1$ 和 Hessen 矩阵 $G_1$ , 计算出 $G_1d_1 = - g_1$



拟牛顿法的原理在于用 $H_k$ 近似 $G_k^{-1}$, 这样就可以用 $d_1 = H_k g_1$ 的 $O(n^2)$ 复杂度, 而非 $G_1 d_1 = -g_1$ 的 $O(n^3)$ 复杂度

**拟牛顿条件** : 记 $s_k = x_{k+1}-x_k, y_k =g_{k+1}-g_k$
$$
\begin{aligned}
g\left(x_k\right) &= g\left(x_{k+1}\right)+G_{k+1}\left(x_k-x_{k+1}\right)+O\left(\left\|x_k-x_{k+1}\right\|^2\right) \\
\implies G_{k+1} s_k &= y_k+O\left(\left\|s_k\right\|^2\right)
\end{aligned}
$$
拟牛顿条件为 $\boxed{H_{k+1} y_k= s_k}$

**SR1 方法** : 待定 $H_{k+1}=H_k+\beta u u^T, \quad u \in \R^n, \beta \in \R .$

将 $H_{k+1}$ 代入拟 Newton 条件, 得 $H_k y_k+\beta u u^T y_k=s_k,$


即有 $s_k-H_k y_k=\beta u u^T y_k$ , 这意味着 $u$ 与 $s_k-H_k y_k$ 共线, 从而存在 $\gamma \in \R$ , 使得 $u=\gamma\left(s_k-H_k y_k\right)$


代入得

$$
s_k-H_k y_k=\beta \gamma^2\left(s_k-H_k y_k\right)\left[\left(s_k-H_k y_k\right)^T y_k\right] .
$$

由此得 $\beta \gamma^2=\dfrac1{\left(s_k-H_k y_k\right)^T y_k}$ , 最终得到 SR1 :

$$
\boxed{H_{k+1}^{SR 1}=H_k+\frac{\left(s_k-H_k y_k\right)\left(s_k-H_k y_k\right)^T}{\left(s_k-H_k y_k\right)^T y_k}}
$$

$$
s_k=H_k y_k+\beta u u^T y_k+\gamma v v^T y_k .
$$

**DFP 方法** :  待定 $H_{k+1}=H_k+\beta u u^T + \gamma vv^T, \quad u, v \in \R^n, \beta, \gamma \in \R .$

将上式代入拟 Newton 方程, 得 $\boxed{s_k=H_k y_k+\beta u u^T y_k+\gamma v v^T y_k}$

注意这里 $u, v$ 的选择是不唯一的.这里取
$$
u=s_k, \beta u^T y_k=1 \implies \beta=\frac1{u^T y_k} \\
v=H_k y_k, \gamma v^T y_k=-1 \implies \gamma=-\frac1{v^T y_k}
$$


得 DFP 公式

$$
\boxed{H_{k+1}^{DFP}=H_k+\frac{s_k s_k^T}{s_k^T y_k}-\frac{H_k y_k y_k^T H_k}{y_k^T H_k y_k}}
$$
**BFGS 方法** :

构造一个正定矩阵 $B_{k+1}$ 作为 $G_{k+1}$ 的近似, 这样下降方向 $d_{k+1}$ 由方程组 $B_{k+1} d=-g_{k+1}$, 通过数学方式计算出
$$
H_{k+1} := B_{k + 1}^{-1} \approx G_{k+1}^{-1}
$$
即知 $d=-H_{k+1} g_{k+1}$.

考虑 $B_k$ 的秩 2 修正公式 $B_{k+1}=B_k+\beta u u^T+\gamma v v^T,$ 这里应有 $y_k = B_ks_k + \beta uu^T s_k + \gamma vv^T s_k$ , 可得关于矩阵 $B_k$ 的 BFGS 公式

$$
B_{k+1}^{BFGS}=B_k+\frac{y_k y_k^T}{y_k^T s_k}-\frac{B_k s_k s_k^T B_k}{s_k^T B_k s_k}
$$
记 $u = y_k, v = B_ks_k$ , $\beta = \dfrac1{y_k^Ts_k}, \gamma = -\dfrac1{s_k^TB_ks_k}$

记 $U= (y, v) \in \R^{n \times 2}, \quad C=\left(\begin{array}{cc}
\beta & 0 \\
0 & \gamma
\end{array}\right)$ , 从而 $B_{k + 1} = B_k + UCU^T$ , 从而其逆为
$$
B_{k+1}^{-1} = B_k^{-1} - B_k^{-1} U\left(C^{-1}+U^T B_k^{-1} U\right)^{-1} U^T B_k^{-1}
$$
 这一步用到 Shermann-Morrison-Woodbury 公式 : 若 $1+v^T A^{-1} u \triangleq \sigma \neq 0$ , 则

$$
\left(A+u v^T\right)^{-1}=A^{-1}-\frac1\sigma A^{-1} u v^T A^{-1} .
$$
其中 $B_k^{-1}U = (B_k^{-1}y_k, s_k)$ , $M := C^{-1}+U^T B_k^{-1} U = \left(\begin{array}{cc}
1 / \rho+y^T H y & 1 / \rho \\
1 / \rho & 0
\end{array}\right)$

$M^{-1}=\left(\begin{array}{cc}
0 & \rho \\
\rho & -\left(1 / \rho+y^T H y\right) \rho^2
\end{array}\right)$ , 至此得到
$$
\boxed{H_{k+1}=\left(I-\rho s y^{\top}\right) H\left(I-\rho y s^{\top}\right)+\rho s s^{\top}, \quad \rho=\frac1{y^{\top} s}}
$$



**BB 方法** : 一般进行负梯度迭代 $x_{k+1}=x_k-\alpha_k g_k,$

类似拟 Newton 方法, 将 Hesse矩阵 $G_k$ 和 Hesse 逆矩阵 $G_k^{-1}$ 的近似矩阵 $B_k$ 和 $H_k$ 分别取为 $\alpha^{-1} I$ 和 $\alpha I$ , 使得拟 Newton 条件在 2 范数意义下取极小, 即要求 $\alpha_k$ 为

$$
\alpha_{k,1}=\arg \min _{\alpha>0}\left\|\alpha^{-1} s_{k-1}-y_{k-1}\right\|_2^2 \\
\alpha_{k,2}=\arg \min _{\alpha>0}\left\|s_{k-1}-\alpha y_{k-1}\right\|_2^2,
$$


这里 $s_{k-1}=x_k-x_{k-1}, y_{k-1}=g_k-g_{k-1}$ .解这两个二次极小值问题.并把相应的解分别记为 $\alpha_k^{BB 1}$ 和 $\alpha_k^{BB 2}$ , 可得

$$
\alpha_k^{BB 1}=\frac{s_{k-1}^T s_{k-1}}{s_{k-1}^T y_{k-1}}, \quad \alpha_k^{BB 2}=\frac{s_{k-1}^T y_{k-1}}{y_{k-1}^T y_{k-1}} .
$$

---

共轭梯度法 (CG) : 求解正定二次函数 $f(x)=\frac12 x^{\mathrm{T}} G x - b^{\mathrm{T}} x$ 的极小值, 即相当于求解 $Gx = b$ 线性方程组.

**定理 4.5 (子空间扩展定理)** 设 $d_0, d_1, \cdots, d_{n-1}$ 为 $G$ 共轭向量组, 由任意 $x_0$ 出发, 依次沿直线 $x_k+\alpha d_k$ 作精确线搜索得 $\alpha_k(k=0, \cdots$ ,  $n-1)$ , 则
$$
g_k^{\mathrm{T}} d_j=0, \quad j=0, \cdots, k-1,
$$

其中 \(g_k=\nabla f(x_k)\)

**证明.** 略

**CG 方法如何选取下降方向?**

第一步取 $d_0=-g_0$ . 假定之前的下降方向依次是 $d_0, d_1, \cdots, d_{k-1}$ , 两两 $G$ 共轭.

下求第 $k$ 步下降方向 $d_k$ , 其应满足

1. 与 $-g_k$ 梯度方向近似, 以便于梯度下降
2. 使其与 $d_0, d_1, \cdots, d_{k-1}$ 共轭, 共轭梯度.

因此待定 $d_k = -g_k + \sum\limits_{i=0}^{k-1} \xi_i d_i$ 使得 $d_k^T G d_j=0, \quad j=0, \cdots, k-1 .$

解得 $\xi_j = \dfrac{g_k^T G d_j}{d_j^T G d_j}, \quad j=0, \cdots, k-1 .$
$$
\text{分子} = \frac1{\alpha_k} g_k^T G\left(x_{j+1}-x_j\right) = \frac1{\alpha_k} g_k^T \left(g_{j+1}-g_j\right)
$$
其中 $g_j=-d_j+\sum\limits_{i=0}^{j-1} \xi_i^{(j-1)} d_i$ , 再由 定理4.5 知 $g_k^T g_j=0, \quad j=0, \cdots, k-1,$ 从而
$$
g_k^{\mathrm{T}}\left(g_{j+1}-g_j\right)=
\begin{cases}
0, & j=0, \cdots, k-2, \\
g_k^T g_k, & j=k-1 .
\end{cases}
$$

至此
$$
d_k=-g_k+\beta_{k-1} d_{k-1} , \quad \beta_{k - 1}= \dfrac{g_k^Tg_k}{g_{k-1}^T g_{k-1}}, \quad g_k = Gx_k -b \tag{*}
$$




**实际算法.**

注意到 $r_k = b - G x_k = - \nabla f(x_k) = - g_k$ , 下面用残差代替梯度.

从任意 \(x_0\) 出发, 初始化残差和方向 \[ r_0=b-Gx_0,\quad d_0=r_0. \]

对于 \(k=0,1,\cdots\), 重复:

1. 计算沿当前方向的最优步长 $\alpha_k = \dfrac{r_k^Tr_k}{d_k^TGd_k}$ , 并更新位置和残差
   $$
   x_{k+1}=x_k+\alpha_kd_k, \quad r_{k+1}=r_k-\alpha_kGd_k
   $$

2. 构造下一步方向 $d_{k+1}=r_{k+1}+\beta_kd_k$, 根据共轭性算出 $\beta_k= \dfrac{r_{k+1}^Tr_{k+1}}{r_k^Tr_k}$ (具体计算见上面 (*) 式)

```python
def cg(A, b, tol=1e-10, max_iter=None):
    """使用 CG 求解 Ax = b，要求 A 为实对称正定矩阵。

    tol: residual 的绝对容差
    max_iter: 最大迭代次数，默认等于问题维度
    """
    b = np.asarray(b, dtype=float)
    if max_iter is None:
        max_iter = len(b)

    x = np.zeros_like(b)  # 初始解
    r = b - A @ x        # residual
    p = r.copy()         # 初始搜索方向
    rr = r @ r           # residual 范数的平方

    for _ in range(max_iter):
        if np.sqrt(rr) <= tol:
            break

        Ap = A @ p
        alpha = rr / (p @ Ap)      # 沿搜索方向的步长

        x = x + alpha * p         # 更新解
        r = r - alpha * Ap        # 更新 residual

        rr_new = r @ r
        beta = rr_new / rr         # 构造下一个共轭方向的系数
        p = r + beta * p
        rr = rr_new

    return x
```





**应用.**

1. 求解大型线性方程组 \[ Ax=b \] 的迭代方法. (类似梯度下降中, 只在乎方向大概对. 求矩阵逆复杂度 $O(N^3)$ 不可接受, 但是此算法只算 $Av$ 复杂度 $O(N^2)$ 可接受)
2. 稀疏对称矩阵求解线性方程组(算 $Av$ 复杂度为 $O(m + n) = O(m)$, 其中 $m$ 个非零元)



**Remark.** 对于对称正定系统 \(Gx=b\), 两者都可以求解对应的二次优化问题 \[ \min_x f(x)=\frac12x^TGx-b^Tx. \]

- 假设第 $k$ 步, GD 采用精确线搜索沿负梯度前进 \[ d_k=-g_k,\quad x_{k+1}=x_k+\alpha_kd_k. \]

  线搜索结束后, \[ g_{k+1}^Td_k=0, \] 说明当前位置沿 \(d_k\) 已经最优.

-  但下一步沿新方向 \(d_{k+1}=-g_{k+1}\) 移动时, \[ g_{k+2}^Td_k = g_{k+1}^Td_k+\alpha_{k+1}d_{k+1}^TGd_k = \alpha_{k+1}d_{k+1}^TGd_k\] 通常不为零.

  意味改变了 $d_k$ 方向上的最优性.

如果二次函数的等高线是非常狭长的椭圆, GD 就容易在谷底两侧来回折返, 前进得很慢.

CG 要求 \[ d_{k+1}^TGd_j=0,\quad j\le k. \] 因此, 新的一步不会改变旧方向上的最优性.

**收敛速度分析.** 记 $\kappa=\frac{\lambda_{\max}(G)}{\lambda_{\min}(G)}$ , 令 \[ e_k=x_k-x_*,\] 使用能量范数 \[ \|e\|_G=\sqrt{e^TGe}. \]

精确线搜索的 GD 有经典误差界 \[ \|e_k\|_G \le \left(\frac{\kappa-1}{\kappa+1}\right)^k\|e_0\|_G, \] 而 CG 满足 \[ \|e_k\|_G \le 2\left(\frac{\sqrt{\kappa}-1}{\sqrt{\kappa}+1}\right)^k\|e_0\|_G. \]

当条件数较大时, GD 和 CG 达到相同精度 $\varepsilon$ 的最坏情况迭代次数分别为 $O\!\left(\kappa\log\frac1\varepsilon\right), O\!\left(\sqrt{\kappa}\log\frac1\varepsilon\right).$

