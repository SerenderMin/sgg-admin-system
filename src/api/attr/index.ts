import request from '@/utils/request.ts'
import type { CategoryRes, Category1Data, Category2Data, Category3Data, AttrData } from './type'

const categoryApi = {
  CATEGORY1: '/admin/product/getCategory1',
  CATEGORY2: '/admin/product/getCategory2',
  CATEGORY3: '/admin/product/getCategory3',
  GETATTR_URL: '/admin/product/attrInfoList',
  DELETEATTR_URL: '/admin/product/deleteAttr',
  ADDORUPDATE_ATTR_URL: '/admin/product/saveAttrInfo'
}

export const reqCategory1 = () => request.get<CategoryRes<Category1Data[]>>(categoryApi.CATEGORY1)

export const reqCategory2 = (id: number) => request.get<CategoryRes<Category2Data[]>>(categoryApi.CATEGORY2 + `/${id}`)

export const reqCategory3 = (id: number) => request.get<CategoryRes<Category3Data[]>>(categoryApi.CATEGORY3 + `/${id}`)

export const reqAttr = async (id1: number, id2: number, id3: number) => await request.get<CategoryRes<AttrData[]>>(categoryApi.GETATTR_URL + `/${id1}/${id2}/${id3}`)

export const reqAddOrUpdateAttr = async (attrParams: AttrData) => await request.post<CategoryRes<unknown>>(categoryApi.ADDORUPDATE_ATTR_URL, attrParams)

export const reqDeleteAttr = async (attrId: number) => await request.delete<CategoryRes<unknown>>(categoryApi.DELETEATTR_URL + `/${attrId}`)