# CodeGuard · AI编码规范管控工作台 - 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph Frontend[前端应用层 - Vue3 SPA]
        Router[Vue Router 路由管理]
        Store[Pinia 状态管理]
        Views[页面视图层]
        Components[公共组件层]
    end

    subgraph Pages[五大核心页面]
        P1[Dashboard 数据大盘]
        P2[Skills 技能编辑器]
        P3[AI 代码校验台]
        P4[规范模板库]
        P5[使用教程页]
    end

    subgraph CoreLibs[核心依赖库]
        Monaco[Monaco Editor]
        ECharts[ECharts 图表]
        EP[Element Plus UI]
        TW[TailwindCSS]
    end

    subgraph DataLayer[数据层]
        MockData[Mock 模拟数据]
        LocalStorage[本地持久化]
        SkillGen[SKILL.md 生成器]
    end

    Frontend --> Pages
    Pages --> CoreLibs
    Pages --> DataLayer
```

## 2. 技术栈说明

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue 3 | ^3.5.x | 渐进式前端框架（Composition API） |
| TypeScript | ~5.6.x | 类型安全 |
| Vite | ^7.1.x | 构建工具与开发服务器 |
| TailwindCSS | ^4.1.x | 原子化 CSS 框架 |
| Element Plus | ^2.11.x | UI 组件库 |
| Pinia | ^3.0.x | 状态管理 |
| Vue Router | ^4.5.x | 路由管理 |
| ECharts | ^6.0.x | 数据可视化图表 |
| Monaco Editor | latest | 代码编辑器（需新增安装） |
| file-saver | ^2.0.x | 文件下载（已有） |

## 3. 项目目录结构

```
src/
├── views/
│   └── codeguard/                    # CodeGuard 核心页面目录
│       ├── dashboard/                # 首页 Dashboard
│       │   ├── index.vue             # 主页面
│       │   ├── components/           # 页面子组件
│       │   │   ├── StatCards.vue     # 统计卡片组
│       │   │   ├── TrendChart.vue    # 违规趋势图
│       │   │   ├── ViolationPie.vue  # 违规类型分布图
│       │   │   ├── QuickEntries.vue  # 快捷入口
│       │   │   └── RecentRecords.vue # 最近校验记录
│       │   └── mock.ts              # Dashboard 模拟数据
│       │
│       ├── skills-editor/            # Skills 技能编辑器
│       │   ├── index.vue             # 主页面
│       │   ├── components/
│       │   │   ├── BasicInfoForm.vue     # 基础信息表单
│       │   │   ├── ComponentWhitelist.vue # 组件白名单
│       │   │   ├── TokenEditor.vue       # Design Token 编辑器
│       │   │   ├── RuleBlacklist.vue     # 规则黑名单
│       │   │   └── PreviewPanel.vue      # SKILL.md 预览面板
│       │   ├── composables/
│       │   │   └── useSkillGenerator.ts # SKILL.md 生成逻辑
│       │   └── types.ts              # 类型定义
│       │
│       ├── code-validator/           # AI 代码校验台
│       │   ├── index.vue             # 主页面
│       │   ├── components/
│       │   │   ├── CodeEditor.vue        # Monaco 编辑器封装
│       │   │   ├── ViolationPanel.vue    # 违规检测面板
│       │   │   └── ValidationSummary.vue # 校验统计摘要
│       │   ├── composables/
│       │   │   └── useCodeValidator.ts  # 代码校验逻辑
│       │   └── types.ts              # 类型定义
│       │
│       ├── template-library/         # 规范模板库
│       │   ├── index.vue             # 主页面
│       │   ├── components/
│       │   │   ├── TemplateCard.vue     # 模板卡片
│       │   │   └── TemplateDetail.vue   # 模板详情弹窗
│       │   └── templates/            # 内置模板数据
│       │       ├── arco-design.ts
│       │       ├── element-plus.ts
│       │       └── mini-program.ts
│       │
│       └── tutorial/                 # 使用教程页
│           ├── index.vue             # 主页面
│           └── components/
│               ├── StepTimeline.vue     # 步骤时间线
│               ├── EffectComparison.vue # 效果对比
│               └── FaqList.vue          # FAQ 列表
│
├── router/
│   └── modules/
│       └── codeguard.ts              # CodeGuard 路由模块
│
├── store/
│   └── modules/
│       └── codeguard.ts              # CodeGuard 状态管理
│
├── composables/
│   └── useMonacoEditor.ts            # Monaco Editor 封装
│
└── types/
    └── codeguard.ts                  # CodeGuard 全局类型定义
