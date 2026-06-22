/**
 * Skills 编辑器类型定义
 * 复用全局 CodeGuard 类型，导出编辑器专用类型
 */
export type {
  SkillConfig,
  SkillBasicInfo,
  DesignTokens,
  CodingRule,
  RuleCategory
} from '@/types/codeguard'

/** 编辑器 Tab 类型 */
export type EditorTab = 'basic' | 'whitelist' | 'tokens' | 'rules'

/** 规则分类显示名称映射 */
export const RULE_CATEGORY_LABELS: Record<string, string> = {
  naming: '命名规范',
  api: 'API 规范',
  style: '代码风格',
  pattern: '模式规范',
  security: '安全规范',
  performance: '性能优化'
}

/** 严重程度显示名称映射 */
export const SEVERITY_LABELS: Record<string, string> = {
  error: '错误',
  warning: '警告',
  info: '提示'
}

/** 严重程度对应的标签颜色 */
export const SEVERITY_COLORS: Record<string, string> = {
  error: '#F53F3F',
  warning: '#FF7D00',
  info: '#165DFF'
}

/** 框架选项 */
export const FRAMEWORK_OPTIONS = [
  { label: 'Vue3 + Element Plus', value: 'Vue3 + Element Plus' },
  { label: 'React + Ant Design', value: 'React + Ant Design' },
  { label: 'Angular + NG-ZORRO', value: 'Angular + NG-ZORRO' },
  { label: '原生 JavaScript', value: 'JavaScript' },
  { label: 'TypeScript 通用', value: 'TypeScript' }
]
