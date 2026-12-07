export interface MenuRouteMeta {
  title?: string
  icon?: string
  fullScreen?: boolean
  dynamic?: boolean
}

export interface MenuRoute {
  path: string
  name?: string
  redirect?: unknown
  meta?: MenuRouteMeta
  children?: MenuRoute[]
  component?: unknown
}