import request from '@/utils/request'
import type { GetUserInfoRes, AddOrUpdateUserParam, DeleteThisUserRes, GetUserRoleRes, UpdateThisRole, UpdateThisRoleParam } from './type'

const AclUserApi = {
  PAGELY_USER_INFO: '/admin/acl/user',
  ADD_NEW_USER: '/admin/acl/user/save',
  UPDATE_USER_INFO: '/admin/acl/user/update',
  DELETE_USER: '/admin/acl/user/remove',
  ALL_ROLES: '/admin/acl/user/toAssign',
  UPDATE_ROLE: '/admin/acl/user/doAssignRole',
  DELETE_USERS: '/admin/acl/user/batchRemove'
} as const

export const getPageUserInfo = (page: number, size: number) => request.get<GetUserInfoRes>(AclUserApi.PAGELY_USER_INFO + `/${page}/${size}`)

export const AddOrUpdateUser = (param: AddOrUpdateUserParam) => {
  if (param.id) {
    return request.put(AclUserApi.UPDATE_USER_INFO, param)
  } else {
    return request.post(AclUserApi.ADD_NEW_USER, param)
  }
}

export const reqDeleteThisUser = (id: number) => request.delete<DeleteThisUserRes>(AclUserApi.DELETE_USER + `/${id}`)

export const reqAllRoles = (id: number) => request.get<GetUserRoleRes>(AclUserApi.ALL_ROLES + `/${id}`)

export const reqUpdateRole = (param: UpdateThisRoleParam) => request.post<UpdateThisRole>(AclUserApi.UPDATE_ROLE, param)

export const deleteTheseUsers = (userIdList: number[]) => request.delete<UpdateThisRole>(AclUserApi.DELETE_USERS, { data: userIdList })