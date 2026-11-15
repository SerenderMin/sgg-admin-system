interface ImportMetaEnv {
  readonly VITE_APP_BASE_API: string
  readonly VITE_PORT: string
  readonly VITE_APP_TITLE: string
  readonly VITE_ENABLE_DEBUG: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
