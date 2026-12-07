interface Res<T> {
  code: number,
  message: string,
  data: T,
  ok: boolean
}

export interface UserInfoRecords {
  createTime: string;
  updateTime: string;
  id: number;
  username: string;
  roleName: string;
  password?: string;
  name: string;
  phone?: string;
}

export interface UserInfoData {
  records: UserInfoRecords[];
  total: number;
  size: number;
  current: number;
  pages: number;
}

export interface AddOrUpdateUserParam {
  id?: number
  username: string,
  name: string,
  password?: string
}

export interface AssignRoles {
  createTime: string,
  updateTime: string,
  roleName: string,
  remark: string,
  id: number
}

export interface AllRolesList {
  createTime: string,
  updateTime: string,
  roleName: string,
  remark: string,
  id: number
}

export interface GetUserRoleData {
  assignRoles: AssignRoles[],
  allRolesList: AllRolesList[]
}

export interface UpdateThisRoleParam {
  userId: number,
  roleIdList: number[]
}

export type GetUserInfoRes = Res<UserInfoData>

export type PostNewUser = Res<object>

export type DeleteThisUserRes = PostNewUser

export type UpdateThisRole = PostNewUser

export type GetUserRoleRes = Res<GetUserRoleData>