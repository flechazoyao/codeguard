/**
 * 快速入口配置
 * 已精简为 CodeGuard 相关入口
 */
import { WEB_LINKS } from '@/utils/constants'
import type { FastEnterConfig } from '@/types/config'

const fastEnterConfig: FastEnterConfig = {
  minWidth: 1200,
  applications: [
    {
      name: '数据大盘',
      description: 'CodeGuard 校验统计与趋势分析',
      icon: 'ri:dashboard-3-line',
      iconColor: '#165DFF',
      enabled: true,
      order: 1,
      routeName: 'CGDashboard'
    },
    {
      name: '技能编辑器',
      description: '可视化配置 SKILL 技能包',
      icon: 'ri:magic-line',
      iconColor: '#722ED1',
      enabled: true,
      order: 2,
      routeName: 'CGSkillsEditor'
    },
    {
      name: 'AI代码校验',
      description: '智能检测代码违规项并修复',
      icon: 'ri:code-s-slash-line',
      iconColor: '#F53F3F',
      enabled: true,
      order: 3,
      routeName: 'CGCodeValidator'
    },
    {
      name: '规范模板库',
      description: '加载预设编码规范模板',
      icon: 'ri:stack-line',
      iconColor: '#00B42A',
      enabled: true,
      order: 4,
      routeName: 'CGTemplateLibrary'
    },
    {
      name: '使用教程',
      description: '学习挂载技能到 Trae IDE',
      icon: 'ri:book-open-line',
      iconColor: '#FF7D00',
      enabled: true,
      order: 5,
      routeName: 'CGTutorial'
    },
    {
      name: '官方文档',
      description: 'Trae IDE 使用指南与开发文档',
      icon: 'ri:bill-line',
      iconColor: '#ffb100',
      enabled: true,
      order: 6,
      link: WEB_LINKS.DOCS
    }
  ],
  quickLinks: [
    {
      name: '登录',
      enabled: true,
      order: 1,
      routeName: 'Login'
    }
  ]
}

export default Object.freeze(fastEnterConfig)
