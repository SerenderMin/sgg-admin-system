interface Res<T> {
  code: number,
  message: object,
  data: T,
  ok: boolean
}

export interface MenuRecord {
  createTime: string,
  updateTime: string,
  name: string,
  pid: number,
  code: string,
  toCode: string,
  type: number,
  status: string,
  level: number,
  select: boolean,
  id: number,
  children: MenuRecord[]
}

export interface AddUpdateRightParam {
  id?: number,
  name: string,
  pid: number,
  code: string,
  level: number,
  type?: number
}

export type GetMenusRes = Res<MenuRecord[]>

export type AssignRightsRes = Res<object>

export type AddUpdateRightRes = AssignRightsRes

export type DeleteRightRes = AssignRightsRes