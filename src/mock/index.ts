/**
 * GitHub Pages 静态部署 Mock 数据模块
 *
 * 由于 GitHub Pages 为纯静态环境，无法请求真实后端接口。
 * 本模块在 VITE_MOCK_MODE=true 时生效，拦截所有 API 请求并返回模拟数据。
 */

/** Mock 模式开关 */
export const isMockMode = import.meta.env.VITE_MOCK_MODE === 'true'

// ==================== Mock 数据定义 ====================

/** 模拟 Token */
const MOCK_TOKEN = 'github-pages-mock-token-' + Date.now()
const MOCK_REFRESH_TOKEN = 'github-pages-mock-refresh-token-' + Date.now()

/** 账号角色映射 */
const ACCOUNT_ROLES: Record<string, string[]> = {
  Super: ['R_SUPER'],
  Admin: ['R_ADMIN'],
  User: ['R_USER']
}

/** 模拟用户信息模板 */
function createMockUserInfo(userName: string): Api.Auth.UserInfo {
  const roles = ACCOUNT_ROLES[userName] || ['R_USER']
  return {
    buttons: ['add', 'edit', 'delete', 'export', 'import'],
    roles,
    userId: userName === 'Super' ? 1 : userName === 'Admin' ? 2 : 3,
    userName,
    email: `${userName.toLowerCase()}@codeguard.mock`,
    avatar: ''
  }
}

// ==================== Mock 接口实现 ====================

/**
 * Mock 登录接口
 * 模拟 /api/auth/login
 */
export function mockLogin(params: Api.Auth.LoginParams): Promise<Api.Auth.LoginResponse> {
  console.log('[Mock] fetchLogin ->', params.userName)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: MOCK_TOKEN,
        refreshToken: MOCK_REFRESH_TOKEN
      })
    }, 300)
  })
}

/**
 * Mock 获取用户信息接口
 * 模拟 /api/user/info
 * 从 localStorage 读取最近登录的账号名来匹配角色
 */
export function mockGetUserInfo(): Promise<Api.Auth.UserInfo> {
  // 尝试从 localStorage 恢复用户上下文
  let userName = 'Super'
  try {
    const stored = localStorage.getItem('user')
    if (stored) {
      const parsed = JSON.parse(stored)
      if (parsed.info?.userName) {
        userName = parsed.info.userName
      }
    }
  } catch {
    // ignore parse error
  }

  console.log('[Mock] fetchGetUserInfo ->', userName)

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(createMockUserInfo(userName))
    }, 200)
  })
}

/**
 * Mock 获取菜单列表接口
 * 模拟 /api/v3/system/menus（仅后端模式使用）
 */
export function mockGetMenuList(): Promise<any[]> {
  console.log('[Mock] fetchGetMenuList -> []')
  return Promise.resolve([])
}
