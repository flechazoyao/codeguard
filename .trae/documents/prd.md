# CodeGuard · AI编码规范管控工作台 - 产品需求文档 (PRD)

## 1. 产品概述

**CodeGuard** 是一款面向开发团队的 AI 编码规范管控工作台，旨在通过可视化配置和智能检测，帮助团队统一编码标准、自动检测代码违规、一键生成 Trae AI 技能包（SKILL.md），从而提升代码质量和团队协作效率。

- **目标用户**：前端开发工程师、技术负责人、QA 团队
- **核心价值**：将编码规范从"文档约束"升级为"工具强制执行"，降低 code review 成本

## 2. 核心功能模块

### 2.1 功能概览

| 序号 | 页面名称 | 核心功能 |
|------|----------|----------|
| 1 | 首页 Dashboard | 数据大盘：校验统计卡片、违规趋势图表、功能快捷入口 |
| 2 | Skills 技能编辑器 | 可视化配置技能包：基础信息、组件白名单、Design Token、规则黑名单，实时预览并下载 SKILL.md |
| 3 | AI 代码校验台 | 左右分栏布局：Monaco 编辑器输入代码，右侧自动检测违规项并支持一键修复 |
| 4 | 规范模板库 | 内置多套预设模板（ArcoDesign 后台、ElementPlus、小程序），支持加载与编辑 |
| 5 | 使用教程页 | 图文演示技能包挂载到 Trae IDE 的完整流程与效果对比 |

### 2.2 页面详细功能

#### 2.2.1 首页 Dashboard 数据大盘

| 模块名称 | 功能描述 |
|----------|----------|
| 统计卡片区 | 今日校验次数、累计检测文件数、违规项总数、修复成功率（4个核心指标卡片） |
| 违规趋势图 | ECharts 折线/柱状混合图，展示近7天/30天违规趋势变化 |
| 违规类型分布 | 饼图/环形图展示各类违规占比（命名规范、样式硬编码、废弃 API 等） |
| 功能快捷入口 | 卡片式快捷导航至 Skills 编辑器、校验台、模板库、教程页 |
| 最近校验记录 | 表格展示最近10条校验记录，含文件名、违规数、状态 |

#### 2.2.2 Skills 技能可视化编辑器

| 模块名称 | 功能描述 |
|----------|----------|
| 基础信息配置 | 技能名称、版本号、描述、作者、适用框架（表单输入） |
| 组件白名单 | 可视化标签管理，支持添加/删除允许使用的 UI 组件 |
| Design Token 配置 | 键值对编辑器，配置颜色变量、间距变量、字体变量等样式 Token |
| 编码规则黑名单 | 规则列表管理，支持添加命名规范、API 禁用、代码模式等禁止规则 |
| 实时预览面板 | 右侧实时渲染 SKILL.md 文件内容预览 |
| 导出下载 | 一键生成并下载符合 Trae 规范的 SKILL.md 技能文件 |

#### 2.2.3 AI 代码校验台

| 模块名称 | 功能描述 |
|----------|----------|
| Monaco 代码编辑器 | 左侧编辑区，支持语法高亮、代码补全、多语言切换（JS/TS/Vue/HTML） |
| 违规检测结果 | 右侧面板，按严重程度分级显示检测到的违规项 |
| 违规详情展开 | 点击违规项可查看具体位置、违规说明、修复建议 |
| 一键修复功能 | 对可自动修复的违规项提供"一键修复"按钮 |
| 校验统计摘要 | 底部显示本次校验的总体统计数据 |

#### 2.2.4 规范模板库

| 模块名称 | 功能描述 |
|----------|----------|
| 模板卡片网格 | 展示所有内置模板的卡片式列表 |
| ArcoDesign 后台模板 | 预设 Arco Design Pro 规范配置 |
| ElementPlus 模板 | 预设 Element Plus 规范配置 |
| 小程序模板 | 预设微信小程序规范配置 |
| 自定义模板 | 支持用户保存当前配置为新模板 |
| 加载与编辑 | 点击模板加载到 Skills 编辑器进行二次编辑 |

#### 2.2.5 使用教程页

| 模块名称 | 功能描述 |
|----------|----------|
| 流程步骤图 | 分步展示：创建技能 → 配置规则 → 下载 SKILL → 挂载 Trae → 效果验证 |
| 截图演示区 | 每步骤配图/动画演示操作界面 |
| 效果对比展示 | 使用前/使用后的代码质量对比数据 |
| 常见问题 FAQ | 可折叠的 FAQ 列表 |

