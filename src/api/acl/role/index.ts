import request from '@/utils/request'
import type { PageRoleRes, AddUpdateRoleParam, AddOrUpdateRole, DeleteRole } from './type'

const AclRoleApi = {
  PAGE_ROLE: '/admin/acl/role',
  ADD_ROLE: '/admin/acl/role/save',
  UPDATE_ROLE: '/admin/acl/role/update',
  DELETE_ROLE: '/admin/acl/role/remove'
} as const

export const reqPagelyRoleList = (page: number, size: number, roleName?: string) => request.get<PageRoleRes>(AclRoleApi.PAGE_ROLE + `/${page}/${size}`, { params: { roleName } })

export const reqAddOrUpdateRole = (param: AddUpdateRoleParam) => {
  if (param.id) {
    return request.put<AddOrUpdateRole>(AclRoleApi.UPDATE_ROLE, param)
  } else {
    return request.post<AddOrUpdateRole>(AclRoleApi.ADD_ROLE, param)
  }
}

export const reqDeleteRole = (id: number) => request.delete<DeleteRole>(AclRoleApi.DELETE_ROLE + `/${id}`)