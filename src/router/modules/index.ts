import { AppRouteRecord } from '@/types/router'
import { codeguardRoutes } from './codeguard'
import { exceptionRoutes } from './exception'

/**
 * 导出所有模块化路由
 * 仅保留 CodeGuard 核心页面和异常处理路由
 */
export const routeModules: AppRouteRecord[] = [codeguardRoutes, exceptionRoutes]
