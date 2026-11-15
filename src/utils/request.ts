// axios 封装示例（模板默认实现）
// 已内置：统一响应结构、请求去重、Bearer Token 注入、401 无感刷新、错误提示
// 注意：/auth/refresh、/login、access_token 等为示例约定，接入真实后端时按需调整
import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
  type AxiosResponse,
  type AxiosError,
} from 'axios'
import { ElMessage } from 'element-plus'

// 1. 后端统一响应结构
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

// 2. 扩展 Axios 配置
export interface CustomRequestConfig extends AxiosRequestConfig {
  showLoading?: boolean
  allowRepeat?: boolean
  silent?: boolean
}

// 3. 扩展模块，让拦截器识别自定义配置（保留原有声明）
declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    showLoading?: boolean
    allowRepeat?: boolean
    silent?: boolean
    _retry?: boolean
    'X-Request-Key'?: string
  }
}

const http: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 15000,
  withCredentials: true,
})

// ==================== 请求拦截器 ====================
const pendingMap = new Map<string, AbortController>()

http.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('access_token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }

    if (!config.allowRepeat) {
      const key = `${config.method}:${config.url}:${JSON.stringify(config.params ?? {})}`
      if (pendingMap.has(key)) {
        const controller = new AbortController()
        config.signal = controller.signal
        controller.abort()
        return Promise.reject(new axios.Cancel('重复请求已取消'))
      }
      const controller = new AbortController()
      config.signal = controller.signal
      pendingMap.set(key, controller)
      config.headers['X-Request-Key'] = key
    }

    return config
  },
  (error) => Promise.reject(error),
)

// ==================== 响应拦截器 ====================
// 注意：回调函数返回完整的 response，不在此处解包
// 1. 定义刷新 Token 的方法（假设已有，没有请补上）
export async function refreshToken(): Promise<string> {
  const refreshTokenStr = localStorage.getItem('refresh_token')
  if (!refreshTokenStr) throw new Error('No refresh token')

  const { data } = await axios.post<{ accessToken: string }>(
    `${import.meta.env.VITE_APP_BASE_API}/auth/refresh`,
    { refreshToken: refreshTokenStr }
  )
  localStorage.setItem('access_token', data.accessToken)
  return data.accessToken
}

// 2. 并发刷新控制变量
let isRefreshing = false
let failedQueue: Array<{
  resolve: (token: string) => void
  reject: (err: unknown) => void
}> = []

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token!)
    }
  })
  failedQueue = []
}

// 3. 响应拦截器实现
http.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>): AxiosResponse<ApiResponse> => {
    // 清理请求去重 Map
    const key = response.config.headers?.['X-Request-Key'] as string
    if (key) pendingMap.delete(key)

    const res = response.data

    // 根据后端约定的 code 判断业务成功与否
    if (res.code !== 0 && res.code !== 200) {
      // 业务错误处理
      if (!response.config.silent) {
        ElMessage.error(res.message || '请求失败')
      }
      // ⚠️ 核心修复：使用 throw 抛出异常，而不是 return Promise.reject()
      throw new Error(res.message || 'Error')
    }

    // 成功时返回完整的 response，类型完美契合
    return response
  },

  async (error: AxiosError<ApiResponse>) => {
    // 清理请求去重 Map
    const key = error.config?.headers?.['X-Request-Key'] as string
    if (key) pendingMap.delete(key)

    const { response, config } = error

    // 1. 请求被取消（重复请求或手动取消），静默处理
    if (axios.isCancel(error)) {
      return Promise.reject(error)
    }

    // 2. 401 未授权：触发 Token 无感刷新（带并发队列锁）
    if (response?.status === 401 && config && !config._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        })
          .then((token) => {
            if (config.headers) config.headers.Authorization = `Bearer ${token}`
            return http(config)
          })
          .catch((err) => Promise.reject(err))
      }

      config._retry = true
      isRefreshing = true

      try {
        const newToken = await refreshToken()
        processQueue(null, newToken)

        if (config.headers) config.headers.Authorization = `Bearer ${newToken}`
        return http(config)
      } catch (refreshError) {
        processQueue(refreshError, null)

        ElMessage.error('登录已过期，请重新登录')
        window.location.href = '/login'
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    // 3. 其他 HTTP 错误（403, 404, 500 等）
    if (!config?.silent) {
      const message =
        response?.data?.message ||
        (response?.status === 500 ? '服务器内部错误' : '网络异常，请稍后重试')
      ElMessage.error(message)
    }

    return Promise.reject(error)
  }
)

export default http
