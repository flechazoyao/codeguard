/**
 * CodeGuard 路由模块
 * AI编码规范管控工作台 - 5大核心页面路由定义
 */
import { AppRouteRecord } from '@/types/router'

export const codeguardRoutes: AppRouteRecord = {
  name: 'CodeGuard',
  path: '/codeguard',
  component: '/index/index',
  meta: {
    title: 'CodeGuard',
    icon: 'ri:shield-check-line',
    roles: ['R_SUPER', 'R_ADMIN']
  },
  children: [
    {
      path: 'dashboard',
      name: 'CGDashboard',
      component: '/codeguard/dashboard',
      meta: {
        title: '数据大盘',
        icon: 'ri:dashboard-3-line',
        keepAlive: false,
        fixedTab: true
      }
    },
    {
      path: 'skills-editor',
      name: 'CGSkillsEditor',
      component: '/codeguard/skills-editor',
      meta: {
        title: '技能编辑器',
        icon: 'ri:magic-line',
        keepAlive: false
      }
    },
    {
      path: 'code-validator',
      name: 'CGCodeValidator',
      component: '/codeguard/code-validator',
      meta: {
        title: 'AI代码校验',
        icon: 'ri:code-s-slash-line',
        keepAlive: false
      }
    },
    {
      path: 'template-library',
      name: 'CGTemplateLibrary',
      component: '/codeguard/template-library',
      meta: {
        title: '规范模板库',
        icon: 'ri:stack-line',
        keepAlive: false
      }
    },
    {
      path: 'tutorial',
      name: 'CGTutorial',
      component: '/codeguard/tutorial',
      meta: {
        title: '使用教程',
        icon: 'ri:book-open-line',
        keepAlive: false
      }
    }
  ]
}
