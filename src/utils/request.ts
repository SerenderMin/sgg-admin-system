// src/utils/request.ts  ← 整个文件替换
// 职责边界：传输 + 协议。不 import router / pinia，不认识任何页面
import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from 'axios'
import { ElMessage } from 'element-plus'
import { getToken, removeToken } from '@/utils/token'

/** 后端统一响应：200 成功 / 201 参数错误 / 205 服务繁忙 / 206 token 无效 / 207 未登录 */
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
  ok?: boolean
}

/** 业务异常：把后端 code 带出来，调用方可按 code 分流 */
export class ApiError extends Error {
  readonly code: number
  constructor(code: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.code = code
  }
}

export interface CustomRequestConfig extends AxiosRequestConfig {
  allowRepeat?: boolean
  silent?: boolean
}

declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    allowRepeat?: boolean
    silent?: boolean
    'X-Request-Key'?: string
  }
}

const http: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 15000,
})

/* ---------- 鉴权失效：只通知，不决定去哪（依赖倒置） ---------- */
type AuthExpiredHandler = (error: ApiError) => void
let authExpiredHandler: AuthExpiredHandler | null = null
export const setAuthExpiredHandler = (fn: AuthExpiredHandler) => {
  authExpiredHandler = fn
}

/* ---------- 请求去重：同 key 只保留最后一次 ---------- */
const pendingMap = new Map<string, AbortController>()

http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getToken()
  if (token) config.headers.Token = token   // 后端读 Token 头，不带 Bearer

  if (!config.allowRepeat) {
    const key = `${config.method}:${config.url}:${JSON.stringify(config.params ?? {})}`
    pendingMap.get(key)?.abort()            // 旧请求作废，新请求放行（见下方说明）
    const controller = new AbortController()
    config.signal = controller.signal
    config.headers['X-Request-Key'] = key
    pendingMap.set(key, controller)
  }
  return config
})

http.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const key = response.config.headers['X-Request-Key'] as string | undefined
    if (key) pendingMap.delete(key)

    const res = response.data
    if (res?.code === 200) return response

    const error = new ApiError(res?.code ?? -1, res?.message || '请求失败')

    // 206/207：凭证问题。清本地 token + 通知上层，这里不弹业务提示，避免和守卫重复
    if (error.code === 206 || error.code === 207) {
      removeToken()
      authExpiredHandler?.(error)
      return Promise.reject(error)
    }

    if (!response.config.silent) ElMessage.error(error.message)
    return Promise.reject(error)
  },
  (error: AxiosError<ApiResponse>) => {
    const key = error.config?.headers?.['X-Request-Key'] as string | undefined
    if (key) pendingMap.delete(key)

    if (axios.isCancel(error)) return Promise.reject(error)  // 主动取消：静默

    const { response, config } = error
    const fallback =
      error.code === 'ECONNABORTED'
        ? '请求超时，请稍后重试'
        : response?.status === 500
          ? '服务器内部错误'
          : '网络异常，请确认后端服务已启动'

    const apiError = new ApiError(response?.data?.code ?? -1, response?.data?.message || fallback)
    if (!config?.silent) ElMessage.error(apiError.message)
    return Promise.reject(apiError)
  },
)

export default http