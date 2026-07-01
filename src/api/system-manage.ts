import request from '@/utils/http'
import { AppRouteRecord } from '@/types/router'
import { isMockMode, mockGetMenuList } from '@/mock'

// 获取用户列表
export function fetchGetUserList(params: Api.SystemManage.UserSearchParams) {
  if (isMockMode) return Promise.resolve({ records: [], current: 1, size: 10, total: 0 } as any)

  return request.get<Api.SystemManage.UserList>({
    url: '/api/user/list',
    params
  })
}

// 获取角色列表
export function fetchGetRoleList(params: Api.SystemManage.RoleSearchParams) {
  if (isMockMode) return Promise.resolve({ records: [], current: 1, size: 10, total: 0 } as any)

  return request.get<Api.SystemManage.RoleList>({
    url: '/api/role/list',
    params
  })
}

// 获取菜单列表
export function fetchGetMenuList() {
  if (isMockMode) return mockGetMenuList()

  return request.get<AppRouteRecord[]>({
    url: '/api/v3/system/menus'
  })
}
