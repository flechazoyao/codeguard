/**
 * CodeGuard 状态管理
 * 管理技能配置、校验历史、编辑器状态等全局状态
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type {
  SkillConfig,
  ValidationResult,
  EditorLanguage,
  SkillBasicInfo,
  CodingRule,
  DesignTokens
} from '@/types/codeguard'

/** 默认基础信息 */
const defaultBasicInfo: SkillBasicInfo = {
  name: 'My Code Guard Skill',
  version: '1.0.0',
  description: 'AI编码规范管控技能包，自动检测并修复代码规范问题',
  author: 'Developer',
  framework: 'Vue3 + Element Plus'
}

/** 默认Design Token */
const defaultTokens: DesignTokens = {
  colors: {
    primary: '#165DFF',
    success: '#00B42A',
    warning: '#FF7D00',
    danger: '#F53F3F',
    'text-primary': '#1D2129',
    'text-secondary': '#4E5969',
    'bg-page': '#F2F3F5',
    'bg-white': '#FFFFFF',
    border: '#E5E6EB'
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px'
  },
  typography: {
    'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    'font-size-sm': '12px',
    'font-size-base': '14px',
    'font-size-lg': '16px',
    'font-size-xl': '20px',
    'font-weight-normal': '400',
    'font-weight-medium': '500',
    'font-weight-bold': '600'
  }
}

/** 默认规则黑名单 */
const defaultRules: CodingRule[] = [
  {
    id: 'rule-001',
    name: '禁止使用 var 声明',
    category: 'naming',
    severity: 'warning',
    pattern: '\\bvar\\s+\\w+\\s*=',
    description: '禁止使用 var 关键字声明变量，应使用 let 或 const',
    suggestion: '将 var 替换为 let 或 const',
    enabled: true,
    autoFixable: true,
    fixFn: 'replaceVarWithLet'
  },
  {
    id: 'rule-002',
    name: '禁止硬编码颜色值',
    category: 'style',
    severity: 'error',
    pattern: '(#[0-9a-fA-F]{3,8}|rgb\\(|rgba\\(|hsl\\()',
    description: '禁止在代码中直接使用硬编码的颜色值，应使用 Design Token 变量',
    suggestion: '将颜色值替换为对应的 CSS 变量或 Design Token',
    enabled: true,
    autoFixable: false
  },
  {
    id: 'rule-003',
    name: '禁止使用 console.log',
    category: 'pattern',
    severity: 'warning',
    pattern: 'console\\.log\\(',
    description: '生产代码中不应包含 console.log 调试语句',
    suggestion: '移除 console.log 或使用条件编译包裹',
    enabled: true,
    autoFixable: true,
    fixFn: 'removeConsoleLog'
  },
  {
    id: 'rule-004',
    name: '禁止使用 any 类型',
    category: 'naming',
    severity: 'warning',
    pattern: ':\\s*any[\\[;<>,\\s}]',
    description: 'TypeScript 中应避免使用 any 类型，应使用具体类型',
    suggestion: '将 any 替换为具体的类型定义',
    enabled: true,
    autoFixable: false
  },
  {
    id: 'rule-005',
    name: '组件命名规范（PascalCase）',
    category: 'naming',
    severity: 'error',
    pattern: '(export\\s+default\\s+(?!class|function)\\w+[a-z]\\w*|const\\s+\\w+[a-z]\\w*\\s*=)',
    description: 'Vue 组件名必须使用 PascalCase 命名规范',
    suggestion: '将组件名改为 PascalCase 格式，如 MyComponent',
    enabled: true,
    autoFixable: false
  },
  {
    id: 'rule-006',
    name: '禁止使用 v-html',
    category: 'security',
    severity: 'error',
    pattern: 'v-html=',
    description: 'v-html 存在 XSS 安全风险，应尽量避免使用',
    suggestion: '使用文本插值 {{ }} 或自定义组件替代 v-html',
    enabled: true,
    autoFixable: false
  }
]

/** 默认技能配置 */
function createDefaultSkillConfig(): SkillConfig {
  return {
    basicInfo: { ...defaultBasicInfo },
    componentWhitelist: [
      'ElButton',
      'ElInput',
      'ElSelect',
      'ElTable',
      'ElForm',
      'ElDialog',
      'ElMessage',
      'ElMessageBox',
      'ElCard',
      'ElTag',
      'ElTabs',
      'ElMenu',
      'ElBreadcrumb',
      'ElPagination',
      'ElSwitch'
    ],
    designTokens: JSON.parse(JSON.stringify(defaultTokens)),
    ruleBlacklist: JSON.parse(JSON.stringify(defaultRules))
  }
}

