import request from '@/utils/request.ts'
import type { ResData, BrandPageData, Records, BrandDialogForm } from './type.ts'

const brandApi = {
  AllBRANDLIST: '/admin/product/baseTrademark/getTrademarkList',
  TRADE_MARK: '/admin/product/baseTrademark',
  ADD_TRADEMARK: '/admin/product/baseTrademark/save',
  UPDATE_TRADEMARK: '/admin/product/baseTrademark/update',
  DELETE_TRADEMARK: '/admin/product/baseTrademark/remove'
} as const

export const reqAllBrandList = () => request.get<ResData<Records[]>>(brandApi.AllBRANDLIST)

export const reqTradeMark = (page: number, limit: number) => request.get<ResData<BrandPageData>>(`${brandApi.TRADE_MARK}/${page}/${limit}`)

export const reqAddOrUpdateBrand = async (brandParams: BrandDialogForm) => {
  const { id, tmName, logoUrl } = brandParams
  if (brandParams.id) {
    return request.put<ResData<object>>(brandApi.UPDATE_TRADEMARK, { id, tmName, logoUrl })
  } else {
    return request.post<ResData<object>>(brandApi.ADD_TRADEMARK, { tmName, logoUrl })
  }
}

export const reqDeleteBrand = (id: number) => request.delete<ResData<object>>(brandApi.DELETE_TRADEMARK + `/${id}`)