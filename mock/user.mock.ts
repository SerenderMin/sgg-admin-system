// mock/user.mock.ts
import type { MockMethod, Recordable } from 'vite-plugin-mock'

interface UserInfo {
  userId: number
  username: string
  password: string
  name: string
  avatar: string
  desc: string
  roles: string[]
  buttons: string[]
  routes: string[]
  token: string
}

function createUserList(): UserInfo[] {
  return [
    {
      userId: 1,
      username: 'admin',
      password: '111111',
      name: '超级管理员',
      avatar:
        'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
      desc: '平台超级管理员，拥有所有权限',
      roles: ['admin'],
      buttons: ['cuser.detail', 'cuser.add', 'cuser.update', 'cuser.delete'],
      routes: ['home', 'system', 'user', 'role', 'permission'],
      token: 'Admin-Token-123456',
    },
    {
      userId: 2,
      username: 'system',
      password: '111111',
      name: '系统管理员',
      avatar:
        'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
      desc: '系统管理员，拥有部分管理权限',
      roles: ['system'],
      buttons: ['cuser.detail', 'cuser.update'],
      routes: ['home', 'system'],
      token: 'System-Token-654321',
    },
    {
      userId: 3,
      username: 'user',
      password: '111111',
      name: '普通用户',
      avatar:
        'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
      desc: '普通用户，只有查看权限',
      roles: ['user'],
      buttons: ['cuser.detail'],
      routes: ['home'],
      token: 'User-Token-987654',
    },
  ]
}

// ★ 用户表只创建一次，作为"数据库"常驻内存
const users: UserInfo[] = createUserList()

// ★ 已作废的 token：退出登录后放进来，再拿它请求就会被拒
const revokedTokens = new Set<string>()

/** 从请求头里提取 Token，兼容 "Bearer xxx" 和裸 token */
function getToken(headers: Recordable = {}): string {
  const auth = headers.authorization ?? headers.Authorization ?? ''
  return String(auth).replace(/^Bearer\s+/i, '').trim()
}

/** 根据 token 找用户；已作废的 token 视为无效 */
function findUserByToken(token: string): UserInfo | undefined {
  if (!token || revokedTokens.has(token)) return undefined
  return users.find((u) => u.token === token)
}

const mockList: MockMethod[] = [
  // 登录：POST /api/login
  {
    url: '/api/login',
    method: 'post',
    response: ({ body }: { body: Recordable }) => {
      const { username, password } = (body || {}) as {
        username?: string
        password?: string
      }

      if (!username || !password) {
        return { code: 400, message: '用户名和密码不能为空', data: null }
      }

      const user = users.find((u) => u.username === username)

      if (!user || user.password !== password) {
        return { code: 401, message: '用户名或密码错误', data: null }
      }

      // ★ 重新登录时，把这个 token 从作废名单里移除
      revokedTokens.delete(user.token)

      return {
        code: 200,
        message: '登录成功',
        data: { token: user.token, username: user.username },
      }
    },
  },

  // 获取用户信息：GET /api/user
  {
    url: '/api/user',
    method: 'get',
    response: ({ headers }: { headers: Recordable }) => {
      const token = getToken(headers)

      if (!token) {
        return { code: 401, message: '未提供 Token，请先登录', data: null }
      }

      const userInfo = findUserByToken(token)

      if (!userInfo) {
        return { code: 401, message: 'Token 无效或已过期，请重新登录', data: null }
      }

      const restUserInfo = { ...userInfo }
      delete (restUserInfo as Partial<UserInfo>).password

      return { code: 200, data: restUserInfo }
    },
  },

  // ★ 新增：退出登录 POST /api/logout
  {
    url: '/api/logout',
    method: 'post',
    response: ({ headers }: { headers: Recordable }) => {
      const token = getToken(headers)

      if (!token) {
        return { code: 401, message: '未提供 Token，请先登录', data: null }
      }

      const user = users.find((u) => u.token === token)

      if (!user) {
        return { code: 401, message: 'Token 无效，无需退出', data: null }
      }

      // 让这个 token 立刻失效
      revokedTokens.add(token)

      return { code: 200, message: '退出成功', data: null }
    },
  },
]

export default mockList