## 3. 核心用户流程

```mermaid
flowchart TD
    A[用户进入 CodeGuard] --> B{选择功能}
    B --> C[Dashboard 查看数据]
    B --> D[Skills 编辑器配置规则]
    B --> E[代码校验台检测代码]
    B --> F[模板库加载预设]
    B --> G[教程页学习使用]

    D --> D1[填写基础信息]
    D1 --> D2[配置组件白名单]
    D2 --> D3[设置 Design Token]
    D3 --> D4[定义编码规则黑名单]
    D4 --> D5[实时预览 SKILL.md]
    D5 --> D6[一键下载技能包]

    E --> E1[粘贴/编写代码]
    E1 --> E2[选择校验规则集]
    E2 --> E3[执行 AI 校验]
    E3 --> E4[查看违规报告]
    E4 --> E5[一键修复或手动调整]

    D6 --> H[挂载到 Trae IDE]
    H --> I[AI 编码时自动遵循规范]
```

## 4. 用户界面设计

### 4.1 设计风格

- **主色调**：科技蓝 `#165DFF`（主色）+ 翠绿 `#00B42A`（成功/修复）+ 热情橙 `#FF7D00`（警告）
- **背景色**：深色侧边栏 `#1D2129` + 浅色内容区 `#F2F3F5`
- **卡片风格**：圆角 8px，轻微阴影，毛玻璃效果点缀
- **字体**：系统默认字体栈，标题加粗，代码使用等宽字体
- **布局**：经典后台管理系统布局（左侧固定菜单 + 顶部导航 + 右侧内容区）
- **图标风格**：线性图标，统一 stroke-width
- **动效**：卡片入场渐显、数字滚动计数器、图表绘制动画

### 4.2 页面设计规格

| 页面 | 布局方式 | 核心组件 | 特色交互 |
|------|----------|----------|----------|
| Dashboard | 网格布局 | StatCard、ECharts 图表、QuickEntryCard | 数字滚动、图表动画 |
| Skills 编辑器 | 左右分栏 | FormEditor、TagManager、TokenEditor、PreviewPanel | 实时预览同步 |
| 代码校验台 | 左右分栏 | MonacoEditor、ViolationPanel、FixButton | 语法高亮、行内标记 |
| 模板库 | 网格卡片 | TemplateCard、PreviewModal | 卡片悬停效果 |
| 教程页 | 垂直流式 | StepTimeline、ComparisonTable、FAQAccordion | 步骤锚点导航 |

### 4.3 响应式设计

- 以桌面端为主（最小宽度 1280px）
- 内容区自适应宽度，左侧菜单固定 240px
- 图表容器响应式缩放

## 5. 数据模型设计

### 5.1 Skill 技能包数据结构

```typescript
interface SkillConfig {
  // 基础信息
  basicInfo: {
    name: string        // 技能名称
    version: string     // 版本号
    description: string // 描述
    author: string      // 作者
    framework: string   // 适用框架
  }
  // 组件白名单
  componentWhitelist: string[]
  // Design Token
  designTokens: {
    colors: Record<string, string>      // 颜色变量
    spacing: Record<string, string>     // 间距变量
    typography: Record<string, string>  // 字体变量
  }
  // 编码规则黑名单
  ruleBlacklist: CodingRule[]
}

interface CodingRule {
  id: string
  name: string          // 规则名称
  category: string      // 分类：naming/api/style/pattern
  severity: 'error' | 'warning' | 'info'  // 严重程度
  pattern: string       // 匹配模式/正则
  description: string   // 规则描述
  suggestion: string    // 修复建议
  enabled: boolean      // 是否启用
}
```

### 5.2 校验结果数据结构

```typescript
interface ValidationResult {
  fileId: string
  fileName: string
  language: string
  timestamp: number
  summary: {
    total: number       // 总检测数
    errors: number      // 错误数
    warnings: number    // 警告数
    infos: number       // 提示数
  }
  violations: Violation[]
}

interface Violation {
  id: string
  ruleId: string
  ruleName: string
  severity: 'error' | 'warning' | 'info'
  line: number
  column: number
  message: string
  suggestion: string
  autoFixable: boolean
}
```
