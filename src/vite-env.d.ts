interface ImportMetaEnv {
  /** 接口前缀：dev 为 /api 走 Vite 代理；prod 留空走同源 */
  readonly VITE_APP_BASE_API: string
  /** 本地假数据开关：'true' 时启用 mock/ 目录 */
  readonly VITE_MOCK_ENABLED: string
  /** 开发服务器端口，仅 dev 使用 */
  readonly VITE_PORT: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
