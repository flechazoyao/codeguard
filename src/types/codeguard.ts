/**
 * CodeGuard 全局类型定义
 * AI编码规范管控工作台 - 核心数据结构
 */

// ==================== 技能配置相关 ====================

/** 基础信息 */
export interface SkillBasicInfo {
  /** 技能名称 */
  name: string
  /** 版本号 */
  version: string
  /** 描述 */
  description: string
  /** 作者 */
  author: string
  /** 适用框架 */
  framework: string
}

/** Design Token 设计变量 */
export interface DesignTokens {
  /** 颜色变量 */
  colors: Record<string, string>
  /** 间距变量 */
  spacing: Record<string, string>
  /** 字体变量 */
  typography: Record<string, string>
}

/** 编码规则 */
export interface CodingRule {
  id: string
  /** 规则名称 */
  name: string
  /** 分类：naming/api/style/pattern */
  category: RuleCategory
  /** 严重程度 */
  severity: 'error' | 'warning' | 'info'
  /** 匹配模式/正则表达式 */
  pattern: string
  /** 规则描述 */
  description: string
  /** 修复建议 */
  suggestion: string
  /** 是否启用 */
  enabled: boolean
  /** 是否可自动修复 */
  autoFixable?: boolean
  /** 自动修复函数名（内部使用） */
  fixFn?: string
}

/** 规则分类枚举 */
export type RuleCategory = 'naming' | 'api' | 'style' | 'pattern' | 'security' | 'performance'

/** 完整的技能配置 */
export interface SkillConfig {
  basicInfo: SkillBasicInfo
  componentWhitelist: string[]
  designTokens: DesignTokens
  ruleBlacklist: CodingRule[]
}

// ==================== 校验结果相关 ====================

/** 违规项 */
export interface Violation {
  id: string
  ruleId: string
  ruleName: string
  severity: 'error' | 'warning' | 'info'
  line: number
  column: number
  message: string
  suggestion: string
  autoFixable: boolean
  /** 原始代码行内容 */
  sourceLine?: string
}

/** 校验摘要 */
export interface ValidationSummary {
  total: number
  errors: number
  warnings: number
  infos: number
}

/** 完整校验结果 */
export interface ValidationResult {
  fileId: string
  fileName: string
  language: string
  timestamp: number
  summary: ValidationSummary
  violations: Violation[]
}

// ==================== 模板相关 ====================

/** 模板信息 */
export interface TemplateInfo {
  id: string
  name: string
  description: string
  icon: string
  tags: string[]
  framework: string
  config: SkillConfig
}

// ==================== Dashboard 统计数据 ====================

/** 统计卡片数据 */
export interface StatCardData {
  label: string
  /** i18n 翻译 key */
  labelKey?: string
  value: number
  icon: string
  trend: 'up' | 'down' | 'stable'
  trendValue: string
  color: string
}

/** 趋势图数据点 */
export interface TrendDataPoint {
  date: string
  violations: number
  fixed: number
}

/** 违规类型分布数据 */
export interface ViolationTypeDist {
  name: string
  value: number
  color: string
}

/** 最近校验记录 */
export interface RecentRecord {
  id: string
  fileName: string
  violations: number
  status: 'passed' | 'warning' | 'failed'
  timestamp: string
}

// ==================== 编辑器相关 ====================

/** 支持的语言模式 */
export type EditorLanguage = 'javascript' | 'typescript' | 'vue' | 'html' | 'css' | 'json'

/** 语言选项配置 */
export const LANGUAGE_OPTIONS: { label: string; value: EditorLanguage }[] = [
  { label: 'JavaScript', value: 'javascript' },
  { label: 'TypeScript', value: 'typescript' },
  { label: 'Vue', value: 'vue' },
  { label: 'HTML', value: 'html' },
  { label: 'CSS', value: 'css' },
  { label: 'JSON', value: 'json' }
]

// ==================== 教程步骤 ====================

/** 教程步骤 */
export interface TutorialStep {
  step: number
  title: string
  description: string
  icon: string
  detail: string
}
