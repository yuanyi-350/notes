import type { SiteConfig } from './src/types.ts'

export const siteConfig: SiteConfig = {
  title: '课程笔记',
  groups: [
    { id: 'analysis', title: '分析学' },
    { id: 'computational-mathematics', title: '计算数学' },
    { id: 'machine-learning', title: '机器学习' },
    { id: 'miscellaneous', title: '杂谈' },
  ],
  courses: [
    {
      id: 'real-analysis',
      title: '实变函数',
      group: 'analysis',
      notesDirectory: 'content/real-analysis',
      routePrefix: 'real-',
      chapters: {
        '1': '依测度收敛',
        '2': 'Lebesgue 积分',
        '3': 'Lebesgue 密度定理',
        '4': '单调函数的 Lebesgue 微分定理',
        '5': '绝对连续函数与 Lp 空间',
      },
      entries: {
        'Section0_依测度Cauchy列.md': { title: '依测度 Cauchy 列' },
        'Section1_Lebesgue_Integration.md': { title: 'Lebesgue 积分' },
        'Section3_Lebesgue密度定理.md': { title: 'Lebesgue 密度定理' },
        'Section4_单调函数Lebesgue定理.md': { title: '单调函数的 Lebesgue 微分定理' },
        'Section5_绝对连续函数Lebesgue定理.md': { title: '绝对连续函数的 Lebesgue 微分定理' },
        'Section5.5_Lp空间.md': { title: 'Lp 空间' },
      },
    },
    {
      id: 'probability',
      title: '概率论',
      group: 'analysis',
      notesDirectory: 'content/probability',
      routePrefix: 'probability-',
      chapters: {
        '1': 'σ 代数', '2': '测度与概率空间', '3': '随机变量与分布',
        '4': '期望、条件期望与独立性', '5': '尾事件', '6': '特征函数',
        '7': '大数定律', '8': '中心极限定理',
      },
      entries: {
        'Section1_σ_Algebra.md': { title: 'σ 代数' },
        'Section2_measure.md': { title: '测度与概率空间' },
        'Section3_RandomVariables_Distribution.md': { title: '随机变量与分布' },
        'Section4.0_Expectation_Variance.md': { title: '期望与方差' },
        'Section4.1_Conditional_Expectation(MeasureTheory).md': { title: '条件期望（测度论）' },
        'Section4.2_Independence.md': { title: '独立性' },
        'Section4.3_Multivariate_Normal_Distribution.md': { title: '多元正态分布' },
        'Section5_Tail_Events.md': { title: '尾事件' },
        'Section6_CharacteristicFunctions.md': { title: '特征函数' },
        'Section7_LLN.md': { title: '大数定律' },
        'Section8_CLT.md': { title: '中心极限定理' },
      },
    },
    {
      id: 'advanced-algebra',
      title: '高等代数',
      group: 'computational-mathematics',
      notesDirectory: 'content/advanced-algebra',
      routePrefix: 'algebra-',
      chapters: {
        '1': '双线性型与内积空间', '2': '谱定理', '3': '群',
        '4': 'PID 上的有限生成模', '5': '矩阵标准型', '6': '张量积',
        '7': '交错代数与外代数',
      },
      entries: {
        'Section1.1 非退化双线性型_伴随形式.md': { title: '非退化双线性型与伴随形式' },
        'Section1.2 辛形式_实内积空间_复内积空间(酉空间).md': { title: '辛形式、实内积空间与复内积空间' },
        'Section2 实矩阵自伴正交对角化_复矩阵正规算子谱分解.md': { title: '实矩阵自伴正交对角化与复矩阵正规算子谱分解' },
        'Section3 群.md': { title: '群' },
        'Section4 FG_module_over_PID.md': { title: 'PID 上的有限生成模' },
        'Section5.1 有理标准型.md': { title: '有理标准型' },
        'Section5.2 Jordan标准型.md': { title: 'Jordan 标准型' },
        'Section6 Tensor Product.md': { title: '张量积' },
        'Section7 交错代数_外代数.md': { title: '交错代数与外代数' },
      },
    },
    {
      id: 'optimization',
      title: '最优化',
      group: 'computational-mathematics',
      notesDirectory: 'content/optimization',
      routePrefix: 'optimization-',
      chapters: {
        '1': '梯度', '2': '对偶问题', '3': '约束最优化与 KKT 条件',
      },
      entries: {
        'Section1_梯度.md': { title: '梯度' },
        'Section2_对偶问题.md': { title: '对偶问题' },
        'Section3_约束最优化_KKT.md': { title: '约束最优化与 KKT 条件' },
      },
    },
    {
      id: 'numerical-analysis',
      title: '数值分析',
      group: 'computational-mathematics',
      notesDirectory: 'content/numerical-analysis',
      routePrefix: 'numerical-',
      chapters: {
        '1': '插值与逼近', '2': '数值积分', '3': '非线性方程求解',
        '4': '快速傅里叶变换', '5': '常微分方程数值解',
      },
    },
    {
      id: 'cs336',
      title: 'CS336',
      group: 'machine-learning',
      routePrefix: 'cs336-',
      chapters: {
        'deep-learning': 'Deep Learning',
        'ai-infra': 'AI Infra',
      },
      resources: [
        {
          id: 'llm-basics', title: 'CS336 LLM from Scratch · Basics', chapter: 'deep-learning',
          url: 'https://github.com/yuanyi-350/llm-from-scratch-assignment1-basics',
        },
        {
          id: 'llm-systems', title: 'CS336 LLM from Scratch · Systems', chapter: 'ai-infra',
          url: 'https://github.com/yuanyi-350/lcpu-llm-from-scratch-assignment2-systems',
        },
      ],
    },
    {
      id: 'cs285',
      title: 'CS285',
      group: 'machine-learning',
      notesDirectory: 'content/cs285',
      routePrefix: 'cs285-',
      chapters: {
        'rl': 'Reinforcement Learning',
      },
      entries: {
        'section-3-PolicyGradients_ActorCritic.md': {
          title: 'Policy Gradients and Actor-Critic', number: '1', chapter: 'rl',
          resources: ['cs285-rl'],
          sourceUrl: 'http://rail.eecs.berkeley.edu/deeprlcourse/static/sections/section-3.pdf',
        },
        'section-5-Off-Policy.md': {
          title: 'Advanced Policy Gradients', number: '2', chapter: 'rl',
          resources: ['cs285-rl'],
          sourceUrl: 'http://rail.eecs.berkeley.edu/deeprlcourse/static/sections/section-5.pdf',
        },
      },
      resources: [
        {
          id: 'cs285-rl', title: 'CS285 RL 2026', chapter: 'rl',
          url: 'https://github.com/yuanyi-350/CS285_RL_2026',
        },
      ],
    },
    {
      id: 'tml',
      title: 'TML',
      group: 'machine-learning',
      notesDirectory: 'content/TML',
      routePrefix: 'tml-',
      chapters: {
        '1': '核方法', '2': 'Lazy Training', '3': '动量法', '4': 'AdaGrad',
      },
      entries: {
        'Section1_kernel_method.md': { title: '核方法' },
        'Section2_lazy_training.md': { title: 'Lazy Training' },
        'Section3_momentum.md': { title: '动量法' },
        'Section4_AdaGrad.md': { title: 'AdaGrad' },
      },
    },
    {
      id: 'geometry-topology',
      title: '几何与拓扑',
      group: 'miscellaneous',
      notesDirectory: 'content/geometry-topology',
      routePrefix: 'topology-',
      chapters: {
        '1': '拓扑空间与基', '2': '极限点与连续映射', '3': '商空间',
        '4': '连通性与紧致性', '5': '自由群', '6': '基本群与覆叠空间',
        '7': 'Seifert–van Kampen 定理',
      },
      entries: {
        'Section1_Topology_Space_and_Basis.md': { title: '拓扑空间与基' },
        'Section2_Limit_Point.md': { title: '极限点与连续映射' },
        'Section3_Quotient.md': { title: '商空间' },
        'Section4_Connect_Compact.md': { title: '连通性与紧致性' },
        'Section5_TopologyDimension.md': { title: '自由群' },
        'Section6_TheFundamentalGroup_CoveringMap.md': { title: '基本群与覆叠空间' },
        'Section7_TheSeifert-vanKampenTheorem.md': { title: 'Seifert–van Kampen 定理' },
      },
    },
  ],
}