export const useCodeGuardStore = defineStore('codeguard', () => {
  // ==================== State ====================

  /** 当前技能配置 */
  const currentSkill = ref<SkillConfig>(createDefaultSkillConfig())

  /** 校验历史记录 */
  const validationHistory = ref<ValidationResult[]>([])

  /** 当前校验结果 */
  const currentValidation = ref<ValidationResult | null>(null)

  /** 选中的模板 ID */
  const selectedTemplateId = ref<string | null>(null)

  /** 编辑器语言模式 */
  const editorLanguage = ref<EditorLanguage>('javascript')

  /** 编辑器代码内容 */
  const editorCode = ref<string>('')

  /** 是否正在校验 */
  const isValidating = ref(false)

  // ==================== Getters ====================

  /** 启用的规则列表 */
  const enabledRules = computed(() =>
    currentSkill.value.ruleBlacklist.filter((rule) => rule.enabled)
  )

  /** 校验统计摘要 */
  const validationStats = computed(() => {
    if (!currentValidation.value) return { total: 0, errors: 0, warnings: 0, infos: 0 }
    return currentValidation.value.summary
  })

  /** 违规总数 */
  const totalViolations = computed(() => validationStats.value.total)

  /** 是否有错误级别违规 */
  const hasErrors = computed(() => validationStats.value.errors > 0)

  // ==================== Actions ====================

  /** 更新基础信息 */
  function updateBasicInfo(info: Partial<SkillBasicInfo>) {
    Object.assign(currentSkill.value.basicInfo, info)
  }

  /** 更新组件白名单 */
  function setComponentWhitelist(list: string[]) {
    currentSkill.value.componentWhitelist = [...list]
  }

  /** 添加组件到白名单 */
  function addComponentToWhitelist(comp: string) {
    if (!currentSkill.value.componentWhitelist.includes(comp)) {
      currentSkill.value.componentWhitelist.push(comp)
    }
  }

  /** 从白名单移除组件 */
  function removeComponentFromWhitelist(comp: string) {
    currentSkill.value.componentWhitelist = currentSkill.value.componentWhitelist.filter(
      (c) => c !== comp
    )
  }

  /** 更新 Design Tokens */
  function updateDesignTokens(tokens: Partial<DesignTokens>) {
    Object.assign(currentSkill.value.designTokens, tokens)
  }

  /** 添加编码规则 */
  function addRule(rule: CodingRule) {
    currentSkill.value.ruleBlacklist.push(rule)
  }

  /** 更新编码规则 */
  function updateRule(ruleId: string, updates: Partial<CodingRule>) {
    const index = currentSkill.value.ruleBlacklist.findIndex((r) => r.id === ruleId)
    if (index !== -1) {
      Object.assign(currentSkill.value.ruleBlacklist[index], updates)
    }
  }

  /** 删除编码规则 */
  function removeRule(ruleId: string) {
    currentSkill.value.ruleBlacklist = currentSkill.value.ruleBlacklist.filter(
      (r) => r.id !== ruleId
    )
  }

  /** 切换规则启用状态 */
  function toggleRule(ruleId: string) {
    const rule = currentSkill.value.ruleBlacklist.find((r) => r.id === ruleId)
    if (rule) {
      rule.enabled = !rule.enabled
    }
  }

  /** 加载技能配置（从模板） */
  function loadSkillConfig(config: SkillConfig) {
    currentSkill.value = JSON.parse(JSON.stringify(config))
  }

  /** 重置为默认配置 */
  function resetToDefault() {
    currentSkill.value = createDefaultSkillConfig()
  }

  /** 设置当前校验结果 */
  function setValidationResult(result: ValidationResult) {
    currentValidation.value = result
    validationHistory.value.unshift(result)
    // 最多保留50条记录
    if (validationHistory.value.length > 50) {
      validationHistory.value = validationHistory.value.slice(0, 50)
    }
  }

  /** 清空当前校验结果 */
  function clearValidationResult() {
    currentValidation.value = null
  }

  /** 设置编辑器语言 */
  function setEditorLanguage(lang: EditorLanguage) {
    editorLanguage.value = lang
  }

  /** 设置编辑器代码 */
  function setEditorCode(code: string) {
    editorCode.value = code
  }

  /** 设置选中模板 */
  function setSelectedTemplate(id: string | null) {
    selectedTemplateId.value = id
  }

  /** 设置校验中状态 */
  function setValidating(status: boolean) {
    isValidating.value = status
  }

  return {
    // State
    currentSkill,
    validationHistory,
    currentValidation,
    selectedTemplateId,
    editorLanguage,
    editorCode,
    isValidating,
    // Getters
    enabledRules,
    validationStats,
    totalViolations,
    hasErrors,
    // Actions
    updateBasicInfo,
    setComponentWhitelist,
    addComponentToWhitelist,
    removeComponentFromWhitelist,
    updateDesignTokens,
    addRule,
    updateRule,
    removeRule,
    toggleRule,
    loadSkillConfig,
    resetToDefault,
    setValidationResult,
    clearValidationResult,
    setEditorLanguage,
    setEditorCode,
    setSelectedTemplate,
    setValidating
  }
})
