/**
 * 微信小程序开发规范模板
 * 基于微信小程序原生开发和 Taro 框架的编码规范配置
 */
import type { TemplateInfo } from '@/types/codeguard'

/** 微信小程序规范模板 */
export const miniProgramTemplate: TemplateInfo = {
  id: 'wechat-mini-program',
  name: '微信小程序开发规范',
  description:
    '微信小程序原生及 Taro 框架开发规范，包含组件白名单、小程序专属设计令牌和性能优化规则',
  icon: '📱',
  tags: ['微信小程序', 'Taro', '移动端', '跨平台'],
  framework: '微信小程序原生 + Taro',
  config: {
    basicInfo: {
      name: '微信小程序开发规范',
      version: '1.0.0',
      description:
        '微信小程序开发编码规范，涵盖原生小程序和 Taro 框架的最佳实践，确保应用性能和用户体验',
      author: 'CodeGuard',
      framework: '微信小程序原生 + Taro'
    },
    componentWhitelist: [
      'view',
      'text',
      'image',
      'scroll-view',
      'swiper',
      'swiper-item',
      'icon',
      'rich-text',
      'button',
      'checkbox',
      'checkbox-group',
      'form',
      'input',
      'picker',
      'slider',
      'switch',
      'textarea',
      'navigator',
      'audio',
      'video',
      'map',
      'canvas',
      'cover-view',
      'cover-image',
      'open-data',
      'web-view'
    ],
    designTokens: {
      colors: {
        // 微信品牌色
        primary: '#07C160',
        'primary-dark': '#06AD56',
        'primary-light': '#1AD36D',
        // 功能色
        success: '#07C160',
        warning: '#FA9D3B',
        warning_light: '#FFB340',
        danger: '#FA5151',
        danger_light: '#E03E3E',
        info: '#10AEFF',
        // 文字色（小程序规范）
        'text-primary': '#000000',
        'text-secondary': '#576B95',
        'text-tertiary': '#B2B2B2',
        'text-placeholder': '#CBCBCB',
        'text-white': '#FFFFFF',
        // 背景色
        'bg-page': '#ededed',
        'bg-white': '#ffffff',
        'bg-gray': '#f7f7f7',
        // 边框色
        border: '#e5e5e5',
        'border-light': '#dddddd'
      },
      spacing: {
        xs: '8rpx',
        sm: '16rpx',
        md: '24rpx',
        lg: '32rpx',
        xl: '48rpx',
        xxl: '64rpx'
      },
      typography: {
        'font-family': '-apple-system-font, Helvetica Neue, Helvetica, sans-serif',
        'font-size-xs': '20rpx',
        'font-size-sm': '24rpx',
        'font-size-base': '28rpx',
        'font-size-lg': '32rpx',
        'font-size-xl': '36rpx',
        'font-size-xxl': '44rpx',
        'font-weight-normal': '400',
        'font-weight-medium': '500',
        'font-weight-bold': '700',
        'line-height-base': '1.4'
      }
    },
    ruleBlacklist: [
      {
        id: 'mp-rule-001',
        name: '禁止使用 window/document 对象',
        category: 'api' as const,
        severity: 'error',
        pattern: '\\b(window|document)\\.',
        description: '小程序环境中不存在 window 和 document 对象，应使用 wx API 或 Taro API 替代',
        suggestion: '使用 wx.getSystemInfoSync()、Taro.createSelectorQuery() 等小程序专用 API',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'mp-rule-002',
        name: 'setData 数据必须为简单对象',
        category: 'api' as const,
        severity: 'error',
        pattern: 'this\\.setData\\([^)]*\\)',
        description: 'setData 参数应为扁平的简单对象，避免传递深层嵌套数据结构',
        suggestion: '拆分 setData 调用，每次只更新必要的数据字段，避免大数据量传输',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'mp-rule-003',
        name: '图片组件必须指定 mode 属性',
        category: 'style' as const,
        severity: 'warning',
        pattern: '<image(?![^>]*mode=)',
        description: '<image> 组件必须设置 mode 属性以控制图片缩放裁剪方式',
        suggestion: '根据需求设置 mode="aspectFill"、"widthFix" 或 "aspectFit" 等模式',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'mp-rule-004',
        name: '避免频繁调用 setData',
        category: 'performance' as const,
        severity: 'warning',
        pattern: 'this\\.setData\\(',
        description: '频繁调用 setData 会影响渲染性能，应合并数据更新操作',
        suggestion: '将多次 setData 合并为一次调用，或在 requestAnimationFrame 中批量处理',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'mp-rule-005',
        name: '页面数据不超过 100KB',
        category: 'performance' as const,
        severity: 'error',
        pattern: 'data\\s*:\\s*\\{',
        description: '页面 data 对象大小不应超过 100KB，否则影响页面加载性能',
        suggestion: '将大体积数据存储到 globalData 或 Storage 中，按需加载',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'mp-rule-006',
        name: '自定义组件名使用 kebab-case',
        category: 'naming' as const,
        severity: 'error',
        pattern: '[A-Z][a-zA-Z]*Component',
        description: '小程序自定义组件名称应使用 kebab-case 格式（短横线连接）',
        suggestion: '将组件名改为 kebab-case 格式，如 user-card、product-list',
        enabled: true,
        autoFixable: false
      },
      {
        id: 'mp-rule-007',
        name: '禁止使用同步 API 阻塞主线程',
        category: 'performance' as const,
        severity: 'warning',
        pattern: '\\.(getStorageSync|getSystemInfoSync|getFileInfoSync|getStorageInfoSync)\\(',
        description: '同步 API 会阻塞主线程渲染，应优先使用异步版本',
        suggestion: '将同步 API 替换为对应的异步版本（去掉 Sync 后缀），使用 async/await 处理',
        enabled: true,
        autoFixable: false
      }
    ]
  }
}
