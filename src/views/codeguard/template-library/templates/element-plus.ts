/**
 * Element Plus 规范模板
 * 基于 Element Plus 组件库的编码规范配置
 */
import type { TemplateInfo } from '@/types/codeguard'

/** Element Plus 规范模板 */
export const elementPlusTemplate: TemplateInfo = {
  id: 'element-plus-standard',
  name: 'Element Plus 规范',
  description: '基于 Element Plus 的企业级前端编码规范，包含组件白名单、设计令牌和编码规则体系',
  icon: '⚡',
  tags: ['Element Plus', '企业级', 'Vue3', 'UI框架'],
  framework: 'Vue3 + Element Plus',
  config: {
    basicInfo: {
      name: 'Element Plus 规范',
      version: '1.0.0',
      description: 'Element Plus 企业级前端编码规范，统一团队 UI 组件使用标准和代码风格',
      author: 'CodeGuard',
      framework: 'Vue3 + Element Plus'
    },
    componentWhitelist: [
      'ElButton',
      'ElInput',
      'ElSelect',
      'ElTable',
      'ElForm',
      'ElDialog',
      'ElCard',
      'ElTabs',
      'ElMenu',
      'ElBreadcrumb',
      'ElPagination',
      'ElTag',
      'ElSwitch',
      'ElDrawer',
      'ElTooltip',
      'ElPopconfirm',
      'ElAvatar',
      'ElStatistic',
      'ElEmpty',
      'ElSpin',
      'ElAlert',
      'ElMessage',
      'ElMessageBox'
    ],
    designTokens: {
      colors: {
        // Element Plus 品牌色系
        primary: '#409EFF',
        'primary-light-3': '#79bbff',
        'primary-light-5': '#a0cfff',
        'primary-light-7': '#c6e2ff',
        'primary-light-8': '#d9ecff',
        'primary-light-9': '#ecf5ff',
        'primary-dark-2': '#337ecc',
        success: '#67C23A',
        'success-light-3': '#95d475',
        'success-light-5': '#b3e19d',
        'success-light-9': '#f0f9eb',
        warning: '#E6A23C',
        'warning-light-3': '#eebe77',
        'warning-light-5': '#f3d19e',
        'warning-light-9': '#fdf6ec',
        danger: '#F56C6C',
        'danger-light-3': '#f89898',
        'danger-light-5': '#fab6b6',
        'danger-light-9': '#fef0f0',
        info: '#909399',
        'info-light-3': '#b1b3b8',
        'info-light-9': '#f4f4f5',
        // 文字色
        'text-primary': '#303133',
        'text-regular': '#606266',
        'text-secondary': '#909399',
        'text-placeholder': '#c0c4cc',
        // 背景色
        'bg-page': '#f2f3f5',
        'bg-white': '#ffffff',
        // 边框色
        border: '#dcdfe6',
        'border-light': '#e4e7ed',
        'border-lighter': '#ebeef5',
        'border-extra-light': '#f2f6fc'
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px'
      },
      typography: {
        'font-family':
          '"Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "微软雅黑", Arial, sans-serif',
        'font-size-extra-small': '12px',
        'font-size-small': '13px',
        'font-size-base': '14px',
        'font-size-medium': '16px',
        'font-size-large': '18px',
        'font-size-extra-large': '20px',
        'font-weight-primary': '500',
        'font-weight-secondary': '100',
        'line-height-primary': '24px'
      }
    },
    ruleBlacklist: [
      {
        id: 'el-rule-001',
        name: '禁止使用 var 声明变量',
        category: 'naming' as const,
        severity: 'warning',
        pattern: '\\bvar\\s+\\w+\\s*=',
        description: '禁止使用 var 关键字声明变量，Element Plus 项目应使用 let 或 const',
        suggestion: '将 var 替换为 let 或 const 以符合 ES6+ 规范',
        enabled: true,
        autoFixable: true,
        fixFn: 'replaceVarWithLet'
      },
      {
        id: 'el-rule-002',
        name: '禁止硬编码颜色值',
        category: 'style' as const,
        severity: 'error',
        pattern: '(#[0-9a-fA-F]{3,8}|rgb\\(|rgba\\(|hsl\\()',
        description:
          '禁止在代码中直接使用硬编码的颜色值，必须使用 Element Plus CSS 变量或 SCSS 变量',
        suggestion: '将颜色值替换为 var(--el-color-primary) 等 Element Plus 变量',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'el-rule-003',
        name: '禁止使用 console.log',
        category: 'pattern' as const,
        severity: 'warning',
        pattern: 'console\\.log\\(',
        description: '生产代码中不应包含 console.log 调试语句',
        suggestion: '移除 console.log 或使用环境变量控制日志输出',
        enabled: true,
        autoFixable: true,
        fixFn: 'removeConsoleLog'
      },
      {
        id: 'el-rule-004',
        name: '组件命名必须使用 PascalCase',
        category: 'naming' as const,
        severity: 'error',
        pattern:
          '(export\\s+default\\s+(?!class|function)\\w+[a-z]\\w*|const\\s+\\w+[a-z]\\w*\\s*=)',
        description: 'Vue 组件名必须使用 PascalCase 命名规范，与 Element Plus 组件命名风格一致',
        suggestion: '将组件名改为 PascalCase 格式，如 UserTable、FormDialog',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'el-rule-005',
        name: '禁止使用 v-html',
        category: 'security' as const,
        severity: 'error',
        pattern: 'v-html=',
        description: 'v-html 存在 XSS 安全风险，Element Plus 提供了安全的文本渲染方案',
        suggestion: '使用 ElText 组件或纯文本插值 {{ }} 替代 v-html',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'el-rule-006',
        name: '禁止使用 any 类型',
        category: 'naming' as const,
        severity: 'warning',
        pattern: ':\\s*any[\\[;<>,\\s}]',
        description: 'TypeScript 中应避免使用 any 类型，保持类型安全',
        suggestion: '将 any 替换为具体的类型定义，必要时使用 unknown 配合类型守卫',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'el-rule-007',
        name: 'Props 必须定义类型',
        category: 'naming' as const,
        severity: 'error',
        pattern: 'props\\s*:\\s*(Array|Object|String|Number|Boolean)(\\[\\])?',
        description: '组件 Props 必须使用 TypeScript 接口或类型进行完整定义',
        suggestion: '使用 interface 定义 Props 类型并通过 defineProps<T>() 泛型传入',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'el-rule-008',
        name: '样式优先使用 CSS 变量',
        category: 'style' as const,
        severity: 'warning',
        pattern: '--el-[a-z-]+\\s*:\\s*[^;]+;\\s*[a-z-]+\\s*:\\s*#[0-9a-fA-F]',
        description: '自定义样式应复用 Element Plus CSS 变量以保持主题一致性',
        suggestion: '使用 var(--el-color-xxx)、var(--el-font-size-xxx) 等变量',
        enabled: true,
        autoFixable: false
      }
    ]
  }
}
