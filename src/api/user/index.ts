import request from '@/utils/request.ts'
import type { LoginForm, LogResponseData, GetUserRes } from './type'

// enum API {
//   LOGIN_URL = '/user',
//   USERINFO = '/info'
// }
const userApi = {
  LOGIN_URL: '/admin/acl/index/login',
  USERINFO_URL: '/admin/acl/index/info',
  LOGOUT_URL: '/admin/acl/index/logout'
} as const

export const reqLogin = (data: LoginForm) => request.post<LogResponseData>(userApi.LOGIN_URL, data)

export const reqInfo = () => request.get<GetUserRes>(userApi.USERINFO_URL)

export const reqLogout = () => request.post<LogResponseData>(userApi.LOGOUT_URL)