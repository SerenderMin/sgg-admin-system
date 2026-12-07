import request from '@/utils/request'
import type { GetMenusRes, AssignRightsRes, AddUpdateRightRes, AddUpdateRightParam, DeleteRightRes } from './type'

const MenuApi = {
  GET_MENUS: '/admin/acl/permission',
  ASSIGN_MENUS: '/admin/acl/permission/doAssign',
  ADD_RIGHT: '/admin/acl/permission/save',
  UPDATE_RIGHT: '/admin/acl/permission/update',
  DELETE_MENU: '/admin/product/deleteSpu'
} as const

export const reqGetMenus = (roleId?: number) => {
  const path = roleId ? `/toAssign/${roleId}` : ''
  return request.get<GetMenusRes>(MenuApi.GET_MENUS + `${path}`)
}

export const reqAssignMenus = (roleId: number, permissionIds: number[]) => {
  const permissionId = permissionIds.join(',')
  return request.post<AssignRightsRes>(MenuApi.ASSIGN_MENUS, null, {
    params: {
      roleId,
      permissionId
    }
  })
}

// 上面的是用户管理内的内容，当然reqGetMenus会复用

export const reqAddUpdateRight = (param: AddUpdateRightParam) => {
  if (param.id) {
    return request.put<AddUpdateRightRes>(MenuApi.UPDATE_RIGHT, param)
  } else {
    return request.post<AddUpdateRightRes>(MenuApi.ADD_RIGHT, param)
  }
}

export const reqDeleteMenu = (id: number) => request.delete<DeleteRightRes>(MenuApi.DELETE_MENU + `/${id}`)
