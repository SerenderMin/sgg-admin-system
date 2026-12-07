// 登录接口
export interface LoginForm {
  username: string
  password: string
}

// interface DataForm {
//   token: string
//   username: string
// }

export type LoginToken = string


export interface LogResponseData {
  code: number
  message: string
  data: string
  ok: boolean
}

// 用户信息接口
// 定义用户信息的类型
interface UserInfo {
  routes: string[]
  buttons: string[]
  roles: string[]

  name: string
  avatar: string
}

export interface GetUserRes {
  code: number
  data: UserInfo | null
  message: string
  ok: boolean
}