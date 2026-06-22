/**
 * Arco Design Pro 后台管理规范模板
 * 基于 Arco Design Vue 组件库的编码规范配置
 */
import type { TemplateInfo } from '@/types/codeguard'

/** ArcoDesign 规范模板 */
export const arcoDesignTemplate: TemplateInfo = {
  id: 'arco-design-pro',
  name: 'Arco Design Pro 后台规范',
  description:
    '基于字节跳动 Arco Design Pro 的后台管理系统编码规范，包含组件白名单、设计令牌和编码规则',
  icon: '🎨',
  tags: ['Arco Design', '后台管理', 'Vue3', '企业级'],
  framework: 'Vue3 + Arco Design',
  config: {
    basicInfo: {
      name: 'Arco Design Pro 后台规范',
      version: '1.0.0',
      description: 'Arco Design Pro 后台管理系统编码规范，统一团队开发标准，提升代码质量和可维护性',
      author: 'CodeGuard',
      framework: 'Vue3 + Arco Design'
    },
    componentWhitelist: [
      'AButton',
      'AInput',
      'ATable',
      'AForm',
      'AModal',
      'ACard',
      'ATabs',
      'AMenu',
      'ABreadcrumb',
      'APagination',
      'ATag',
      'ASwitch',
      'ADrawer',
      'ATooltip',
      'APopconfirm',
      'AAvatar',
      'AStatistic',
      'AEmpty',
      'ASpin',
      'AAlert'
    ],
    designTokens: {
      colors: {
        // Arco Design 品牌色系
        primary: '#165DFF',
        'primary-light': '#4080FF',
        'primary-hover': '#3491FF',
        'primary-active': '#0958E0',
        success: '#00B42A',
        'success-light': '#009A29',
        warning: '#FF7D00',
        'warning-light': '#FF9200',
        danger: '#F53F3F',
        'danger-light': '#CB2636',
        // 功能色
        link: '#165DFF',
        'link-hover': '#3491FF',
        // 文字色
        'text-primary': '#1D2129',
        'text-secondary': '#4E5969',
        'text-tertiary': '#86909C',
        'text-quaternary': '#C9CDD4',
        // 背景色
        'bg-page': '#F2F3F5',
        'bg-white': '#FFFFFF',
        'bg-secondary': '#F7F8FA',
        // 边框色
        border: '#E5E6EB',
        'border-focus': '#165DFF'
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        xxl: '48px'
      },
      typography: {
        'font-family':
          '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',
        'font-size-xs': '12px',
        'font-size-sm': '13px',
        'font-size-base': '14px',
        'font-size-lg': '16px',
        'font-size-xl': '20px',
        'font-size-xxl': '24px',
        'font-weight-normal': '400',
        'font-weight-medium': '500',
        'font-weight-semibold': '600',
        'line-height-tight': '1.25',
        'line-height-base': '1.5715'
      }
    },
    ruleBlacklist: [
      {
        id: 'arco-rule-001',
        name: '禁止使用 var 声明变量',
        category: 'naming' as const,
        severity: 'warning',
        pattern: '\\bvar\\s+\\w+\\s*=',
        description: '禁止使用 var 关键字声明变量，Arco Design 项目应使用 let 或 const',
        suggestion: '将 var 替换为 let 或 const 以符合现代 JavaScript 规范',
        enabled: true,
        autoFixable: true,
        fixFn: 'replaceVarWithLet'
      },
      {
        id: 'arco-rule-002',
        name: '禁止硬编码颜色值',
        category: 'style' as const,
        severity: 'error',
        pattern: '(#[0-9a-fA-F]{3,8}|rgb\\(|rgba\\(|hsl\\()',
        description:
          '禁止在代码中直接使用硬编码的颜色值，必须使用 Arco Design CSS 变量或 Design Token',
        suggestion: '将颜色值替换为 var(--color-primary-6) 等 Arco Design 变量',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'arco-rule-003',
        name: '禁止使用 console.log',
        category: 'pattern' as const,
        severity: 'warning',
        pattern: 'console\\.log\\(',
        description: '生产代码中不应包含 console.log 调试语句',
        suggestion: '移除 console.log 或使用条件编译包裹调试代码',
        enabled: true,
        autoFixable: true,
        fixFn: 'removeConsoleLog'
      },
      {
        id: 'arco-rule-004',
        name: '组件命名必须使用 PascalCase',
        category: 'naming' as const,
        severity: 'error',
        pattern:
          '(export\\s+default\\s+(?!class|function)\\w+[a-z]\\w*|const\\s+\\w+[a-z]\\w*\\s*=)',
        description: 'Vue 组件名必须使用 PascalCase 命名规范，与 Arco Design 组件风格保持一致',
        suggestion: '将组件名改为 PascalCase 格式，如 UserProfile、DataTablePanel',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'arco-rule-005',
        name: '禁止使用 v-html',
        category: 'security' as const,
        severity: 'error',
        pattern: 'v-html=',
        description: 'v-html 存在 XSS 安全风险，Arco Design 提供了安全的富文本替代方案',
        suggestion: '使用 Arco Design 的 ATypography 组件或纯文本插值替代 v-html',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'arco-rule-006',
        name: '禁止使用 any 类型',
        category: 'naming' as const,
        severity: 'warning',
        pattern: ':\\s*any[\\[;<>,\\s}]',
        description: 'TypeScript 中应避免使用 any 类型，降低类型安全风险',
        suggestion: '将 any 替换为具体的类型定义或 unknown',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'arco-rule-007',
        name: 'Props 必须定义类型',
        category: 'naming' as const,
        severity: 'error',
        pattern: 'defineProps\\(\\{[^}]*type:\\s*\\w+[^}]*\\}',
        description: '组件 Props 必须使用 TypeScript 泛型或完整的类型定义',
        suggestion: '使用 defineProps<T>() 泛型语法或完整 PropType 定义',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'arco-rule-008',
        name: '样式必须使用 CSS 变量',
        category: 'style' as const,
        severity: 'warning',
        pattern: '(color|background|border-color|font-size):\\s*[^;]+;',
        description: '样式属性值应优先使用 Arco Design CSS 变量或主题变量',
        suggestion: '使用 var(--color-xxx)、var(--size-xxx) 等变量替代硬编码值',
        enabled: true,
        autoFixable: false
      }
    ]
  }
}