```

## 4. 路由定义

| 路由路径 | 页面名称 | 组件路径 |
|----------|----------|----------|
| `/codeguard/dashboard` | 首页 Dashboard | `views/codeguard/dashboard/index.vue` |
| `/codeguard/skills-editor` | Skills 技能编辑器 | `views/codeguard/skills-editor/index.vue` |
| `/codeguard/code-validator` | AI 代码校验台 | `views/codeguard/code-validator/index.vue` |
| `/codeguard/template-library` | 规范模板库 | `views/codeguard/template-library/index.vue` |
| `/codeguard/tutorial` | 使用教程页 | `views/codeguard/tutorial/index.vue` |

## 5. 状态管理设计 (Pinia Store)

```typescript
// store/modules/codeguard.ts
interface CodeGuardState {
  // 当前技能配置
  currentSkill: SkillConfig | null
  // 校验历史记录
  validationHistory: ValidationResult[]
  // 当前校验结果
  currentValidation: ValidationResult | null
  // 选中的模板
  selectedTemplate: string | null
  // 编辑器语言模式
  editorLanguage: string
}
```

## 6. 核心逻辑说明

### 6.1 SKILL.md 生成逻辑

Skills 编辑器的核心功能是将可视化配置转换为标准的 SKILL.md Markdown 文件：

1. 收集基础信息 → 生成 YAML front matter
2. 遍历组件白名单 → 生成允许组件列表
3. 遍历 Design Token → 生成样式变量规范表
4. 遍历规则黑名单 → 生成禁用规则清单
5. 拼接为完整的 Markdown 文档
6. 使用 file-saver 触发浏览器下载

### 6.2 代码校验逻辑

校验台的核心功能是基于规则集对代码进行静态分析：

1. 从 Store 或当前 Skills 配置加载规则集
2. 将用户输入的代码按行解析
3. 逐条规则匹配（正则/关键词/AST 简化分析）
4. 生成 Violation 数组，按严重程度排序
5. 对于可自动修复的规则，提供 fix 函数
6. 在 Monaco Editor 中标记违规行（装饰器/gutter marker）

### 6.3 模板系统

模板库提供预设的 SkillConfig 对象：

- 每个模板是一个完整的 `SkillConfig` 实例
- 点击"加载"将模板数据写入 Pinia Store
- 同时跳转到 Skills 编辑器页面进行二次编辑

## 7. 第三方依赖安装

需要新增安装的依赖：

```bash
pnpm add @monaco-editor/vue monaco-editor
```

## 8. 关键技术决策

| 决策点 | 选择方案 | 原因 |
|--------|----------|------|
| 代码编辑器 | Monaco Editor | VS Code 同款编辑器，生态成熟 |
| 图表库 | ECharts（项目已有） | 丰富的图表类型，中文文档完善 |
| 状态管理 | Pinia（项目已有） | Vue3 官方推荐，TypeScript 友好 |
| 文件下载 | file-saver（项目已有） | 浏览器端文件生成下载的标准方案 |
| UI 组件 | Element Plus（项目已有） | 与现有脚手架一致，减少学习成本 |
| 样式方案 | TailwindCSS（项目已有） | 快速原型开发，原子化 CSS |
