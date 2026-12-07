interface Res<T> {
  code: number,
  message: object,
  data: T,
  ok: boolean
}

export interface RoleRecords {
  createTime: string,
  updateTime: string,
  roleName: string,
  remark: string,
  id: number
}

export interface PageRoleData {
  total: number,
  size: number,
  current: number,
  pages: number,
  searchCount: boolean,
  records: RoleRecords[]
}

export interface AddUpdateRoleParam {
  id?: number,
  roleName: string,
  remark?: string
}

export type PageRoleRes = Res<PageRoleData>

export type AddOrUpdateRole = Res<object>

export type DeleteRole = Res<object>