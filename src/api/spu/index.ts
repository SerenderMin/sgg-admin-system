import request from '@/utils/request'
import type { SaveOrUpdateThisSpuParams, GetPagelySpuListRes, GetSpuImageListRes, GetAllSaleAttr, GetThisSaleAttrRes, SaveOrUpdateThisSpuRes, DeleteThisSpuRes } from './type'

const SpuApi = {
  GETPAGESPULIST: '/admin/product',
  GETALLSALEATTR: '/admin/product/baseSaleAttrList',
  GETTHISSALEATTR: '/admin/product/spuSaleAttrList',
  GETSPUIMAGELIST: '/admin/product/spuImageList',
  SAVETHISNEWSPU: '/admin/product/saveSpuInfo',
  UPDATETHISSPU: '/admin/product/updateSpuInfo',
  DELETETHISSPU: '/admin/product/deleteSpu'
} as const

export const reqGetPagelySpuList = (currentPage: number, limitSize: number, category3Id: number) => request.get<GetPagelySpuListRes>(SpuApi.GETPAGESPULIST + `/${currentPage}/${limitSize}`, { params: { category3Id } })

export const reqGetAllSaleAttr = () => request.get<GetAllSaleAttr>(SpuApi.GETALLSALEATTR)

export const reqGetSpuImageList = (id: number) => request.get<GetSpuImageListRes>(SpuApi.GETSPUIMAGELIST + `/${id}`)

export const reqGetThisSaleAttr = (id: number) => request.get<GetThisSaleAttrRes>(SpuApi.GETTHISSALEATTR + `/${id}`)

export const reqSaveOrUpdateThisSpu = (data: SaveOrUpdateThisSpuParams) => {
  if (data.id) {
    return request.post<SaveOrUpdateThisSpuRes>(SpuApi.UPDATETHISSPU, data)
  } else {
    return request.post<SaveOrUpdateThisSpuRes>(SpuApi.SAVETHISNEWSPU, data)
  }
}

export const reqDeleteThisSpu = (id: number) => request.delete<DeleteThisSpuRes>(SpuApi.DELETETHISSPU + `/${id}`)

